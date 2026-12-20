// The NGO admin pages: sign in, the phone-number lines of your organisation, the audit log (admins), and the counselor
// chat. Built apart from the cover and the help (vite.admin.config.ts) and served by the server under /admin/.
import { useCallback, useEffect, useRef, useState } from 'react'
import { Channel, newPair, safetyCode, sessionKeys } from '../src/tiho/chatcrypto'
import './admin.css'

type Me = { email: string; name: string; org: string; role: 'admin' | 'ngo' }
type Line = { id: number; country: string; cat: string; key: string; num: string; name: Record<string, string>; note: Record<string, string>; checked_on: string; org: string }
const CATS = ['urgent', 'sos', 'houses', 'legal', 'children', 'lgbti']
const COUNTRIES = ['bih', 'srb', 'hrv', 'cg']
const STALE_DAYS = 90

async function call<T>(method: string, path: string, body?: unknown): Promise<T> {
  const r = await fetch(path, { method, headers: body === undefined ? {} : { 'content-type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) })
  if (!r.ok) throw new Error(String(r.status))
  return (r.status === 204 ? undefined : await r.json()) as T
}
const today = () => new Date().toISOString().slice(0, 10)

function Login({ onIn }: { onIn: (m: Me) => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  async function go(e: React.FormEvent) {
    e.preventDefault()
    setErr('')
    try { onIn(await call<Me>('POST', '/api/admin/login', { email, password })) } catch (x) { setErr((x as Error).message === '429' ? 'Too many attempts. Wait ten minutes.' : 'Wrong e-mail or password.') }
  }
  return (
    <main>
      <form onSubmit={go} aria-label="Sign in">
        <h1>Sign in</h1>
        <label>E-mail<input type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
        <label>Password<input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
        {err && <p className="err" role="alert">{err}</p>}
        <button className="primary">Sign in</button>
      </form>
    </main>
  )
}

const blank = (org: string): Omit<Line, 'id'> => ({ country: 'bih', cat: 'sos', key: '', num: '', name: { bs: '', en: '' }, note: { bs: '', en: '' }, checked_on: today(), org })

function Lines({ me }: { me: Me }) {
  const [lines, setLines] = useState<Line[]>([])
  const [form, setForm] = useState<(Omit<Line, 'id'> & { id?: number }) | null>(null)
  const [err, setErr] = useState('')
  const load = useCallback(() => call<Line[]>('GET', '/api/admin/lines').then(setLines), [])
  useEffect(() => { load() }, [load])

  async function save(e: React.FormEvent) {
    e.preventDefault()
    if (!form) return
    setErr('')
    try {
      await call(form.id ? 'PUT' : 'POST', form.id ? `/api/admin/lines/${form.id}` : '/api/admin/lines', form)
      setForm(null)
      load()
    } catch { setErr('Not saved. Check the number (digits, spaces and +), a name, and the key (letters and digits only).') }
  }
  const checked = (l: Line) => call('PUT', `/api/admin/lines/${l.id}`, { ...l, checked_on: today() }).then(load)
  const del = (l: Line) => confirm(`Delete ${l.num}?`) && call('DELETE', `/api/admin/lines/${l.id}`).then(load)
  const set = (k: 'name' | 'note', lang: string, v: string) => setForm((f) => f && { ...f, [k]: { ...f[k], [lang]: v } })
  const [now] = useState(() => Date.now())
  const stale = (l: Line) => now - Date.parse(l.checked_on) > STALE_DAYS * 86_400_000

  return (
    <>
      <p>These numbers replace the help's bundled numbers for the same key, and are added when the key is new. Keep "checked on" current: re-check each number and press "Checked today".</p>
      <button className="primary" onClick={() => { setForm(blank(me.org)); setErr('') }}>Add a number</button>
      {form && (
        <form onSubmit={save} aria-label="Line">
          <div className="pair">
            <label>Country<select value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })}>{COUNTRIES.map((c) => <option key={c}>{c}</option>)}</select></label>
            <label>Category<select value={form.cat} onChange={(e) => setForm({ ...form, cat: e.target.value })}>{CATS.map((c) => <option key={c}>{c}</option>)}</select></label>
            <label>Number<input value={form.num} onChange={(e) => setForm({ ...form, num: e.target.value })} required /></label>
            <label>Key (to replace a bundled number, e.g. sosFbih)<input value={form.key} onChange={(e) => setForm({ ...form, key: e.target.value })} /></label>
          </div>
          <div className="pair">
            <label>Name (Bosnian)<input value={form.name.bs ?? ''} onChange={(e) => set('name', 'bs', e.target.value)} /></label>
            <label>Name (English)<input value={form.name.en ?? ''} onChange={(e) => set('name', 'en', e.target.value)} /></label>
            <label>Note (Bosnian)<input value={form.note.bs ?? ''} onChange={(e) => set('note', 'bs', e.target.value)} /></label>
            <label>Note (English)<input value={form.note.en ?? ''} onChange={(e) => set('note', 'en', e.target.value)} /></label>
            <label>Checked on<input type="date" value={form.checked_on} onChange={(e) => setForm({ ...form, checked_on: e.target.value })} /></label>
            {me.role === 'admin' && <label>Organisation<input value={form.org} onChange={(e) => setForm({ ...form, org: e.target.value })} /></label>}
          </div>
          {err && <p className="err" role="alert">{err}</p>}
          <div><button className="primary">Save</button> <button type="button" onClick={() => setForm(null)}>Cancel</button></div>
        </form>
      )}
      <table>
        <thead><tr><th>Number</th><th>Name</th><th>Country · category</th><th>Checked</th><th /></tr></thead>
        <tbody>
          {lines.map((l) => (
            <tr key={l.id}>
              <td>{l.num}</td>
              <td>{l.name.bs || l.name.en}<br /><small>{l.org} · {l.key}</small></td>
              <td>{l.country} · {l.cat}</td>
              <td className={stale(l) ? 'old' : ''}>{l.checked_on}</td>
              <td>
                <button onClick={() => checked(l)}>Checked today</button> <button onClick={() => { setForm(l); setErr('') }}>Edit</button> <button onClick={() => del(l)}>Delete</button>
              </td>
            </tr>
          ))}
          {!lines.length && <tr><td colSpan={5}>No numbers yet.</td></tr>}
        </tbody>
      </table>
    </>
  )
}

function Audit() {
  const [rows, setRows] = useState<{ id: number; user: string; action: string; target: string; at: number }[]>([])
  useEffect(() => { call<typeof rows>('GET', '/api/admin/audit').then(setRows) }, [])
  return (
    <table>
      <thead><tr><th>When</th><th>Who</th><th>What</th><th>Target</th></tr></thead>
      <tbody>{rows.map((r) => <tr key={r.id}><td>{new Date(r.at).toLocaleString()}</td><td>{r.user}</td><td>{r.action}</td><td>{r.target}</td></tr>)}</tbody>
    </table>
  )
}

// ---- chat: this browser holds the counselor's private keys (IndexedDB), the server never sees them ----
const keyDb = () => new Promise<IDBDatabase>((ok, fail) => {
  const r = indexedDB.open('tiho-admin', 1)
  r.onupgradeneeded = () => r.result.createObjectStore('keys')
  r.onsuccess = () => ok(r.result)
  r.onerror = () => fail(r.error)
})
const keyGet = async (id: string) => { const d = await keyDb(); return new Promise<{ priv: JsonWebKey; pub: string } | undefined>((ok) => { const r = d.transaction('keys').objectStore('keys').get(id); r.onsuccess = () => ok(r.result) }) }
const keyPut = async (id: string, v: unknown) => { const d = await keyDb(); return new Promise<void>((ok) => { const t = d.transaction('keys', 'readwrite'); t.objectStore('keys').put(v, id); t.oncomplete = () => ok() }) }

type Poll = { claimed: boolean; cpub: string | null; messages: { n: number; from: 'v' | 'c'; iv: string; data: string }[] }

function Conversation({ id, vpub, onClose }: { id: string; vpub: string; onClose: () => void }) {
  const [msgs, setMsgs] = useState<{ n: number; from: string; text: string }[]>([])
  const [code, setCode] = useState('')
  const [text, setText] = useState('')
  const [note, setNote] = useState('')
  const [ready, setReady] = useState(false)
  const [stopped, setStopped] = useState(false) // mirrors `broken` for the screen
  const chan = useRef<Channel | null>(null)
  const last = useRef(0)
  const broken = useRef(false)

  useEffect(() => {
    let live = true
    async function poll() {
      if (broken.current) return
      try {
        if (!chan.current) {
          const k = await keyGet(id)
          if (!k) { setNote('The key for this chat is not in this browser.'); broken.current = true; setStopped(true); return }
          chan.current = new Channel('c', await sessionKeys(k.priv, vpub, id))
          setCode(await safetyCode(vpub, k.pub))
        }
        const r = await call<Poll>('GET', `/api/admin/chats/${id}/messages?after=${last.current}`)
        const add: { n: number; from: string; text: string }[] = []
        for (const x of r.messages) {
          const t = await chan.current.open(x.from, x.iv, x.data)
          if (t === null) { broken.current = true; setStopped(true); setNote('A message did not open: the conversation may have been tampered with. Stop it.'); break }
          add.push({ n: x.n, from: x.from, text: t })
          last.current = x.n
        }
        if (live && add.length) setMsgs((o) => [...o, ...add])
        if (live) setReady(true)
      } catch { if (live) setNote('The chat has ended or was deleted.') }
    }
    poll()
    const t = setInterval(poll, 3000)
    return () => { live = false; clearInterval(t) }
  }, [id, vpub])

  async function send(e: React.FormEvent) {
    e.preventDefault()
    if (!chan.current || !text.trim() || broken.current) return
    const body = text.trim()
    setText('')
    await call('POST', `/api/admin/chats/${id}/messages`, { ...(await chan.current.seal(body)), from: 'c' })
  }
  async function del() { if (confirm('Delete this chat for both sides?')) { await call('DELETE', `/api/admin/chats/${id}`).catch(() => {}); onClose() } }

  return (
    <section>
      <div><button onClick={onClose}>Back</button> <button onClick={del}>Delete chat</button></div>
      <p>Safety code: <code>{code}</code> — if you want to be sure nobody is intercepting this chat, compare this code with the person by phone. It must be the same on their side.</p>
      <ul className="msgs" aria-live="polite">{msgs.map((m) => <li key={m.n} className={m.from === 'c' ? 'me' : ''}>{m.text}</li>)}</ul>
      {note && <p className="err" role="alert">{note}</p>}
      {ready && !stopped && (
        <form onSubmit={send}><label>Message<textarea rows={2} value={text} onChange={(e) => setText(e.target.value)} /></label><button className="primary" disabled={!text.trim()}>Send</button></form>
      )}
    </section>
  )
}

function Chats() {
  const [list, setList] = useState<{ waiting: { id: string; created: number }[]; mine: { id: string; vpub: string; last: number }[] }>({ waiting: [], mine: [] })
  const [open, setOpen] = useState<{ id: string; vpub: string } | null>(null)
  const load = useCallback(() => call<typeof list>('GET', '/api/admin/chats').then(setList).catch(() => {}), [])
  useEffect(() => { load(); const t = setInterval(load, 5000); return () => clearInterval(t) }, [load])

  async function claim(id: string) {
    const pair = await newPair()
    await keyPut(id, { priv: pair.priv, pub: pair.pub }) // stored first: a claim without the key could never be read
    try {
      const r = await call<{ vpub: string }>('PUT', `/api/admin/chats/${id}/claim`, { pub: pair.pub })
      setOpen({ id, vpub: r.vpub })
    } catch { alert('Someone else took this chat.') }
    load()
  }
  if (open) return <Conversation id={open.id} vpub={open.vpub} onClose={() => { setOpen(null); load() }} />
  return (
    <>
      <section>
        <h2>Waiting</h2>
        {list.waiting.map((w) => <div key={w.id}>Waiting since {new Date(w.created).toLocaleTimeString()} <button className="primary" onClick={() => claim(w.id)}>Take this chat</button></div>)}
        {!list.waiting.length && <p>Nobody is waiting.</p>}
      </section>
      <section>
        <h2>Your chats</h2>
        {list.mine.map((m) => <div key={m.id}>Last message {new Date(m.last).toLocaleString()} <button onClick={() => setOpen({ id: m.id, vpub: m.vpub })}>Open</button></div>)}
        {!list.mine.length && <p>No chats yet. A chat is deleted 24 hours after its last message.</p>}
      </section>
    </>
  )
}

export default function App() {
  const [me, setMe] = useState<Me | null | undefined>(undefined)
  const [tab, setTab] = useState<'lines' | 'chats' | 'audit'>('lines')
  useEffect(() => { call<Me>('GET', '/api/admin/me').then(setMe, () => setMe(null)) }, [])
  if (me === undefined) return null
  if (!me) return <Login onIn={setMe} />
  const tabs: ['lines' | 'chats' | 'audit', string][] = [['lines', 'Numbers'], ['chats', 'Chats'], ...(me.role === 'admin' ? [['audit', 'Audit log'] as ['audit', string]] : [])]
  return (
    <main>
      <nav>
        {tabs.map(([k, label]) => <button key={k} aria-current={tab === k ? 'page' : undefined} onClick={() => setTab(k)}>{label}</button>)}
        <span className="grow" />
        <span>{me.name} · {me.org}</span>
        <button onClick={async () => { await call('POST', '/api/admin/logout', {}); setMe(null) }}>Sign out</button>
      </nav>
      {tab === 'lines' && <Lines me={me} />}
      {tab === 'chats' && <Chats />}
      {tab === 'audit' && <Audit />}
    </main>
  )
}

