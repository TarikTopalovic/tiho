// Sudoku generator. Seeded (same seed, same puzzle on every visit and in every test) and plain functions, so the
// page and the unit tests use the very same code. A cell is 0 (empty) or 1 to 9; a grid is 81 cells, row by row.
import { rng } from './puzzle'

export type Level = 1 | 2 | 3
/** givens to leave in the puzzle, by level: lako, srednje, teško */
export const GIVENS: Record<Level, number> = { 1: 38, 2: 31, 3: 26 }

const peers: number[][] = Array.from({ length: 81 }, (_, i) => {
  const r = Math.floor(i / 9), c = i % 9, b = Math.floor(r / 3) * 27 + Math.floor(c / 3) * 3, s = new Set<number>()
  for (let k = 0; k < 9; k++) { s.add(r * 9 + k); s.add(k * 9 + c); s.add(b + Math.floor(k / 3) * 9 + (k % 3)) }
  s.delete(i)
  return [...s]
})
export const peersOf = (i: number) => peers[i]

/** Counts the solutions of a grid, up to `limit`. `order` (digits 1 to 9, shuffled) makes the first solution random.
 *  `out` receives the first solution found. Picks the emptiest cell first, so a 26-given puzzle takes milliseconds. */
function search(g: number[], limit: number, order: number[], out?: number[]): number {
  let best = -1, bestMask = 0, bestN = 10
  for (let i = 0; i < 81; i++) {
    if (g[i]) continue
    let used = 0
    for (const p of peers[i]) if (g[p]) used |= 1 << g[p]
    const mask = ~used & 0x3fe, n = popcount(mask)
    if (n < bestN) { best = i; bestMask = mask; bestN = n; if (n <= 1) break }
  }
  if (best < 0) { if (out && !out.length) out.push(...g); return 1 }
  let found = 0
  for (const d of order) {
    if (!(bestMask & (1 << d))) continue
    g[best] = d
    found += search(g, limit - found, order, out)
    g[best] = 0
    if (found >= limit) break
  }
  return found
}
const popcount = (m: number) => { let n = 0; for (; m; m &= m - 1) n++; return n }
const DIGITS = [1, 2, 3, 4, 5, 6, 7, 8, 9]

/** How many solutions the puzzle has, counted up to `limit` (2 is enough to tell "exactly one"). */
export const solveCount = (puzzle: number[], limit = 2) => search(puzzle.slice(), limit, DIGITS)

export function generate(seed: number, level: Level): { puzzle: number[]; solution: number[] } {
  const rand = rng(seed)
  const shuffle = <T,>(a: T[]) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
  const solution: number[] = []
  search(Array(81).fill(0), 1, shuffle(DIGITS.slice()), solution)
  const puzzle = solution.slice()
  let givens = 81
  for (const i of shuffle(Array.from({ length: 81 }, (_, k) => k))) {
    if (givens <= GIVENS[level]) break
    const d = puzzle[i]
    puzzle[i] = 0
    if (solveCount(puzzle) === 1) givens--
    else puzzle[i] = d
  }
  return { puzzle, solution }
}
