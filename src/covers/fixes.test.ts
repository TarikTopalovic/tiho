import { describe, expect, it } from 'vitest'
import { loan, parseNum } from './calcMath'
import { ideas } from './kuhar'
import { makePuzzle, wordAt, cellsOf } from './puzzle'
import { room } from './boutique-more'
import { football } from './football'
import { searchItems } from './ui'

describe('logic fixes', () => {
  it('lets two words that are each other backwards both be found', () => {
    const p = makePuzzle(['SIR', 'RIS', 'MED'], 10, 1)
    const found: number[] = []
    for (const w of p.placed) found.push(wordAt(p, cellsOf(w), found))
    expect([...found].sort()).toEqual([0, 1, 2])
  })
  it('refuses numbers that are not numbers', () => {
    for (const s of ['1.5.6', '12345678901234567890123', '9'.repeat(400)]) expect(parseNum(s)).toBeNaN()
    expect(parseNum('1.234.567')).toBe(1234567)
    expect(loan(1000, 1e-10, 12).interest).toBeGreaterThanOrEqual(0)
  })
  it('finds things typed without diacritics, and by their tags', () => {
    expect(searchItems(football.items, 'liga nacija').length).toBeGreaterThan(0)
    const items = [{ slug: 'a', name: 'Ćevapi', cat: '', desc: '' }]
    expect(searchItems(items, 'cevap')).toHaveLength(1)
    expect(searchItems(items, 'ćevap'.normalize('NFD'))).toHaveLength(1)
  })
  it('does not sell more of a size than the shop has', () => {
    const line = { key: 'cizme|36', item: { slug: 'cizme', name: '', cat: '', desc: '' }, opt: '36', unit: 1, qty: 2 }
    expect(room([line], 'boutique', 'cizme', '36')).toBeLessThanOrEqual(0)
    expect(room([line], 'pizza', 'cizme', '36')).toBe(Infinity)
  })
  it('does not take vinegar for cheese', () => {
    expect(ideas('sirće').found).toBe(false)
  })
})
