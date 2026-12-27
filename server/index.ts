// Tiho's server: a separate service on its own domain, never linked from the cover. The help (inside the encrypted
// bundle) talks to it, and NGOs use its /admin pages. It keeps as little as it can and never logs what people write.
// Run: node server/index.ts (Node 24 runs TypeScript directly). Settings come from the environment: server/README.md.
import { mkdirSync } from 'node:fs'
import { createServer, type IncomingMessage, type Server } from 'node:http'
import { dirname } from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { HttpError, pendingMigrations, periodic, route, routes } from './core.ts'
import './viber.ts' // the Viber bot (server/README-viber.md)

export { HttpError, every, limit, migrate, route } from './core.ts'
export type { Ctx, Handler } from './core.ts'

async function readBytes(req: IncomingMessage, max: number) {
  const chunks: Buffer[] = []
  let size = 0
  for await (const c of req as AsyncIterable<Buffer>) {
    size += c.length
    if (size > max) throw new HttpError(413, 'body too large')
    chunks.push(c)
  }
  return Buffer.concat(chunks)
}
async function readJson(req: IncomingMessage, max: number) {
  // a body of nothing or of `null` reads as {}, so every handler's own checks answer it with 400, never a crash
  try { return JSON.parse((await readBytes(req, max)).toString('utf8') || 'null') ?? {} } catch (e) {
    if (e instanceof HttpError) throw e
    throw new HttpError(400, 'invalid JSON')
  }
}

/** Opens the database and runs the schema steps that have not run yet (also used by the command-line tool). */
export function openDb(dbPath: string) {
  if (dbPath !== ':memory:') mkdirSync(dirname(dbPath), { recursive: true })
  const db = new DatabaseSync(dbPath)
  db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; CREATE TABLE IF NOT EXISTS _migrations (n INTEGER PRIMARY KEY)')
  pendingMigrations().forEach((sql, n) => {
    if (db.prepare('SELECT 1 FROM _migrations WHERE n = ?').get(n)) return
    db.exec(sql)
    db.prepare('INSERT INTO _migrations (n) VALUES (?)').run(n)
  })
  return db
}

/** jobs: false when something else runs the periodic jobs (hosting/server/index.ts). */
export type Options = { port?: number; dbPath?: string; origins?: string[]; jobs?: boolean }

/** Starts the server. Feature modules register their routes and migrations on import, before this runs. */
export function start({
  port = Number(process.env.PORT ?? 8787),
  dbPath = process.env.DB_PATH ?? 'server/data/tiho.db',
  origins = (process.env.ALLOWED_ORIGINS ?? 'http://localhost:5173,http://localhost:4173').split(','),
  jobs = true,
}: Options = {}): { server: Server; db: DatabaseSync; ready: Promise<number> } {
  const db = openDb(dbPath)
  const timers = (jobs ? periodic() : []).map((j) => setInterval(() => { Promise.resolve(j.fn(db)).catch((e) => console.error('job failed', (e as Error).name)) }, j.ms).unref())

  const server = createServer(async (req, res) => {
    const origin = req.headers.origin
    if (origin && origins.includes(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin)
      res.setHeader('Vary', 'Origin')
      res.setHeader('Access-Control-Allow-Headers', 'content-type, authorization')
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE')
    }
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Referrer-Policy', 'no-referrer')
    if (req.method === 'OPTIONS') { res.writeHead(204).end(); return }
    // Behind a reverse proxy the client's address is in X-Forwarded-For. It is trusted only when TRUST_PROXY=1,
    // because anyone can send that header to a server that is reached directly, and the rate limits key on it.
    const fwd = process.env.TRUST_PROXY === '1' ? String(req.headers['x-forwarded-for'] ?? '').split(',').pop()!.trim() : ''
    const ip = fwd || req.socket.remoteAddress || ''
    try {
      const url = URL.parse(req.url ?? '/', 'http://localhost') // inside the try: `//` throws, which would end the process
      if (!url) throw new HttpError(400, 'bad address')
      for (const r of routes) {
        const m = req.method === r.method && r.re.exec(url.pathname)
        if (!m) continue
        const params = Object.fromEntries(r.keys.map((k, i) => [k, decodeURIComponent(m[i + 1] ?? '')]))
        const out = await r.h({ req, res, url, ip, params, db, json: (max = 64 * 1024) => readJson(req, max) as never, bytes: (max) => readBytes(req, max) })
        if (res.headersSent) return
        if (out === undefined) { res.writeHead(204).end(); return }
        res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' }).end(JSON.stringify(out))
        return
      }
      throw new HttpError(404, 'not found')
    } catch (e) {
      const status = e instanceof HttpError ? e.status : e instanceof URIError ? 400 : 500 // URIError: a broken % in the address
      if (status === 500) console.error('server error', (e as Error).name) // never the request content
      if (!res.headersSent) res.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify({ error: e instanceof HttpError ? e.message : status === 400 ? 'bad address' : 'server error' }))
    }
  })
  server.on('close', () => timers.forEach(clearInterval))
  const ready = new Promise<number>((ok) => server.listen(port, () => ok((server.address() as { port: number }).port)))
  return { server, db, ready }
}

route('GET', '/api/health', () => ({ ok: true }))

// The features. Each file registers its own routes, schema steps and jobs when imported.
import './sms.ts'
import './sos.ts'
import './checkins.ts'
import './admin.ts'
import './chats.ts'
import './ask.ts'
import './vault.ts'
import './timestamp.ts'
import './reports.ts'

if (import.meta.main) {
  const { ready } = start()
  ready.then((port) => console.log(`tiho server on :${port}`))
}
