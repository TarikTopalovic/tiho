import { describe, expect, it } from 'vitest'
import { CITIES, describe as wmo, parse } from '../src/covers/forecast'
import { nearest } from '../src/covers/place'

const entry = (code = 3) => ({
  current: { temperature_2m: 4.5, weather_code: code },
  daily: { time: ['2026-12-21', '2026-12-22'], weather_code: [61, 0], temperature_2m_max: [5, 6], temperature_2m_min: [-1, 0], precipitation_sum: [1.2, 0], wind_speed_10m_max: [10, 12] },
})

describe('parse', () => {
  it('reads one entry per city', () => {
    const f = parse(CITIES.map(() => entry()), CITIES.length)!
    expect(f).toHaveLength(CITIES.length)
    expect(f[0]).toEqual({ temp: 4.5, code: 3, days: [{ date: '2026-12-21', code: 61, max: 5, min: -1, rain: 1.2, wind: 10 }, { date: '2026-12-22', code: 0, max: 6, min: 0, rain: 0, wind: 12 }] })
  })
  it('keeps the extras when the service sends them', () => {
    const e = entry()
    const f = parse({ ...e, current: { ...e.current, apparent_temperature: 2, is_day: 0 }, hourly: { time: ['2026-12-21T13:00', 'x'], temperature_2m: [5, null], weather_code: [3, 3] } }, 1)!
    expect(f[0]).toMatchObject({ feels: 2, night: true, hours: [{ time: '2026-12-21T13:00', temp: 5, code: 3 }] })
    expect(f[0].hours).toHaveLength(1)
  })
  it('accepts the single object Open-Meteo sends for one place', () => {
    expect(parse(entry(), 1)).toHaveLength(1)
  })
  it('turns anything unexpected into "no forecast"', () => {
    for (const bad of [null, 'x', {}, { error: true, reason: 'x' }, [], [entry()], [{ ...entry(), current: {} }], [{ ...entry(), daily: { time: [] } }], [{ ...entry(), daily: { ...entry().daily, temperature_2m_max: [5, null] } }]])
      expect(parse(bad, CITIES.length)).toBeNull()
  })
})

describe('describe', () => {
  it('names the usual WMO codes in Bosnian and gives every code an icon', () => {
    expect(wmo(0)).toEqual(['sunny', 'Vedro'])
    expect(wmo(63)[1]).toBe('Kiša')
    expect(wmo(73)[0]).toBe('snow')
    expect(wmo(95)[0]).toBe('storm')
    expect(wmo(45)[0]).toBe('fog')
    for (let c = 0; c <= 99; c++) expect(wmo(c)[0]).toBeTruthy()
  })
  it('has ten cities with distinct slugs and real coordinates in Bosnia and Herzegovina', () => {
    expect(new Set(CITIES.map((c) => c.slug)).size).toBe(10)
    for (const c of CITIES) { expect(c.lat).toBeGreaterThan(42.4); expect(c.lat).toBeLessThan(45.3); expect(c.lon).toBeGreaterThan(15.7); expect(c.lon).toBeLessThan(19.7) }
  })
})

describe('nearest', () => {
  it('names the town a position is in or beside', () => {
    expect(nearest({ lat: 43.35, lon: 17.81 })).toMatchObject({ name: 'Mostar' })
    expect(nearest({ lat: 44.2, lon: 17.9 }).name).toBe('Zenica')
    expect(nearest({ lat: 48.2, lon: 16.37 }).km).toBeGreaterThan(300) // Vienna
  })
})
