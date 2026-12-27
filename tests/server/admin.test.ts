import { afterEach, expect, it } from 'vitest'
import { createUser } from '../../server/admin.ts'
import { boot } from './helper'

let srv: Awaited<ReturnType<typeof boot>> | undefined
afterEach(async () => { await srv?.close(); srv = undefined })
const ORIGIN = { origin: 'http://localhost:8787' }
const PW = 'correct horse battery'

async function setup() {
  srv = await boot()
  createUser(srv.db, { email: 'Ana@Ngo.example', role: 'ngo', org: 'Ngo A', password: PW })
  createUser(srv.db, { email: 'bojan@ngo2.example', role: 'ngo', org: 'Ngo B', password: PW })
  createUser(srv.db, { email: 'root@tiho.example', role: 'admin', org: 'Tiho', password: PW })
  return srv
}
async function login(s: Awaited<ReturnType<typeof boot>>, email: string, password = PW, extra: Record<string, string> = {}) {
  const r = await s.call('POST', '/api/admin/login', { email, password }, { ...ORIGIN, ...extra })
  const sid = /sid=([^;]*)/.exec(r.headers.get('set-cookie') ?? '')?.[1]
  return { r, h: { ...ORIGIN, cookie: `sid=${sid}` } }
}
const line = (over: object = {}) => ({ country: 'bih', cat: 'sos', num: '033 111 222', name: { bs: 'Linija', en: 'Line' }, note: { bs: 'Cijeli dan' }, ...over })

it('refuses weak passwords and keeps only a salted scrypt hash', async () => {
  srv = await boot()
  expect(() => createUser(srv!.db, { email: 'a@b.co', role: 'ngo', org: 'X', password: 'short' })).toThrow('12')
  createUser(srv.db, { email: 'a@b.co', role: 'ngo', org: 'X', password: PW })
  createUser(srv.db, { email: 'c@b.co', role: 'ngo', org: 'X', password: PW })
  const pws = (srv.db.prepare('SELECT pw FROM users').all() as { pw: string }[]).map((u) => u.pw)
  expect(pws[0]).not.toBe(pws[1]) // a salt per user
  expect(pws[0]).not.toContain(PW)
})

it('logs in with the e-mail in any case, sets a strict session cookie, and lets the user out', async () => {
  const s = await setup()
  const { r, h } = await login(s, '  ANA@ngo.example ')
  expect(r.status).toBe(200)
  const cookie = r.headers.get('set-cookie')!
  expect(cookie).toMatch(/HttpOnly/)
  expect(cookie).toMatch(/SameSite=Strict/)
  expect(cookie).toMatch(/Path=\/api\/admin/)
  expect(cookie).not.toMatch(/Secure/) // localhost
  expect((await s.call('GET', '/api/admin/me', undefined, h)).body).toMatchObject({ role: 'ngo', org: 'Ngo A' })
  await s.call('POST', '/api/admin/logout', {}, h)
  expect((await s.call('GET', '/api/admin/me', undefined, h)).status).toBe(401)
})

it('the cookie is Secure on a real https address', async () => {
  srv = await boot({ PUBLIC_URL: 'https://tiho.example' })
  createUser(srv.db, { email: 'a@b.co', role: 'ngo', org: 'X', password: PW })
  const r = await srv.call('POST', '/api/admin/login', { email: 'a@b.co', password: PW }, { origin: 'https://tiho.example' })
  expect(r.headers.get('set-cookie')).toMatch(/; Secure/)
})

it('a wrong password and an unknown e-mail look the same', async () => {
  const s = await setup()
  const a = await login(s, 'ana@ngo.example', 'wrong wrong wrong')
  const b = await login(s, 'nobody@ngo.example', 'wrong wrong wrong')
  expect(a.r.status).toBe(401)
  expect(b.r.body).toEqual(a.r.body)
})

