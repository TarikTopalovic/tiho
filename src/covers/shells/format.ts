// Small helpers the shells share: prices, Bosnian plurals and dates as small local sites write them.
import type { Item } from '..'

export const money = (n: number) => n.toFixed(2).replace('.', ',') + ' KM'
export const plural = (n: number, [one, few, many]: [string, string, string]) =>
  `${n} ${n % 10 === 1 && n % 100 !== 11 ? one : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? few : many}`

/** Comments are the 'quotes' blocks of a post; the site's own replies don't count, as on any blog. */
export const comments = (i: Item) => (i.blocks ?? []).flatMap((b) => (b.type === 'quotes' ? b.items : [])).filter(([, , m]) => m !== 'odgovor').length

const MONTHS = ['januar', 'februar', 'mart', 'april', 'maj', 'juni', 'juli', 'august', 'septembar', 'oktobar', 'novembar', 'decembar']
const DAYS = ['nedjelja', 'ponedjeljak', 'utorak', 'srijeda', 'četvrtak', 'petak', 'subota']
/** "Utorak, 22. decembar 2026." for a portal's top line. */
export const today = (d = new Date()) => { const s = `${DAYS[d.getDay()]}, ${d.getDate()}. ${MONTHS[d.getMonth()]} ${d.getFullYear()}.`; return s[0].toUpperCase() + s.slice(1) }
/** "novembar 2026." from "2. 11. 2026.", for a blog's archive. */
/** A date written "2. 11. 2026." as a number to sort by, newest first; no date sorts last. */
export const when = (d = '') => { const m = d.match(/(\d+)\.\s*(\d+)\.\s*(\d{4})/); return m ? Date.UTC(+m[3], +m[2] - 1, +m[1]) : 0 }
export const newest = (items: Item[]) => [...items].sort((a, b) => when(b.date) - when(a.date))

export const monthOf = (date = '') => { const m = date.match(/\d+\.\s*(\d+)\.\s*(\d{4})/); return m ? `${MONTHS[Number(m[1]) - 1]} ${m[2]}.` : '' }
