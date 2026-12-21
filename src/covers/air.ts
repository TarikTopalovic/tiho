// Air quality from the Open-Meteo air-quality service (CAMS model, free, no key), and the little astronomy the
// weather cover shows: the moon's phase.
import { useCallback, useEffect, useState } from 'react'
import { CITIES } from './forecast'
import type { Spot } from './place'

export type Air = { aqi: number; pm25?: number; pm10?: number; no2?: number; o3?: number; so2?: number; next?: { time: string; aqi: number }[] }

export const AIR_URL = 'https://air-quality-api.open-meteo.com/v1/air-quality'
const num = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x)
const opt = (x: unknown) => (num(x) ? x : undefined)

/** Anything that does not look right is "no reading" (null), never a crash. */
export function parseAir(json: unknown, n: number): Air[] | null {
  const list = Array.isArray(json) ? json : n === 1 ? [json] : null
  if (!list || list.length !== n) return null
  const out: Air[] = []
  for (const x of list as Record<string, any>[]) {
    const c = x?.current, h = x?.hourly
    if (!c || !num(c.european_aqi)) return null
    const next = Array.isArray(h?.time) ? h.time.flatMap((time: unknown, i: number) => (typeof time === 'string' && num(h.european_aqi?.[i]) ? [{ time, aqi: h.european_aqi[i] as number }] : [])) : []
    out.push({ aqi: c.european_aqi, pm25: opt(c.pm2_5), pm10: opt(c.pm10), no2: opt(c.nitrogen_dioxide), o3: opt(c.ozone), so2: opt(c.sulphur_dioxide), next })
  }
  return out
}

const asked = new Map<string, Promise<Air[] | null>>()
function load(points: { lat: number; lon: number }[]) {
  const q = new URLSearchParams({
    latitude: points.map((c) => c.lat).join(','), longitude: points.map((c) => c.lon).join(','),
    current: 'european_aqi,pm2_5,pm10,nitrogen_dioxide,ozone,sulphur_dioxide', hourly: 'european_aqi', forecast_hours: '24', timezone: 'Europe/Sarajevo',
  }).toString()
  const have = asked.get(q)
  if (have) return have
  const p = fetch(`${AIR_URL}?${q}`, { signal: AbortSignal.timeout(8000) }).then((r) => (r.ok ? r.json() : null)).then((j) => parseAir(j, points.length), () => null)
  asked.set(q, p)
  void p.then((a) => { if (!a && asked.get(q) === p) asked.delete(q) })
  return p
}

/** Readings for the ten cities, or for one spot; undefined while loading, null when unavailable. */
export function useAir(spot?: Spot | null) {
  const [air, set] = useState<Air[] | null | undefined>(undefined)
  const go = useCallback(() => {
    if (spot === null) return
    let live = true
    set(undefined)
    void load(spot ? [spot] : CITIES).then((a) => { if (live) set(a) })
    return () => { live = false }
  }, [spot])
  useEffect(() => go(), [go])
  return air
}

/** European air quality index: [upper limit, word, colour, advice] */
const BANDS: [number, string, string, string][] = [
  [20, 'Dobar', '#1f8a70', 'Zrak je čist. Otvori prozore i izađi bez razmišljanja.'],
  [40, 'Prihvatljiv', '#4c9a4a', 'Za većinu ljudi nema razloga za brigu.'],
  [60, 'Umjeren', '#b7791f', 'Osjetljivi (astma, mala djeca) neka skrate duže vježbanje vani.'],
  [80, 'Loš', '#c4581f', 'Trčanje ostavi za drugi dan, prozore otvaraj kratko.'],
  [100, 'Vrlo loš', '#b83232', 'Šetnju s djecom skrati, a prozore drži zatvorene u jutarnjim satima.'],
  [Infinity, 'Izuzetno loš', '#7a2a66', 'Ostani unutra koliko možeš. Ako moraš van, maska pomaže.'],
]
export const band = (aqi: number) => BANDS.find((b) => aqi <= b[0])!

// The moon's age counts from a known new moon; a mean month is exact enough for a name and a drawing.
const NEW_MOON = Date.UTC(2000, 0, 6, 18, 14), MONTH = 29.530588853
export function moon(at: Date) {
  const age = ((((at.getTime() - NEW_MOON) / 864e5) % MONTH) + MONTH) % MONTH
  const names = ['Mlađak', 'Rastući srp', 'Prva četvrt', 'Rastući Mjesec', 'Pun Mjesec', 'Opadajući Mjesec', 'Zadnja četvrt', 'Opadajući srp']
  const until = (target: number) => new Date(at.getTime() + (((target - age) % MONTH + MONTH) % MONTH) * 864e5)
  return { age, lit: (1 - Math.cos((2 * Math.PI * age) / MONTH)) / 2, name: names[Math.round((age / MONTH) * 8) % 8], nextFull: until(MONTH / 2), nextNew: until(0) }
}