it('rate limits login by address, and by e-mail however it is written', async () => {
  const s = await setup()
  for (let i = 0; i < 10; i++) expect((await login(s, 'ana@ngo.example', 'x'.repeat(12), { 'x-forwarded-for': `6.6.6.${i}` })).r.status).toBe(401)
  // the same account, written differently, from a fresh address: still the same budget
  expect((await login(s, ' ANA@NGO.EXAMPLE', 'x'.repeat(12), { 'x-forwarded-for': '6.6.6.99' })).r.status).toBe(429)
  const { r } = await login(s, 'root@tiho.example', 'y'.repeat(12), { 'x-forwarded-for': '5.5.5.5' })
  expect(r.status).toBe(401)
  for (let i = 0; i < 9; i++) await login(s, 'root@tiho.example', 'y'.repeat(12), { 'x-forwarded-for': '5.5.5.5' })
  expect((await login(s, 'root@tiho.example', 'y'.repeat(12), { 'x-forwarded-for': '5.5.5.5' })).r.status).toBe(429)
})

it('every state-changing admin request needs the right Origin (CSRF)', async () => {
  const s = await setup()
  expect((await s.call('POST', '/api/admin/login', { email: 'ana@ngo.example', password: PW })).status).toBe(403)
  expect((await s.call('POST', '/api/admin/login', { email: 'ana@ngo.example', password: PW }, { origin: 'http://evil.example' })).status).toBe(403)
  const { h } = await login(s, 'ana@ngo.example')
  const noOrigin = { cookie: h.cookie }
  expect((await s.call('POST', '/api/admin/lines', line(), noOrigin)).status).toBe(403)
  expect((await s.call('POST', '/api/admin/logout', {}, noOrigin)).status).toBe(403)
  expect((await s.call('POST', '/api/admin/lines', line(), h)).status).toBe(200)
})

it('lines: an NGO account sees and changes only its own organisation; an admin sees all', async () => {
  const s = await setup()
  const a = (await login(s, 'ana@ngo.example')).h, b = (await login(s, 'bojan@ngo2.example')).h, root = (await login(s, 'root@tiho.example')).h
  const made = (await s.call('POST', '/api/admin/lines', line({ org: 'Someone else' }), a)).body as { id: number; org: string; name: object }
  expect(made.org).toBe('Ngo A') // an NGO cannot write for another organisation
  expect(made.name).toEqual({ bs: 'Linija', en: 'Line' })
  expect(((await s.call('GET', '/api/admin/lines', undefined, b)).body as unknown[])).toHaveLength(0)
  expect(((await s.call('GET', '/api/admin/lines', undefined, root)).body as unknown[])).toHaveLength(1)
  expect((await s.call('PUT', `/api/admin/lines/${made.id}`, line(), b)).status).toBe(404)
  expect((await s.call('DELETE', `/api/admin/lines/${made.id}`, undefined, b)).status).toBe(404)
  const upd = await s.call('PUT', `/api/admin/lines/${made.id}`, line({ num: '033 999 888', checked_on: '2026-12-20' }), a)
  expect(upd.body).toMatchObject({ num: '033 999 888', checked_on: '2026-12-20' })
  expect((await s.call('DELETE', `/api/admin/lines/${made.id}`, undefined, a)).status).toBe(204)
  expect(((await s.call('GET', '/api/admin/lines', undefined, root)).body as unknown[])).toHaveLength(0)
})

it('lines are validated', async () => {
  const s = await setup()
  const { h } = await login(s, 'ana@ngo.example')
  for (const bad of [line({ country: 'xx' }), line({ cat: 'xx' }), line({ num: 'call me' }), line({ name: {} }), line({ name: { xx: 'a' } }), line({ checked_on: 'yesterday' }), line({ key: 'a b' })]) {
    expect((await s.call('POST', '/api/admin/lines', bad, h)).status).toBe(400)
  }
  expect((await s.call('POST', '/api/admin/lines', line(), {})).status).toBe(403)
  expect((await s.call('POST', '/api/admin/lines', line(), ORIGIN)).status).toBe(401)
})

it('the public directory lists a country\'s lines without an account', async () => {
  const s = await setup()
  const { h } = await login(s, 'root@tiho.example') // sosFbih is a bundled number: only an admin may write it
  await s.call('POST', '/api/admin/lines', line({ key: 'sosFbih', num: '1265', org: 'Ngo A' }), h)
  await s.call('POST', '/api/admin/lines', line({ country: 'srb', num: '0800 100 600' }), h)
  const r = await s.call('GET', '/api/directory?country=bih')
  expect(r.body).toEqual([{ key: 'sosFbih', num: '1265', cat: 'sos', name: { bs: 'Linija', en: 'Line' }, note: { bs: 'Cijeli dan' }, checked_on: expect.any(String), org: 'Ngo A' }])
  expect((await s.call('GET', '/api/directory?country=zz')).status).toBe(400)
})

