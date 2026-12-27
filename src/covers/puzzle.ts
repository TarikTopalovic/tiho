// Word-search ("osmosmjerka") generator. Seeded, so a puzzle looks the same on every visit and in every test, and
// plain functions, so the page and the unit tests use the very same code.
export type Placed = { word: string; r: number; c: number; dr: number; dc: number }
export type Puzzle = { size: number; grid: string[][]; placed: Placed[] }
export type Cell = [number, number]

// the eight directions of an "osmosmjerka"
const DIRS = [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]]
// filler letters: common Bosnian letters repeat, so the grid reads like real text and not like noise
const FILL = [...'AAAAAEEEEIIIIOOOOUUJJKKLLMMNNPPRRSSTTVVZZBCDGHŠČŽĆĐ']

export const letters = (w: string) => [...w.normalize('NFC').toUpperCase()]

/** mulberry32: a tiny seeded random generator. */
export function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Puts every word in the grid (long words first, crossing only where letters agree). Throws when one cannot fit,
 *  so a bad word list fails the unit test instead of silently shipping a puzzle with a missing word. */
export function makePuzzle(words: string[], size: number, seed: number, dirs: number[][] = DIRS): Puzzle {
  const rand = rng(seed)
  const grid: string[][] = Array.from({ length: size }, () => Array(size).fill(''))
  const placed: Placed[] = Array(words.length)
  const order = words.map((_, i) => i).sort((a, b) => letters(words[b]).length - letters(words[a]).length || a - b)
  for (const i of order) {
    const ls = letters(words[i])
    let done = false
    for (let t = 0; t < 600 && !done; t++) {
      const [dr, dc] = dirs[Math.floor(rand() * dirs.length)]
      const r = Math.floor(rand() * size), c = Math.floor(rand() * size)
      const er = r + dr * (ls.length - 1), ec = c + dc * (ls.length - 1)
      if (er < 0 || er >= size || ec < 0 || ec >= size) continue
      if (!ls.every((ch, k) => !grid[r + dr * k][c + dc * k] || grid[r + dr * k][c + dc * k] === ch)) continue
      ls.forEach((ch, k) => { grid[r + dr * k][c + dc * k] = ch })
      placed[i] = { word: words[i], r, c, dr, dc }
      done = true
    }
    if (!done) throw new Error(`word "${words[i]}" does not fit in ${size}x${size} (seed ${seed})`)
  }
  for (const row of grid) row.forEach((x, k) => { if (!x) row[k] = FILL[Math.floor(rand() * FILL.length)] })
  return { size, grid, placed }
}

/** The cells on the straight line from a to b (both included), or null when they are not on one row, column or diagonal. */
export function line([r1, c1]: Cell, [r2, c2]: Cell): Cell[] | null {
  const dr = r2 - r1, dc = c2 - c1
  const n = Math.max(Math.abs(dr), Math.abs(dc))
  if (n === 0 || (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc))) return null
  return Array.from({ length: n + 1 }, (_, k) => [r1 + (dr / n) * k, c1 + (dc / n) * k] as Cell)
}

/** Which word not yet found the marked cells spell (forwards first, then backwards: SIR and RIS), or -1. */
export function wordAt(p: Puzzle, cells: Cell[], found: number[] = []): number {
  const s = cells.map(([r, c]) => p.grid[r][c]).join('')
  const open = (t: string) => p.placed.findIndex(({ word }, k) => !found.includes(k) && letters(word).join('') === t)
  const k = open(s)
  return k >= 0 ? k : open([...s].reverse().join(''))
}

/** Every cell of a placed word, first letter to last. */
export const cellsOf = ({ word, r, c, dr, dc }: Placed): Cell[] => line([r, c], [r + dr * (letters(word).length - 1), c + dc * (letters(word).length - 1)]) ?? [[r, c]]
