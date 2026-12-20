// The screens of the guided help: a first question (danger now or not), then topics that each end in a next step.
// Nothing a person taps or ticks here is stored anywhere; only the diary keeps data, encrypted.
import { useEffect, useState, type ReactNode } from 'react'
import { api, hasApi } from './api'
import { LINES, line, mergeLines, type Line, type Remote } from './directory'
import type { Cat, Country, Lang, Region, Screen, Text } from './i18n'
import { I } from './icons'

export type Topic = Exclude<Screen, 'home' | 'menu'>
type P = { t: Text; go: (s: Screen) => void }

/** Tap-to-call rows: number first, so it can be read at a glance. */
export function Lines({ t, lines, big }: { t: Text; lines: Line[]; big?: boolean }) {
  return (
    <ul className={big ? 'lines big' : 'lines'}>
      {lines.map((l) => {
        const [name, note] = l.text ?? t.dir[l.key]
        return (
          <li key={l.key + l.num}>
            <a className="line" href={`tel:${l.num.replace(/\s/g, '')}`}>
              <span className="line-num" dir="ltr">{l.num}</span>
              <span className="line-text"><b>{name}</b>{note && <span>{note}</span>}</span>
              <I n="phone" />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
const pick = (...keys: string[]) => keys.map(line)

const Bullets = ({ items }: { items: string[] }) => <ul className="bullets">{items.map((x) => <li key={x}>{x}</li>)}</ul>

function Card({ title, children, tone }: { title?: string; children: ReactNode; tone?: 'warn' }) {
  return <section className={tone ? `card ${tone}` : 'card'}>{title && <h2>{title}</h2>}{children}</section>
}

/** A topic row: title, one line of what is inside, and a chevron. */
export function TopicRow({ t, s, go }: P & { s: Topic }) {
  return (
    <button type="button" className="item" onClick={() => go(s)}>
      <span className="item-text"><b>{t.items[s][0]}</b><span>{t.items[s][1]}</span></span>
      <I n="chevron" flip />
    </button>
  )
}

function Next({ t, go, to }: P & { to: Topic[] }) {
  return (
    <nav className="next" aria-label={t.ui.next}>
      <h2>{t.ui.next}</h2>
      <ul className="items">{to.map((s) => <li key={s}><TopicRow t={t} s={s} go={go} /></li>)}</ul>
    </nav>
  )
}

/** Checkboxes kept in memory only: the page forgets them on exit. */
function Checklist({ groups, onChange }: { groups: { title: string; items: string[] }[]; onChange?: (n: number) => void }) {
  const [on, setOn] = useState<Set<string>>(() => new Set())
  const flip = (k: string) => setOn((s) => {
    const n = new Set(s)
    if (n.has(k)) n.delete(k)
    else n.add(k)
    onChange?.(n.size)
    return n
  })
  return (
    <>
      {groups.map((g, i) => (
        <fieldset key={g.title} className="card checks">
          <legend>{g.title}</legend>
          {g.items.map((x, j) => (
            <label key={x}>
              <input type="checkbox" checked={on.has(`${i}.${j}`)} onChange={() => flip(`${i}.${j}`)} />
              <span>{x}</span>
            </label>
          ))}
        </fieldset>
      ))}
    </>
  )
}

/** A row of native radio buttons that looks like a segmented control (arrow keys work as usual). */
function Choice<V extends string>({ name, value, options, onChange, label }: { name: string; value?: V; options: [V, string][]; onChange: (v: V) => void; label: string }) {
  return (
    <div className="seg" role="radiogroup" aria-label={label}>
      {options.map(([v, text]) => (
        <label key={v} className={value === v ? 'on' : ''}>
          <input type="radio" name={name} value={v} checked={value === v} onChange={() => onChange(v)} />
          <span>{text}</span>
        </label>
      ))}
    </div>
  )
}

export function Home({ t, go }: P) {
  return (
    <>
      <p className="lead">{t.home.lead}</p>
      <h2 className="q">{t.home.q}</h2>
      <div className="choice">
        <button type="button" className="btn big danger" onClick={() => go('danger')}>{t.home.yes}</button>
        <button type="button" className="btn big" onClick={() => go('menu')}>{t.home.no}</button>
      </div>
      <ul className="items">
        <li><TopicRow t={t} s="contacts" go={go} /></li>
        <li><TopicRow t={t} s="diary" go={go} /></li>
      </ul>
    </>
  )
}

export function Danger({ t, go }: P) {
  return (
    <>
      <p className="lead">{t.danger.lead}</p>
      <Lines t={t} lines={pick('police', 'ambulance', 'sosFbih', 'sosRs')} big />
      <Card><Bullets items={t.danger.tips} /></Card>
      <Next t={t} go={go} to={['leave', 'contacts', 'plan']} />
    </>
  )
}

const GROUPS: [keyof Text['groups'], Topic[]][] = [
  ['understand', ['abuse', 'risk', 'rights']],
  ['plan', ['plan', 'sos', 'leave', 'phone']],
  ['evidence', ['diary']],
  ['talk', ['danger', 'contacts', 'chat', 'ask']],
  ['others', ['others', 'friend']],
]

/** `hide`: the topics that need the server, when there is none or it is not set up for them. */
export function Menu({ t, go, hide }: P & { hide: Set<Topic> }) {
  return (
    <>
      {GROUPS.map(([g, topics]) => (
        <section key={g} className="group">
          <h2>{t.groups[g]}</h2>
          <ul className="items">{topics.filter((s) => !hide.has(s)).map((s) => <li key={s}><TopicRow t={t} s={s} go={go} /></li>)}</ul>
        </section>
      ))}
    </>
  )
}

export function Abuse({ t, go }: P) {
  const [ticked, setTicked] = useState(0)
  return (
    <>
      <p className="lead">{t.abuse.lead}</p>
      <Checklist groups={t.abuse.forms} onChange={setTicked} />
      <p className={ticked ? 'result strong' : 'result'} role="status">{ticked ? t.abuse.any : t.abuse.none}</p>
      <Lines t={t} lines={pick('sosFbih', 'sosRs')} />
      <p className="small">{t.abuse.note}</p>
      <Next t={t} go={go} to={['risk', 'diary', 'rights']} />
    </>
  )
}

export function Risk({ t, go }: P) {
  const [a, setA] = useState<Record<number, 'y' | 'n'>>({})
  const anyYes = Object.values(a).includes('y')
  const done = Object.keys(a).length === t.risk.qs.length
  return (
    <>
      <p className="lead">{t.risk.lead}</p>
      <ol className="qs">
        {t.risk.qs.map((q, i) => (
          <li key={q} className="card q">
            <p id={`risk-${i}`}>{q}</p>
            <Choice name={`risk-${i}`} label={q} value={a[i]} options={[['y', t.risk.yes], ['n', t.risk.no]]} onChange={(v) => setA({ ...a, [i]: v })} />
          </li>
        ))}
      </ol>
      {(anyYes || done) && (
        <div className={anyYes ? 'result alert' : 'result'} role="status">
          <p>{anyYes ? t.risk.any : t.risk.none}</p>
          {anyYes && <Lines t={t} lines={pick('sosFbih', 'sosRs', 'police')} />}
        </div>
      )}
      <p className="small">{t.risk.source}</p>
      <Next t={t} go={go} to={['plan', 'leave', 'danger']} />
    </>
  )
}

const LEGAL: Record<Region, string[]> = {
  fbih: ['vasaPrava', 'legalAidKs', 'fldWomen', 'medicaLegal'],
  rs: ['legalAidRs', 'uzLegal', 'vasaPrava'],
  bd: ['vasaPrava'],
}

export function Rights({ t, go }: P) {
  const [r, setR] = useState<Region>('fbih')
  const reg = t.rights.regions[r]
  return (
    <>
      <p className="lead">{t.rights.lead}</p>
      <Choice name="region" label={t.rights.lead} value={r} onChange={setR}
        options={(['fbih', 'rs', 'bd'] as const).map((k) => [k, t.rights.regions[k].name])} />
      <Card title={reg.name}>
        <Bullets items={reg.points} />
        <p className="small">{reg.law}</p>
      </Card>
      <p className="note">{t.rights.note}</p>
      <Lines t={t} lines={pick(...LEGAL[r])} />
      <Next t={t} go={go} to={['leave', 'diary', 'contacts']} />
    </>
  )
}

export function Plan({ t, go }: P) {
  return (
    <>
      <p className="lead">{t.plan.lead}</p>
      <Checklist groups={t.plan.groups} />
      <p className="small">{t.plan.note}</p>
      <Next t={t} go={go} to={['leave', 'phone', 'diary']} />
    </>
  )
}

export function Leave({ t, go }: P) {
  return (
    <>
      <p className="lead">{t.leave.lead}</p>
      {t.leave.sections.map((s) => <Card key={s.title} title={s.title}><Bullets items={s.items} /></Card>)}
      <Lines t={t} lines={pick('sosFbih', 'sosRs')} big />
      <Card title={t.contacts.cats.houses}>
        <p className="small">{t.contacts.housesNote}</p>
        <Lines t={t} lines={LINES.bih.filter((l) => l.cat === 'houses')} />
      </Card>
      <Next t={t} go={go} to={['rights', 'plan', 'contacts']} />
    </>
  )
}

export function Phone({ t, go }: P) {
  return (
    <>
      <p className="lead">{t.phone.lead}</p>
      <Card title={t.phone.warnTitle} tone="warn"><Bullets items={t.phone.warn} /></Card>
      {t.phone.sections.map((s) => <Card key={s.title} title={s.title}><Bullets items={s.items} /></Card>)}
      <p className="small">{t.phone.source}</p>
      <Next t={t} go={go} to={['plan', 'danger', 'contacts']} />
    </>
  )
}

export function Others({ t, go }: P) {
  return (
    <>
      <p className="lead">{t.others.lead}</p>
      {t.others.sections.map((s) => (
        <Card key={s.title} title={s.title}>
          <Bullets items={s.items} />
          <Lines t={t} lines={pick(...s.lines)} />
        </Card>
      ))}
      <Next t={t} go={go} to={['friend', 'contacts']} />
    </>
  )
}

export function Friend({ t, go }: P) {
  return (
    <>
      <p className="lead">{t.friend.lead}</p>
      <Card title={t.friend.doTitle}><Bullets items={t.friend.do} /></Card>
      <Card title={t.friend.dontTitle} tone="warn"><Bullets items={t.friend.dont} /></Card>
      <Lines t={t} lines={pick('sosFbih', 'sosRs', 'police')} />
      <Next t={t} go={go} to={['abuse', 'contacts']} />
    </>
  )
}

const CATS: Cat[] = ['urgent', 'sos', 'houses', 'legal', 'children', 'lgbti']

export function Contacts({ t, lang, country, setCountry }: { t: Text; lang: Lang; country: Country; setCountry: (c: Country) => void }) {
  // The organisations' own lines from the server (changed in /admin) go over the bundled numbers. Fetched only now, with
  // the help open; without a server, or offline, the bundled numbers stand.
  const [remote, setRemote] = useState<Remote[]>([])
  useEffect(() => {
    if (!hasApi) return
    let live = true
    api<Remote[]>(`/api/directory?country=${country}`).then((r) => { if (live) setRemote(r) }, () => { if (live) setRemote([]) })
    return () => { live = false }
  }, [country])
  const all = mergeLines(LINES[country], remote, lang)
  return (
    <>
      <p className="lead">{t.contacts.lead}</p>
      <label className="field">
        <span>{t.contacts.country}</span>
        <select value={country} onChange={(e) => setCountry(e.target.value as Country)}>
          {(Object.keys(LINES) as Country[]).map((c) => <option key={c} value={c}>{t.contacts.countries[c]}</option>)}
        </select>
      </label>
      <p className="note">{t.contacts.afterCall}</p>
      {CATS.map((c) => {
        const lines = all.filter((l) => l.cat === c)
        if (!lines.length) return null
        return (
          <Card key={c} title={t.contacts.cats[c]}>
            {c === 'houses' && <p className="small">{t.contacts.housesNote}</p>}
            <Lines t={t} lines={lines} big={c === 'urgent'} />
          </Card>
        )
      })}
    </>
  )
}
