import { describe, expect, it } from 'vitest'
import { letters, line, makePuzzle, wordAt, type Cell } from '../src/covers/puzzle'
import { wordsearch } from '../src/covers/wordsearch'

const puzzles = wordsearch.items.map((i) => ({ name: i.name, ...i.puzzle! }))
const BOSNIAN = /^[A-ZČĆŠŽĐ]$/u

describe('makePuzzle', () => {
  it('has puzzles in several categories', () => {
    expect(puzzles.length).toBeGreaterThanOrEqual(9)
    expect(new Set(wordsearch.items.map((i) => i.cat)).size).toBe(3)
  })
  for (const p of puzzles) {
    it(`${p.name}: every word sits in the grid, in a straight line, and the grid is all letters`, () => {
      const g = makePuzzle(p.words, p.size, p.seed)
      expect(g.grid).toHaveLength(p.size)
      for (const row of g.grid) { expect(row).toHaveLength(p.size); for (const x of row) expect(x).toMatch(BOSNIAN) }
      expect(g.placed).toHaveLength(p.words.length)
      for (const { word, r, c, dr, dc } of g.placed) {
        const ls = letters(word)
        expect(ls.map((_, k) => g.grid[r + dr * k][c + dc * k])).toEqual(ls)
        const end: Cell = [r + dr * (ls.length - 1), c + dc * (ls.length - 1)]
        expect(wordAt(g, line([r, c], end)!)).toBe(g.placed.findIndex((x) => x.word === word)) // the player's tap pair finds it
        expect(wordAt(g, line(end, [r, c])!)).toBe(g.placed.findIndex((x) => x.word === word)) // and so does the reverse
      }
    })
    it(`${p.name}: the same seed gives the same puzzle, another seed a different one`, () => {
      const a = makePuzzle(p.words, p.size, p.seed)
      expect(makePuzzle(p.words, p.size, p.seed)).toEqual(a)
      expect(makePuzzle(p.words, p.size, p.seed + 1).grid).not.toEqual(a.grid)
    })
  }
  it('refuses a word list that cannot fit instead of dropping a word', () => {
    expect(() => makePuzzle(['PREDUGACKARIJEC'], 5, 1)).toThrow(/does not fit/)
  })
})

describe('line and wordAt', () => {
  it('accepts rows, columns and diagonals, nothing else', () => {
    expect(line([0, 0], [0, 3])).toEqual([[0, 0], [0, 1], [0, 2], [0, 3]])
    expect(line([3, 3], [1, 1])).toEqual([[3, 3], [2, 2], [1, 1]])
    expect(line([0, 0], [1, 2])).toBeNull()
    expect(line([2, 2], [2, 2])).toBeNull()
  })
  it('does not accept cells that spell no listed word', () => {
    const g = makePuzzle(['VUK'], 6, 3)
    expect(wordAt(g, [[0, 0], [0, 1]])).toBe(-1)
  })
})
