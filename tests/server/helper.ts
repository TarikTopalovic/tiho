// Starts a server on a free port with an empty in-memory database, for the server tests.
import { start } from '../../server/index.ts'
import { resetLimits } from '../../server/core.ts'
import { resetDailyCaps } from '../../server/sos.ts'

let n = 0
let set: string[] = []
/** Each call gets its own fake client address, so one test's rate limits never use up another's. */
export async function boot(env: Record<string, string> = {}) {
  for (const k of set) delete process.env[k] // what the previous test set must not leak into this one
  const all = { TRUST_PROXY: '1', TEST_MODE: '1', SMS_PROVIDER: 'console', ...env }
  set = Object.keys(all)
  Object.assign(process.env, all)
  resetDailyCaps()
  resetLimits()
  const { server, db, ready } = start({ port: 0, dbPath: ':memory:' })
  const port = await ready
  const base = `http://127.0.0.1:${port}`
  const ip = `10.0.${Math.floor(++n / 250)}.${n % 250}`
  const call = async (method: string, path: string, body?: unknown, headers: Record<string, string> = {}) => {
    const r = await fetch(base + path, {
      method, headers: { 'x-forwarded-for': ip, ...(body === undefined || body instanceof Uint8Array ? {} : { 'content-type': 'application/json' }), ...headers },
      body: (body === undefined ? undefined : body instanceof Uint8Array ? body : JSON.stringify(body)) as BodyInit | undefined,
    })
    const type = r.headers.get('content-type') ?? ''
    return { status: r.status, headers: r.headers, body: type.includes('json') ? await r.json() : Buffer.from(await r.arrayBuffer()) as unknown }
  }
  return { base, db, call, close: () => new Promise<void>((ok) => { server.close(() => ok()); server.closeAllConnections() }) }
}

/** A tiny HTTP server that records what it is sent and answers with `reply`: stands in for a provider in tests. */
export async function fake(reply: (path: string, body: string, headers: Record<string, string | string[] | undefined>) => [number, unknown] | Promise<[number, unknown]>) {
  const { createServer } = await import('node:http')
  const seen: { path: string; body: string; headers: Record<string, string | string[] | undefined> }[] = []
  const s = createServer(async (req, res) => {
    const chunks: Buffer[] = []
    for await (const c of req) chunks.push(c as Buffer)
    const body = Buffer.concat(chunks).toString()
    seen.push({ path: req.url ?? '', body, headers: req.headers })
    const [status, out] = await reply(req.url ?? '', body, req.headers)
    res.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify(out))
  })
  await new Promise<void>((ok) => s.listen(0, ok))
  return { url: `http://127.0.0.1:${(s.address() as { port: number }).port}`, seen, close: () => new Promise<void>((ok) => { s.close(() => ok()); s.closeAllConnections() }) }
}
