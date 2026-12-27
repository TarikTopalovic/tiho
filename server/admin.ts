// The NGO admin: accounts, sessions, the audit log, the phone-number directory that overrides the help's bundled
// numbers, and the static admin pages (built apart by vite.admin.config.ts). Passwords are scrypt hashes with a salt per
// user; the session id is random and only its SHA-256 is stored. Every state-changing request needs the right Origin.
import { createHash, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { extname, join, normalize, resolve, sep } from 'node:path'
import type { DatabaseSync } from 'node:sqlite'
import { HttpError, every, limit, migrate, route, type Ctx } from './index.ts'
import { LINES } from '../src/tiho/directory.ts'

// The bundled numbers (police, the SOS lines, safe houses...) can be replaced only by an admin: one NGO login, or a stolen
// one, must never change the emergency numbers everybody sees, because the help puts a server line over the bundled
// line with the same key (src/tiho/directory.ts mergeLines). The same holds for adding to the "urgent" list.
const PROTECTED = new Set(Object.values(LINES).flat().map((l) => l.key))
const adminOnly = 'only an admin can change a bundled or urgent number'
/** A key belongs to one organisation, so two organisations' lines never compete for the same place in the help. */
function oneOwner(c: Ctx, key: string, org: string, id = -1) {
  if (c.db.prepare('SELECT 1 FROM lines WHERE key = ? AND org != ? AND id != ?').get(key, org, id)) throw new HttpError(403, 'that key belongs to another organisation')
}

migrate(`
CREATE TABLE users (
  id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE, name TEXT NOT NULL, org TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin', 'ngo')), pw TEXT NOT NULL
);
CREATE TABLE sessions (
  id_hash TEXT PRIMARY KEY, user INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, expires INTEGER NOT NULL
);
CREATE TABLE audit_log (
  id INTEGER PRIMARY KEY, user INTEGER NOT NULL, action TEXT NOT NULL, target TEXT NOT NULL DEFAULT '', at INTEGER NOT NULL
);
CREATE TABLE lines (
  id INTEGER PRIMARY KEY, country TEXT NOT NULL, cat TEXT NOT NULL, key TEXT NOT NULL, num TEXT NOT NULL,
  name TEXT NOT NULL, note TEXT NOT NULL DEFAULT '{}', checked_on TEXT NOT NULL, org TEXT NOT NULL
);`)

export type User = { id: number; email: string; name: string; org: string; role: 'admin' | 'ngo' }
const HOURS = 3_600_000
const sha = (s: string) => createHash('sha256').update(s).digest('hex')

// ---- passwords ----
const hashPw = (pw: string) => { const salt = randomBytes(16); return salt.toString('hex') + ':' + scryptSync(pw, salt, 64).toString('hex') }
function checkPw(pw: string, stored: string) {
  const [salt, hash] = stored.split(':')
  const a = scryptSync(pw, Buffer.from(salt, 'hex'), 64), b = Buffer.from(hash, 'hex')
  return a.length === b.length && timingSafeEqual(a, b)
}
const DUMMY = hashPw('not a real password') // an unknown e-mail costs the same time as a wrong password

export const MIN_PASSWORD = 12
/** Creates an account (the command-line tool and the tests use this). Throws on a weak password or a repeated e-mail. */
export function createUser(db: DatabaseSync, u: { email: string; role: 'admin' | 'ngo'; org: string; name?: string; password: string }) {
  if (u.password.length < MIN_PASSWORD) throw new Error(`the password needs at least ${MIN_PASSWORD} characters`)
  if (!['admin', 'ngo'].includes(u.role)) throw new Error('role is admin or ngo')
  const email = u.email.trim().toLowerCase()
  if (!/^[^@\s]+@[^@\s]+$/.test(email) || !u.org.trim()) throw new Error('a valid e-mail and an organisation are needed')
  db.prepare('INSERT INTO users (email, name, org, role, pw) VALUES (?, ?, ?, ?, ?)').run(email, u.name?.trim() || email.split('@')[0], u.org.trim(), u.role, hashPw(u.password))
}

// ---- requests ----
const publicUrl = () => new URL(process.env.PUBLIC_URL ?? 'http://localhost:8787')
export const isLocal = () => ['localhost', '127.0.0.1'].includes(publicUrl().hostname)
/** A state-changing admin request must come from the admin pages themselves: its Origin has to be PUBLIC_URL. */
export function csrf(c: Ctx) {
  if (c.req.headers.origin !== publicUrl().origin) throw new HttpError(403, 'bad origin')
}
const cookie = (c: Ctx, name: string) => c.req.headers.cookie?.split(/;\s*/).map((x) => x.split('=')).find(([k]) => k === name)?.[1]

/** The signed-in user of this request, or 401. Counselors use the same session for the chat routes under /api/admin. */
export function requireUser(c: Ctx): User {
  const sid = cookie(c, 'sid')
  const u = sid && c.db.prepare('SELECT u.id, u.email, u.name, u.org, u.role FROM sessions s JOIN users u ON u.id = s.user WHERE s.id_hash = ? AND s.expires > ?').get(sha(sid), Date.now())
  if (!u) throw new HttpError(401, 'sign in')
  return u as unknown as User
}
/** Same, for a request that changes something: also checks the origin. */
export function requireUserCsrf(c: Ctx) { csrf(c); return requireUser(c) }

export const audit = (db: DatabaseSync, user: number, action: string, target = '') =>
  db.prepare('INSERT INTO audit_log (user, action, target, at) VALUES (?, ?, ?, ?)').run(user, action, target, Date.now())

const setCookie = (c: Ctx, value: string, maxAge: number) => {
  c.res.setHeader('Set-Cookie', `sid=${value}; HttpOnly; SameSite=Strict; Path=/api/admin; Max-Age=${maxAge}${isLocal() ? '' : '; Secure'}`)
}
const me = (u: User) => ({ id: u.id, email: u.email, name: u.name, org: u.org, role: u.role })

route('POST', '/api/admin/login', async (c) => {
  csrf(c)
  limit('login:' + c.ip, 10, 10 * 60_000)
  const body = await c.json<{ email?: unknown; password?: unknown }>()
  if (typeof body?.email !== 'string' || typeof body.password !== 'string') throw new HttpError(400, 'bad request')
  const email = body.email.trim().toLowerCase(), password = body.password // one form of the e-mail, for the limit and the lookup alike
  limit('login-mail:' + email, 10, 10 * 60_000)
  const row = c.db.prepare('SELECT * FROM users WHERE email = ?').get(email) as (User & { pw: string }) | undefined
  const ok = checkPw(password, row?.pw ?? DUMMY)
  if (!row || !ok) throw new HttpError(401, 'wrong e-mail or password')
  const sid = randomBytes(32).toString('base64url')
  c.db.prepare('INSERT INTO sessions (id_hash, user, expires) VALUES (?, ?, ?)').run(sha(sid), row.id, Date.now() + 12 * HOURS)
  setCookie(c, sid, 12 * 3600)
  audit(c.db, row.id, 'login')
  return me(row)
})

route('POST', '/api/admin/logout', (c) => {
  csrf(c)
  const sid = cookie(c, 'sid')
  if (sid) {
    const u = c.db.prepare('SELECT user FROM sessions WHERE id_hash = ?').get(sha(sid)) as { user: number } | undefined
    c.db.prepare('DELETE FROM sessions WHERE id_hash = ?').run(sha(sid))
    if (u) audit(c.db, u.user, 'logout')
  }
  setCookie(c, '', 0)
})
route('GET', '/api/admin/me', (c) => me(requireUser(c)))

every(10 * 60_000, (db) => {
  db.prepare('DELETE FROM sessions WHERE expires < ?').run(Date.now())
  db.prepare('DELETE FROM audit_log WHERE at < ?').run(Date.now() - 365 * 24 * HOURS)
})

route('GET', '/api/admin/audit', (c) => {
  if (requireUser(c).role !== 'admin') throw new HttpError(403, 'admins only')
  return c.db.prepare('SELECT a.id, u.email AS user, a.action, a.target, a.at FROM audit_log a LEFT JOIN users u ON u.id = a.user ORDER BY a.id DESC LIMIT 200').all()
})

// ---- accounts: only an admin sees and changes them; everyone can change their own password ----
function requireAdmin(c: Ctx, change = false) {
  const u = change ? requireUserCsrf(c) : requireUser(c)
  if (u.role !== 'admin') throw new HttpError(403, 'admins only')
  return u
}
const account = (c: Ctx) => {
  const x = c.db.prepare('SELECT id, email, name, org, role FROM users WHERE id = ?').get(Number(c.params.id)) as unknown as User | undefined
  if (!x) throw new HttpError(404, 'not found')
  return x
}
const text = (v: unknown) => (typeof v === 'string' ? v.trim().slice(0, 80) : '')
const strong = (v: unknown): v is string => typeof v === 'string' && v.length >= MIN_PASSWORD && v.length <= 200

route('GET', '/api/admin/users', (c) => {
  requireAdmin(c)
  return c.db.prepare("SELECT u.id, u.email, u.name, u.org, u.role, (SELECT MAX(at) FROM audit_log a WHERE a.user = u.id AND a.action = 'login') AS seen FROM users u ORDER BY u.role, u.name").all()
})
route('POST', '/api/admin/users', async (c) => {
  const u = requireAdmin(c, true)
  const b = (await c.json<Record<string, unknown>>()) ?? {}
  if (!strong(b.password)) throw new HttpError(400, 'weak password')
  const email = text(b.email).toLowerCase()
  if (c.db.prepare('SELECT 1 FROM users WHERE email = ?').get(email)) throw new HttpError(409, 'that e-mail has an account')
  try { createUser(c.db, { email, name: text(b.name), org: text(b.org), role: b.role as User['role'], password: b.password }) } catch { throw new HttpError(400, 'bad account') }
  audit(c.db, u.id, 'user.create', email)
})
route('PUT', '/api/admin/users/:id', async (c) => {
  const u = requireAdmin(c, true), old = account(c)
  const b = (await c.json<Record<string, unknown>>()) ?? {}
  const next = { name: text(b.name) || old.name, org: text(b.org) || old.org, role: (b.role ?? old.role) as string }
  if (!['admin', 'ngo'].includes(next.role)) throw new HttpError(400, 'bad role')
  if (old.id === u.id && next.role !== 'admin') throw new HttpError(409, 'not your own account') // there is always one admin left
  if (b.password !== undefined && !strong(b.password)) throw new HttpError(400, 'weak password')
  c.db.prepare('UPDATE users SET name = ?, org = ?, role = ? WHERE id = ?').run(next.name, next.org, next.role, old.id)
  if (strong(b.password)) c.db.prepare('UPDATE users SET pw = ? WHERE id = ?').run(hashPw(b.password), old.id)
  if (old.id !== u.id && (b.password !== undefined || next.role !== old.role || next.org !== old.org)) c.db.prepare('DELETE FROM sessions WHERE user = ?').run(old.id) // signed out everywhere
  audit(c.db, u.id, b.password === undefined ? 'user.update' : 'user.password', old.email)
})
route('DELETE', '/api/admin/users/:id', (c) => {
  const u = requireAdmin(c, true), old = account(c)
  if (old.id === u.id) throw new HttpError(409, 'not your own account')
  c.db.prepare('DELETE FROM users WHERE id = ?').run(old.id) // its sessions go with it
  audit(c.db, u.id, 'user.delete', old.email)
})
route('POST', '/api/admin/password', async (c) => {
  const u = requireUserCsrf(c)
  limit('password:' + u.id, 5, 10 * 60_000)
  const b = (await c.json<Record<string, unknown>>()) ?? {}
  const { pw } = c.db.prepare('SELECT pw FROM users WHERE id = ?').get(u.id) as { pw: string }
  if (typeof b.old !== 'string' || !checkPw(b.old, pw)) throw new HttpError(403, 'wrong password')
  if (!strong(b.password)) throw new HttpError(400, 'weak password')
  c.db.prepare('UPDATE users SET pw = ? WHERE id = ?').run(hashPw(b.password), u.id)
  c.db.prepare('DELETE FROM sessions WHERE user = ? AND id_hash != ?').run(u.id, sha(cookie(c, 'sid')!))
  audit(c.db, u.id, 'password')
})

// ---- the directory ----
const COUNTRIES = ['bih', 'srb', 'hrv', 'cg']
const CATS = ['urgent', 'sos', 'houses', 'legal', 'children', 'lgbti']
const LANGS = ['bs', 'en', 'ar', 'fa', 'ur', 'rom']
type Row = { id: number; country: string; cat: string; key: string; num: string; name: string; note: string; checked_on: string; org: string }
const out = (r: Row) => ({ ...r, name: JSON.parse(r.name), note: JSON.parse(r.note) })

/** A name or note per language: {bs: "...", en: "..."}. Empty texts are dropped; names need at least one. */
function texts(v: unknown, max: number, need: boolean) {
  const o: Record<string, string> = {}
  if (v && typeof v === 'object') for (const [k, s] of Object.entries(v)) {
    if (!LANGS.includes(k) || typeof s !== 'string') throw new HttpError(400, 'bad text')
    if (s.trim()) o[k] = s.trim().slice(0, max)
  }
  if (need && !Object.keys(o).length) throw new HttpError(400, 'a name is needed')
  return JSON.stringify(o)
}
function cleanLine(b: Record<string, unknown>, u: User) {
  const { country, cat, key, num, checked_on } = b
  if (typeof country !== 'string' || !COUNTRIES.includes(country) || typeof cat !== 'string' || !CATS.includes(cat)) throw new HttpError(400, 'bad country or category')
  if (typeof num !== 'string' || !/^[0-9+ ]{3,20}$/.test(num)) throw new HttpError(400, 'bad number')
  if (key !== undefined && key !== '' && (typeof key !== 'string' || !/^[A-Za-z0-9_-]{1,40}$/.test(key))) throw new HttpError(400, 'bad key')
  const day = checked_on === undefined ? new Date().toISOString().slice(0, 10) : checked_on
  if (typeof day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(day)) throw new HttpError(400, 'bad date')
  // An NGO account can only write its own organisation's lines; an admin names the organisation.
  const org = u.role === 'admin' && typeof b.org === 'string' && b.org.trim() ? b.org.trim().slice(0, 80) : u.org
  const k = (key as string) || 'n' + randomBytes(4).toString('hex')
  if (u.role !== 'admin' && (PROTECTED.has(k) || cat === 'urgent')) throw new HttpError(403, adminOnly)
  return { country, cat, key: k, num, name: texts(b.name, 100, true), note: texts(b.note, 300, false), checked_on: day, org }
}
const mine = (c: Ctx, u: User, id: string) => {
  const r = c.db.prepare('SELECT * FROM lines WHERE id = ?').get(Number(id)) as Row | undefined
  if (!r || (u.role !== 'admin' && r.org !== u.org)) throw new HttpError(404, 'not found')
  // an admin's override of a bundled number, or an urgent line, is not an organisation's to move or delete
  if (u.role !== 'admin' && (PROTECTED.has(r.key) || r.cat === 'urgent')) throw new HttpError(403, adminOnly)
  return r
}

route('GET', '/api/directory', (c) => {
  const country = c.url.searchParams.get('country') ?? 'bih'
  if (!COUNTRIES.includes(country)) throw new HttpError(400, 'bad country')
  c.res.setHeader('Cache-Control', 'public, max-age=300')
  return (c.db.prepare('SELECT * FROM lines WHERE country = ? ORDER BY id').all(country) as Row[]).map((r) => ({ key: r.key, num: r.num, cat: r.cat, name: JSON.parse(r.name), note: JSON.parse(r.note), checked_on: r.checked_on, org: r.org }))
})

route('GET', '/api/admin/lines', (c) => {
  const u = requireUser(c)
  const rows = u.role === 'admin' ? c.db.prepare('SELECT * FROM lines ORDER BY id').all() : c.db.prepare('SELECT * FROM lines WHERE org = ? ORDER BY id').all(u.org)
  return (rows as Row[]).map(out)
})
route('POST', '/api/admin/lines', async (c) => {
  const u = requireUserCsrf(c)
  const l = cleanLine(await c.json<Record<string, unknown>>(), u)
  oneOwner(c, l.key, l.org)
  const r = c.db.prepare('INSERT INTO lines (country, cat, key, num, name, note, checked_on, org) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').run(l.country, l.cat, l.key, l.num, l.name, l.note, l.checked_on, l.org)
  audit(c.db, u.id, 'line.create', l.key + ' ' + l.num)
  return out(c.db.prepare('SELECT * FROM lines WHERE id = ?').get(r.lastInsertRowid) as unknown as Row)
})
route('PUT', '/api/admin/lines/:id', async (c) => {
  const u = requireUserCsrf(c)
  const old = mine(c, u, c.params.id)
  const l = cleanLine(await c.json<Record<string, unknown>>(), u)
  oneOwner(c, l.key, u.role === 'admin' ? l.org : old.org, old.id)
  c.db.prepare('UPDATE lines SET country = ?, cat = ?, key = ?, num = ?, name = ?, note = ?, checked_on = ?, org = ? WHERE id = ?').run(l.country, l.cat, l.key, l.num, l.name, l.note, l.checked_on, u.role === 'admin' ? l.org : old.org, old.id)
  audit(c.db, u.id, l.checked_on !== old.checked_on && l.num === old.num ? 'line.checked' : 'line.update', l.key + ' ' + l.num)
  return out(c.db.prepare('SELECT * FROM lines WHERE id = ?').get(old.id) as unknown as Row)
})
route('DELETE', '/api/admin/lines/:id', (c) => {
  const u = requireUserCsrf(c)
  const old = mine(c, u, c.params.id)
  c.db.prepare('DELETE FROM lines WHERE id = ?').run(old.id)
  audit(c.db, u.id, 'line.delete', old.key + ' ' + old.num)
})

// ---- the admin pages ----
const TYPES: Record<string, string> = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json' }
route('GET', '/admin/*', (c) => {
  const dir = resolve(process.env.ADMIN_DIR ?? 'dist-admin')
  const file = resolve(join(dir, normalize(c.params.rest || 'index.html')))
  const ok = file.startsWith(dir + sep) && existsSync(file) && statSync(file).isFile()
  if (!ok && c.params.rest && extname(c.params.rest)) throw new HttpError(404)
  const path = ok ? file : join(dir, 'index.html')
  if (!existsSync(path)) throw new HttpError(404, 'admin pages are not built (npm run build:admin)')
  c.res.writeHead(200, {
    'content-type': TYPES[extname(path)] ?? 'application/octet-stream',
    'cache-control': 'no-store',
    'content-security-policy': "default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'",
    'x-frame-options': 'DENY',
  }).end(readFileSync(path))
})
route('GET', '/admin', (c) => { c.res.writeHead(301, { location: '/admin/' }).end() })
