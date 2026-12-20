import { afterEach, expect, it } from 'vitest'
import { createUser } from '../../server/admin.ts'
import { boot, fake } from './helper'

let srv: Awaited<ReturnType<typeof boot>> | undefined
afterEach(async () => { await srv?.close(); srv = undefined })
const ORIGIN = { origin: 'http://localhost:8787' }
const PW = 'correct horse battery'
const PUB = 'A'.repeat(88)
const bearer = (t: string) => ({ authorization: `Bearer ${t}` })

async function counselor(s: Awaited<ReturnType<typeof boot>>, email: string) {
  createUser(s.db, { email, role: 'ngo', org: 'X', password: PW })
  const r = await s.call('POST', '/api/admin/login', { email, password: PW }, ORIGIN)
  return { ...ORIGIN, cookie: `sid=${/sid=([^;]*)/.exec(r.headers.get('set-cookie')!)![1]}` }
}

it('a chat round trip: create, wait, claim, exchange ciphertext, delete', async () => {
  srv = await boot()
  const c = await counselor(srv, 'a@x.co')
  const { id, token } = (await srv.call('POST', '/api/chats', { pub: PUB })).body as { id: string; token: string }
  expect((await srv.call('GET', `/api/chats/${id}/messages`, undefined, bearer(token))).body).toMatchObject({ claimed: false, messages: [] })
  expect((await srv.call('POST', `/api/chats/${id}/messages`, { iv: 'a'.repeat(16), data: 'b', from: 'v' }, bearer(token))).status).toBe(409) // nobody yet

  const waiting = ((await srv.call('GET', '/api/admin/chats', undefined, c)).body as { waiting: { id: string }[] }).waiting
  expect(waiting.map((w) => w.id)).toEqual([id])
  const cpub = 'B'.repeat(88)
  expect((await srv.call('PUT', `/api/admin/chats/${id}/claim`, { pub: cpub }, c)).body).toEqual({ vpub: PUB })
  expect((await srv.call('PUT', `/api/admin/chats/${id}/claim`, { pub: cpub }, c)).status).toBe(409) // taken

  await srv.call('POST', `/api/chats/${id}/messages`, { iv: 'a'.repeat(16), data: 'hello', from: 'v' }, bearer(token))
  await srv.call('POST', `/api/admin/chats/${id}/messages`, { iv: 'a'.repeat(16), data: 'reply', from: 'c' }, c)
  const seen = (await srv.call('GET', `/api/chats/${id}/messages?after=1`, undefined, bearer(token))).body as { claimed: boolean; cpub: string; messages: { n: number; from: string; data: string }[] }
  expect(seen.cpub).toBe(cpub)
  expect(seen.messages).toMatchObject([{ n: 2, from: 'c', data: 'reply' }])
  const mine = (await srv.call('GET', `/api/admin/chats/${id}/messages`, undefined, c)).body as { messages: unknown[] }
  expect(mine.messages).toHaveLength(2)

  expect((await srv.call('DELETE', `/api/chats/${id}`, undefined, bearer(token))).status).toBe(204)
  expect((await srv.call('GET', `/api/chats/${id}/messages`, undefined, bearer(token))).status).toBe(404)
  expect((srv.db.prepare('SELECT COUNT(*) AS n FROM chat_messages').get() as { n: number }).n).toBe(0)
})

it('the person needs the token; the counselor the session and the right origin; the sides cannot be swapped', async () => {
  srv = await boot()
  const c = await counselor(srv, 'a@x.co'), other = await counselor(srv, 'b@x.co')
  const { id, token } = (await srv.call('POST', '/api/chats', { pub: PUB })).body as { id: string; token: string }
  await srv.call('PUT', `/api/admin/chats/${id}/claim`, { pub: 'B'.repeat(88) }, c)
  expect((await srv.call('GET', `/api/chats/${id}/messages`)).status).toBe(403)
  expect((await srv.call('GET', `/api/chats/${id}/messages`, undefined, bearer('x'.repeat(43)))).status).toBe(403)
  expect((await srv.call('DELETE', `/api/chats/${id}`)).status).toBe(403)
  expect((await srv.call('GET', `/api/admin/chats/${id}/messages`, undefined, other)).status).toBe(404) // someone else's chat
  expect((await srv.call('GET', `/api/admin/chats/${id}/messages`)).status).toBe(401)
  expect((await srv.call('POST', `/api/admin/chats/${id}/messages`, { iv: 'a'.repeat(16), data: 'x', from: 'c' }, { cookie: c.cookie })).status).toBe(403) // no Origin
  expect((await srv.call('POST', `/api/chats/${id}/messages`, { iv: 'a'.repeat(16), data: 'x', from: 'c' }, bearer(token))).status).toBe(400)
  expect((await srv.call('POST', `/api/admin/chats/${id}/messages`, { iv: 'a'.repeat(16), data: 'x', from: 'v' }, c)).status).toBe(400)
  expect((await srv.call('POST', '/api/chats', { pub: 'not a key!' })).status).toBe(400)
  expect((await srv.call('POST', `/api/chats/${id}/messages`, { iv: 'a'.repeat(16), data: '<script>', from: 'v' }, bearer(token))).status).toBe(400)
})

