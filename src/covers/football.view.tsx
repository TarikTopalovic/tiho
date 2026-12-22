import { useEffect, useState, type FormEvent } from 'react'
import Blocks from './Blocks'
import { allCredits, type Item } from '.'
import { Pic } from './Special'
import { plural, Share, useStored } from './ui'
import type { Ctx, View } from './view'
import { COACHES, EURO, EUROPE, LEAGUE, NL4, PREV, RECENT, REP, SCORERS, SHEETS, SQUAD, STAFF, STANJE, TABLE, WCB, WCH, type Match, type Player, type Row } from './football-data.ts'
import { bodovi, COMMENTS, META, POLL, POPULAR, RUBRIKE } from './football-more.ts'
import './football.css'

// Dates are written out here (toLocaleDateString gives wrong names in some browsers); nothing reads the clock while rendering.
const MONTHS = ['januar', 'februar', 'mart', 'april', 'maj', 'juni', 'juli', 'august', 'septembar', 'oktobar', 'novembar', 'decembar']
const dm = (d: string) => +d.slice(8) + '. ' + +d.slice(5, 7) + '.'
const dmy = (d: string) => dm(d) + ' ' + d.slice(0, 4) + '.'
const iso = (i: Item) => { const [d, m, y] = i.date!.match(/\d+/g)!; return y + '-' + m.padStart(2, '0') + '-' + d.padStart(2, '0') }
const rub = (i: Item) => META[i.slug]?.r ?? i.cat
const stamp = (i: Item) => iso(i) + 'T' + (META[i.slug]?.time ?? '00:00')
const newest = (items: Item[]) => [...items].sort((a, b) => (stamp(a) < stamp(b) ? 1 : -1))
/** Today as '2026-12-22', or '' while the page is drawn at build time: only today's articles show an hour, and a match that has passed is no longer "next". */
function useDay() {
  const [day, set] = useState('')
  useEffect(() => { const d = new Date(); set([d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-')) }, [])
  return day
}
const when = (i: Item, day: string) => (iso(i) === day ? META[i.slug]?.time ?? '' : dm(iso(i)))
const age = (born: string) => { const [y, m, d] = born.split('-').map(Number); return 2026 - y - (m > 12 || (m === 12 && d > 21) ? 1 : 0) } // on the day of STANJE
const short = (t: string) => (t === 'Heart of Midlothian' ? 'Hearts' : t)
const komentara = (n: number) => plural(n, ['komentar', 'komentara', 'komentara'])
const ZONE = ['z1', 'z2', 'z2']

const pic = (i: Item) => (i.img ? <img src={'/img/' + i.img + '.jpg'} alt="" loading="lazy" /> : <Pic i={i} />)

function Tile({ x, i, day }: { x: Ctx; i: Item; day: string }) {
  return (
    <a className="cv-card fb-tile" href={x.link({ p: 'item', v: i.slug })}>
      <span className="cv-card-img">{pic(i)}</span>
      <span className="cv-card-body"><span className="fb-kick">{rub(i)}</span><span className="cv-card-name">{i.name}</span><span className="fb-when">{when(i, day)}</span></span>
    </a>
  )
}

function Feed({ x, items, day, full = false }: { x: Ctx; items: Item[]; day: string; full?: boolean }) {
  return (
    <ol className={'fb-feed' + (full ? ' full' : '')}>
      {items.map((i) => <li key={i.slug}><a href={x.link({ p: 'item', v: i.slug })}><time>{full ? dm(iso(i)) + ' ' + (META[i.slug]?.time ?? '') : when(i, day)}</time><span>{i.name}</span></a></li>)}
    </ol>
  )
}

// ---- tables ----
function Tab({ rows, zones = false }: { rows: Row[]; zones?: boolean }) {
  return (
    <table className="fb-tab">
      <colgroup><col className="n" /><col /><col className="s" /><col className="s" /><col className="s" /><col className="s" /><col className="g" /><col className="b" /></colgroup>
      <thead><tr><th scope="col">#</th><th scope="col">Klub</th><th scope="col">U</th><th scope="col">P</th><th scope="col">N</th><th scope="col">I</th><th scope="col">G</th><th scope="col">B</th></tr></thead>
      <tbody>
        {rows.map((r, n) => (
          <tr key={r[0]} className={zones ? (ZONE[n] ?? (n >= rows.length - 2 ? 'z3' : '')) : ''}>
            <td>{n + 1}</td><th scope="row">{r[0]}</th><td>{r[1] + r[2] + r[3]}</td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td><td>{r[4]}:{r[5]}</td><td><b>{bodovi(r)}</b></td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

const Legend = () => <p className="fb-legend"><span className="z1">Liga prvaka</span><span className="z2">Konferencijska liga</span><span className="z3">Ispadaju</span></p>

function Standings({ x }: { x: Ctx }) {
  return (
    <section className="fb-box">
      <h2>Premijer liga</h2>
      <table className="fb-tab mini">
        <colgroup><col className="n" /><col /><col className="s" /><col className="b" /></colgroup>
        <thead><tr><th scope="col">#</th><th scope="col">Klub</th><th scope="col">U</th><th scope="col">B</th></tr></thead>
        <tbody>{TABLE.map((r, n) => <tr key={r[0]}><td>{n + 1}</td><th scope="row">{r[0]}</th><td>{r[1] + r[2] + r[3]}</td><td><b>{bodovi(r)}</b></td></tr>)}</tbody>
      </table>
      <p className="fb-note">Stanje {STANJE}</p>
      <a className="fb-more" href={x.link({ p: 'info', v: 'tabele' })}>Cijela tabela</a>
    </section>
  )
}

function Next({ x }: { x: Ctx }) {
  const day = useDay()
  return (
    <section className="fb-box">
      <h2>Slijedi</h2>
      <ul className="fb-next">
        {REP.filter((m) => !m.score && m.date >= day).slice(0, 4).map((m) => <li key={m.date}><time>{dm(m.date)}</time><span>{m.home} – {m.away}</span><small>{m.comp}</small></li>)}
      </ul>
      <a className="fb-more" href={x.link({ p: 'info', v: 'rezultati' })}>Rezultati i raspored</a>
    </section>
  )
}

function Poll() {
  const [vote, setVote] = useStored<number | null>('fb-anketa', null) // the vote stays on this device
  const total = POLL.seed.reduce((a, b) => a + b, 0) + (vote === null ? 0 : 1)
  return (
    <section className="fb-box fb-poll">
      <h2>Anketa</h2>
      <p className="fb-q">{POLL.q}</p>
      {vote === null ? (
        <div className="fb-opts">{POLL.options.map((o, n) => <button type="button" key={o} onClick={() => setVote(n)}>{o}</button>)}</div>
      ) : (
        <>
          <ul className="fb-res">
            {POLL.options.map((o, n) => { const p = Math.round((100 * (POLL.seed[n] + (vote === n ? 1 : 0))) / total); return <li key={o}><span>{o}{vote === n && ' (vaš glas)'}</span><b>{p}%</b><i style={{ width: p + '%' }} /></li> })}
          </ul>
          <p className="fb-note">{total} glasova <button type="button" className="fb-link" onClick={() => setVote(null)}>Glasaj ponovo</button></p>
        </>
      )}
    </section>
  )
}

function Popular({ x }: { x: Ctx }) {
  return (
    <section className="fb-box">
      <h2>Najčitanije</h2>
      <ol className="fb-pop">{POPULAR.map((s) => x.find(s)).filter((i): i is Item => !!i).map((i) => <li key={i.slug}><a href={x.link({ p: 'item', v: i.slug })}>{i.name}</a></li>)}</ol>
    </section>
  )
}

function Talk({ x }: { x: Ctx }) {
  const top = Object.entries(COMMENTS).sort((a, b) => b[1].length - a[1].length).slice(0, 4).map(([s, k]) => [x.find(s), k.length] as const).filter((t): t is readonly [Item, number] => !!t[0])
  return (
    <section className="fb-box">
      <h2>Najviše komentara</h2>
      <ul className="fb-talk">{top.map(([i, n]) => <li key={i.slug}><a href={x.link({ p: 'item', v: i.slug }) + '#komentari'}>{i.name}</a><small>{komentara(n)}</small></li>)}</ul>
    </section>
  )
}

// ---- strip under the header ----
function Cell({ x, m }: { x: Ctx; m: Match }) {
  return (
    <a href={x.link({ p: 'info', v: 'rezultati' })}>
      <small>{m.comp.replace('Konferencijska liga', 'Konf. liga').replace(', baraž', '')} · {dm(m.date)}</small>
      <b>{short(m.home)} {m.score ?? '–'} {short(m.away)}</b>
    </a>
  )
}

function Under(x: Ctx) {
  const day = useDay()
  const played = [...REP, ...EUROPE].filter((m) => m.score).sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 3)
  const next = REP.filter((m) => !m.score && m.date >= day).slice(0, 3)
  return <nav className="fb-score" aria-label="Rezultati i raspored">{played.map((m) => <Cell key={m.date + m.home} x={x} m={m} />)}{next.map((m) => <Cell key={m.date + m.home} x={x} m={m} />)}</nav>
}

function Nav({ link, route, find }: Ctx) {
  const item = route.p === 'item' ? find(route.v) : undefined
  const on = (r: string) => (route.p === 'cat' && route.v === r) || (!!item && rub(item) === r)
  const info = (v: string) => route.p === 'info' && route.v === v
  return (
    <>
      <a href={link({ p: 'info', v: 'najnovije' })} className={info('najnovije') ? 'on' : ''}>Najnovije</a>
      {RUBRIKE.map((r) => <a key={r} href={link({ p: 'cat', v: r })} className={on(r) ? 'on' : ''}>{r}</a>)}
      <a href={link({ p: 'info', v: 'tabele' })} className={info('tabele') ? 'on' : ''}>Tabele</a>
    </>
  )
}

// ---- home ----
function Home(x: Ctx) {
  const { c, link, find } = x
  const all = newest(c.items)
  const day = useDay()
  const lead = find(c.heroSlug) ?? all[0]
  const rest = all.filter((i) => i !== lead)
  const second = rest.slice(0, 2)
  const akt = [...rest.slice(2).filter((i) => i.img), ...rest.slice(2).filter((i) => !i.img)].slice(0, 8)
  return (
    <>
      <h1 className="sr-only">{c.title}</h1>
      <div className="fb-home">
        <section className="fb-top" aria-label="Glavna vijest">
          <a className="cv-card fb-lead" href={link({ p: 'item', v: lead.slug })}>
            <span className="cv-card-img">{pic(lead)}</span>
            <span className="cv-card-body"><span className="fb-kick">{rub(lead)}</span><span className="cv-card-name">{lead.name}</span><span className="fb-dek">{lead.desc}</span></span>
          </a>
          <div className="fb-two">{second.map((i) => <Tile key={i.slug} x={x} i={i} day={day} />)}</div>
        </section>
        <section className="fb-latest" aria-labelledby="fb-h-new">
          <h2 id="fb-h-new">Najnovije</h2>
          <Feed x={x} items={all.slice(0, 20)} day={day} />
          <a className="fb-more" href={link({ p: 'info', v: 'najnovije' })}>Sve vijesti</a>
        </section>
        <section className="fb-akt" aria-labelledby="fb-h-akt">
          <h2 id="fb-h-akt">Aktuelno</h2>
          <div className="fb-tiles">{akt.map((i) => <Tile key={i.slug} x={x} i={i} day={day} />)}</div>
        </section>
        <aside className="fb-side" aria-label="Tabela, anketa i komentari">
          <Standings x={x} /><Next x={x} /><Poll /><Popular x={x} /><Talk x={x} />
        </aside>
      </div>
      {c.list && (
        <section className="cv-section">
          <h2>{c.list.title}</h2>
          <ul className="cv-list">{c.list.rows.map(([a, b]) => <li key={a}><span>{a}</span><b>{b}</b></li>)}</ul>
        </section>
      )}
      <Blocks cover={c.path} blocks={c.home} />
      <section className="cv-about"><h2>{c.about.title}</h2><p>{c.about.text[0]}</p><a href={link({ p: 'about' })}>Pročitaj više</a></section>
    </>
  )
}

// ---- an article ----
function Listen({ text }: { text: string }) {
  const [can, setCan] = useState(false)
  const [on, setOn] = useState(false)
  useEffect(() => { setCan('speechSynthesis' in window); return () => { if ('speechSynthesis' in window) speechSynthesis.cancel() } }, [])
  if (!can) return null // not drawn at build time, nor where the browser cannot read aloud
  const play = () => {
    speechSynthesis.cancel()
    const voice = speechSynthesis.getVoices().find((v) => /^(bs|hr|sr)/i.test(v.lang))
    const parts = text.match(/[^.!?]+[.!?]+\s*|[^.!?]+$/g) ?? [text] // short pieces: long ones are cut off by some browsers
    parts.forEach((p, n) => {
      const u = new SpeechSynthesisUtterance(p)
      u.lang = voice?.lang ?? 'bs-BA'
      if (voice) u.voice = voice
      if (n === parts.length - 1) u.onend = u.onerror = () => setOn(false)
      speechSynthesis.speak(u)
    })
    setOn(true)
  }
  return <button type="button" className="fb-listen" aria-pressed={on} onClick={on ? () => { speechSynthesis.cancel(); setOn(false) } : play}>{on ? 'Zaustavi čitanje' : 'Poslušaj članak'}</button>
}

type Own = { id: number; n: string; t: string; w: string }
const useOwn = (slug: string) => useStored<Own[]>('fb-kom-' + slug, [])

function CommentCount({ slug }: { slug: string }) {
  const [own] = useOwn(slug)
  return <a className="fb-ccount" href="#komentari">{komentara((COMMENTS[slug]?.length ?? 0) + own.length)}</a>
}

function Comments({ slug }: { slug: string }) {
  const [own, setOwn] = useOwn(slug)
  const [liked, setLiked] = useStored<string[]>('fb-lajk', [])
  const [name, setName] = useState('')
  const [text, setText] = useState('')
  const [bad, setBad] = useState(false)
  const seed = (COMMENTS[slug] ?? []).map(([n, t, w, l], k) => ({ id: slug + ':' + k, n, t, w, l, own: 0 }))
  const likes = (id: string, l: number) => l + (liked.includes(id) ? 1 : 0)
  const top = [...seed].sort((a, b) => likes(b.id, b.l) - likes(a.id, a.l))
  const mine = [...own].reverse().map((o) => ({ id: slug + ':o' + o.id, n: o.n, t: o.t, w: o.w, l: 0, own: o.id }))
  const post = (e: FormEvent) => {
    e.preventDefault()
    const t = text.trim()
    if (t.length < 3) return setBad(true)
    const d = new Date()
    const w = d.getDate() + '. ' + (d.getMonth() + 1) + '. ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0')
    setOwn((o) => [...o, { id: d.getTime(), n: name.trim().slice(0, 40) || 'Čitalac', t: t.slice(0, 600), w }].slice(-50)) // ponytail: only the last 50 are kept, a server would hold them all
    setText(''); setBad(false)
  }
  return (
    <section className="fb-comments" id="komentari" aria-labelledby="fb-h-kom">
      <h2 id="fb-h-kom">Komentari ({seed.length + own.length})</h2>
      {seed.length + own.length === 0 && <p className="fb-none">Još nema komentara. Napišite prvi.</p>}
      <ul>
        {[...mine, ...top].map((k) => (
          <li key={k.id}>
            <p className="fb-who"><b>{k.n}</b>{k.own ? <span className="fb-you">Vi</span> : null}<time>{k.w}</time></p>
            <p>{k.t}</p>
            <p className="fb-acts">
              {k.own
                ? <button type="button" onClick={() => setOwn((o) => o.filter((x) => x.id !== k.own))}>Obriši</button>
                : <button type="button" aria-pressed={liked.includes(k.id)} onClick={() => setLiked((l) => (l.includes(k.id) ? l.filter((x) => x !== k.id) : [...l, k.id].slice(-300)))}>Sviđa mi se · {likes(k.id, k.l)}</button>}
            </p>
          </li>
        ))}
      </ul>
      <form method="dialog" onSubmit={post} className="fb-form">
        <label htmlFor="fb-ime">Ime (nije obavezno)</label>
        <input id="fb-ime" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} autoComplete="off" />
        <label htmlFor="fb-kom">Vaš komentar</label>
        <textarea id="fb-kom" value={text} maxLength={600} rows={4} onChange={(e) => { setText(e.target.value); setBad(false) }} />
        {bad && <p className="cv-notice" role="status">Napišite bar nekoliko riječi.</p>}
        <button type="submit" className="cv-cta">Objavi komentar</button>
      </form>
      <p className="fb-rules">Pravila: bez uvreda, reklama i tuđih ličnih podataka. Komentar ostaje samo na ovom uređaju, vidite ga samo vi.</p>
    </section>
  )
}

function Article(x: Ctx & { i: Item }) {
  const { c, i, link, find, crumbs } = x
  const m = META[i.slug] ?? { r: i.cat, over: i.cat, time: '', tags: [], rel: [] }
  const credit = i.img ? allCredits[i.img] : undefined
  const rel = m.rel.map(find).filter((r): r is Item => !!r)
  const secs = i.sections ?? []
  const more = newest(c.items.filter((o) => o !== i && rub(o) === m.r)).slice(0, 4)
  const all = newest(c.items)
  const day = useDay()
  const read = [i.name + '.', i.desc, i.intro, ...secs.flatMap((s) => [s.title + '.', ...s.items])].filter(Boolean).join(' ')
  const box = (r?: Item) => r && <aside className="fb-rel" key={r.slug}><b>Povezano</b><a href={link({ p: 'item', v: r.slug })}>{r.name}</a></aside>
  return (
    <div className="fb-page">
      {crumbs([[m.r, link({ p: 'cat', v: m.r })]])}
      <div className="fb-art">
        <article className="fb-main">
          {i.img ? (
            <figure className={'fb-photo' + (m.tall ? ' tall' : '')}>
              <img className="cv-item-img" src={'/img/' + i.img + '.jpg'} alt={m.cap ?? i.name} />
              <figcaption>{m.cap}{credit && <small>Foto: {credit.author} · {credit.license}</small>}</figcaption>
            </figure>
          ) : <figure className="fb-photo"><span className="cv-item-img cv-item-art"><Pic i={i} size={96} /></span></figure>}
          <p className="fb-over">{m.over}</p>
          <h1>{i.name}</h1>
          <p className="fb-dek">{i.desc}</p>
          <p className="fb-by"><time>{i.date}{m.time && ' u ' + m.time}</time> · <b>{i.by}</b>{i.meta && ' · ' + i.meta}</p>
          <div className="fb-bar"><Listen text={read} /><CommentCount slug={i.slug} /></div>
          {m.tags.length > 0 && <ul className="fb-tags">{m.tags.map((t) => <li key={t}><a href={link({ p: 'search', v: t })}>{t}</a></li>)}</ul>}
          <div className="fb-body">
            {i.intro && <p className="fb-first">{i.intro}</p>}
            {i.facts && <dl className="cv-facts">{i.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
            {secs.map((s, k) => {
              const list = s.items.every((t) => t.length < 60)
              const L = s.ordered ? 'ol' : 'ul'
              return (
                <section key={s.title} className="fb-sec">
                  <h2>{s.title}</h2>
                  {s.ordered || list ? <L className={s.ordered ? 'cv-steps' : 'cv-bullets'}>{s.items.map((t) => <li key={t}>{t}</li>)}</L> : s.items.map((t) => <p key={t}>{t}</p>)}
                  {k < 2 && box(rel[k])}
                </section>
              )
            })}
            {rel.slice(secs.length).map(box)}
            <Blocks cover={c.path} blocks={i.blocks} />
            {i.tip && <aside className="cv-tip"><b>Savjet</b><p>{i.tip}</p></aside>}
            <Share i={i} />
          </div>
          <Comments slug={i.slug} />
          {more.length > 0 && <section className="fb-more-sec"><h2>Više iz rubrike {m.r}</h2>{x.grid(more)}</section>}
        </article>
        <aside className="fb-side art" aria-label="Najnovije i tabela">
          <section className="fb-box"><h2>Najnovije</h2><Feed x={x} items={all.slice(0, 6)} day={day} /></section>
          <Standings x={x} /><Popular x={x} />
        </aside>
      </div>
    </div>
  )
}

// ---- a section or search results ----
function List(x: Ctx & { title: string; items: Item[] }) {
  const { c, title, crumbs, link } = x
  const search = title.startsWith('Rezultati za')
  const items = newest(RUBRIKE.includes(title) ? c.items.filter((i) => rub(i) === title) : x.items)
  const day = useDay()
  const [first, ...rest] = items
  const to = (v: string, t: string) => <a href={link({ p: 'info', v })}>{t}</a>
  return (
    <section className="fb-list">
      {crumbs([[search ? 'Pretraga' : title]])}
      <div className="cv-title-row"><h1>{title}</h1><span className="cv-count">{plural(items.length, c.unit)}</span></div>
      {!search && c.catText?.[title] && <p className="cv-prose">{c.catText[title]}</p>}
      {title === 'Reprezentacija' && <p className="fb-links">{to('reprezentacija', 'Spisak reprezentacije')}{to('rezultati', 'Rezultati i raspored')}</p>}
      {title === 'Premijer liga' && <p className="fb-links">{to('tabele', 'Tabele')}{to('rezultati', 'Rezultati jeseni')}</p>}
      {title === 'Evropa' && <p className="fb-links">{to('rezultati', 'Evropske utakmice')}</p>}
      {!first && <p className="cv-none">Nema rezultata. Probaj drugu riječ ili pogledaj <a href={link({ p: 'home' })}>sve članke</a>.</p>}
      {first && !search && (
        <a className={'cv-card fb-lead' + (first.img ? '' : ' plain')} href={link({ p: 'item', v: first.slug })}>
          <span className="cv-card-img">{pic(first)}</span>
          <span className="cv-card-body"><span className="fb-kick">{rub(first)}</span><span className="cv-card-name">{first.name}</span><span className="fb-dek">{first.desc}</span></span>
        </a>
      )}
      {first && <div className="fb-tiles list">{(search ? items : rest).map((i) => <Tile key={i.slug} x={x} i={i} day={day} />)}</div>}
    </section>
  )
}

// ---- pages ----
function Najnovije(x: Ctx) {
  const all = newest(x.c.items)
  const day = useDay()
  const months = [...new Set(all.map((i) => iso(i).slice(0, 7)))]
  return (
    <div className="fb-months">
      {months.map((mo) => (
        <section className="fb-sec" key={mo}>
          <h2>{MONTHS[+mo.slice(5) - 1][0].toUpperCase() + MONTHS[+mo.slice(5) - 1].slice(1)} {mo.slice(0, 4)}.</h2>
          <Feed x={x} items={all.filter((i) => iso(i).startsWith(mo))} day={day} full />
        </section>
      ))}
    </div>
  )
}

const Plain = ({ head, rows }: { head: string[]; rows: (string | number)[][] }) => (
  <table className="fb-tab plain">
    <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
    <tbody>{rows.map((r) => <tr key={r.join('|')}>{r.map((v, n) => (n === 0 ? <th scope="row" key={n}>{v}</th> : <td key={n}>{v}</td>))}</tr>)}</tbody>
  </table>
)

function Tabele() {
  return (
    <div className="fb-cols">
      <p className="fb-stanje">Stanje {STANJE} Izvor: Wikipedia.</p>
      <section className="fb-sec"><h2>Premijer liga 2026/27., poslije 18 kola</h2><Tab rows={TABLE} zones /><Legend /></section>
      <section className="fb-sec"><h2>Premijer liga 2025/26., konačna tabela</h2><Tab rows={PREV} zones /></section>
      <section className="fb-sec"><h2>Strijelci 2026/27.</h2><Plain head={['Igrač', 'Klub', 'Golovi']} rows={SCORERS} /></section>
      <section className="fb-sec"><h2>Golmani bez primljenog gola</h2><Plain head={['Golman', 'Klub', 'Utakmica']} rows={SHEETS} /></section>
      <section className="fb-sec"><h2>Liga nacija 2026/27., liga B, grupa 4</h2><Tab rows={NL4} /><p className="fb-note">BiH je druga i igra baraž protiv Danske, 25. i 28. marta 2027.</p></section>
      <section className="fb-sec"><h2>Svjetsko prvenstvo 2026., grupa B</h2><Tab rows={WCB} /></section>
      <section className="fb-sec"><h2>Kvalifikacije za SP 2026., grupa H</h2><Tab rows={WCH} /><p className="fb-note">Austrija je bila prva, BiH druga i išla je u baraž.</p></section>
      <section className="fb-sec">
        <h2>Euro 2028., kvalifikacije, grupa K</h2>
        <p>Italija, BiH, Albanija, Finska i Andora, od marta do novembra 2027. Raspored svih utakmica grupe:</p>
        <details className="fb-fold"><summary>Svih 20 utakmica</summary><Plain head={['Datum', 'Domaćin', 'Gost']} rows={EURO.map(([d, h, g]) => [dmy(d), h, g])} /></details>
      </section>
    </div>
  )
}

const gl = (m: Match) => [m.g1?.length ? m.home + ' ' + m.g1.join(', ') : '', m.g2?.length ? m.away + ' ' + m.g2.join(', ') : ''].filter(Boolean).join(' · ')
function Matches({ ms }: { ms: Match[] }) {
  return (
    <ul className="fb-matches">
      {ms.map((m) => (
        <li key={m.date + m.home}>
          <time>{dmy(m.date)}</time>
          <b>{m.home} – {m.away}{m.score && ' ' + m.score}</b>
          <small>{m.comp}{m.note && ', ' + m.note}{m.venue && ', ' + m.venue}{m.att && ', ' + m.att + ' gledalaca'}</small>
          {gl(m) && <small>{gl(m)}</small>}
        </li>
      ))}
    </ul>
  )
}

function Rezultati() {
  const played = REP.filter((m) => m.score).reverse()
  return (
    <div className="fb-cols">
      <p className="fb-stanje">Stanje {STANJE} Izvor: Wikipedia.</p>
      <section className="fb-sec"><h2>Reprezentacija BiH, odigrano</h2><Matches ms={played} /></section>
      <section className="fb-sec"><h2>Reprezentacija BiH, predstoji</h2><Matches ms={REP.filter((m) => !m.score)} /></section>
      <section className="fb-sec">
        <h2>Klubovi iz BiH u Evropi 2026/27.</h2>
        {['Borac', 'Velež', 'Sarajevo', 'Zrinjski'].map((cl) => {
          const ms = EUROPE.filter((m) => m.home === cl || m.away === cl)
          return <details className="fb-fold" key={cl} open={cl === 'Borac'}><summary>{cl} ({ms.length})</summary><Matches ms={ms} /></details>
        })}
      </section>
      <section className="fb-sec">
        <h2>Premijer liga, jesen 2026., po klubovima</h2>
        {TABLE.map(([cl]) => (
          <details className="fb-fold" key={cl}>
            <summary>{cl}</summary>
            <ul className="fb-league">
              {LEAGUE.filter(([h, a]) => h === cl || a === cl).map(([h, a, s]) => {
                const [p, q] = s.split(':').map(Number)
                const d = h === cl ? p - q : q - p
                return <li key={h + a}><i className={d > 0 ? 'w' : d < 0 ? 'l' : 'd'}>{d > 0 ? 'P' : d < 0 ? 'I' : 'N'}</i><span>{h} – {a}</span><b>{s}</b></li>
              })}
            </ul>
          </details>
        ))}
        <p className="fb-note">P pobjeda, N neriješeno, I poraz, gledano iz ugla kluba čije su utakmice otvorene.</p>
      </section>
    </div>
  )
}

const POS = { GK: 'Golman', DF: 'Odbrana', MF: 'Vezni red', FW: 'Napad' } as Record<string, string>
function Squad({ rows, nums }: { rows: Player[]; nums: boolean }) {
  return (
    <table className="fb-squad">
      <thead><tr>{nums && <th scope="col" className="n">#</th>}<th scope="col" className="l">Igrač</th><th scope="col">Nastupi</th><th scope="col">Golovi</th></tr></thead>
      <tbody>
        {rows.map((p) => (
          <tr key={p[2]}>
            {nums && <td className="n">{p[1] || '–'}</td>}
            <th scope="row"><b>{p[2]}</b>{p[8] ? <span className="fb-cap" title="Kapiten">K</span> : null}<small>{(nums ? '' : POS[p[0]] + ' · ') + p[6] + ' · ' + age(p[3]) + ' god.'}</small></th>
            <td>{p[4]}</td><td>{p[5]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function Spisak() {
  return (
    <div className="fb-cols">
      <dl className="cv-facts fb-wide">
        <div><dt>Selektor</dt><dd>Sergej Barbarez</dd></div>
        <div><dt>Kapiten</dt><dd>Sead Kolašinac</dd></div>
        <div><dt>Spisak</dt><dd>novembar 2026., {SQUAD.length} igrača</dd></div>
        <div><dt>Stanje</dt><dd>{STANJE}</dd></div>
      </dl>
      {Object.entries(POS).map(([k, t]) => <section className="fb-sec" key={k}><h2>{t}</h2><Squad rows={SQUAD.filter((p) => p[0] === k)} nums /></section>)}
      <section className="fb-sec"><h2>Nedavno pozivani</h2><p>Igrači koji su bili na spiskovima ove godine, ali ne i u posljednjem pozivu.</p><Squad rows={RECENT} nums={false} /></section>
      <section className="fb-sec">
        <h2>Stručni štab</h2>
        <dl className="cv-rows">{STAFF.map(([r, n]) => <div key={r}><dt>{r}</dt><dd>{n.join(', ')}</dd></div>)}</dl>
      </section>
      <section className="fb-sec"><h2>Selektori od 1995.</h2><Plain head={['Selektor', 'Period', 'U', 'P', 'N', 'I']} rows={[...COACHES].reverse().map(([n, a, b, p, w, d, l]) => [n, a + '–' + b, p, w, d, l])} /></section>
    </div>
  )
}

export const view: View = {
  Nav, Under, Home, Item: Article, List,
  pages: { najnovije: Najnovije, tabele: Tabele, rezultati: Rezultati, reprezentacija: Spisak },
}
