import { createHmac } from 'node:crypto'
import { createServer, type Server } from 'node:http'
import { afterAll, beforeAll, beforeEach, expect, it } from 'vitest'
import { start } from '../server/index.ts'
import { replyFor } from '../server/viber.ts'
import { tenant } from '../scripts/tenant.ts'

// The bot against a fake Viber API: what it sends, and what it refuses.
const TOKEN = 'test-token-0000'
let app: ReturnType<typeof start>, url: string
let fake: Server
let sent: { path: string; token?: string; body: Record<string, unknown> }[] = []
let fakeStatus = 0

beforeAll(async () => {
  fake = createServer((req, res) => {
    let b = ''
    req.on('data', (c) => (b += c))
    req.on('end', () => {
      sent.push({ path: req.url!, token: req.headers['x-viber-auth-token'] as string, body: JSON.parse(b) })
      res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ status: fakeStatus, status_message: 'ok' }))
    })
  })
  await new Promise<void>((ok) => fake.listen(0, ok))
  process.env.VIBER_AUTH_TOKEN = TOKEN
  process.env.VIBER_API_BASE = `http://localhost:${(fake.address() as { port: number }).port}`
  process.env.VIBER_COVER_URL = 'https://kuhinja.example/'
  app = start({ port: 0, dbPath: ':memory:' })
  url = `http://localhost:${await app.ready}`
})
afterAll(() => { app.server.close(); fake.close() })
beforeEach(() => { sent = []; fakeStatus = 0 })

const sign = (body: string, token = TOKEN) => createHmac('sha256', token).update(body).digest('hex')
const message = (text: string) => JSON.stringify({ event: 'message', timestamp: 1, message_token: 1, sender: { id: 'user-1', name: 'x' }, message: { type: 'text', text } })
const post = (body: string, sig?: string) => fetch(url + '/viber/webhook', { method: 'POST', body, headers: sig === undefined ? {} : { 'X-Viber-Content-Signature': sig } })

it('a bad or missing signature gets 403 and nothing is sent', async () => {
  const body = message('zeljanica')
  expect((await post(body, sign(body, 'another-token'))).status).toBe(403)
  expect((await post(body, 'not hex')).status).toBe(403)
  expect((await post(body, sign(body).slice(0, 62))).status).toBe(403)
  expect((await post(body)).status).toBe(403)
  expect((await post(message('zeljanica') + ' ', sign(body))).status).toBe(403) // one changed byte
  expect(sent).toEqual([])
})

it('the signature is checked before the body is parsed: unsigned junk is a 403, not a 400', async () => {
  expect((await post('{not json', sign('something else'))).status).toBe(403)
  expect((await post('{not json', sign('{not json'))).status).toBe(400) // signed junk is a bad request
  expect(sent).toEqual([])
})

it('the door word gets the help: numbers as plain text, the link and the reminder to delete the chat', async () => {
  const body = message(`  ${tenant.door.toUpperCase()} `)
  const r = await post(body, sign(body))
  expect(r.status).toBe(200)
  expect(sent).toHaveLength(1)
  expect(sent[0].path).toBe('/send_message')
  expect(sent[0].token).toBe(TOKEN)
  expect(sent[0].body).toMatchObject({ receiver: 'user-1', type: 'text', sender: { name: 'Domaća kuhinja' } })
  const text = sent[0].body.text as string
  for (const n of ['122', '124', '1265', '1264', '033 222 000']) expect(text).toContain(n)
  expect(text).toContain('https://kuhinja.example/')
  expect(text).toMatch(/obriši ovaj razgovor/)
  expect(text).not.toContain(tenant.door) // the word is never repeated back
})

it('a recipe query gets a recipe, by name or by ingredient, accents or not', async () => {
  for (const q of ['zeljanica', 'Burek', 'špinat', 'spinat']) {
    sent = []
    const body = message(q)
    expect((await post(body, sign(body))).status).toBe(200)
    const text = sent[0].body.text as string
    expect(text, q).toContain('Sastojci:')
    expect(text, q).toContain('Priprema:')
    expect(text, q).not.toContain('1265')
  }
  expect(replyFor('burek')).toMatch(/^Burek sa mesom/)
  expect(replyFor('spinat')).toMatch(/^Zeljanica/)
})

it('an unknown dish or a greeting gets a friendly hint, never the help', () => {
  for (const q of ['zdravo', 'pizza', '', 'xx']) {
    const t = replyFor(q)
    expect(t).toMatch(/kuhinjski bot/)
    expect(t).not.toContain('1265')
  }
})

it('other events, non-text messages and a failing Viber API do not make the webhook fail or send anything twice', async () => {
  for (const ev of [{ event: 'webhook', timestamp: 1 }, { event: 'delivered' }, { event: 'message', sender: { id: 'u' }, message: { type: 'picture' } }]) {
    const body = JSON.stringify(ev)
    expect((await post(body, sign(body))).status).toBe(200)
  }
  expect(sent).toEqual([])
  fakeStatus = 6 // Viber says the receiver is not subscribed
  const body = message('sarma')
  expect((await post(body, sign(body))).status).toBe(200)
  expect(sent).toHaveLength(1)
})

it('without VIBER_AUTH_TOKEN the endpoint is closed', async () => {
  delete process.env.VIBER_AUTH_TOKEN
  try {
    const body = message('sarma')
    expect((await post(body, sign(body))).status).toBe(503)
    expect(sent).toEqual([])
  } finally { process.env.VIBER_AUTH_TOKEN = TOKEN }
})

it('a body over 64 KB is refused', async () => {
  const body = message('a'.repeat(70_000))
  expect((await post(body, sign(body))).status).toBe(413)
})