it('stores only ciphertext and a token hash, and deletes a chat 24 hours after its last message', async () => {
  srv = await boot()
  const c = await counselor(srv, 'a@x.co')
  const { id, token } = (await srv.call('POST', '/api/chats', { pub: PUB })).body as { id: string; token: string }
  await srv.call('PUT', `/api/admin/chats/${id}/claim`, { pub: 'B'.repeat(88) }, c)
  await srv.call('POST', `/api/chats/${id}/messages`, { iv: 'a'.repeat(16), data: 'Y2lwaGVy', from: 'v' }, bearer(token))
  expect(JSON.stringify(srv.db.prepare('SELECT * FROM chats').all())).not.toContain(token)
  srv.db.prepare('UPDATE chats SET last = ?').run(Date.now() - 25 * 3_600_000)
  const { periodic } = await import('../../server/core.ts')
  for (const j of periodic()) await j.fn(srv.db)
  expect((srv.db.prepare('SELECT COUNT(*) AS n FROM chats').get() as { n: number }).n).toBe(0)
  expect((srv.db.prepare('SELECT COUNT(*) AS n FROM chat_messages').get() as { n: number }).n).toBe(0)
})

it('the audit log says that someone helped, not which chat', async () => {
  srv = await boot()
  const c = await counselor(srv, 'a@x.co')
  const { id } = (await srv.call('POST', '/api/chats', { pub: PUB })).body as { id: string }
  await srv.call('PUT', `/api/admin/chats/${id}/claim`, { pub: 'B'.repeat(88) }, c)
  expect(JSON.stringify(srv.db.prepare('SELECT * FROM audit_log').all())).not.toContain(id)
})

// ---- the AI helper ----
const answer = (text: string) => [200, { stop_reason: 'end_turn', content: [{ type: 'text', text }] }] as [number, unknown]

it('ask answers 503 without a key, before anything else', async () => {
  srv = await boot()
  expect((await srv.call('POST', '/api/ask', { q: '', lang: 'bs' })).status).toBe(503)
  expect((await srv.call('POST', '/api/ask', { q: 'zdravo', lang: 'bs' })).status).toBe(503)
})

it('ask calls the Messages API as documented, with the help texts as the only context', async () => {
  const f = await fake(() => answer('Nazovi 122. Ovo nije pravni savjet.'))
  srv = await boot({ ANTHROPIC_API_KEY: 'sk-test', ANTHROPIC_BASE_URL: f.url })
  const r = await srv.call('POST', '/api/ask', { q: 'Mogu li dobiti zaštitnu mjeru?', lang: 'bs' })
  expect(r).toMatchObject({ status: 200, body: { answer: 'Nazovi 122. Ovo nije pravni savjet.' } })
  const seen = f.seen[0]
  expect(seen.path).toBe('/v1/messages')
  expect(seen.headers['x-api-key']).toBe('sk-test')
  expect(seen.headers['anthropic-version']).toBe('2023-06-01')
  const body = JSON.parse(seen.body)
  expect(body).toMatchObject({ model: 'claude-sonnet-5-5', max_tokens: 800, messages: [{ role: 'user', content: 'Mogu li dobiti zaštitnu mjeru?' }] })
  const system = body.system[0].text as string
  expect(system).toContain('call 122')
  expect(system).toContain('not legal advice')
  expect(system).toContain('Never ask for names')
  expect(system).toContain('1265') // from directory.ts
  expect(system).toContain('protective') // from the rights text in en.ts
  await f.close()
})

it('ask validates the question, and a model failure is a 502 that says nothing', async () => {
  const f = await fake(() => [500, { error: 'secret detail' }])
  srv = await boot({ ANTHROPIC_API_KEY: 'k', ANTHROPIC_BASE_URL: f.url, ANTHROPIC_MODEL: 'm' })
  const h = (n: number) => ({ 'x-forwarded-for': `4.4.4.${n}` })
  expect((await srv.call('POST', '/api/ask', { q: '', lang: 'bs' }, h(1))).status).toBe(400)
  expect((await srv.call('POST', '/api/ask', { q: 'x'.repeat(1001), lang: 'bs' }, h(2))).status).toBe(400)
  const r = await srv.call('POST', '/api/ask', { q: 'zdravo', lang: 'bs' }, h(3))
  expect(r.status).toBe(502)
  expect(JSON.stringify(r.body)).not.toContain('secret')
  expect(JSON.parse(f.seen[0].body).model).toBe('m')
  await f.close()
})

