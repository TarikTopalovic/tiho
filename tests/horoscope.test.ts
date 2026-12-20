import { describe, expect, it } from 'vitest'
import { isoWeek, weekRange, weeklyPick } from '../src/covers/week'
import { horoscope } from '../src/covers/horoscope'

describe('isoWeek', () => {
  it('follows the ISO 8601 rules at the year edges', () => {
    expect(isoWeek(new Date(2026, 11, 21))).toMatchObject({ year: 2026, week: 52 })
    expect(isoWeek(new Date(2026, 11, 28))).toMatchObject({ year: 2026, week: 53 }) // 2026 has 53 weeks
    expect(isoWeek(new Date(2027, 0, 3))).toMatchObject({ year: 2026, week: 53 }) // a Sunday still belongs to the old week
    expect(isoWeek(new Date(2027, 0, 4))).toMatchObject({ year: 2027, week: 1 })
    expect(isoWeek(new Date(2021, 0, 1))).toMatchObject({ year: 2020, week: 53 })
  })
  it('spans Monday to Sunday', () => {
    expect(weekRange(isoWeek(new Date(2026, 11, 23)))).toBe('21. – 27. 12. 2026.')
    expect(weekRange(isoWeek(new Date(2026, 11, 30)))).toBe('28. 12. – 3. 1. 2027.')
  })
})

describe('weeklyPick', () => {
  const pool = 12
  it('is the same all week and on every call', () => {
    for (let s = 0; s < 12; s++) {
      const mon = weeklyPick(s, new Date(2026, 11, 21), pool)
      expect(weeklyPick(s, new Date(2026, 11, 27, 23, 59), pool)).toEqual(mon)
      expect(weeklyPick(s, new Date(2026, 11, 21), pool)).toEqual(mon)
    }
  })
  it('changes for every sign when the week changes, in all three texts', () => {
    for (let s = 0; s < 12; s++) {
      for (let day = 0; day < 52 * 7; day += 7) {
        const a = weeklyPick(s, new Date(2026, 0, 5 + day), pool), b = weeklyPick(s, new Date(2026, 0, 12 + day), pool)
        a.forEach((x, k) => expect(x).not.toBe(b[k]))
      }
    }
  })
  it('stays inside the pool and gives signs different texts in the same week', () => {
    const picks = Array.from({ length: 12 }, (_, s) => weeklyPick(s, new Date(2026, 5, 10), pool))
    for (const p of picks) p.forEach((x) => { expect(x).toBeGreaterThanOrEqual(0); expect(x).toBeLessThan(pool) })
    expect(new Set(picks.map((p) => p[0])).size).toBe(12)
  })
  it('matches the real pools of the horoscope cover', () => {
    expect(horoscope.items).toHaveLength(12)
    expect(new Set(horoscope.items.map((i) => i.slug)).size).toBe(12)
  })
})
