import { afterEach, expect, it } from 'vitest'
import { sendDue } from '../../server/checkins.ts'
import { boot } from './helper'

let srv: Awaited<ReturnType<typeof boot>> | undefined
afterEach(async () => { await srv?.close(); srv = undefined })
const mk = (extra: object = {}) => ({ to: '+38761234545', text: 'Nisam se javila', dueAt: new Date(Date.now() + 3_600_000).toISOString(), ...extra })
const rows = () => (srv!.db.prepare('SELECT COUNT(*) AS n FROM checkins').get() as { n: number }).n

it('creates a check-in and returns an id and a token whose hash is all the server keeps', async () => {
  srv = await boot()
  const r = await srv.call('POST', '/api/checkins', mk())
  const { id, token } = r.body as { id: string; token: string }
  expect(r.status).toBe(200)
  expect(token).toMatch(/^[A-Za-z0-9_-]{43}$/) // 32 bytes, base64url
  const row = srv.db.prepare('SELECT * FROM checkins WHERE id = ?').get(id) as Record<string, string>
  expect(JSON.stringify(row)).not.toContain(token)
  expect(row.token_hash).toHaveLength(64)
})

it('rejects a time in the past or more than 7 days away, and a bad number', async () => {
  srv = await boot()
  expect((await srv.call('POST', '/api/checkins', mk({ dueAt: new Date(Date.now() - 1000).toISOString() }))).status).toBe(400)
  expect((await srv.call('POST', '/api/checkins', mk({ dueAt: new Date(Date.now() + 8 * 86_400_000).toISOString() }))).status).toBe(400)
  expect((await srv.call('POST', '/api/checkins', mk({ to: '123' }))).status).toBe(400)
  expect((await srv.call('POST', '/api/checkins', mk({ dueAt: 'soon' }))).status).toBe(400)
})

it('OK with the token cancels; a wrong token does not; a second OK says it is gone', async () => {
  srv = await boot()
  const { id, token } = (await srv.call('POST', '/api/checkins', mk())).body as { id: string; token: string }
  expect((await srv.call('POST', `/api/checkins/${id}/ok`, { token: 'x'.repeat(43) })).status).toBe(403)
  expect(rows()).toBe(1)
  expect((await srv.call('POST', `/api/checkins/${id}/ok`, { token })).status).toBe(200)
  expect(rows()).toBe(0)
  expect((await srv.call('POST', `/api/checkins/${id}/ok`, { token })).status).toBe(404)
})

it('allows 5 active check-ins per address', async () => {
  srv = await boot()
  for (let i = 0; i < 5; i++) expect((await srv.call('POST', '/api/checkins', mk())).status).toBe(200)
  expect((await srv.call('POST', '/api/checkins', mk())).status).toBe(429)
})

it('sends what is due and deletes it, leaves the rest, purges anything older than 7 days', async () => {
  srv = await boot()
  await srv.call('POST', '/api/checkins', mk({ dueAt: new Date(Date.now() + 1000).toISOString() }))
  await srv.call('POST', '/api/checkins', mk())
  await sendDue(srv.db, Date.now() + 5000) // the first is due, the second is an hour away
  expect(rows()).toBe(1)
  expect(((await srv.call('GET', '/api/test/last-sms')).body as { text: string }).text).toBe('Nisam se javila')
  await sendDue(srv.db, Date.now() + 8 * 86_400_000) // nothing here may outlive a week; the second is "due" too and goes out
  expect(rows()).toBe(0)
  srv.db.prepare("INSERT INTO checkins VALUES ('old','h','+38761234545','t',?,'w',?)").run(Date.now() + 86_400_000, Date.now() - 8 * 86_400_000)
  await sendDue(srv.db)
  expect(rows()).toBe(0)
})

it('a seven-day check-in is sent, not purged, even when the job runs a little late', async () => {
  srv = await boot()
  const due = Date.now() + 7 * 86_400_000 - 1000
  await srv.call('POST', '/api/checkins', mk({ dueAt: new Date(due).toISOString(), text: 'sedam dana' }))
  await sendDue(srv.db, due + 30_000)
  expect(((await srv.call('GET', '/api/test/last-sms')).body as { text: string }).text).toBe('sedam dana')
  expect(rows()).toBe(0)
})

it('check-ins draw on the same daily budget as SOS texts', async () => {
  srv = await boot({ SOS_DAILY_CAP: '2' })
  const h = (n: number) => ({ 'x-forwarded-for': `7.7.7.${n}` })
  expect((await srv.call('POST', '/api/sos', { to: '+38761234545', text: 'x' }, h(1))).status).toBe(200)
  expect((await srv.call('POST', '/api/checkins', mk(), h(2))).status).toBe(200)
  expect((await srv.call('POST', '/api/checkins', mk(), h(3))).status).toBe(429)
  expect((await srv.call('POST', '/api/sos', { to: '+38761234545', text: 'x' }, h(4))).status).toBe(429)
})

it('does not store anything that can be reversed into the address', async () => {
  srv = await boot()
  await srv.call('POST', '/api/checkins', mk(), { 'x-forwarded-for': '203.0.113.9' })
  const { createHash } = await import('node:crypto')
  const row = srv.db.prepare('SELECT who FROM checkins').get() as { who: string }
  expect(row.who).not.toBe(createHash('sha256').update('203.0.113.9').digest('hex'))
})

it('two overlapping runs send a due check-in once', async () => {
  const { fake } = await import('./helper')
  const f = await fake(async () => { await new Promise((r) => setTimeout(r, 100)); return [200, {}] })
  srv = await boot({ SMS_PROVIDER: 'infobip', INFOBIP_BASE_URL: f.url })
  await srv.call('POST', '/api/checkins', mk({ dueAt: new Date(Date.now() + 1000).toISOString() }))
  const at = Date.now() + 5000
  await Promise.all([sendDue(srv.db, at), sendDue(srv.db, at)])
  expect(f.seen).toHaveLength(1)
  expect(rows()).toBe(0)
  await f.close()
})

it('keeps a check-in when the provider is down, and sends it at the next run', async () => {
  srv = await boot({ SMS_PROVIDER: 'infobip', INFOBIP_BASE_URL: 'http://127.0.0.1:1' })
  await srv.call('POST', '/api/checkins', mk({ dueAt: new Date(Date.now() + 1000).toISOString() }))
  await sendDue(srv.db, Date.now() + 5000)
  expect(rows()).toBe(1)
  process.env.SMS_PROVIDER = 'console'
  await sendDue(srv.db, Date.now() + 5000)
  expect(rows()).toBe(0)
})
