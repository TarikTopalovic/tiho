// The team's workspace: sign in, the menu, and the start page. Built apart from the covers and the help
// (vite.admin.config.ts) and served by the server under /admin/. A photograph runs under everything, the menu is frosted
// glass over it and the page is a sheet on top.
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import Chats, { type ChatList } from './Chats'
import Lines, { stale, type Line } from './Lines'
import Reports, { HOW, placeOf, STATUS, titleOf, Urgency, type Report } from './Reports'
import { Log, Settings, Team } from './Team'
import { ago, call, Chart, Empty, Face, Icon, longDate, many, Phases, Tag, when, type IconName, type Me } from './ui'
import './admin.css'

const Brand = () => <p className="brand"><span className="mark"><Icon n="hills" /></span>Prijava</p>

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
        <Brand />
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
const PAGES: { key: Key; icon: IconName; name: string; group?: string; admin?: boolean }[] = [
  { key: 'pregled', icon: 'home', name: 'Pregled' },
  { key: 'prijave', icon: 'inbox', name: 'Prijave', admin: true },
  { key: 'razgovori', icon: 'chat', name: 'Razgovori' },
  { key: 'brojevi', icon: 'phone', name: 'Brojevi', group: 'Pomoć' },
  { key: 'tim', icon: 'team', name: 'Tim', group: 'Tim', admin: true },
  { key: 'dnevnik', icon: 'clock', name: 'Dnevnik rada', group: 'Tim', admin: true },
  { key: 'postavke', icon: 'gear', name: 'Postavke', group: 'Tim' },
]

function ThemeButton() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  useEffect(() => {
    const seen = new MutationObserver(() => setDark(document.documentElement.dataset.theme === 'dark'))
    seen.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => seen.disconnect()
  }, [])
  const flip = () => { const to = dark ? 'light' : 'dark'; localStorage.setItem('theme', to); document.documentElement.dataset.theme = to }
  return <button type="button" className="ghost sq" aria-label={dark ? 'Svijetli izgled' : 'Tamni izgled'} title={dark ? 'Svijetli izgled' : 'Tamni izgled'} onClick={flip}><Icon n={dark ? 'sun' : 'moon'} /></button>
}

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
  const [phase, setPhase] = useState('all')
  const [find, setFind] = useState(false) // the search field of Prijave is to take the focus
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

  const search = useCallback(() => { setMenu(false); setFind(true); location.hash = '/prijave' }, [])
  useEffect(() => {
    if (!admin) return
    const on = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && !document.getElementById('root')!.inert) { e.preventDefault(); search() }
    }
    addEventListener('keydown', on)
    return () => removeEventListener('keydown', on)
  }, [admin, search])

  const fresh = (reports ?? []).filter((r) => r.status === 'new')
  const count: Partial<Record<Key, number>> = { prijave: fresh.length, razgovori: chats.waiting.length }
  const urgent: Partial<Record<Key, boolean>> = { prijave: fresh.some((r) => r.urgency === 'now'), razgovori: true }
  const all = fresh.length + chats.waiting.length
  const hot = !!chats.waiting.length || !!urgent.prijave
  useEffect(() => { document.title = (all ? `(${all}) ` : '') + page.name }, [all, page.name])
  const openReport = useCallback((n?: number) => { location.hash = '/prijave' + (n === undefined ? '' : '/' + n) }, [])

  return (
    <div className="shell">
      <header className="top">
        <Brand />
        {admin && <button type="button" className="ghost sq" aria-label="Traži prijavu" onClick={search}><Icon n="search" /></button>}
        <button type="button" className="ghost" aria-expanded={menu} onClick={() => setMenu(!menu)}><Icon n="menu" />Meni{all ? <span className={'count' + (hot ? ' hot' : '')}>{all}</span> : null}</button>
      </header>
      {menu && <div className="side-back" onClick={() => setMenu(false)} />}
      <nav className={'side' + (menu ? ' open' : '')} aria-label="Stranice">
        <Brand />
        {admin && <button type="button" className="ask" onClick={search}><Icon n="search" />Traži prijavu<kbd>Ctrl K</kbd></button>}
        <div className="links">
          {pages.map((p, i) => (
            <div key={p.key} className="item">
              {p.group && p.group !== pages[i - 1]?.group && <p className="group">{p.group}</p>}
              <a href={'#/' + p.key} aria-current={p.key === page.key ? 'page' : undefined} onClick={() => setMenu(false)}><Icon n={p.icon} />{p.name}{count[p.key] ? <span className={'count' + (urgent[p.key] ? ' hot' : '')} aria-label={`${count[p.key]} čeka`}>{count[p.key]}</span> : null}</a>
            </div>
          ))}
        </div>
        <div className="who">
          <Face name={me.name || me.email} />
          <p><b>{me.name || me.email}</b><span>{me.org}</span></p>
          <ThemeButton />
        </div>
      </nav>
      <main>
        {offline && <p className="offline" role="alert"><Icon n="warn" />Nema veze sa serverom. Nove prijave se ne vide dok se veza ne vrati.</p>}
        {page.key === 'pregled' && <Home me={me} reports={reports} chats={chats} lines={lines} offline={offline} sound={sound} open={openReport} pickPhase={(p) => { setPhase(p); openReport() }} />}
        {page.key === 'prijave' && <Reports me={me} list={reports} reload={loadReports} open={openReport} id={id ? Number(id) : undefined} phase={phase} setPhase={setPhase} find={find} found={() => setFind(false)} />}
        {page.key === 'razgovori' && <Chats list={chats} reload={loadChats} />}
        {page.key === 'brojevi' && <Lines me={me} lines={lines} reload={loadLines} />}
        {page.key === 'tim' && <Team me={me} reports={reports} />}
        {page.key === 'dnevnik' && <Log />}
        {page.key === 'postavke' && <Settings me={me} sound={sound} onSound={(on) => { localStorage.setItem('sound', on ? 'on' : 'off'); setSound(on); if (on) beep() }} onOut={onOut} />}
      </main>
    </div>
  )
}

