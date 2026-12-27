// The word search cover, after the big puzzle sites: a puzzle of the day, a timer, drag or tap to mark, hints,
// difficulty, themes with progress, make-your-own, and statistics kept on the device.
import { useEffect, useMemo, useRef, useState } from 'react'
import type { Item } from '.'
import Blocks from './Blocks'
import { cellsOf, letters, line, makePuzzle, wordAt, type Cell, type Puzzle } from './puzzle'
import { plural, useStored } from './ui'
import type { Ctx, View } from './view'
import './wordsearch.css'

type Stats = { best: Record<string, number>; days: string[] }
const NONE: Stats = { best: {}, days: [] }
const EASY = [[0, 1], [1, 0], [1, 1]]
const MONTHS = ['januar', 'februar', 'mart', 'april', 'maj', 'juni', 'juli', 'august', 'septembar', 'oktobar', 'novembar', 'decembar'] // not every browser has Bosnian dates built in
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
const day = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
/** Days in a row, ending today or yesterday, on which at least one puzzle was solved. */
function streak(days: string[]) {
  const have = new Set(days), d = new Date()
  if (!have.has(day(d))) d.setDate(d.getDate() - 1)
  let n = 0
  while (have.has(day(d))) { n++; d.setDate(d.getDate() - 1) }
  return n
}
/** Which puzzle is today's; the first one until the page is running. */
function useDaily(items: Item[]) {
  const [n, set] = useState<{ i: number; date: string }>({ i: 0, date: '' })
  useEffect(() => {
    const now = new Date()
    set({ i: Math.floor((now.getTime() - now.getTimezoneOffset() * 6e4) / 864e5) % items.length, date: `${now.getDate()}. ${MONTHS[now.getMonth()]}` })
  }, [items])
  return { item: items[n.i], date: n.date }
}

/** A puzzle that fits: the easy directions cannot always hold long words, so a few seeds are tried. */
function build(words: string[], size: number, seed: number, easy: boolean): Puzzle {
  if (easy) for (let k = 0; k < 40; k++) { try { return makePuzzle(words, size, seed + k, EASY) } catch { /* next seed */ } }
  return makePuzzle(words, size, seed)
}