it('ask logs nothing about questions or answers', async () => {
  const f = await fake(() => answer('ODGOVOR-TAJNA'))
  srv = await boot({ ANTHROPIC_API_KEY: 'k', ANTHROPIC_BASE_URL: f.url })
  const logged: string[] = []
  const spies = (['log', 'info', 'warn', 'error'] as const).map((k) => { const o = console[k]; console[k] = (...a: unknown[]) => { logged.push(a.join(' ')) }; return () => { console[k] = o } })
  await srv.call('POST', '/api/ask', { q: 'PITANJE-TAJNA', lang: 'bs' })
  spies.forEach((u) => u())
  expect(logged.join('\n')).not.toMatch(/TAJNA/)
  await f.close()
})

it('ask is limited per address and per day', async () => {
  const f = await fake(() => answer('ok'))
  srv = await boot({ ANTHROPIC_API_KEY: 'k', ANTHROPIC_BASE_URL: f.url, ASK_DAILY_CAP: '12' })
  for (let i = 0; i < 10; i++) expect((await srv.call('POST', '/api/ask', { q: 'a', lang: 'bs' })).status).toBe(200)
  expect((await srv.call('POST', '/api/ask', { q: 'a', lang: 'bs' })).status).toBe(429)
  expect((await srv.call('POST', '/api/ask', { q: 'a', lang: 'bs' }, { 'x-forwarded-for': '3.3.3.1' })).status).toBe(200)
  expect((await srv.call('POST', '/api/ask', { q: 'a', lang: 'bs' }, { 'x-forwarded-for': '3.3.3.2' })).status).toBe(200)
  expect((await srv.call('POST', '/api/ask', { q: 'a', lang: 'bs' }, { 'x-forwarded-for': '3.3.3.3' })).status).toBe(429)
  await f.close()
})

// ---- cloud backup ----
const ID = 'A'.repeat(22)
const TOKEN = 'T'.repeat(43)

it('vault: the first write sets the token; the same token can replace; another cannot; GET returns the bytes', async () => {
  srv = await boot()
  const bytes = new Uint8Array([1, 2, 3, 250])
  expect((await srv.call('PUT', `/api/vault/${ID}`, bytes, bearer(TOKEN))).status).toBe(200)
  expect((await srv.call('GET', `/api/vault/${ID}`)).body).toEqual(Buffer.from(bytes))
  expect((await srv.call('PUT', `/api/vault/${ID}`, new Uint8Array([9]), bearer('U'.repeat(43)))).status).toBe(403)
  expect((await srv.call('PUT', `/api/vault/${ID}`, new Uint8Array([9, 9]), bearer(TOKEN))).status).toBe(200)
  expect((await srv.call('GET', `/api/vault/${ID}`)).body).toEqual(Buffer.from([9, 9]))
  expect(JSON.stringify(srv.db.prepare('SELECT token_hash FROM vault').all())).not.toContain(TOKEN)
  expect((await srv.call('GET', `/api/vault/${'B'.repeat(22)}`)).status).toBe(404)
  expect((await srv.call('DELETE', `/api/vault/${ID}`, undefined, bearer('U'.repeat(43)))).status).toBe(403)
  expect((await srv.call('DELETE', `/api/vault/${ID}`, undefined, bearer(TOKEN))).status).toBe(204)
  expect((await srv.call('GET', `/api/vault/${ID}`)).status).toBe(404)
})

it('vault: bad id, missing token and oversized bodies are refused; old backups expire', async () => {
  srv = await boot()
  const bytes = new Uint8Array([1])
  expect((await srv.call('PUT', '/api/vault/short', bytes, bearer(TOKEN))).status).toBe(400)
  expect((await srv.call('PUT', `/api/vault/${ID}`, bytes)).status).toBe(400)
  expect((await srv.call('PUT', `/api/vault/${ID}`, new Uint8Array(0), bearer(TOKEN))).status).toBe(400)
  const big = await fetch(`${srv.base}/api/vault/${ID}`, { method: 'PUT', headers: { authorization: `Bearer ${TOKEN}` }, body: new Uint8Array(50 * 1024 * 1024 + 1) })
  expect(big.status).toBe(413)
  await srv.call('PUT', `/api/vault/${ID}`, bytes, bearer(TOKEN))
  srv.db.prepare('UPDATE vault SET updated = ?').run(Date.now() - 181 * 86_400_000)
  const { periodic } = await import('../../server/core.ts')
  for (const j of periodic()) await j.fn(srv.db)
  expect((await srv.call('GET', `/api/vault/${ID}`)).status).toBe(404)
})
