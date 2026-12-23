// Reports: what a person sends from the form behind the door that looks like a newsletter sign-up (src/tiho/SignUp.tsx),
// and the team's work on them (admin/Reports.tsx). Everything the person wrote is sealed with REPORTS_KEY before it is
// stored, so a copy of the database file alone says nothing. Only admin accounts (the team) can read reports, and every
// opening is in the audit log. A finished report is deleted REPORTS_TTL_DAYS after its last change.
// ponytail: the server can read a report while it runs; seal to the team's public keys in the browser if that must end.
import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto'
import { HttpError, every, limit, migrate, route, type Ctx } from './index.ts'
import { audit, isLocal, requireUser, requireUserCsrf, type User } from './admin.ts'
import { dailyCap } from './sos.ts'

migrate(`
CREATE TABLE reports (
  id INTEGER PRIMARY KEY, created INTEGER NOT NULL, updated INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'new',
  urgency TEXT NOT NULL, assignee INTEGER REFERENCES users(id) ON DELETE SET NULL, sealed BLOB NOT NULL
);
CREATE TABLE report_files (
  report INTEGER NOT NULL REFERENCES reports(id) ON DELETE CASCADE, n INTEGER NOT NULL, sealed BLOB NOT NULL, PRIMARY KEY (report, n)
);
CREATE TABLE report_notes (
  id INTEGER PRIMARY KEY, report INTEGER NOT NULL REFERENCES reports(id) ON DELETE CASCADE, user INTEGER, kind TEXT NOT NULL, sealed BLOB NOT NULL, at INTEGER NOT NULL
);`)

export const STATUS = ['new', 'progress', 'police', 'done']
const URGENCY = ['now', 'today', 'later'], HOW = ['message', 'call', 'none']
const MAX_PHOTOS = 3, MAX_PHOTO = 1_500_000

// ---- sealing ----
function key() {
  const k = process.env.REPORTS_KEY
  if (!k && !isLocal()) throw new HttpError(503, 'reports are not set up')
  if (k && k.length < 32) throw new HttpError(503, 'REPORTS_KEY is too short')
  return createHash('sha256').update(k ?? 'only for localhost').digest()
}
function seal(v: Uint8Array | string) {
  const iv = randomBytes(12), c = createCipheriv('aes-256-gcm', key(), iv)
  return Buffer.concat([iv, c.update(typeof v === 'string' ? Buffer.from(v) : v), c.final(), c.getAuthTag()])
}
function open(b: Uint8Array) {
  const d = createDecipheriv('aes-256-gcm', key(), b.subarray(0, 12))
  d.setAuthTag(b.subarray(-16))
  return Buffer.concat([d.update(b.subarray(12, -16)), d.final()])
}

type Said = { text: string; place: string; contact: string; name: string; how: string; lat: number | null; lon: number | null; accuracy: number | null }
let looked = 0 // when a panel last asked for the list: the person is told whether anyone can see the report now

type Row = { id: number; created: number; updated: number; status: string; urgency: string; assignee: number | null; sealed: Uint8Array }

// ---- the person ----
const words = (v: unknown, max: number) => {
  if (v === undefined || v === null) return ''
  if (typeof v !== 'string') throw new HttpError(400, 'bad text')
  return v.trim().slice(0, max)
}
const num = (v: unknown, lo: number, hi: number) => {
  if (v === undefined || v === null) return null
  if (typeof v !== 'number' || !Number.isFinite(v) || v < lo || v > hi) throw new HttpError(400, 'bad position')
  return v
}
// A dull address: it is what the request looks like to someone who reads the network log.
route('POST', '/api/signup', async (c) => {
  limit('signup:' + c.ip, 6, 3_600_000)
  const b = (await c.json<Record<string, unknown>>(7_000_000)) ?? {}
  const said: Said = {
    text: words(b.text, 4000), place: words(b.place, 200), contact: words(b.contact, 120), name: words(b.name, 80),
    how: HOW.includes(b.how as string) ? b.how as string : 'message',
    lat: num(b.lat, -90, 90), lon: num(b.lon, -180, 180), accuracy: num(b.accuracy, 0, 1e7),
  }
  if ((said.lat === null) !== (said.lon === null)) throw new HttpError(400, 'bad position')
  const photos = Array.isArray(b.photos) ? b.photos : []
  if (photos.length > MAX_PHOTOS || photos.some((p) => typeof p !== 'string')) throw new HttpError(400, 'bad photos')
  const files = (photos as string[]).map((p) => Buffer.from(p, 'base64'))
  if (files.some((f) => f.length > MAX_PHOTO || f[0] !== 0xff || f[1] !== 0xd8 || f[2] !== 0xff)) throw new HttpError(400, 'bad photos') // JPEG only
  if (!said.text && !said.place && !said.contact && said.lat === null && !files.length) throw new HttpError(400, 'empty')
  dailyCap('signup', Number(process.env.REPORTS_DAILY_CAP || 500))
  const now = Date.now(), urgency = URGENCY.includes(b.urgency as string) ? b.urgency as string : 'today'
  const id = c.db.prepare('INSERT INTO reports (created, updated, urgency, sealed) VALUES (?, ?, ?, ?)').run(now, now, urgency, seal(JSON.stringify(said))).lastInsertRowid
  files.forEach((f, n) => c.db.prepare('INSERT INTO report_files (report, n, sealed) VALUES (?, ?, ?)').run(id, n, seal(f)))
  return { ok: true, seen: now - looked < 60_000 }
})