export function Game({ id, words, size, seed, next }: { id: string; words: string[]; size: number; seed: number; next?: { href: string; name: string } }) {
  const [easy, setEasy] = useStored('sl-lako', false)
  const g = useMemo(() => build(words, size, seed, easy), [words, size, seed, easy])
  const [found, setFound] = useState<number[]>([])
  const [marked, setMarked] = useState<Record<number, Cell[]>>({}) // where each word was marked: it can also sit elsewhere by chance
  const [start, setStart] = useState<Cell | null>(null) // the first letter, waiting for the last one
  const [drag, setDrag] = useState<{ from: Cell; to: Cell } | null>(null)
  const [cur, setCur] = useState<Cell>([0, 0]) // the one grid cell in the tab order (arrow keys move it)
  const [said, setSaid] = useState('')
  const [hint, setHint] = useState(-1)
  const [began, setBegan] = useState(0)
  const [secs, setSecs] = useState(0)
  const [stats, setStats] = useStored<Stats>('sl-stat', NONE)
  const grid = useRef<HTMLDivElement>(null), dragged = useRef(false)
  const done = found.length === words.length
  const at = (r: number, c: number) => r * g.size + c
  const colour = useMemo(() => {
    const m = new Map<number, number>()
    found.forEach((k) => (marked[k] ?? cellsOf(g.placed[k])).forEach(([r, c]) => m.set(r * g.size + c, k % 6)))
    return m
  }, [found, marked, g])
  const preview = drag ? line(drag.from, drag.to) : null
  const lit = new Set((preview ?? []).map(([r, c]) => at(r, c)))

  function reset() { setFound([]); setMarked({}); setStart(null); setSaid(''); setBegan(0); setSecs(0) }
  useEffect(() => {
    if (!began || done) return
    const t = setInterval(() => setSecs(Math.floor((Date.now() - began) / 1000)), 500)
    return () => clearInterval(t)
  }, [began, done])

  function mark(a: Cell, b: Cell) {
    const cells = line(a, b)
    const k = cells ? wordAt(g, cells, found) : -1
    if (!cells || k < 0) return false
    setMarked((m) => ({ ...m, [k]: cells }))
    const all = [...found, k]
    setFound(all); setStart(null); setSaid(`Pronađeno: ${words[k]}`)
    if (all.length === words.length) {
      const time = Math.max(1, Math.floor((Date.now() - (began || Date.now())) / 1000))
      setSecs(time)
      setStats((s) => ({ best: { ...s.best, [id]: Math.min(time, s.best[id] ?? Infinity) }, days: [...new Set([...s.days, day(new Date())])] }))
    }
    return true
  }
  function pick(r: number, c: number) {
    if (dragged.current) { dragged.current = false; return }
    if (!began) setBegan(Date.now())
    setCur([r, c])
    if (!start) return setStart([r, c])
    if (start[0] === r && start[1] === c) return setStart(null)
    if (!mark(start, [r, c])) setStart([r, c]) // not a word: the tapped letter becomes the new first letter
  }
  const under = (e: React.PointerEvent): Cell | null => {
    const rc = (document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null)?.dataset.rc
    return rc ? (rc.split(',').map(Number) as Cell) : null
  }
  const down = (e: React.PointerEvent) => { dragged.current = false; const c = under(e); if (c) setDrag({ from: c, to: c }) }
  const move = (e: React.PointerEvent) => { if (!drag) return; const c = under(e); if (c && (c[0] !== drag.to[0] || c[1] !== drag.to[1])) setDrag({ from: drag.from, to: c }) }
  function up() {
    if (drag && (drag.from[0] !== drag.to[0] || drag.from[1] !== drag.to[1])) {
      dragged.current = true // the browser may still click the first letter: that click is not a tap
      if (!began) setBegan(Date.now())
      mark(drag.from, drag.to)
      setStart(null)
      setTimeout(() => { dragged.current = false }, 0)
    }
    setDrag(null)
  }
  function key(e: React.KeyboardEvent) {
    const d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key]
    if (e.key === 'Escape') return setStart(null)
    if (!d) return
    e.preventDefault()
    const r = Math.min(g.size - 1, Math.max(0, cur[0] + d[0])), c = Math.min(g.size - 1, Math.max(0, cur[1] + d[1]))
    setCur([r, c])
    grid.current?.querySelector<HTMLElement>(`[data-rc="${r},${c}"]`)?.focus()
  }
  function help() {
    const k = words.findIndex((_, n) => !found.includes(n))
    if (k < 0) return
    if (!began) setBegan(Date.now())
    setHint(at(g.placed[k].r, g.placed[k].c))
    setSaid(`Prvo slovo riječi ${words[k]} je označeno.`)
    setTimeout(() => setHint(-1), 2500)
  }
  async function share() {
    const url = location.href
    try {
      if (navigator.share) await navigator.share({ title: document.title, url })
      else { await navigator.clipboard.writeText(url); setSaid('Link je kopiran.') }
    } catch { /* the sheet was closed */ }
  }

  return (
    <section className="ws-game" aria-label="Igra">
      <div className="ws-bar">
        <span><small>Vrijeme</small><b role="timer">{clock(secs)}</b></span>
        <span><small>Riječi</small><b>{found.length}/{words.length}</b></span>
        <span><small>Najbolje</small><b>{stats.best[id] ? clock(stats.best[id]) : '–'}</b></span>
      </div>
      <p className="cv-byline">Pronađeno {found.length} od {words.length}. Prevuci preko riječi, ili dodirni prvo pa zadnje slovo.</p>
      <div className="cv-play">
        <div className="cv-grid-words" ref={grid} role="group" aria-label="Osmosmjerka" onKeyDown={key} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={() => setDrag(null)}
          style={{ gridTemplateColumns: `repeat(${g.size}, 1fr)` }}>
          {g.grid.flatMap((row, r) => row.map((ch, c) => {
            const k = colour.get(at(r, c)), sel = !!start && start[0] === r && start[1] === c
            return (
              <button key={`${r},${c}`} type="button" data-rc={`${r},${c}`}
                className={`cv-cell${k === undefined ? '' : ` found f${k}`}${sel ? ' sel' : ''}${lit.has(at(r, c)) ? ' lit' : ''}${hint === at(r, c) ? ' hint' : ''}`}
                tabIndex={cur[0] === r && cur[1] === c ? 0 : -1} aria-pressed={sel}
                aria-label={`${ch}, red ${r + 1}, kolona ${c + 1}${k === undefined ? '' : ', dio pronađene riječi'}`} onClick={() => pick(r, c)}>{ch}</button>
            )
          }))}
        </div>
        <div className="ws-side">
          <ul className="cv-words" aria-label="Riječi koje tražiš">
            {words.map((w, k) => <li key={w} className={found.includes(k) ? `done f${k % 6}` : ''}>{found.includes(k) ? <s>{w}<span className="sr-only"> (pronađeno)</span></s> : w}</li>)}
          </ul>
          <div className="ws-tools">
            <button type="button" onClick={help} disabled={done}>Pomoć</button>
            <button type="button" onClick={reset}>Iznova</button>
            <button type="button" onClick={() => print()}>Isprintaj</button>
            <button type="button" onClick={share}>Podijeli</button>
          </div>
          <div className="ws-level" role="group" aria-label="Težina">
            {[[true, 'Lakša mreža'], [false, 'Svih osam smjerova']].map(([v, name]) => <button key={String(v)} type="button" aria-pressed={easy === v} onClick={() => { setEasy(v as boolean); reset() }}>{name}</button>)}
          </div>
        </div>
      </div>
      <p className="sr-only" role="status">{said}</p>
      {done && (
        <div className="cv-notice cv-win" role="status">
          <p>Bravo! Pronašli ste svih {words.length} riječi.</p>
          <p>Vrijeme: {clock(secs)}. Niz: {plural(streak(stats.days), ['dan', 'dana', 'dana'])}.</p>
          <div className="ws-tools">
            <button type="button" className="cv-cta" onClick={reset}>Igraj ponovo</button>
            {next && <a className="cv-cta" href={next.href}>Sljedeća: {next.name}</a>}
          </div>
        </div>
      )}
    </section>
  )
}

