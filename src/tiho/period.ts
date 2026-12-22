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
const dmy = (day: string) => { const [y, m, d] = day.split('-'); return `${+d}. ${+m}. ${y}.` }
export function periodLabel(key: string, by: By, lang: Lang) {
  if (by === 'week') return key.split(' - ').map(dmy).join(' – ')
  // every language with the calendar and digits of the rest of the diary; Romani has no names of its own in browsers
  const f = (o: Intl.DateTimeFormatOptions, day: string) => new Intl.DateTimeFormat([(lang === 'rom' ? 'bs' : lang) + '-u-ca-gregory-nu-latn', 'sr-Latn'], o).format(noon(day))
  return by === 'day' ? f({ weekday: 'long' }, key) + ', ' + dmy(key) : f({ month: 'long', year: 'numeric' }, key + '-01')
}
/** The entries in their periods, in the order they come. */
export function group(entries: Entry[], by: By, lang: Lang): Period[] {
  const m = new Map<string, Entry[]>()
  for (const e of entries) { const k = periodKey(e.at, by); m.set(k, [...(m.get(k) ?? []), e]) }
  return [...m].map(([key, es]) => ({ key, label: periodLabel(key, by, lang), entries: es }))
}
