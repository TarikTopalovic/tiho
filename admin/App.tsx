// The team's workspace: sign in, the sidebar, and the start page. Built apart from the covers and the help
// (vite.admin.config.ts) and served by the server under /admin/. Drawn like a Mac app: menu, toolbar, grouped lists.
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import Chats, { type ChatList } from './Chats'
import Lines, { stale, type Line } from './Lines'
import Reports, { STATUS, titleOf, type Report } from './Reports'
import { Log, Settings, Team } from './Team'
import { ago, call, Empty, Icon, Page, Tag, when, type Me } from './ui'
import './admin.css'

function Login({ onIn }: { onIn: (m: Me) => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  async function go(e: React.FormEvent) {
    e.preventDefault()
    setErr('')
    try { onIn(await call<Me>('POST', '/api/admin/login', { email, password })) } catch (x) { setErr((x as Error).message === '429' ? 'Previše pokušaja. Sačekajte deset minuta.' : (x as Error).message === '401' ? 'Pogrešan e-mail ili lozinka.' : 'Server se ne javlja. Pokušajte ponovo.') }
  }
  return (
    <main className="login">
      <form className="fields" onSubmit={go} aria-label="Prijava">
        <span className="mark"><Icon n="hills" /></span>
        <h1>Prijava za tim</h1>
        <label>E-mail<input type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
        <label>Lozinka<input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
        {err && <p className="err" role="alert">{err}</p>}
        <button className="primary">Prijavi se</button>
      </form>
    </main>
  )
}

/** Two short tones, only for an urgent report. The browser plays them once the page has been clicked. */
function beep() {
  try {
    const a = new AudioContext()
    for (const [at, hz] of [[0, 660], [0.22, 880]]) {
      const o = a.createOscillator(), g = a.createGain()
      o.frequency.value = hz; g.gain.value = 0.15
      o.connect(g).connect(a.destination); o.start(a.currentTime + at); o.stop(a.currentTime + at + 0.16)
    }
    setTimeout(() => a.close(), 1000)
  } catch { /* no sound on this device */ }
}

const useHash = () => useSyncExternalStore((f) => { addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, () => location.hash)
type Key = 'pregled' | 'prijave' | 'razgovori' | 'brojevi' | 'tim' | 'dnevnik' | 'postavke'
const PAGES: { key: Key; icon: Parameters<typeof Icon>[0]['n']; name: string; admin?: boolean }[] = [
  { key: 'pregled', icon: 'home', name: 'Pregled' },
  { key: 'prijave', icon: 'inbox', name: 'Prijave', admin: true },
  { key: 'razgovori', icon: 'chat', name: 'Razgovori' },
  { key: 'brojevi', icon: 'phone', name: 'Brojevi' },
  { key: 'tim', icon: 'team', name: 'Tim', admin: true },
  { key: 'dnevnik', icon: 'clock', name: 'Dnevnik rada', admin: true },
  { key: 'postavke', icon: 'gear', name: 'Postavke' },
]

function Workspace({ me, onOut }: { me: Me; onOut: () => void }) {
  const admin = me.role === 'admin'
  const [tab, id] = useHash().replace(/^#\/?/, '').split('/')
  const pages = PAGES.filter((p) => admin || !p.admin)
  const page = pages.find((p) => p.key === tab) ?? pages[0]
  const [menu, setMenu] = useState(false)
  const [reports, setReports] = useState<Report[] | null>(null)
  const [chats, setChats] = useState<ChatList>({ waiting: [], mine: [] })
  const [lines, setLines] = useState<Line[]>([])
  const [offline, setOffline] = useState(false)
  const [sound, setSound] = useState(() => localStorage.getItem('sound') !== 'off')
  const known = useRef<Set<number> | null>(null)

  const loadReports = useCallback(async () => {
    if (!admin) return
    try {
      const list = await call<Report[]>('GET', '/api/admin/reports')
      if (known.current && list.some((r) => r.urgency === 'now' && !known.current!.has(r.id)) && localStorage.getItem('sound') !== 'off') beep()
      known.current = new Set(list.map((r) => r.id))
      setReports(list); setOffline(false)
    } catch { setOffline(true) }
  }, [admin])
  const loadChats = useCallback(() => call<ChatList>('GET', '/api/admin/chats').then(setChats).catch(() => {}), [])
  const loadLines = useCallback(() => call<Line[]>('GET', '/api/admin/lines').then(setLines).catch(() => {}), [])
  // ponytail: asks every five seconds, and every twenty in a tab that is not in front (the free hosting counts requests);
  // server-sent events if the team ever grows past a few open panels.
  useEffect(() => {
    const go = () => { loadReports(); loadChats() }
    go(); loadLines()
    let n = 0
    const t = setInterval(() => { if (!document.hidden || ++n % 4 === 0) go() }, 5000)
    return () => clearInterval(t)
  }, [loadReports, loadChats, loadLines])

  const fresh = (reports ?? []).filter((r) => r.status === 'new')
  const count: Partial<Record<Key, number>> = { prijave: fresh.length, razgovori: chats.waiting.length }
  const all = fresh.length + chats.waiting.length
  useEffect(() => { document.title = (all ? `(${all}) ` : '') + page.name }, [all, page.name])
  const openReport = useCallback((n?: number) => { location.hash = '/prijave' + (n === undefined ? '' : '/' + n) }, [])

  return (
    <div className="shell">
      <header className="top">
        <button type="button" className="ghost" aria-expanded={menu} onClick={() => setMenu(!menu)}><Icon n="menu" />Meni{all ? <span className="count">{all}</span> : null}</button>
        <span>{page.name}</span>
      </header>
      {menu && <div className="side-back" onClick={() => setMenu(false)} />}
      <nav className={'side' + (menu ? ' open' : '')} aria-label="Stranice">
        <p className="brand"><span className="mark"><Icon n="hills" /></span>Prijava</p>
        {pages.map((p) => <a key={p.key} href={'#/' + p.key} aria-current={p.key === page.key ? 'page' : undefined} onClick={() => setMenu(false)}><Icon n={p.icon} />{p.name}{count[p.key] ? <span className="count" aria-label={`${count[p.key]} čeka`}>{count[p.key]}</span> : null}</a>)}
        <p className="who"><span className="avatar" aria-hidden="true">{(me.name || me.email)[0].toUpperCase()}</span><span><b>{me.name || me.email}</b><br /><span className="muted">{me.org}</span></span></p>
      </nav>
      <main>
        {offline && <p className="offline" role="alert"><Icon n="warn" />Nema veze sa serverom. Nove prijave se ne vide dok se veza ne vrati.</p>}
        {page.key === 'pregled' && <Home me={me} fresh={fresh} reports={reports} chats={chats} old={lines.filter((l) => stale(l)).length} open={openReport} />}
        {page.key === 'prijave' && <Reports me={me} list={reports} reload={loadReports} open={openReport} id={id ? Number(id) : undefined} />}
        {page.key === 'razgovori' && <Chats list={chats} reload={loadChats} />}
        {page.key === 'brojevi' && <Lines me={me} lines={lines} reload={loadLines} />}
        {page.key === 'tim' && <Team me={me} />}
        {page.key === 'dnevnik' && <Log />}
        {page.key === 'postavke' && <Settings me={me} sound={sound} onSound={(on) => { localStorage.setItem('sound', on ? 'on' : 'off'); setSound(on); if (on) beep() }} onOut={onOut} />}
      </main>
    </div>
  )
}

function Home({ me, fresh, reports, chats, old, open }: { me: Me; fresh: Report[]; reports: Report[] | null; chats: ChatList; old: number; open: (id: number) => void }) {
  const h = new Date().getHours()
  const mine = (reports ?? []).filter((r) => r.assignee === me.id && r.status !== 'done' && r.status !== 'new')
  const row = (r: Report) => <button type="button" key={r.id} className={'line' + (r.urgency === 'now' && r.status === 'new' ? ' hot' : '')} onClick={() => open(r.id)}>{r.urgency === 'now' ? <Tag c="red">Odmah</Tag> : r.urgency === 'today' ? <Tag c="orange">Danas</Tag> : <Tag c="gray">Nije hitno</Tag>}<span className="grow cut">{titleOf(r)}</span><span className="muted">{ago(r.created)}</span></button>
  const order = (a: Report, b: Report) => ['now', 'today', 'later'].indexOf(a.urgency) - ['now', 'today', 'later'].indexOf(b.urgency) || a.created - b.created
  return (
    <Page title={`${h < 10 ? 'Dobro jutro' : h < 18 ? 'Dobar dan' : 'Dobro veče'}${me.name ? ', ' + me.name.split(' ')[0] : ''}`}>
      <div className="cols">
        <div className="col wide">
          <section className="box fill">
            <h2>Čeka na odgovor</h2>
            {[...fresh].sort(order).map(row)}
            {chats.waiting.map((w) => <a key={w.id} className="line hot" href="#/razgovori"><Tag c="red">Razgovor</Tag><span className="grow cut">Neko čeka da mu se javite</span><span className="muted">{ago(w.created)}</span></a>)}
            {!!old && <a className="line" href="#/brojevi"><Tag c="yellow">Brojevi</Tag><span className="grow cut">Nije provjereno duže od tri mjeseca</span><span className="muted">{old}</span></a>}
            {!fresh.length && !chats.waiting.length && !old && <Empty>Ništa ne čeka.</Empty>}
          </section>
          {!!mine.length && <section className="box"><h2>Vaše prijave u radu</h2>{mine.sort(order).map(row)}</section>}
          {me.role === 'admin' && !!reports && (
            <section className="box">
              <h2>Prijave po statusu</h2>
              <div className="stats">{STATUS.map(([k, name]) => <a key={k} href="#/prijave"><b>{reports.filter((r) => r.status === k).length}</b>{name}</a>)}</div>
            </section>
          )}
        </div>
        <div className="col">
          {me.role === 'admin' ? (
            <section className="box fill">
              <h2>Kad stigne prijava</h2>
              <details open><summary>Prije nego što se javite osobi</summary><ul>
                <li>Pogledajte „Javljanje”. Ako piše „Samo poruka”, ne zovite: zvuk telefona može je odati.</li>
                <li>U poruci ne spominjite nasilje, policiju ni ovu stranicu. Pišite kao prodavnica ili pretplata, dok osoba sama ne potvrdi da može govoriti.</li>
                <li>Ako piše „Ne javljati se”, radite samo s onim što je napisano.</li>
              </ul></details>
              <details open><summary>Kad treba policija</summary><ul>
                <li>Broj 122 spaja s policijom tamo gdje ste vi. U prijavi je direktan broj policije koja je najbliža osobi.</li>
                <li>Pritisnite „Kopiraj podatke” i pročitajte ih dežurnom: adresa, lokacija, šta se desilo, smije li se zvati.</li>
                <li>Recite dežurnom ako osoba ne želi da se vidi da je zvala.</li>
                <li>Poslije poziva pritisnite „Policija je pozvana”, da drugi iz tima ne zovu isti slučaj.</li>
              </ul></details>
              <details open><summary>Kad je slučaj završen</summary><ul>
                <li>Stavite status „Završena”. Prijava se sama briše poslije 90 dana, zajedno sa slikama.</li>
              </ul></details>
            </section>
          ) : (
            <section className="box fill">
              <h2>Vaši razgovori</h2>
              {chats.mine.map((m) => <a key={m.id} className="line" href="#/razgovori"><Tag c="green">U toku</Tag><span className="grow cut">Zadnja poruka {when(m.last)}</span></a>)}
              {!chats.mine.length && <Empty>Nemate otvorenih razgovora.</Empty>}
            </section>
          )}
        </div>
      </div>
    </Page>
  )
}

export default function App() {
  const [me, setMe] = useState<Me | null | undefined>(undefined)
  useEffect(() => { call<Me>('GET', '/api/admin/me').then(setMe, () => setMe(null)) }, [])
  useEffect(() => { const out = () => setMe(null); addEventListener('signed-out', out); return () => removeEventListener('signed-out', out) }, [])
  if (me === undefined) return null
  if (!me) return <Login onIn={setMe} />
  return <Workspace me={me} onOut={async () => { await call('POST', '/api/admin/logout', {}).catch(() => {}); location.hash = ''; setMe(null) }} />
}