it('the audit log is for admins, and records who changed what', async () => {
  const s = await setup()
  const a = (await login(s, 'ana@ngo.example')).h, root = (await login(s, 'root@tiho.example')).h
  const { id } = (await s.call('POST', '/api/admin/lines', line(), a)).body as { id: number }
  await s.call('PUT', `/api/admin/lines/${id}`, line({ checked_on: '2000-01-01' }), a) // never today, or nothing changed
  expect((await s.call('GET', '/api/admin/audit', undefined, a)).status).toBe(403)
  const log = (await s.call('GET', '/api/admin/audit', undefined, root)).body as { user: string; action: string }[]
  expect(log.map((e) => e.action)).toEqual(expect.arrayContaining(['login', 'line.create', 'line.checked']))
  expect(log.find((e) => e.action === 'line.create')!.user).toBe('ana@ngo.example')
})

it('serves the admin pages as static files, and nothing outside the folder', async () => {
  const { mkdtempSync, writeFileSync, mkdirSync } = await import('node:fs')
  const { tmpdir } = await import('node:os')
  const { join } = await import('node:path')
  const dir = mkdtempSync(join(tmpdir(), 'adm-'))
  writeFileSync(join(dir, 'index.html'), '<h1>admin</h1>')
  mkdirSync(join(dir, 'assets'))
  writeFileSync(join(dir, 'assets', 'a.js'), 'x')
  writeFileSync(join(dir, '..', 'secret.txt'), 'nope')
  srv = await boot({ ADMIN_DIR: dir })
  expect((await srv.call('GET', '/admin/')).body?.toString()).toContain('admin')
  expect((await srv.call('GET', '/admin/assets/a.js')).headers.get('content-type')).toBe('text/javascript')
  expect((await srv.call('GET', '/admin/..%2Fsecret.txt')).status).not.toBe(200)
  expect((await srv.call('GET', '/admin/../secret.txt')).body?.toString()).not.toContain('nope')
  expect((await srv.call('GET', '/admin/missing.js')).status).toBe(404)
  expect((await srv.call('GET', '/admin/')).headers.get('content-security-policy')).toContain("default-src 'self'")
})

it('an NGO account cannot add an urgent line, or move or delete an override of a bundled number', async () => {
  const s = await setup()
  const a = (await login(s, 'ana@ngo.example')).h, root = (await login(s, 'root@tiho.example')).h
  expect((await s.call('POST', '/api/admin/lines', line({ cat: 'urgent' }), a)).status).toBe(403)
  for (const over of [{ key: 'sosFbih' }, { key: 'x1', cat: 'urgent' }]) {
    const { id } = (await s.call('POST', '/api/admin/lines', line({ ...over, org: 'Ngo A' }), root)).body as { id: number }
    expect((await s.call('PUT', `/api/admin/lines/${id}`, line({ key: 'mine' }), a)).status).toBe(403)
    expect((await s.call('DELETE', `/api/admin/lines/${id}`, undefined, a)).status).toBe(403)
    expect((await s.call('DELETE', `/api/admin/lines/${id}`, undefined, root)).status).toBe(204)
  }
})

it('an NGO account cannot replace a bundled number or take another organisation\'s key; only an admin changes bundled ones', async () => {
  const s = await setup()
  const a = (await login(s, 'ana@ngo.example')).h, b = (await login(s, 'bojan@ngo2.example')).h, root = (await login(s, 'root@tiho.example')).h
  for (const key of ['police', 'sosFbih', 'cgSos']) expect((await s.call('POST', '/api/admin/lines', line({ key }), a)).status).toBe(403)
  const own = (await s.call('POST', '/api/admin/lines', line({ key: 'anaLine' }), a)).body as { id: number }
  expect((await s.call('POST', '/api/admin/lines', line({ key: 'anaLine' }), b)).status).toBe(403) // Ngo A's key
  expect((await s.call('PUT', `/api/admin/lines/${own.id}`, line({ key: 'police' }), a)).status).toBe(403) // not by an edit either
  expect((await s.call('POST', '/api/admin/lines', line({ key: 'police', org: 'Tiho' }), root)).status).toBe(200)
  expect((await s.call('POST', '/api/admin/lines', line({ key: 'anaLine', org: 'Tiho' }), root)).status).toBe(403) // one owner per key
})
