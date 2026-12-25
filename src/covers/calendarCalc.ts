// Calendar maths for the calendar cover: Easters, Bosnian holidays, sunrise and sunset, moon phases.
// Dates are plain calendar days: a Date at 00:00 UTC, read with the getUTC* methods.

const DAY = 86400000
const day = (y: number, m: number, d: number) => new Date(Date.UTC(y, m - 1, d))
const plus = (d: Date, n: number) => new Date(d.getTime() + n * DAY)

/** Catholic Easter Sunday (Gregorian computus, Meeus/Jones/Butcher). */
export function easter(year: number): Date {
  const a = year % 19, b = Math.floor(year / 100), c = year % 100
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3)
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451)
  const mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1
  return day(year, mo, da)
}

/** Orthodox Easter Sunday as a Gregorian date: Julian computus, plus the 13 days the calendars differ (1900 to 2099). */
export function orthodoxEaster(year: number): Date {
  const a = year % 4, b = year % 7, c = year % 19
  const d = (19 * c + 15) % 30, e = (2 * a + 4 * b - d + 34) % 7
  const mo = Math.floor((d + e + 114) / 31), da = ((d + e + 114) % 31) + 1
  return plus(day(year, mo, da), 13)
}

// Tabular Islamic calendar (30-year cycle). It can be a day off from the moon sighting, so the dates are marked approximate.
function islamic(hy: number, hm: number, hd: number): Date {
  const jd = hd + Math.ceil(29.5 * (hm - 1)) + (hy - 1) * 354 + Math.floor((3 + 11 * hy) / 30) + 1948439.5 - 1
  return new Date((Math.floor(jd + 0.5) - 2440588) * DAY)
}
function islamicInYear(year: number, hm: number, hd: number): Date | undefined {
  const base = Math.floor((year - 622) * 1.0307)
  for (let hy = base - 1; hy <= base + 2; hy++) { const d = islamic(hy, hm, hd); if (d.getUTCFullYear() === year) return d }
}

export type Holiday = { date: Date; name: string; scope: string; approx?: boolean }

/** Public holidays in Bosnia and Herzegovina for a year, by date. scope: 'BiH', 'FBiH', 'RS' or the religion. */
export function holidays(year: number): Holiday[] {
  const h: Holiday[] = [
    { date: day(year, 1, 1), name: 'Nova godina', scope: 'BiH' }, { date: day(year, 1, 2), name: 'Nova godina', scope: 'BiH' },
    { date: day(year, 1, 7), name: 'Božić', scope: 'pravoslavni' }, { date: day(year, 1, 9), name: 'Dan Republike Srpske', scope: 'RS' },
    { date: day(year, 3, 1), name: 'Dan nezavisnosti', scope: 'FBiH' },
    { date: day(year, 5, 1), name: 'Praznik rada', scope: 'BiH' }, { date: day(year, 5, 2), name: 'Praznik rada', scope: 'BiH' },
    { date: day(year, 11, 21), name: 'Dan Okvirnog sporazuma', scope: 'RS' }, { date: day(year, 11, 25), name: 'Dan državnosti', scope: 'FBiH' },
    { date: day(year, 12, 25), name: 'Božić', scope: 'katolički' },
  ]
  const e = easter(year), o = orthodoxEaster(year)
  h.push({ date: e, name: 'Uskrs', scope: 'katolički' }, { date: plus(e, 1), name: 'Uskrsni ponedjeljak', scope: 'katolički' },
    { date: o, name: 'Uskrs', scope: 'pravoslavni' }, { date: plus(o, 1), name: 'Uskrsni ponedjeljak', scope: 'pravoslavni' })
  const rb = islamicInYear(year, 10, 1), kb = islamicInYear(year, 12, 10)
  if (rb) h.push({ date: rb, name: 'Ramazanski bajram', scope: 'islamski', approx: true })
  if (kb) h.push({ date: kb, name: 'Kurban-bajram', scope: 'islamski', approx: true })
  return h.sort((a, b) => +a.date - +b.date)
}

