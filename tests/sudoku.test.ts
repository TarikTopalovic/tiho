import { describe, expect, it } from 'vitest'
import { GIVENS, generate, solveCount, type Level } from '../src/covers/sudokuGen'
import { sudoku } from '../src/covers/sudoku'

const puzzles = sudoku.items.map((i) => ({ slug: i.slug, ...i.sudoku! }))
const valid = (s: number[]) => {
  const groups: number[][] = []
  for (let k = 0; k < 9; k++) {
    groups.push(Array.from({ length: 9 }, (_, j) => k * 9 + j), Array.from({ length: 9 }, (_, j) => j * 9 + k))
    groups.push(Array.from({ length: 9 }, (_, j) => (Math.floor(k / 3) * 3 + Math.floor(j / 3)) * 9 + (k % 3) * 3 + (j % 3)))
  }
  return s.length === 81 && groups.every((g) => g.map((i) => s[i]).sort().join('') === '123456789')
}

describe('sudoku generator', () => {
  it('has 12 puzzles, four per level', () => {
    expect(puzzles.length).toBe(12)
    for (const l of [1, 2, 3]) expect(puzzles.filter((p) => p.level === l).length).toBe(4)
  })
  it('gives the same puzzle for the same seed', () => {
    expect(generate(7, 2)).toEqual(generate(7, 2))
    expect(generate(7, 2).puzzle).not.toEqual(generate(8, 2).puzzle)
  })
  for (const p of puzzles) {
    it(`${p.slug}: one solution, right number of givens, a valid grid`, () => {
      const t0 = performance.now()
      const g = generate(p.seed, p.level)
      expect(performance.now() - t0).toBeLessThan(200)
      expect(solveCount(g.puzzle)).toBe(1)
      expect(valid(g.solution)).toBe(true)
      g.puzzle.forEach((d, i) => d && expect(d).toBe(g.solution[i]))
      expect(Math.abs(g.puzzle.filter(Boolean).length - GIVENS[p.level as Level])).toBeLessThanOrEqual(3)
    })
  }
})