// ---- the team ----
function team(c: Ctx, change = false): User {
  const u = change ? requireUserCsrf(c) : requireUser(c)
  if (u.role !== 'admin') throw new HttpError(403, 'the team only')
  return u
}
const find = (c: Ctx) => {
  const r = c.db.prepare('SELECT * FROM reports WHERE id = ?').get(Number(c.params.id)) as Row | undefined
  if (!r) throw new HttpError(404, 'not found')
  return r
}
const said = (r: Row) => JSON.parse(open(r.sealed).toString('utf8')) as Said
const base = (r: Row) => ({ id: r.id, created: r.created, updated: r.updated, status: r.status, urgency: r.urgency, assignee: r.assignee })
const note = (c: Ctx, id: number, user: number, kind: string, text: string) =>
  c.db.prepare('INSERT INTO report_notes (report, user, kind, sealed, at) VALUES (?, ?, ?, ?, ?)').run(id, user, kind, seal(text), Date.now())

/** The list shows the first words of each report; reading one whole is a separate, logged request. */
route('GET', '/api/admin/reports', (c) => {
  team(c)
  looked = Date.now()
  const rows = c.db.prepare('SELECT r.*, (SELECT COUNT(*) FROM report_files f WHERE f.report = r.id) AS photos FROM reports r ORDER BY r.created DESC LIMIT 500').all() as unknown as (Row & { photos: number })[]
  return rows.map((r) => { const s = said(r); return { ...base(r), ...s, text: s.text.length > 90 ? s.text.slice(0, 90) + '…' : s.text, photos: r.photos } })
})
route('GET', '/api/admin/reports/:id', (c) => {
  const u = team(c), r = find(c)
  audit(c.db, u.id, 'report.open', '#' + r.id)
  const notes = c.db.prepare('SELECT n.id, n.kind, n.sealed, n.at, u.name AS user FROM report_notes n LEFT JOIN users u ON u.id = n.user WHERE n.report = ? ORDER BY n.id').all(r.id) as { sealed: Uint8Array }[]
  return {
    ...base(r), ...said(r), photos: (c.db.prepare('SELECT COUNT(*) AS n FROM report_files WHERE report = ?').get(r.id) as { n: number }).n,
    notes: notes.map(({ sealed, ...n }) => ({ ...n, text: open(sealed).toString('utf8') })),
  }
})
route('GET', '/api/admin/reports/:id/photos/:n', (c) => {
  team(c)
  const f = c.db.prepare('SELECT sealed FROM report_files WHERE report = ? AND n = ?').get(find(c).id, Number(c.params.n)) as { sealed: Uint8Array } | undefined
  if (!f) throw new HttpError(404, 'not found')
  c.res.writeHead(200, { 'content-type': 'image/jpeg', 'cache-control': 'no-store' }).end(open(f.sealed))
})
route('PUT', '/api/admin/reports/:id', async (c) => {
  const u = team(c, true), r = find(c)
  const b = (await c.json<Record<string, unknown>>()) ?? {}
  if (b.status !== undefined && !STATUS.includes(b.status as string)) throw new HttpError(400, 'bad status')
  if (b.urgency !== undefined && !URGENCY.includes(b.urgency as string)) throw new HttpError(400, 'bad urgency')
  let who = ''
  if (b.assignee !== undefined && b.assignee !== null) {
    const a = c.db.prepare("SELECT name FROM users WHERE id = ? AND role = 'admin'").get(Number(b.assignee)) as { name: string } | undefined
    if (!a) throw new HttpError(400, 'bad assignee')
    who = a.name
  }
  const next = { status: (b.status ?? r.status) as string, urgency: (b.urgency ?? r.urgency) as string, assignee: b.assignee === undefined ? r.assignee : b.assignee === null ? null : Number(b.assignee) }
  c.db.prepare('UPDATE reports SET status = ?, urgency = ?, assignee = ?, updated = ? WHERE id = ?').run(next.status, next.urgency, next.assignee, Date.now(), r.id)
  if (next.status !== r.status) { note(c, r.id, u.id, 'status', next.status); audit(c.db, u.id, 'report.status', `#${r.id} ${next.status}`) }
  if (next.urgency !== r.urgency) note(c, r.id, u.id, 'urgency', next.urgency)
  if (next.assignee !== r.assignee) note(c, r.id, u.id, 'assignee', who)
  return base(find(c))
})
/** A note by the team ('note'), or the record of a phone call to the police ('call', the text is the number). */
route('POST', '/api/admin/reports/:id/notes', async (c) => {
  const u = team(c, true), r = find(c)
  const b = (await c.json<Record<string, unknown>>()) ?? {}
  const text = words(b.text, 4000)
  if (!text) throw new HttpError(400, 'empty')
  note(c, r.id, u.id, b.kind === 'call' ? 'call' : 'note', text)
  c.db.prepare('UPDATE reports SET updated = ? WHERE id = ?').run(Date.now(), r.id)
  if (b.kind === 'call') audit(c.db, u.id, 'report.call', '#' + r.id)
})
route('DELETE', '/api/admin/reports/:id', (c) => {
  const u = team(c, true), r = find(c)
  c.db.prepare('DELETE FROM reports WHERE id = ?').run(r.id)
  audit(c.db, u.id, 'report.delete', '#' + r.id)
})

every(3_600_000, (db) => {
  db.prepare("DELETE FROM reports WHERE status = 'done' AND updated < ?").run(Date.now() - Number(process.env.REPORTS_TTL_DAYS || 90) * 86_400_000)
})
