import { afterEach, expect, it } from 'vitest'
import { fake, boot } from './helper'

let srv: Awaited<ReturnType<typeof boot>> | undefined
afterEach(async () => { await srv?.close(); srv = undefined })
const last = async () => (await srv!.call('GET', '/api/test/last-sms')).body as { line: string; text: string }

it('console provider prints only a masked line', async () => {
  srv = await boot()
  const r = await srv.call('POST', '/api/sos', { to: '+38761234545', text: 'Pomoć' })
  expect(r.status).toBe(200)
  expect(await last()).toEqual({ line: 'sms to +3876…45', text: 'Pomoć' })
})

it('SOS validates the number and the text', async () => {
  srv = await boot()
  let n = 0
  const as = () => ({ 'x-forwarded-for': `8.8.8.${++n}` }) // a new address each time: the limit counts bad requests too
  for (const body of [{ to: '061234545', text: 'x' }, { to: '+4912345678', text: 'x' }, { to: '+38761234545', text: '' }, { to: '+38761234545', text: 'x'.repeat(481) }, { to: '+38761234545', text: 'x', lat: 91, lon: 1 }, {}]) {
    expect((await srv.call('POST', '/api/sos', body, as())).status).toBe(400)
  }
  for (const to of ['+38761234545', '+381641234567', '+38591234567', '+38267123456']) expect((await srv.call('POST', '/api/sos', { to, text: 'x' }, as())).status).toBe(200)
})

it('SOS appends the position as a map link', async () => {
  srv = await boot()
  await srv.call('POST', '/api/sos', { to: '+38761234545', text: 'Pomoć', lat: 43.8563, lon: 18.4131, accuracy: 24.6 })
  expect((await last()).text).toBe('Pomoć\nhttps://maps.google.com/?q=43.8563,18.4131 ±25 m')
})

it('SOS allows 3 per hour per address, and has a daily cap', async () => {
  srv = await boot()
  const ok = { to: '+38761234545', text: 'x' }
  for (let i = 0; i < 3; i++) expect((await srv.call('POST', '/api/sos', ok)).status).toBe(200)
  expect((await srv.call('POST', '/api/sos', ok)).status).toBe(429)
  await srv.close()
  srv = await boot({ SOS_DAILY_CAP: '2' })
  expect((await srv.call('POST', '/api/sos', ok, { 'x-forwarded-for': '9.9.9.1' })).status).toBe(200)
  expect((await srv.call('POST', '/api/sos', ok, { 'x-forwarded-for': '9.9.9.2' })).status).toBe(200)
  expect((await srv.call('POST', '/api/sos', ok, { 'x-forwarded-for': '9.9.9.3' })).status).toBe(429)
})

it('three test messages do not use up the real SOS of that hour', async () => {
  srv = await boot()
  const ok = { to: '+38761234545', text: 'x' }
  for (let i = 0; i < 3; i++) expect((await srv.call('POST', '/api/sos?test', ok)).status).toBe(200)
  expect((await srv.call('POST', '/api/sos?test', ok)).status).toBe(429)
  expect((await srv.call('POST', '/api/sos', ok)).status).toBe(200)
})

it('an empty body, `null` or a broken address is refused, never a crash', async () => {
  srv = await boot()
  for (const path of ['/api/chats', '/api/checkins', '/api/checkins/abc/ok', '/api/sos']) expect((await srv.call('POST', path, null)).status, path).toBeLessThan(500)
  expect((await srv.call('GET', '/api/chats/%/messages')).status).toBe(400)
  expect((await srv.call('GET', '//')).status).toBe(400)
})

it('the test endpoint exists only in test mode', async () => {
  srv = await boot()
  process.env.TEST_MODE = ''
  expect((await srv.call('GET', '/api/test/last-sms')).status).toBe(404)
})

it('Infobip: the documented request', async () => {
  const f = await fake(() => [200, {}])
  srv = await boot({ SMS_PROVIDER: 'infobip', INFOBIP_BASE_URL: f.url, INFOBIP_API_KEY: 'k-123', INFOBIP_SENDER: 'Info' })
  expect((await srv.call('POST', '/api/sos', { to: '+38761234545', text: 'Pomoć' })).status).toBe(200)
  expect(f.seen[0].path).toBe('/sms/3/messages')
  expect(f.seen[0].headers.authorization).toBe('App k-123')
  expect(JSON.parse(f.seen[0].body)).toEqual({ messages: [{ sender: 'Info', destinations: [{ to: '+38761234545' }], content: { text: 'Pomoć' } }] })
  await f.close()
})

it('Twilio: form fields and basic auth', async () => {
  const f = await fake(() => [201, {}])
  srv = await boot({ SMS_PROVIDER: 'twilio', TWILIO_BASE_URL: f.url, TWILIO_ACCOUNT_SID: 'AC1', TWILIO_API_KEY: 'SKx', TWILIO_API_SECRET: 'sec', TWILIO_FROM: 'Tiho' })
  expect((await srv.call('POST', '/api/sos', { to: '+38761234545', text: 'Pomoć' })).status).toBe(200)
  expect(f.seen[0].path).toBe('/2010-04-01/Accounts/AC1/Messages.json')
  expect(f.seen[0].headers.authorization).toBe('Basic ' + Buffer.from('SKx:sec').toString('base64'))
  expect(Object.fromEntries(new URLSearchParams(f.seen[0].body))).toEqual({ To: '+38761234545', From: 'Tiho', Body: 'Pomoć' })
  await f.close()
})

it('a provider failure is a 502 and nothing leaks', async () => {
  const f = await fake(() => [500, { secret: 'x' }])
  srv = await boot({ SMS_PROVIDER: 'infobip', INFOBIP_BASE_URL: f.url })
  const r = await srv.call('POST', '/api/sos', { to: '+38761234545', text: 'x' })
  expect(r.status).toBe(502)
  expect(JSON.stringify(r.body)).not.toContain('secret')
  await f.close()
})
