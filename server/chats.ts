// Counselor chat, end to end encrypted: the two browsers agree on a key between themselves (ECDH, see
// src/tiho/chatcrypto.ts) and the server only relays ciphertext. A chat and its messages are deleted 24 hours after
// the last message, or at once when the person deletes it. The person proves who they are with a token (only its
// SHA-256 is stored); a counselor with the signed-in session. The counselor's routes sit under /api/admin/chats
// because the session cookie is only sent to /api/admin.
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto'
import { HttpError, every, limit, migrate, route, type Ctx } from './index.ts'
import { audit, requireUser, requireUserCsrf } from './admin.ts'

migrate(`
CREATE TABLE chats (
  id TEXT PRIMARY KEY, token_hash TEXT NOT NULL, vpub TEXT NOT NULL, cpub TEXT, counselor INTEGER, created INTEGER NOT NULL, last INTEGER NOT NULL
);
CREATE TABLE chat_messages (
  chat TEXT NOT NULL REFERENCES chats(id) ON DELETE CASCADE, n INTEGER NOT NULL, side TEXT NOT NULL, iv TEXT NOT NULL, data TEXT NOT NULL, at INTEGER NOT NULL,
  PRIMARY KEY (chat, n)
);`)

const DAY = 86_400_000
const b64u = /^[A-Za-z0-9_-]+$/
const sha = (s: string) => createHash('sha256').update(s).digest('hex')
const pubOk = (v: unknown): v is string => typeof v === 'string' && v.length >= 40 && v.length <= 400 && b64u.test(v)
type Chat = { id: string; token_hash: string; vpub: string; cpub: string | null; counselor: number | null; created: number; last: number }

every(60_000, (db) => { db.prepare('DELETE FROM chats WHERE last < ?').run(Date.now() - DAY) })

/** The chat for a person's request: needs "Authorization: Bearer <token>". */
function asVictim(c: Ctx): Chat {
  const chat = c.db.prepare('SELECT * FROM chats WHERE id = ?').get(c.params.id) as Chat | undefined
  const token = (c.req.headers.authorization ?? '').replace(/^Bearer /, '')
  if (!chat) throw new HttpError(404, 'not found')
  const a = Buffer.from(sha(token)), b = Buffer.from(chat.token_hash)
  if (!token || !timingSafeEqual(a, b)) throw new HttpError(403, 'wrong token')
  return chat
}

function messages(c: Ctx, chat: Chat) {
  const after = Math.max(0, Number(c.url.searchParams.get('after')) || 0)
  const rows = c.db.prepare('SELECT n, side AS "from", iv, data FROM chat_messages WHERE chat = ? AND n > ? ORDER BY n LIMIT 200').all(chat.id, after)
  return { claimed: chat.cpub !== null, cpub: chat.cpub, messages: rows }
}
function add(c: Ctx, chat: Chat, side: 'v' | 'c', b: { iv?: unknown; data?: unknown; from?: unknown }) {
  if (b.from !== side) throw new HttpError(400, 'bad sender')
  if (typeof b.iv !== 'string' || !b64u.test(b.iv) || b.iv.length > 32 || typeof b.data !== 'string' || !b64u.test(b.data) || b.data.length > 24_000) throw new HttpError(400, 'bad message')
  if (chat.cpub === null) throw new HttpError(409, 'nobody has joined yet')
  const now = Date.now()
  const n = ((c.db.prepare('SELECT MAX(n) AS n FROM chat_messages WHERE chat = ?').get(chat.id) as { n: number | null }).n ?? 0) + 1
  c.db.prepare('INSERT INTO chat_messages (chat, n, side, iv, data, at) VALUES (?, ?, ?, ?, ?, ?)').run(chat.id, n, side, b.iv, b.data, now)
  c.db.prepare('UPDATE chats SET last = ? WHERE id = ?').run(now, chat.id)
  return { n }
}

// ---- the person ----
route('POST', '/api/chats', async (c) => {
  limit('chat-new:' + c.ip, 5, 3_600_000)
  const { pub } = await c.json<{ pub?: unknown }>()
  if (!pubOk(pub)) throw new HttpError(400, 'bad key')
  if ((c.db.prepare('SELECT COUNT(*) AS n FROM chats WHERE cpub IS NULL').get() as { n: number }).n >= 200) throw new HttpError(503, 'busy')
  const id = randomBytes(16).toString('base64url'), token = randomBytes(32).toString('base64url'), now = Date.now()
  c.db.prepare('INSERT INTO chats (id, token_hash, vpub, created, last) VALUES (?, ?, ?, ?, ?)').run(id, sha(token), pub, now, now)
  return { id, token }
})
route('GET', '/api/chats/:id/messages', (c) => messages(c, asVictim(c)))
route('POST', '/api/chats/:id/messages', async (c) => {
  limit('chat-msg:' + c.ip, 120, 600_000)
  return add(c, asVictim(c), 'v', await c.json())
})
route('DELETE', '/api/chats/:id', (c) => { c.db.prepare('DELETE FROM chats WHERE id = ?').run(asVictim(c).id) })

// ---- the counselor ----
/** Chats still waiting for someone, and the ones this counselor has joined. */
route('GET', '/api/admin/chats', (c) => {
  const u = requireUser(c)
  return {
    waiting: c.db.prepare('SELECT id, created FROM chats WHERE cpub IS NULL ORDER BY created').all(),
    mine: c.db.prepare('SELECT id, vpub, last FROM chats WHERE counselor = ? ORDER BY last DESC').all(u.id),
  }
})
route('PUT', '/api/admin/chats/:id/claim', async (c) => {
  const u = requireUserCsrf(c)
  const { pub } = await c.json<{ pub?: unknown }>()
  if (!pubOk(pub)) throw new HttpError(400, 'bad key')
  const r = c.db.prepare('UPDATE chats SET cpub = ?, counselor = ?, last = ? WHERE id = ? AND cpub IS NULL').run(pub, u.id, Date.now(), c.params.id)
  if (!r.changes) throw new HttpError(409, 'already taken or gone')
  audit(c.db, u.id, 'chat.claim') // no chat id in the log: it says that someone helped, not who
  return { vpub: (c.db.prepare('SELECT vpub FROM chats WHERE id = ?').get(c.params.id) as { vpub: string }).vpub }
})
function asCounselor(c: Ctx, u: { id: number }): Chat {
  const chat = c.db.prepare('SELECT * FROM chats WHERE id = ? AND counselor = ?').get(c.params.id, u.id) as Chat | undefined
  if (!chat) throw new HttpError(404, 'not found')
  return chat
}
route('GET', '/api/admin/chats/:id/messages', (c) => messages(c, asCounselor(c, requireUser(c))))
route('POST', '/api/admin/chats/:id/messages', async (c) => {
  const u = requireUserCsrf(c)
  limit('chat-msg-c:' + u.id, 240, 600_000)
  return add(c, asCounselor(c, u), 'c', await c.json())
})
route('DELETE', '/api/admin/chats/:id', (c) => {
  const u = requireUserCsrf(c)
  c.db.prepare('DELETE FROM chats WHERE id = ?').run(asCounselor(c, u).id)
})
