// Real forecasts from Open-Meteo (free, no key, no account; CC BY 4.0), the data behind the weather cover.
// One request covers all ten cities, so the home page and every city page share it.
export const CITIES = [
  { slug: 'sarajevo', note: 'Glavni grad, u dolini rijeke Miljacke.', name: 'Sarajevo', region: 'Centar', alt: 518, lat: 43.8563, lon: 18.4131 },
  { slug: 'banja-luka', note: 'Grad na rijeci Vrbas.', name: 'Banja Luka', region: 'Sjever', alt: 163, lat: 44.7722, lon: 17.191 },
  { slug: 'mostar', note: 'Grad na Neretvi, poznat po Starom mostu.', name: 'Mostar', region: 'Jug', alt: 60, lat: 43.3438, lon: 17.8078 },
  { slug: 'tuzla', note: 'Grad soli, na rijeci Jali.', name: 'Tuzla', region: 'Centar', alt: 235, lat: 44.5384, lon: 18.6671 },
  { slug: 'zenica', note: 'Industrijski grad na rijeci Bosni.', name: 'Zenica', region: 'Centar', alt: 315, lat: 44.2017, lon: 17.9078 },
  { slug: 'bihac', note: 'Grad na rijeci Uni.', name: 'Bihać', region: 'Sjever', alt: 224, lat: 44.8169, lon: 15.8708 },
  { slug: 'bijeljina', note: 'Najveći grad Semberije, na sjeveroistoku.', name: 'Bijeljina', region: 'Sjever', alt: 90, lat: 44.7569, lon: 19.215 },
  { slug: 'brcko', note: 'Grad na rijeci Savi.', name: 'Brčko', region: 'Sjever', alt: 96, lat: 44.8727, lon: 18.8106 },
  { slug: 'trebinje', note: 'Grad na rijeci Trebišnjici.', name: 'Trebinje', region: 'Jug', alt: 275, lat: 42.7117, lon: 18.3444 },
  { slug: 'travnik', note: 'Stari grad u dolini Lašve, ispod Vlašića.', name: 'Travnik', region: 'Centar', alt: 514, lat: 44.2264, lon: 17.6658 },
]

export type Day = { date: string; code: number; max: number; min: number; rain: number; wind: number }
export type Forecast = { temp: number; code: number; days: Day[] }

/** WMO weather code to [icon, Bosnian description] (https://open-meteo.com/en/docs, "WMO Weather interpretation codes"). */
export function describe(code: number): [string, string] {
  if (code === 0) return ['sunny', 'Vedro']
  if (code === 1) return ['sunny', 'Pretežno vedro']
  if (code === 2) return ['partly', 'Djelimično oblačno']
  if (code === 3) return ['cloudy', 'Oblačno']
  if (code === 45 || code === 48) return ['fog', 'Magla']
  if (code >= 51 && code <= 57) return ['rain', 'Rosulja']
  if (code === 61 || code === 63 || code === 65 || code === 66 || code === 67) return ['rain', 'Kiša']
  if (code === 80 || code === 81 || code === 82) return ['rain', 'Pljuskovi']
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return ['snow', 'Snijeg']
  if (code >= 95 && code <= 99) return ['storm', 'Grmljavina']
  return ['cloudy', 'Promjenjivo']
}

const num = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x)

/** Reads Open-Meteo's answer for n places. Anything that does not look right is "no forecast" (null), never a crash. */
export function parse(json: unknown, n: number): Forecast[] | null {
  const list = Array.isArray(json) ? json : n === 1 ? [json] : null
  if (!list || list.length !== n) return null
  const out: Forecast[] = []
  for (const x of list as Record<string, any>[]) {
    const d = x?.daily, cur = x?.current
    if (!d || !cur || !num(cur.temperature_2m) || !num(cur.weather_code) || !Array.isArray(d.time) || !d.time.length) return null
    const days: Day[] = []
    for (let i = 0; i < d.time.length; i++) {
      const day = { date: d.time[i], code: d.weather_code?.[i], max: d.temperature_2m_max?.[i], min: d.temperature_2m_min?.[i], rain: d.precipitation_sum?.[i], wind: d.wind_speed_10m_max?.[i] }
      if (typeof day.date !== 'string' || !num(day.code) || !num(day.max) || !num(day.min) || !num(day.rain) || !num(day.wind)) return null
      days.push(day)
    }
    out.push({ temp: cur.temperature_2m, code: cur.weather_code, days })
  }
  return out
}

export const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'
let pending: Promise<Forecast[] | null> | undefined

/** All ten cities at once; null when the network or the service is down. A failure is not remembered, so the next try asks again. */
export function loadForecasts(): Promise<Forecast[] | null> {
  if (pending) return pending
  const q = new URLSearchParams({
    latitude: CITIES.map((c) => c.lat).join(','), longitude: CITIES.map((c) => c.lon).join(','),
    current: 'temperature_2m,weather_code', daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max',
    timezone: 'Europe/Sarajevo', forecast_days: '7',
  })
  const p = fetch(`${FORECAST_URL}?${q}`, { signal: AbortSignal.timeout(8000) })
    .then((r) => (r.ok ? r.json() : null))
    .then((j) => parse(j, CITIES.length), () => null)
  pending = p
  void p.then((f) => { if (!f && pending === p) pending = undefined })
  return p
}
