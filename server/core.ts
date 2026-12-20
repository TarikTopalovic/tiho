// The server's shared plumbing: the route table, schema steps, rate limits and periodic jobs. Feature modules
// (sms.ts, sos.ts, ...) import it through index.ts and register themselves on import. It lives in its own file so a
// module that index.ts imports can use route() while index.ts itself is still loading.
import type { IncomingMessage, ServerResponse } from 'node:http'
import type { DatabaseSync } from 'node:sqlite'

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
  /** The request body as raw bytes, at most `max` bytes. */
  bytes: (max: number) => Promise<Buffer>
}
/** A handler's return value is sent as JSON (status 200); `undefined` sends 204. Throw HttpError for anything else.
 *  A handler may also write the response itself (res.writeHead(...).end(...)) and return nothing. */
export type Handler = (c: Ctx) => unknown | Promise<unknown>

export const routes: { method: string; re: RegExp; keys: string[]; h: Handler }[] = []
/** Registers a route: route('POST', '/api/chat/:id/messages', handler). A trailing /* matches any rest, as params.rest. */
export function route(method: string, path: string, h: Handler) {
  const keys: string[] = []
  const rest = path.endsWith('/*')
  const re = new RegExp('^' + (rest ? path.slice(0, -2) : path).replace(/:(\w+)/g, (_, k: string) => { keys.push(k); return '([^/]+)' }) + (rest ? '(?:/(.*))?' : '') + '$')
  if (rest) keys.push('rest')
  routes.push({ method, re, keys, h })
}

const migrations: string[] = []
/** Adds a schema step. Steps run once each, in the order the modules register them. */
export const migrate = (sql: string) => { migrations.push(sql) }
export const pendingMigrations = () => migrations

const jobs: { ms: number; fn: (db: DatabaseSync) => void | Promise<void> }[] = []
/** Runs `fn` every `ms` while the server is up (the timer never keeps the process alive). */
export const every = (ms: number, fn: (db: DatabaseSync) => void | Promise<void>) => { jobs.push({ ms, fn }) }
export const periodic = () => jobs

// ponytail: in-memory rate limits, fine for one server process; move them to the database if it ever runs on several.
const hits = new Map<string, { windowMs: number; times: number[] }>()
let calls = 0
export const resetLimits = () => hits.clear() // for tests
/** Allows `max` calls per `windowMs` for `key` (e.g. 'sos:' + ip), else throws 429. LIMIT_SCALE multiplies every limit: only
 *  the end-to-end tests set it, because all their browsers share one address. */
export function limit(key: string, max: number, windowMs: number) {
  const now = Date.now()
  if (++calls % 1000 === 0) {
    for (const [k, v] of hits) if (now - (v.times.at(-1) ?? 0) >= v.windowMs) hits.delete(k) // forget idle keys
  }
  const recent = (hits.get(key)?.times ?? []).filter((t) => now - t < windowMs)
  if (recent.length >= max * Number(process.env.LIMIT_SCALE || 1)) throw new HttpError(429, 'too many requests')
  recent.push(now)
  hits.set(key, { windowMs, times: recent })
}
