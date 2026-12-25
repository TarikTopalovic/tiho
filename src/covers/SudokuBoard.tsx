// The sudoku page's playable grid. Like PuzzleGame in Special.tsx: one cell in the tab order, arrow keys move,
// digits write. The state lives in memory only; leaving the page forgets it.
import { useMemo, useRef, useState } from 'react'
import { generate, peersOf } from './sudokuGen'

export default function SudokuBoard({ level, seed }: { level: 1 | 2 | 3; seed: number }) {
  const { puzzle, solution } = useMemo(() => generate(seed, level), [level, seed])
  const [vals, setVals] = useState<number[]>(puzzle)
  const [cur, setCur] = useState(0) // the one cell in the tab order
  const [wrong, setWrong] = useState<number[]>([]) // what the last "Provjeri" found; cleared by the next change
  const [said, setSaid] = useState('')
  const grid = useRef<HTMLDivElement>(null)

  const clash = useMemo(() => new Set(vals.flatMap((v, i) => (v && peersOf(i).some((p) => vals[p] === v) ? [i] : []))), [vals])
  const empty = vals.filter((v) => !v).length
  const solved = empty === 0 && clash.size === 0

  function write(d: number) {
    if (puzzle[cur]) return
    setVals(vals.map((v, i) => (i === cur ? d : v)))
    setWrong([]); setSaid('')
  }
  function move(i: number) {
    setCur(i)
    grid.current?.querySelector<HTMLElement>(`[data-i="${i}"]`)?.focus()
  }
  function key(e: React.KeyboardEvent) {
    const d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key]
    if (d) {
      e.preventDefault()
      const r = Math.min(8, Math.max(0, Math.floor(cur / 9) + d[0])), c = Math.min(8, Math.max(0, (cur % 9) + d[1]))
      return move(r * 9 + c)
    }
    if (/^[1-9]$/.test(e.key)) write(Number(e.key))
    else if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') write(0)
  }
  function check() {
    const bad = vals.flatMap((v, i) => (v && v !== solution[i] ? [i] : []))
    setWrong(bad)
    setSaid(bad.length ? `Netačnih polja: ${bad.length}.` : empty ? `Dosad je sve tačno. Ostalo je praznih polja: ${empty}.` : '')
  }

  return (
    <section className="cv-block sdk">
      <h2>Igra</h2>
      <p className="cv-byline">Dodirni polje, pa broj. Zadani brojevi se ne mijenjaju. Na računaru koristi strelice i tipke 1 do 9.</p>
      <div className="sdk-grid" ref={grid} role="group" aria-label="Sudoku" onKeyDown={key}>
        {vals.map((v, i) => {
          const r = Math.floor(i / 9), c = i % 9, given = !!puzzle[i], bad = clash.has(i) || wrong.includes(i)
          return (
            <button key={i} type="button" data-i={i} tabIndex={cur === i ? 0 : -1} onClick={() => setCur(i)}
              className={`sdk-cell${given ? ' given' : ''}${bad ? ' bad' : ''}${cur === i ? ' sel' : ''}${c % 3 === 2 && c < 8 ? ' rb' : ''}${r % 3 === 2 && r < 8 ? ' bb' : ''}`}
              aria-label={`red ${r + 1}, kolona ${c + 1}, ${v ? `${given ? 'zadano ' : ''}${v}` : 'prazno'}${clash.has(i) ? ', ponavlja se u redu, koloni ili kvadratu' : ''}`}>{v || ''}</button>
          )
        })}
      </div>
      <div className="sdk-pad" role="group" aria-label="Brojevi">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => <button key={d} type="button" className="sdk-key" onClick={() => write(d)}>{d}</button>)}
        <button type="button" className="sdk-key sdk-erase" onClick={() => write(0)}>Obriši</button>
      </div>
      <div className="sdk-actions">
        <button type="button" className="cv-cta" onClick={check}>Provjeri</button>
        <button type="button" className="cv-cta sdk-ghost" onClick={() => { setVals(puzzle); setWrong([]); setSaid(''); move(0) }}>Počni ispočetka</button>
      </div>
      <p className="cv-notice" role="status" hidden={!said && !solved}>{solved ? 'Bravo! Sudoku je riješen.' : said}</p>
    </section>
  )
}