const rad = Math.PI / 180

/** Central European time: +1 h, +2 h between the last Sundays of March and October (01:00 UTC). */
export function sarajevoOffset(at: Date): number {
  const lastSun = (m: number) => { const d = new Date(Date.UTC(at.getUTCFullYear(), m + 1, 0, 1)); return d.getTime() - d.getUTCDay() * DAY }
  return at.getTime() >= lastSun(2) && at.getTime() < lastSun(9) ? 2 : 1
}

/** Sunrise and sunset by the NOAA equations, in Europe/Sarajevo clock minutes after midnight (summer time included).
 *  date: the calendar day (UTC midnight). Accuracy about a minute; refraction fixed at 90.833 degrees. */
export function sun(date: Date, lat: number, lon: number): { sunrise: number; sunset: number } {
  const T = (date.getTime() / DAY + 0.5 - 10957.5) / 36525 // Julian centuries from J2000, at noon UTC of that day
  const L0 = (280.46646 + T * (36000.76983 + T * 0.0003032)) % 360
  const M = 357.52911 + T * (35999.05029 - 0.0001537 * T)
  const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T)
  const C = Math.sin(M * rad) * (1.914602 - T * (0.004817 + 0.000014 * T)) + Math.sin(2 * M * rad) * (0.019993 - 0.000101 * T) + Math.sin(3 * M * rad) * 0.000289
  const lam = L0 + C - 0.00569 - 0.00478 * Math.sin((125.04 - 1934.136 * T) * rad)
  const eps = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60 + 0.00256 * Math.cos((125.04 - 1934.136 * T) * rad)
  const dec = Math.asin(Math.sin(eps * rad) * Math.sin(lam * rad))
  const y = Math.tan((eps * rad) / 2) ** 2
  const eq = 4 * (y * Math.sin(2 * L0 * rad) - 2 * e * Math.sin(M * rad) + 4 * e * y * Math.sin(M * rad) * Math.cos(2 * L0 * rad)
    - 0.5 * y * y * Math.sin(4 * L0 * rad) - 1.25 * e * e * Math.sin(2 * M * rad)) / rad
  const ha = Math.acos(Math.min(1, Math.max(-1, Math.cos(90.833 * rad) / (Math.cos(lat * rad) * Math.cos(dec)) - Math.tan(lat * rad) * Math.tan(dec)))) / rad
  const noon = 720 - 4 * lon - eq // minutes after midnight UTC
  const off = sarajevoOffset(new Date(date.getTime() + 12 * 3600000)) * 60
  return { sunrise: noon - 4 * ha + off, sunset: noon + 4 * ha + off }
}

/** "04:51" from minutes after midnight. */
export const hhmm = (min: number) => { const m = Math.round(min); return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}` }

export type MoonPhase = { date: Date; phase: 'mlad' | 'pun' }

/** New and full moons in a year, Sarajevo calendar days, by Meeus' mean phases (no periodic terms): within about a day. */
export function moonPhases(year: number): MoonPhase[] {
  const out: MoonPhase[] = []
  const k0 = Math.floor((year - 2000) * 12.3685) - 1
  for (let k = k0; k <= k0 + 15; k++) for (const half of [0, 0.5]) {
    const kk = k + half, T = kk / 1236.85
    const jde = 2451550.09766 + 29.530588861 * kk + 0.00015437 * T * T - 0.00000015 * T ** 3 + 0.00000000073 * T ** 4
    const at = new Date((jde - 2440587.5) * DAY)
    const local = new Date(at.getTime() + sarajevoOffset(at) * 3600000)
    const date = day(local.getUTCFullYear(), local.getUTCMonth() + 1, local.getUTCDate())
    if (date.getUTCFullYear() === year) out.push({ date, phase: half ? 'pun' : 'mlad' })
  }
  return out.sort((a, b) => +a.date - +b.date)
}
