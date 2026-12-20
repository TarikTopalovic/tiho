// Cloud backup of the diary: an opaque encrypted blob that the browser made and only the browser can open (the key
// is split into three shares and never sent here). The server cannot read it. Write access needs a token (only its
// SHA-256 is stored); the id is 128 random bits, so the blob is not guessable. Unused backups are deleted after
// VAULT_TTL_DAYS (default 180) without an update.
import { createHash, timingSafeEqual } from 'node:crypto'
import { HttpError, every, limit, migrate, route, type Ctx } from './index.ts'

migrate('CREATE TABLE vault (id TEXT PRIMARY KEY, token_hash TEXT NOT NULL, data BLOB NOT NULL, updated INTEGER NOT NULL)')

export const MAX_BYTES = 50 * 1024 * 1024
const sha = (s: string) => createHash('sha256').update(s).digest('hex')
const idOk = (id: string) => /^[A-Za-z0-9_-]{22}$/.test(id) // 16 bytes, base64url

every(3_600_000, (db) => {
  db.prepare('DELETE FROM vault WHERE updated < ?').run(Date.now() - Number(process.env.VAULT_TTL_DAYS ?? 180) * 86_400_000)
})

const bearer = (c: Ctx) => (c.req.headers.authorization ?? '').replace(/^Bearer /, '')
function same(token: string, hash: string) {
  const a = Buffer.from(sha(token)), b = Buffer.from(hash)
  return !!token && a.length === b.length && timingSafeEqual(a, b)
}

/** Creates the backup (the first token written becomes its write token) or replaces it (the same token). */
route('PUT', '/api/vault/:id', async (c) => {
  limit('vault-put:' + c.ip, 10, 3_600_000)
  if (!idOk(c.params.id)) throw new HttpError(400, 'bad id')
  const token = bearer(c)
  if (token.length < 32) throw new HttpError(400, 'bad token')
  const data = await c.bytes(MAX_BYTES)
  if (!data.length) throw new HttpError(400, 'empty')
  const row = c.db.prepare('SELECT token_hash FROM vault WHERE id = ?').get(c.params.id) as { token_hash: string } | undefined
  if (row && !same(token, row.token_hash)) throw new HttpError(403, 'wrong token')
  c.db.prepare('INSERT INTO vault (id, token_hash, data, updated) VALUES (?, ?, ?, ?) ON CONFLICT (id) DO UPDATE SET data = excluded.data, updated = excluded.updated').run(c.params.id, sha(token), data, Date.now())
  return { ok: true, bytes: data.length }
})

route('GET', '/api/vault/:id', (c) => {
  limit('vault-get:' + c.ip, 30, 3_600_000)
  const row = c.db.prepare('SELECT data FROM vault WHERE id = ?').get(c.params.id) as { data: Uint8Array } | undefined
  if (!row) throw new HttpError(404, 'not found')
  c.res.writeHead(200, { 'content-type': 'application/octet-stream', 'cache-control': 'no-store' }).end(Buffer.from(row.data))
})

route('DELETE', '/api/vault/:id', (c) => {
  const row = c.db.prepare('SELECT token_hash FROM vault WHERE id = ?').get(c.params.id) as { token_hash: string } | undefined
  if (!row) throw new HttpError(404, 'not found')
  if (!same(bearer(c), row.token_hash)) throw new HttpError(403, 'wrong token')
  c.db.prepare('DELETE FROM vault WHERE id = ?').run(c.params.id)
})
