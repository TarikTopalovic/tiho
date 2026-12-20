// Check-in timer: "if I don't tap OK by this time, text my trusted person". The server holds the message only until
// it is due: it is sent, then deleted, or deleted when the person cancels. Whoever cancels needs the token, of which
// only the SHA-256 is stored, so a copy of the database cannot cancel (or read who set a timer for whom, after sending).
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto'
import type { DatabaseSync } from 'node:sqlite'
import { HttpError, every, limit, migrate, route } from './index.ts'
import { send } from './sms.ts'
import { checkMessage } from './sos.ts'

migrate(`CREATE TABLE checkins (
  id TEXT PRIMARY KEY, token_hash TEXT NOT NULL, to_num TEXT NOT NULL, text TEXT NOT NULL,
  due INTEGER NOT NULL, who TEXT NOT NULL, created INTEGER NOT NULL
)`)

const DAY = 86_400_000
export const sha = (s: string) => createHash('sha256').update(s).digest('hex')
const MAX_ACTIVE = 5

/** Sends every check-in that is due and deletes it; deletes anything older than 7 days. Runs every 30 seconds. */
export async function sendDue(db: DatabaseSync, now = Date.now()) {
  db.prepare('DELETE FROM checkins WHERE created < ?').run(now - 7 * DAY)
  const due = db.prepare('SELECT id, to_num, text FROM checkins WHERE due <= ?').all(now) as { id: string; to_num: string; text: string }[]
  for (const c of due) {
    try { await send(c.to_num, c.text) } catch { continue } // the provider is down: try again at the next run
    db.prepare('DELETE FROM checkins WHERE id = ?').run(c.id)
  }
}
every(30_000, (db) => sendDue(db))

route('POST', '/api/checkins', async (c) => {
  limit('checkin-new:' + c.ip, 20, 3_600_000)
  const b = await c.json<{ to?: unknown; text?: unknown; dueAt?: unknown }>()
  const { to, text } = checkMessage(b)
  const due = typeof b.dueAt === 'string' || typeof b.dueAt === 'number' ? new Date(b.dueAt).getTime() : NaN
  const now = Date.now()
  if (!(due > now && due <= now + 7 * DAY)) throw new HttpError(400, 'bad time')
  const who = sha(c.ip) // enough to count active timers per address, and not the address itself
  const active = c.db.prepare('SELECT COUNT(*) AS n FROM checkins WHERE who = ?').get(who) as { n: number }
  if (active.n >= MAX_ACTIVE) throw new HttpError(429, 'too many active check-ins')
  const id = randomBytes(16).toString('base64url')
  const token = randomBytes(32).toString('base64url')
  c.db.prepare('INSERT INTO checkins (id, token_hash, to_num, text, due, who, created) VALUES (?, ?, ?, ?, ?, ?, ?)').run(id, sha(token), to, text, due, who, now)
  return { id, token }
})

route('POST', '/api/checkins/:id/ok', async (c) => {
  limit('checkin-ok:' + c.ip, 60, 3_600_000)
  const { token } = await c.json<{ token?: unknown }>()
  const row = c.db.prepare('SELECT token_hash FROM checkins WHERE id = ?').get(c.params.id) as { token_hash: string } | undefined
  if (!row) throw new HttpError(404, 'not found') // already sent, cancelled or purged
  const given = Buffer.from(typeof token === 'string' ? sha(token) : '', 'hex')
  const want = Buffer.from(row.token_hash, 'hex')
  if (given.length !== want.length || !timingSafeEqual(given, want)) throw new HttpError(403, 'wrong token')
  c.db.prepare('DELETE FROM checkins WHERE id = ?').run(c.params.id)
  return { ok: true }
})
