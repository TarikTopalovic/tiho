import { afterEach, expect, it } from 'vitest'
import { createUser } from '../../server/admin.ts'
import { boot } from './helper'

let srv: Awaited<ReturnType<typeof boot>> | undefined
afterEach(async () => { await srv?.close(); srv = undefined })
const ORIGIN = { origin: 'http://localhost:8787' }
const PW = 'correct horse battery'
const JPEG = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3])

async function setup() {
  srv = await boot()
  createUser(srv.db, { email: 'team@x.example', name: 'Tarik', role: 'admin', org: 'Tim', password: PW })
  createUser(srv.db, { email: 'ngo@x.example', name: 'Ana', role: 'ngo', org: 'Ngo', password: PW })
  return srv
}
async function login(s: Awaited<ReturnType<typeof boot>>, email: string, password = PW) {
  const r = await s.call('POST', '/api/admin/login', { email, password }, ORIGIN)
  return { status: r.status, h: { ...ORIGIN, cookie: `sid=${/sid=([^;]*)/.exec(r.headers.get('set-cookie') ?? '')?.[1]}` } }
}
const report = { text: 'Tajna riječ u prijavi', place: 'Zmaja od Bosne 1, Sarajevo', contact: '+38761000000', how: 'none', urgency: 'now', lat: 43.85, lon: 18.4, accuracy: 20, photos: [JPEG.toString('base64')] }

it('a report reaches the team whole, and the database holds none of its words', async () => {
  const s = await setup(), { h } = await login(s, 'team@x.example')
  expect((await s.call('POST', '/api/signup', report)).body).toEqual({ ok: true, seen: false }) // nobody has the panel open
  const list = (await s.call('GET', '/api/admin/reports', undefined, h)).body as { id: number; status: string; photos: number }[]
  expect(list).toHaveLength(1)
  expect(list[0]).toMatchObject({ status: 'new', urgency: 'now', place: report.place, how: 'none', lat: 43.85, photos: 1 })
  const one = (await s.call('GET', `/api/admin/reports/${list[0].id}`, undefined, h)).body
  expect(one).toMatchObject({ text: report.text, contact: report.contact, notes: [] })
  expect((await s.call('GET', `/api/admin/reports/${list[0].id}/photos/0`, undefined, h)).body).toEqual(JPEG)
  const raw = Buffer.concat((s.db.prepare('SELECT sealed FROM reports UNION ALL SELECT sealed FROM report_files').all() as { sealed: Uint8Array }[]).map((r) => Buffer.from(r.sealed))).toString('latin1')
  for (const x of ['Tajna', 'Zmaja', '38761']) expect(raw).not.toContain(x)
  expect((await s.call('POST', '/api/signup', report)).body).toEqual({ ok: true, seen: true }) // the list was asked for just now
})

it('refuses an empty report, a false position, files that are not photos, and too many from one address', async () => {
  const s = await setup()
  expect((await s.call('POST', '/api/signup', {})).status).toBe(400)
  expect((await s.call('POST', '/api/signup', { text: 'x', lat: 200, lon: 1 })).status).toBe(400)
  expect((await s.call('POST', '/api/signup', { text: 'x', lat: 43 })).status).toBe(400)
  expect((await s.call('POST', '/api/signup', { text: 'x', photos: [Buffer.from('<svg>').toString('base64')] })).status).toBe(400)
  for (let i = 0; i < 2; i++) expect((await s.call('POST', '/api/signup', { text: 'x' })).status).toBe(200)
  expect((await s.call('POST', '/api/signup', { text: 'x' })).status).toBe(429)
})

it('only the team reads reports: not an organisation account, not a stranger, not another site', async () => {
  const s = await setup(), team = await login(s, 'team@x.example'), ngo = await login(s, 'ngo@x.example')
  await s.call('POST', '/api/signup', report)
  for (const path of ['/api/admin/reports', '/api/admin/reports/1', '/api/admin/reports/1/photos/0', '/api/admin/users']) {
    expect((await s.call('GET', path)).status).toBe(401)
    expect((await s.call('GET', path, undefined, ngo.h)).status).toBe(403)
  }
  expect((await s.call('PUT', '/api/admin/reports/1', { status: 'done' }, { ...team.h, origin: 'https://evil.example' })).status).toBe(403)
  expect((await s.call('DELETE', '/api/admin/reports/1', undefined, ngo.h)).status).toBe(403)
})

