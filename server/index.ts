// Tiho's server: a separate service on its own domain, never linked from the cover. The help (inside the encrypted
// bundle) talks to it, and NGOs use its /admin pages. It keeps as little as it can and never logs what people write.
// Run: node server/index.ts (Node 24 runs TypeScript directly). Settings come from the environment: server/README.md.
import { createServer, type IncomingMessage, type Server, type ServerResponse } from 'node:http'
import { DatabaseSync } from 'node:sqlite'

export class HttpError extends Error {
  status: number
  constructor(status: number, message = String(status)) { super(message); this.status = status }
}
export type Ctx = {
  req: IncomingMessage
  res: ServerResponse
  url: URL
  ip: string
  params: Record<string, string>
  db: DatabaseSync
  /** The request body as JSON, at most `max` bytes (default 64 KB). */
  json: <T = unknown>(max?: number) => Promise<T>
}
/** A handler's return value is sent as JSON (status 200); `undefined` sends 204. Throw HttpError for anything else. */
export type Handler = (c: Ctx) => unknown | Promise<unknown>

const routes: { method: string; re: RegExp; keys: string[]; h: Handler }[] = []
/** Registers a route: route('POST', '/api/chat/:id/messages', handler). */
export function route(method: string, path: string, h: Handler) {
  const keys: string[] = []
  const re = new RegExp('^' + path.replace(/:(\w+)/g, (_, k: string) => { keys.push(k); return '([^/]+)' }) + '$')
  routes.push({ method, re, keys, h })
}

const migrations: string[] = []
/** Adds a schema step. Steps run once each, in the order the modules register them. */
export const migrate = (sql: string) => { migrations.push(sql) }

// ponytail: in-memory rate limits, fine for one server process; move them to the database if it ever runs on several.
const hits = new Map<string, { windowMs: number; times: number[] }>()
let calls = 0
/** Allows `max` calls per `windowMs` for `key` (e.g. 'sos:' + ip), else throws 429. */
export function limit(key: string, max: number, windowMs: number) {
  const now = Date.now()
  if (++calls % 1000 === 0) {
    for (const [k, v] of hits) if (now - (v.times.at(-1) ?? 0) >= v.windowMs) hits.delete(k) // forget idle keys
  }
  const times = (hits.get(key)?.times ?? []).filter((t) => now - t < windowMs)
  if (times.length >= max) throw new HttpError(429, 'too many requests')
  times.push(now)
  hits.set(key, { windowMs, times })
}

// Anyone can write an X-Forwarded-For header, so it only counts behind a known number of reverse proxies
// (TRUST_PROXY, e.g. 1): then the client is the entry the nearest trusted proxy appended, counted from the right.
const proxies = Number(process.env.TRUST_PROXY ?? 0)
export function clientIp(req: IncomingMessage) {
  const socket = req.socket.remoteAddress ?? ''
  if (!proxies) return socket
  const chain = String(req.headers['x-forwarded-for'] ?? '').split(',').map((s) => s.trim()).filter(Boolean)
  return chain[chain.length - proxies] ?? socket
}

async function readJson(req: IncomingMessage, max: number) {
  const chunks: Buffer[] = []
  let size = 0
  for await (const c of req as AsyncIterable<Buffer>) {
    size += c.length
    if (size > max) throw new HttpError(413, 'body too large')
    chunks.push(c)
  }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8') || 'null') } catch { throw new HttpError(400, 'invalid JSON') }
}

export type Options = { port?: number; dbPath?: string; origins?: string[] }

/** Starts the server. Feature modules register their routes and migrations on import, before this runs. */
export function start({
  port = Number(process.env.PORT ?? 8787),
  dbPath = process.env.DB_PATH ?? 'server/data/tiho.db',
  origins = (process.env.ALLOWED_ORIGINS ?? 'http://localhost:5173,http://localhost:4173').split(','),
}: Options = {}): { server: Server; db: DatabaseSync; ready: Promise<number> } {
  const db = new DatabaseSync(dbPath)
  db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; CREATE TABLE IF NOT EXISTS _migrations (n INTEGER PRIMARY KEY)')
  migrations.forEach((sql, n) => {
    if (db.prepare('SELECT 1 FROM _migrations WHERE n = ?').get(n)) return
    db.exec(sql)
    db.prepare('INSERT INTO _migrations (n) VALUES (?)').run(n)
  })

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
    const url = new URL(req.url ?? '/', 'http://localhost')
    const ip = clientIp(req)
    try {
      for (const r of routes) {
        const m = req.method === r.method && r.re.exec(url.pathname)
        if (!m) continue
        const params = Object.fromEntries(r.keys.map((k, i) => [k, decodeURIComponent(m[i + 1])]))
        const out = await r.h({ req, res, url, ip, params, db, json: (max = 64 * 1024) => readJson(req, max) })
        if (res.headersSent) return
        if (out === undefined) { res.writeHead(204).end(); return }
        res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' }).end(JSON.stringify(out))
        return
      }
      throw new HttpError(404, 'not found')
    } catch (e) {
      const status = e instanceof HttpError ? e.status : 500
      if (status === 500) console.error('server error', (e as Error).name) // never the request content
      if (!res.headersSent) res.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify({ error: e instanceof HttpError ? e.message : 'server error' }))
    }
  })
  const ready = new Promise<number>((ok) => server.listen(port, () => ok((server.address() as { port: number }).port)))
  return { server, db, ready }
}

route('GET', '/api/health', () => ({ ok: true }))

if (import.meta.main) {
  const { ready } = start()
  ready.then((port) => console.log(`tiho server on :${port}`))
}
