// Check-in timer: "if I don't tap OK by this time, text my trusted person". The server holds the message only until
// it is due: it is sent, then deleted, or deleted when the person cancels. Whoever cancels needs the token, of which
// only the SHA-256 is stored, so a copy of the database cannot cancel (or read who set a timer for whom, after sending).
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto'
import type { DatabaseSync } from 'node:sqlite'
import { HttpError, every, limit, migrate, route } from './index.ts'
import { send } from './sms.ts'
import { checkMessage, dailyCap } from './sos.ts'

migrate(`CREATE TABLE checkins (
  id TEXT PRIMARY KEY, token_hash TEXT NOT NULL, to_num TEXT NOT NULL, text TEXT NOT NULL,
  due INTEGER NOT NULL, who TEXT NOT NULL, created INTEGER NOT NULL
)`)

const DAY = 86_400_000
export const sha = (s: string) => createHash('sha256').update(s).digest('hex')
const MAX_ACTIVE = 5
// The per-address count needs to recognise an address, not to keep it: an HMAC with a secret that exists only in this
// process's memory cannot be brute-forced over the IPv4 space from a copy of the database. A restart forgets the
// secret, so the active counts of timers set before it simply stop matching (the limit resets, nothing leaks).
const SECRET = randomBytes(32)
const who = (ip: string) => createHmac('sha256', SECRET).update(ip).digest('hex')

/** Sends every check-in that is due and deletes it; then deletes anything older than 7 days. Runs every 30 seconds. */
export async function sendDue(db: DatabaseSync, now = Date.now()) {
  // Claim the due rows in one statement (node:sqlite is synchronous), so two overlapping runs can never both hold the same
  // row and text it twice. A row whose send fails is put back: an SOS must not be lost because the provider blinked ...
  // ponytail: ... and a cancel that arrives while the row is claimed answers 404 ("already sent"); if that send then
  // fails, the row returns and goes out later. Add a 'sending' state if that window ever matters.
  const claimed = db.prepare('DELETE FROM checkins WHERE due <= ? RETURNING *').all(now) as { id: string; token_hash: string; to_num: string; text: string; due: number; who: string; created: number }[]
  for (const c of claimed) {
    try { await send(c.to_num, c.text) } catch {
      db.prepare('INSERT OR REPLACE INTO checkins (id, token_hash, to_num, text, due, who, created) VALUES (?, ?, ?, ?, ?, ?, ?)').run(c.id, c.token_hash, c.to_num, c.text, c.due, c.who, c.created)
    }
  }
  // After sending, never before: a seven-day check-in comes due just as it turns seven days old. The extra hour is for retries.
  db.prepare('DELETE FROM checkins WHERE created < ?').run(now - 7 * DAY - 3_600_000)
}
every(30_000, (db) => sendDue(db))

route('POST', '/api/checkins', async (c) => {
  limit('checkin-new:' + c.ip, 20, 3_600_000)
  const b = await c.json<{ to?: unknown; text?: unknown; dueAt?: unknown }>()
  const { to, text } = checkMessage(b)
  const due = typeof b.dueAt === 'string' || typeof b.dueAt === 'number' ? new Date(b.dueAt).getTime() : NaN
  const now = Date.now()
  if (!(due > now && due <= now + 7 * DAY)) throw new HttpError(400, 'bad time')
  const mine = who(c.ip)
  const active = c.db.prepare('SELECT COUNT(*) AS n FROM checkins WHERE who = ?').get(mine) as { n: number }
  if (active.n >= MAX_ACTIVE) throw new HttpError(429, 'too many active check-ins')
  dailyCap('sos', Number(process.env.SOS_DAILY_CAP ?? 200)) // a check-in is a text in waiting: it draws on the same daily budget as an SOS
  const id = randomBytes(16).toString('base64url')
  const token = randomBytes(32).toString('base64url')
  c.db.prepare('INSERT INTO checkins (id, token_hash, to_num, text, due, who, created) VALUES (?, ?, ?, ?, ?, ?, ?)').run(id, sha(token), to, text, due, mine, now)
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