const RANK = ['now', 'today', 'later']
const order = (a: Report, b: Report) => RANK.indexOf(a.urgency) - RANK.indexOf(b.urgency) || a.created - b.created
const SHOWN = 8 // waiting people before "show all"; urgent ones and chats always show

function Home({ me, reports, chats, lines, offline, sound, open, pickPhase }: { me: Me; reports: Report[] | null; chats: ChatList; lines: Line[]; offline: boolean; sound: boolean; open: (id: number) => void; pickPhase: (p: string) => void }) {
  const admin = me.role === 'admin'
  const [days, setDays] = useState(30)
  const [all, setAll] = useState(false)
  const h = new Date().getHours()
  const list = reports ?? []
  const fresh = list.filter((r) => r.status === 'new').sort(order)
  const mine = list.filter((r) => r.assignee === me.id && r.status !== 'done' && r.status !== 'new').sort(order)
  const old = lines.filter((l) => stale(l)).length
  const unfinished = list.filter((r) => r.status !== 'done').length
  const own = lines.filter((l) => admin || l.org === me.org)

  const report = (r: Report) => (
    <button type="button" key={r.id} className={'row' + (r.urgency === 'now' && r.status === 'new' ? ' hot' : '')} onClick={() => open(r.id)}>
      <Face name={r.name} tone={r.urgency === 'now' && r.status === 'new' ? 'urgent' : ''} />
      <span className="two"><b>{titleOf(r)}</b><small><em className={r.how}>{HOW[r.how][0]}</em>{placeOf(r)}</small></span>
      <span className="end"><Urgency r={r} /><small>{ago(r.created)}</small></span>
    </button>
  )
  // chats first among the urgent: somebody is at the other end now
  const urgentNow = fresh.filter((r) => r.urgency === 'now')
  const waiting = [
    ...urgentNow.map(report),
    ...chats.waiting.map((w) => (
      <a key={w.id} className="row hot" href="#/razgovori">
        <Face icon="chat" tone="urgent" />
        <span className="two"><b>Neko čeka da mu se javite</b><small>Razgovor u pomoći</small></span>
        <span className="end"><Tag c="red">Razgovor</Tag><small>{ago(w.created)}</small></span>
      </a>
    )),
    ...fresh.filter((r) => r.urgency !== 'now').map(report),
  ]
  const must = urgentNow.length + chats.waiting.length
  const shown = all ? waiting : waiting.slice(0, Math.max(SHOWN, must))

  // reports per calendar day, the oldest first
  const midnight = new Date().setHours(0, 0, 0, 0)
  const perDay = Array.from({ length: days }, () => 0)
  for (const r of list) { const back = Math.round((midnight - new Date(r.created).setHours(0, 0, 0, 0)) / 86_400_000); if (back < days) perDay[days - 1 - back]++ }
  const label = (back: number) => { const d = new Date(midnight - back * 86_400_000); return `${d.getDate()}. ${d.getMonth() + 1}.` }

  return (
    <article className="page home">
      <header className="hero">
        <h1>{h < 10 ? 'Dobro jutro' : h < 18 ? 'Dobar dan' : 'Dobro veče'}{me.name ? ', ' + me.name.split(' ')[0] : ''}</h1>
        <p>{longDate()}</p>
      </header>
      <div className="under">
        <div className="cards">
          <section className="card waiting">
            <header className="ch"><h2>Čeka na odgovor</h2>{!!(fresh.length + chats.waiting.length) && <span>{fresh.length + chats.waiting.length}</span>}</header>
            <div className="rows">
              {shown}
              {!waiting.length && <Empty icon="check">Ništa ne čeka.</Empty>}
            </div>
            {waiting.length > shown.length || all ? <button type="button" className="more" onClick={() => setAll(!all)}>{all ? 'Prikaži manje' : `Prikaži sve (${waiting.length})`}</button> : null}
            {!!old && <a className="row chore" href="#/brojevi"><Face icon="phone" tone="none" /><span className="two"><b>Nije provjereno duže od tri mjeseca</b><small>Pozovite ih pa označite da su provjereni</small></span><span className="end"><Tag c="yellow">Brojevi</Tag><small>{old}</small></span></a>}
          </section>
          {admin ? (
            <section className="card figures">
              <header className="ch"><h2>Prijave</h2>
                <div className="seg small" role="group" aria-label="Period">{[7, 30].map((n) => <button type="button" key={n} aria-pressed={days === n} onClick={() => setDays(n)}>{n} dana</button>)}</div>
              </header>
              <div className="nums">
                <p><b>{fresh.length}</b>{many(fresh.length, 'nova', 'nove', 'novih').replace(/^\d+ /, '')}</p>
                <p><b>{unfinished}</b>{many(unfinished, 'otvorena', 'otvorene', 'otvorenih').replace(/^\d+ /, '')}</p>
                <p><b>{perDay.reduce((a, b) => a + b, 0)}</b>u {days} dana</p>
              </div>
              <Chart data={perDay} labels={[label(days - 1), label(Math.floor((days - 1) / 2)), 'danas']} label={`Prijave po danima, zadnjih ${days} dana`} />
              <ul className="states">
                <li className={offline ? 'bad' : ''}><Icon n={offline ? 'warn' : 'check'} />{offline ? 'Nema veze' : 'Server se javlja'}</li>
                <li><Icon n={sound ? 'check' : 'close'} />{sound ? 'Zvuk za hitne' : 'Zvuk isključen'}</li>
                <li><Icon n="check" />{many(list.filter((r) => r.status === 'police').length, 'slučaj', 'slučaja', 'slučajeva')} kod policije</li>
              </ul>
            </section>
          ) : (
            <section className="card figures">
              <header className="ch"><h2>Vaši razgovori</h2><a href="#/razgovori">Svi</a></header>
              <div className="nums">
                <p><b>{chats.mine.length}</b>u toku</p>
                <p><b>{chats.waiting.length}</b>čeka</p>
                <p><b>{own.length}</b>vaših brojeva</p>
              </div>
              <div className="rows">
                {chats.mine.map((m) => <a key={m.id} className="row" href="#/razgovori"><Face icon="chat" /><span className="two"><b>Razgovor u toku</b><small>Zadnja poruka {when(m.last)}</small></span></a>)}
                {!chats.mine.length && <Empty icon="chat">Nemate otvorenih razgovora.</Empty>}
              </div>
            </section>
          )}
        </div>

        {admin && !!reports && <Phases label="Prijave po statusu" items={[...STATUS.map(([k, name]) => [k, name, list.filter((r) => r.status === k).length] as [string, string, number]), ['all', 'Sve', list.length]]} onPick={pickPhase} />}

        {admin ? (
          <div className="flat">
            <section>
              <header className="ch"><h2>Vaše prijave u radu</h2></header>
              <div className="rows">{mine.map(report)}{!mine.length && <Empty icon="inbox">Nijedna prijava nije na vašem imenu.</Empty>}</div>
            </section>
            <section className="guides">
              <header className="ch"><h2>Kad stigne prijava</h2></header>
              <div>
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
              </div>
            </section>
          </div>
        ) : (
          <div className="flat">
            <section>
              <header className="ch"><h2>Vaši brojevi</h2><a href="#/brojevi">Svi</a></header>
              <div className="rows">
                {own.map((l) => <a key={l.id} className="row" href="#/brojevi"><Face icon="phone" tone="none" /><span className="two"><b>{l.name.bs || l.name.en}</b><small>{l.num}</small></span><span className="end"><small className={stale(l) ? 'late' : ''}>{stale(l) ? 'Za provjeru' : 'Provjeren'}</small></span></a>)}
                {!own.length && <Empty icon="phone">Još nemate svojih brojeva.</Empty>}
              </div>
            </section>
            <section className="guides">
              <header className="ch"><h2>Razgovori s osobama</h2></header>
              <div>
                <details open><summary>Kako su zaštićeni</summary><ul>
                  <li>Poruke su šifrirane između vašeg preglednika i osobe. Razgovor se briše 24 sata poslije zadnje poruke.</li>
                  <li>Sigurnosni kod mora biti isti na obje strane.</li>
                </ul></details>
                <details open><summary>Na ovom uređaju</summary><ul>
                  <li>Ključevi razgovora ostaju u ovom pregledniku. Ako obrišete njegove podatke, preuzete razgovore više ne možete otvoriti.</li>
                  <li>Na zajedničkom uređaju se uvijek odjavite. Inače prijava traje 12 sati.</li>
                </ul></details>
              </div>
            </section>
          </div>
        )}
      </div>
    </article>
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