/** A card with the corner of the real grid on it, and whether it has been solved here. */
function PuzzleCard({ i, href, best }: { i: Item; href: string; best?: number }) {
  const p = i.puzzle!
  const g = useMemo(() => makePuzzle(p.words, p.size, p.seed), [p])
  return (
    <a className="cv-card" href={href}>
      <span className="ws-mini" aria-hidden="true">{g.grid.slice(0, 4).flatMap((row, r) => row.slice(0, 6).map((ch, c) => <i key={`${r}-${c}`}>{ch}</i>))}</span>
      <span className="cv-card-body">
        <span className="cv-card-name">{i.name}</span>
        <span className="cv-card-meta">{best ? `✓ Riješena za ${clock(best)}` : i.meta}</span>
      </span>
    </a>
  )
}

function Cards({ items, link }: { items: Item[]; link: Ctx['link'] }) {
  const [stats] = useStored<Stats>('sl-stat', NONE)
  return <div className="cv-grid">{items.map((i) => <PuzzleCard key={i.slug} i={i} href={link({ p: 'item', v: i.slug })} best={stats.best[i.slug]} />)}</div>
}

function Daily({ c, link }: Ctx) {
  const { item, date } = useDaily(c.items)
  const g = useMemo(() => makePuzzle(item.puzzle!.words, item.puzzle!.size, item.puzzle!.seed), [item])
  const [stats] = useStored<Stats>('sl-stat', NONE)
  return (
    <section className="ws-daily">
      <span className="ws-preview" aria-hidden="true" style={{ gridTemplateColumns: `repeat(${g.size}, 1fr)` }}>{g.grid.flatMap((row, r) => row.map((ch, c) => <i key={`${r}-${c}`}>{ch}</i>))}</span>
      <div>
        <p className="ws-kicker">Osmosmjerka dana{date && ` · ${date}`}</p>
        <p className="cv-h1">{item.name}</p>
        <p className="cv-lead">{item.desc}</p>
        <a className="cv-cta" href={link({ p: 'item', v: item.slug })}>{stats.best[item.slug] ? 'Igraj ponovo' : 'Igraj'}</a>
        <dl className="ws-nums">
          <div><dt>Niz</dt><dd>{plural(streak(stats.days), ['dan', 'dana', 'dana'])}</dd></div>
          <div><dt>Riješeno</dt><dd>{Object.keys(stats.best).filter((k) => c.items.some((i) => i.slug === k)).length} od {c.items.length}</dd></div>
        </dl>
      </div>
    </section>
  )
}

