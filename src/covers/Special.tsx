// The pages that are more than text: a weather city (live forecast), a word search (playable grid), a horoscope sign
// (this week's text), plus the picture that stands in for a photo on the covers that have none.
import { useEffect, useMemo, useRef, useState } from 'react'
import type { Item } from '.'
import { describe, loadForecasts, type Forecast } from './forecast'
import { WEEKLY } from './horoscope'
import Icon from './Icons'
import { cellsOf, line, makePuzzle, wordAt, type Cell } from './puzzle'
import { isoWeek, weekRange, weeklyPick } from './week'

const deg = (t: number) => `${Math.round(t)}°`.replace('-', '−')

/** null = no forecast (offline, service down), undefined = still loading. */
function useForecasts() {
  const [f, setF] = useState<Forecast[] | null | undefined>()
  const [tries, setTries] = useState(0)
  useEffect(() => {
    let live = true
    loadForecasts().then((r) => { if (live) setF(r) })
    return () => { live = false }
  }, [tries])
  return [f, () => { setF(undefined); setTries((n) => n + 1) }] as const
}

/** The picture of an item that has no photo: its icon, and for a city the current weather. */
export function Pic({ i, size = 56 }: { i: Item; size?: number }) {
  const [f] = useForecasts()
  const now = i.city !== undefined ? f?.[i.city] : undefined
  return (
    <span className="cv-pic">
      <Icon name={now ? describe(now.code)[0] : i.icon ?? 'ball'} size={size} />
      {now && <b className="cv-temp">{deg(now.temp)}</b>}
    </span>
  )
}

const rain = (d: { rain: number }) => `${d.rain.toFixed(1).replace('.', ',')} mm`
const DAYS = ['ned', 'pon', 'uto', 'sri', 'čet', 'pet', 'sub']
function Forecast_({ city }: { city: number }) {
  const [all, retry] = useForecasts()
  if (all === undefined) return <p className="cv-none" role="status">Učitavanje prognoze…</p>
  if (!all) return (
    <div className="cv-notice cv-offline" role="status">
      <p>Prognoza trenutno nije dostupna</p>
      <button type="button" className="cv-cta" onClick={retry}>Pokušaj ponovo</button>
    </div>
  )
  const f = all[city]
  const [icon, text] = describe(f.code)
  return (
    <section className="cv-block">
      <div className="cv-now"><Icon name={icon} size={64} /><b>{deg(f.temp)}</b><span>{text}</span></div>
      <h2>Prognoza za sedam dana</h2>
      <table className="cv-table">
        <thead><tr><th scope="col">Dan</th><th scope="col">Vrijeme</th><th scope="col">Min / maks</th><th scope="col" className="hide-s">Padavine</th><th scope="col" className="hide-s">Vjetar</th></tr></thead>
        <tbody>
          {f.days.map((d, n) => {
            const [y, m, dd] = d.date.split('-').map(Number)
            const [ic, tx] = describe(d.code)
            return (
              <tr key={d.date}>
                <th scope="row">{n === 0 ? 'Danas' : DAYS[new Date(y, m - 1, dd).getDay()]}<span>{dd}. {m}.</span></th>
                <td><span className="cv-wx"><Icon name={ic} size={28} /><span>{tx}</span></span><span className="only-s">{rain(d)} · {Math.round(d.wind)} km/h</span></td>
                <td>{deg(d.min)} / <b>{deg(d.max)}</b></td>
                <td className="hide-s">{rain(d)}</td>
                <td className="hide-s">{Math.round(d.wind)} km/h</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </section>
  )
}

function Weekly({ sign }: { sign: number }) {
  const [now] = useState(() => new Date())
  const w = isoWeek(now)
  const [a, b, c] = weeklyPick(sign, now, WEEKLY.love.length)
  return (
    <section className="cv-block">
      <h2>Horoskop za ovu sedmicu</h2>
      <p className="cv-byline">Sedmica {w.week} · {weekRange(w)}</p>
      <dl className="cv-weekly">
        <div><dt>Ljubav</dt><dd>{WEEKLY.love[a]}</dd></div>
        <div><dt>Posao</dt><dd>{WEEKLY.work[b]}</dd></div>
        <div><dt>Savjet sedmice</dt><dd>{WEEKLY.tip[c]}</dd></div>
      </dl>
    </section>
  )
}

function PuzzleGame({ p }: { p: NonNullable<Item['puzzle']> }) {
  const g = useMemo(() => makePuzzle(p.words, p.size, p.seed), [p])
  const [found, setFound] = useState<number[]>([])
  const [start, setStart] = useState<Cell | null>(null) // the first letter, waiting for the last one
  const [cur, setCur] = useState<Cell>([0, 0]) // the one grid cell in the tab order (arrow keys move it)
  const [said, setSaid] = useState('')
  const grid = useRef<HTMLDivElement>(null)
  const lit = useMemo(() => new Set(found.flatMap((k) => cellsOf(g.placed[k]).map(([r, c]) => r * g.size + c))), [found, g])
  const done = found.length === p.words.length

  function pick(r: number, c: number) {
    setCur([r, c])
    if (!start) return setStart([r, c])
    if (start[0] === r && start[1] === c) return setStart(null)
    const cells = line(start, [r, c])
    const k = cells ? wordAt(g, cells) : -1
    if (k >= 0 && !found.includes(k)) {
      setFound([...found, k]); setStart(null); setSaid(`Pronađeno: ${p.words[k]}`)
    } else setStart([r, c]) // not a word: the tapped letter becomes the new first letter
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

  return (
    <section className="cv-block">
      <h2>Igra</h2>
      <p className="cv-byline">Pronađeno {found.length} od {p.words.length}. Dodirni prvo, pa zadnje slovo riječi.</p>
      <div className="cv-play">
        <div className="cv-grid-words" ref={grid} role="group" aria-label="Osmosmjerka" onKeyDown={key} style={{ gridTemplateColumns: `repeat(${g.size}, 1fr)` }}>
          {g.grid.flatMap((row, r) => row.map((ch, c) => {
            const on = lit.has(r * g.size + c), sel = !!start && start[0] === r && start[1] === c
            return (
              <button key={`${r},${c}`} type="button" data-rc={`${r},${c}`} className={`cv-cell${on ? ' found' : ''}${sel ? ' sel' : ''}`}
                tabIndex={cur[0] === r && cur[1] === c ? 0 : -1} aria-pressed={sel}
                aria-label={`${ch}, red ${r + 1}, kolona ${c + 1}${on ? ', dio pronađene riječi' : ''}`} onClick={() => pick(r, c)}>{ch}</button>
            )
          }))}
        </div>
        <ul className="cv-words" aria-label="Riječi koje tražiš">
          {p.words.map((w, k) => <li key={w} className={found.includes(k) ? 'done' : ''}>{found.includes(k) ? <s>{w}<span className="sr-only"> (pronađeno)</span></s> : w}</li>)}
        </ul>
      </div>
      <p className="sr-only" role="status">{said}</p>
      {done && <div className="cv-notice cv-win" role="status"><p>Bravo! Pronašli ste svih {p.words.length} riječi.</p><button type="button" className="cv-cta" onClick={() => { setFound([]); setStart(null); setSaid('') }}>Igraj ponovo</button></div>}
    </section>
  )
}

/** What a page adds under its text, by kind of item. */
export function ItemExtra({ i }: { i: Item }) {
  if (i.city !== undefined) return <Forecast_ city={i.city} />
  if (i.puzzle) return <PuzzleGame key={i.slug} p={i.puzzle} />
  if (i.sign !== undefined) return <Weekly sign={i.sign} />
  return null
}
