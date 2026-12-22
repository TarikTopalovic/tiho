// The diary by day, week or month: which one an entry belongs to, and what it is called.
import { localDay, type Lang } from './i18n'
import type { Entry } from './vault'

export type By = 'day' | 'week' | 'month'
export type Period = { key: string; label: string; entries: Entry[] }

const noon = (day: string) => new Date(day + 'T12:00')
const shift = (day: string, n: number) => { const d = noon(day); d.setDate(d.getDate() + n); return localDay(d.toISOString()) }
/** '2026-12-22', '2026-12-21 - 2026-12-27' (Monday to Sunday) or '2026-12': also the folder's name in an export. */
export function periodKey(at: string, by: By) {
  const day = localDay(at)
  if (by === 'day') return day
  if (by === 'month') return day.slice(0, 7)
  const monday = shift(day, -((noon(day).getDay() + 6) % 7))
  return monday + ' - ' + shift(monday, 6)
}
const dm = (day: string) => { const [, m, d] = day.split('-'); return `${+d}. ${+m}.` }
const dmy = (day: string) => dm(day) + ` ${day.slice(0, 4)}.`
// Bosnian names are written out: Chrome has none and would say "Thu" and "2026 M12". Romani has none in any browser.
const DAYS = ['nedjelja', 'ponedjeljak', 'utorak', 'srijeda', 'četvrtak', 'petak', 'subota']
const MONTHS = ['januar', 'februar', 'mart', 'april', 'maj', 'juni', 'juli', 'august', 'septembar', 'oktobar', 'novembar', 'decembar']
export function periodLabel(key: string, by: By, lang: Lang) {
  if (by === 'week') {
    const [a, b] = key.split(' - ')
    return (a.slice(0, 4) === b.slice(0, 4) ? dm(a) : dmy(a)) + ' – ' + dmy(b)
  }
  const d = noon(by === 'day' ? key : key + '-01'), own = lang === 'bs' || lang === 'rom'
  // the other languages: with the calendar and the digits of the rest of the diary
  const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(lang + '-u-ca-gregory-nu-latn', o).format(d)
  if (by === 'day') return (own ? DAYS[d.getDay()] : f({ weekday: 'long' })) + ', ' + dmy(key)
  return own ? `${MONTHS[d.getMonth()]} ${d.getFullYear()}.` : f({ month: 'long', year: 'numeric' })
}
/** The entries in their periods, in the order they come. */
export function group(entries: Entry[], by: By, lang: Lang): Period[] {
  const m = new Map<string, Entry[]>()
  for (const e of entries) { const k = periodKey(e.at, by); m.set(k, [...(m.get(k) ?? []), e]) }
  return [...m].map(([key, es]) => ({ key, label: periodLabel(key, by, lang), entries: es }))
}