function Themes({ c, link }: Ctx) {
  const [stats] = useStored<Stats>('sl-stat', NONE)
  return (
    <ul className="ws-themes">
      {c.cats.map((cat) => {
        const list = c.items.filter((i) => i.cat === cat), done = list.filter((i) => stats.best[i.slug]).length
        return (
          <li key={cat}>
            <a href={link({ p: 'cat', v: cat })}>
              <b>{cat}</b>
              <span>{plural(list.length, c.unit)} · riješeno {done}</span>
              <progress max={list.length} value={done} aria-label={`Riješeno u temi ${cat}`} />
            </a>
          </li>
        )
      })}
    </ul>
  )
}

const Nav = ({ route, link }: Ctx) => (
  <>
    {([['dnevna', 'Dnevna'], ['teme', 'Teme'], ['napravi', 'Napravi'], ['statistika', 'Rezultati']] as const).map(([slug, name]) => (
      <a key={slug} href={link({ p: 'info', v: slug })} className={route.p === 'info' && route.v === slug ? 'on' : ''}>{name}</a>
    ))}
    <a href={link({ p: 'about' })} className={route.p === 'about' ? 'on' : ''}>O nama</a>
  </>
)

const Home = (p: Ctx) => {
  const { c, link } = p
  return (
    <>
      <h1 className="sr-only">{c.brand}</h1>
      <Daily {...p} />
      <section className="cv-section"><h2>Teme</h2><Themes {...p} /></section>
      <section className="cv-section"><h2>Najigranije ove sedmice</h2><Cards items={c.items.filter((_, n) => n % 3 === 0).slice(0, 4)} link={link} /></section>
      <section className="ws-make">
        <div><h2>Napravi svoju osmosmjerku</h2><p>Upiši riječi za rođendan, čas ili porodično veče. Mreža se složi sama, igraš je ovdje ili je isprintaš.</p></div>
        <a className="cv-cta" href={link({ p: 'info', v: 'napravi' })}>Napravi svoju</a>
      </section>
      <section className="cv-section"><h2>{c.section}</h2><Cards items={c.items} link={link} /></section>
      <Blocks cover={c.path} blocks={c.home} />
      <section className="cv-about"><h2>{c.about.title}</h2><p>{c.about.text[0]}</p><a href={link({ p: 'about' })}>Pročitaj više</a></section>
    </>
  )
}

const PuzzlePage = ({ i, c, link, crumbs }: Ctx & { i: Item }) => {
  const same = c.items.filter((x) => x.cat === i.cat)
  const after = c.items[(c.items.indexOf(i) + 1) % c.items.length]
  return (
    <article className="cv-section">
      {crumbs([[i.cat, link({ p: 'cat', v: i.cat })], [i.name]])}
      <header className="ws-head"><h1>{i.name}</h1><p className="cv-byline">{i.cat} · {i.meta}</p></header>
      <Game key={i.slug} id={i.slug} words={i.puzzle!.words} size={i.puzzle!.size} seed={i.puzzle!.seed} next={{ href: link({ p: 'item', v: after.slug }), name: after.name }} />
      {i.intro && <p className="cv-prose">{i.intro}</p>}
      <Blocks cover={c.path} blocks={i.blocks} />
      <section className="cv-section"><h2>Još iz teme {i.cat}</h2><Cards items={[...same.filter((x) => x !== i), ...c.items.filter((x) => x.cat !== i.cat)].slice(0, 4)} link={link} /></section>
    </article>
  )
}