it('status, person in charge, notes and calls to the police leave a trail', async () => {
  const s = await setup(), { h } = await login(s, 'team@x.example')
  await s.call('POST', '/api/signup', report)
  const me = (await s.call('GET', '/api/admin/me', undefined, h)).body as { id: number }
  expect((await s.call('PUT', '/api/admin/reports/1', { status: 'progress', assignee: me.id }, h)).body).toMatchObject({ status: 'progress', assignee: me.id })
  expect((await s.call('PUT', '/api/admin/reports/1', { status: 'lost' }, h)).status).toBe(400)
  await s.call('POST', '/api/admin/reports/1/notes', { text: '033 000 000', kind: 'call' }, h)
  await s.call('POST', '/api/admin/reports/1/notes', { text: 'Patrola je krenula.' }, h)
  const { notes } = (await s.call('GET', '/api/admin/reports/1', undefined, h)).body as { notes: { kind: string; text: string; user: string }[] }
  expect(notes.map((n) => [n.kind, n.text])).toEqual([['status', 'progress'], ['assignee', 'Tarik'], ['call', '033 000 000'], ['note', 'Patrola je krenula.']])
  expect((s.db.prepare("SELECT action FROM audit_log WHERE action LIKE 'report%'").all() as { action: string }[]).map((r) => r.action)).toEqual(['report.status', 'report.call', 'report.open'])
  await s.call('DELETE', '/api/admin/reports/1', undefined, h)
  expect(s.db.prepare('SELECT (SELECT COUNT(*) FROM reports) + (SELECT COUNT(*) FROM report_notes) + (SELECT COUNT(*) FROM report_files) AS n').get()).toEqual({ n: 0 })
})

it('a public server refuses reports until it has a key', async () => {
  srv = await boot({ PUBLIC_URL: 'https://x.example' })
  expect((await srv.call('POST', '/api/signup', report)).status).toBe(503)
  process.env.REPORTS_KEY = 'k'.repeat(40)
  try { expect((await srv.call('POST', '/api/signup', report)).status).toBe(200) } finally { delete process.env.REPORTS_KEY }
})

it('an admin adds, changes and removes accounts, and can never remove their own', async () => {
  const s = await setup(), { h } = await login(s, 'team@x.example'), ngo = await login(s, 'ngo@x.example')
  expect((await s.call('POST', '/api/admin/users', { email: 'Eman@x.example', name: 'Eman', org: 'Tim', role: 'admin', password: 'short' }, h)).status).toBe(400)
  expect((await s.call('POST', '/api/admin/users', { email: 'Eman@x.example', name: 'Eman', org: 'Tim', role: 'admin', password: PW }, h)).status).toBe(204)
  expect((await s.call('POST', '/api/admin/users', { email: 'eman@x.example', name: 'E', org: 'Tim', role: 'admin', password: PW }, h)).status).toBe(409)
  expect((await login(s, 'eman@x.example')).status).toBe(200)
  // a new password signs that person out everywhere
  expect((await s.call('PUT', '/api/admin/users/2', { password: 'another long password' }, h)).status).toBe(204)
  expect((await s.call('GET', '/api/admin/me', undefined, ngo.h)).status).toBe(401)
  expect((await login(s, 'ngo@x.example', 'another long password')).status).toBe(200)
  expect((await s.call('DELETE', '/api/admin/users/1', undefined, h)).status).toBe(409)
  expect((await s.call('PUT', '/api/admin/users/1', { role: 'ngo' }, h)).status).toBe(409)
  expect((await s.call('DELETE', '/api/admin/users/2', undefined, h)).status).toBe(204)
  expect((s.db.prepare('SELECT email FROM users ORDER BY id').all() as { email: string }[]).map((u) => u.email)).toEqual(['team@x.example', 'eman@x.example'])
})

it('changing your own password needs the old one and ends your other sessions', async () => {
  const s = await setup(), a = await login(s, 'ngo@x.example'), b = await login(s, 'ngo@x.example')
  expect((await s.call('POST', '/api/admin/password', { old: 'nope', password: 'another long password' }, a.h)).status).toBe(403)
  expect((await s.call('POST', '/api/admin/password', { old: PW, password: 'another long password' }, a.h)).status).toBe(204)
  expect((await s.call('GET', '/api/admin/me', undefined, a.h)).status).toBe(200)
  expect((await s.call('GET', '/api/admin/me', undefined, b.h)).status).toBe(401)
})
