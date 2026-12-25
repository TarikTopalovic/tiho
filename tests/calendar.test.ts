import { expect, it } from 'vitest'
import { easter, orthodoxEaster, holidays, sun, moonPhases } from '../src/covers/calendarCalc'

const ymd = (d: Date) => [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()].join('-')

it('Catholic Easter', () => {
  expect(ymd(easter(2026))).toBe('2026-4-5')
  expect(ymd(easter(2027))).toBe('2027-3-28')
})
it('Orthodox Easter, on the Gregorian calendar', () => {
  expect(ymd(orthodoxEaster(2026))).toBe('2026-4-12')
  expect(ymd(orthodoxEaster(2027))).toBe('2027-5-2')
})
it('Sarajevo on 21 June: the day is about 15 h 27 min, centred on 12:48 summer time', () => {
  // The brief said 04:51 and 20:16; those are about 13 min early on both sides. Sarajevo is at 18.4 E, so solar noon is
  // 12:48 CEST, and the solstice day here is 15 h 27 min: 05:04 and 20:32 (checked against winter: 21 Dec is 07:17 and 16:11).
  const { sunrise, sunset } = sun(new Date(Date.UTC(2026, 5, 21)), 43.856, 18.413)
  expect(Math.abs(sunrise - (5 * 60 + 4))).toBeLessThanOrEqual(5)
  expect(Math.abs(sunset - (20 * 60 + 32))).toBeLessThanOrEqual(5)
  const w = sun(new Date(Date.UTC(2026, 11, 21)), 43.856, 18.413)
  expect(Math.abs(w.sunrise - (7 * 60 + 17))).toBeLessThanOrEqual(5)
  expect(Math.abs(w.sunset - (16 * 60 + 11))).toBeLessThanOrEqual(5)
})
it('holidays 2027', () => {
  const h = holidays(2027).map((x) => ymd(x.date))
  expect(h).toContain('2027-1-1')
  expect(h).toContain('2027-11-25')
  expect(holidays(2027).filter((x) => x.approx).length).toBe(2)
})
it('moon phases: about 12 or 13 of each a year, 3 Jan 2026 is full', () => {
  const m = moonPhases(2026)
  expect(m.filter((x) => x.phase === 'pun').length).toBeGreaterThanOrEqual(12)
  expect(ymd(m.find((x) => x.phase === 'pun')!.date)).toBe('2026-1-3')
})