const ListPage = ({ title, items, c, link, crumbs, route }: Ctx & { title: string; items: Item[] }) => (
  <section className="cv-section">
    {crumbs([[route.p === 'cat' ? route.v : 'Pretraga']])}
    <div className="cv-title-row"><h1>{title}</h1><span className="cv-count">{plural(items.length, c.unit)}</span></div>
    {route.p === 'cat' && c.catText?.[route.v] && <p className="cv-prose">{c.catText[route.v]}</p>}
    {items.length ? <Cards items={items} link={link} /> : <p className="cv-none">Nema rezultata. Probaj drugu riječ ili pogledaj <a href={link({ p: 'home' })}>sve {c.unit[2]}</a>.</p>}
  </section>
)

/** Words typed by the visitor stay in the page: nothing is sent, saved or put in the address. */
function Maker() {
  const [text, setText] = useState('')
  const [made, setMade] = useState<{ words: string[]; size: number; seed: number } | null>(null)
  const [error, setError] = useState('')
  function make(e: React.FormEvent) {
    e.preventDefault()
    const words = [...new Set(text.normalize('NFC').toUpperCase().split(/[\s,;.!?:()"'„“”]+/).filter((w) => /^[A-ZČĆĐŠŽ]{3,14}$/.test(w)))]
    if (words.length < 3) return setError('Upiši bar tri riječi od 3 do 14 slova, bez brojeva i znakova.')
    const size = Math.min(15, Math.max(10, ...words.map((w) => letters(w).length + 1)))
    const chosen = words.slice(0, 12), seed = Math.floor(Math.random() * 1e9)
    try { makePuzzle(chosen, size, seed) } catch { return setError('Riječi su preduge da stanu zajedno. Skrati koju ili upiši manje riječi.') }
    setError(''); setMade({ words: chosen, size, seed })
  }
  return (
    <>
      <form className="ws-maker" method="dialog" onSubmit={make}>
        <label htmlFor="ws-words">Riječi (od 3 do 12, odvojene razmakom ili u novom redu)</label>
        <textarea id="ws-words" rows={6} value={text} onChange={(e) => setText(e.target.value)} autoComplete="off" spellCheck={false} placeholder={'LEPTIR\nPČELA\nMRAV'} />
        <button type="submit" className="cv-cta">Složi mrežu</button>
        {error && <p className="cv-notice" role="status">{error}</p>}
      </form>
      {made && <Game key={made.seed} id={'vlastita-' + made.seed} words={made.words} size={made.size} seed={made.seed} />}
    </>
  )
}

function Results({ c, link }: Ctx) {
  const [stats, set] = useStored<Stats>('sl-stat', NONE)
  const solved = c.items.filter((i) => stats.best[i.slug])
  return (
    <>
      <dl className="ws-nums wide">
        <div><dt>Riješeno</dt><dd>{solved.length} od {c.items.length}</dd></div>
        <div><dt>Niz</dt><dd>{plural(streak(stats.days), ['dan', 'dana', 'dana'])}</dd></div>
        <div><dt>Ukupno dana</dt><dd>{stats.days.length}</dd></div>
      </dl>
      {solved.length === 0 ? <p className="cv-none">Još nema rezultata. <a href={link({ p: 'info', v: 'dnevna' })}>Odigraj osmosmjerku dana</a>.</p> : (
        <>
          <table className="cv-table">
            <thead><tr><th scope="col">Osmosmjerka</th><th scope="col">Najbolje vrijeme</th></tr></thead>
            <tbody>{solved.map((i) => <tr key={i.slug}><th scope="row"><a className="ws-link" href={link({ p: 'item', v: i.slug })}>{i.name}</a></th><td>{clock(stats.best[i.slug])}</td></tr>)}</tbody>
          </table>
          <button type="button" className="cv-ghost" onClick={() => set(NONE)}>Obriši moje rezultate</button>
        </>
      )}
    </>
  )
}

const DailyPage = (p: Ctx) => {
  const { item, date } = useDaily(p.c.items)
  return (
    <>
      <p className="cv-byline">{date && `${date} · `}{item.name}, {item.cat}</p>
      <Game key={item.slug} id={item.slug} words={item.puzzle!.words} size={item.puzzle!.size} seed={item.puzzle!.seed} />
    </>
  )
}

export const view: View = {
  Nav, Home, Item: PuzzlePage, List: ListPage,
  pages: { dnevna: DailyPage, teme: Themes, napravi: Maker, statistika: Results },
}
