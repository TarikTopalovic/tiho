// Small helpers the shells share: comments and dates as small local sites write them (prices and plurals: ../ui).
import type { Item } from '..'

/** Comments are the 'quotes' blocks of a post; the site's own replies don't count, as on any blog. */
export const comments = (i: Item) => (i.blocks ?? []).flatMap((b) => (b.type === 'quotes' ? b.items : [])).filter(([, , m]) => m !== 'odgovor').length

const MONTHS = ['januar', 'februar', 'mart', 'april', 'maj', 'juni', 'juli', 'august', 'septembar', 'oktobar', 'novembar', 'decembar']
const DAYS = ['nedjelja', 'ponedjeljak', 'utorak', 'srijeda', 'četvrtak', 'petak', 'subota']
/** "Utorak, 22. decembar 2026." for a portal's top line. */
export const today = (d = new Date()) => { const s = `${DAYS[d.getDay()]}, ${d.getDate()}. ${MONTHS[d.getMonth()]} ${d.getFullYear()}.`; return s[0].toUpperCase() + s.slice(1) }
/** A date written "2. 11. 2026." as a number to sort by, newest first; no date sorts last. */
export const when = (d = '') => { const m = d.match(/(\d+)\.\s*(\d+)\.\s*(\d{4})/); return m ? Date.UTC(+m[3], +m[2] - 1, +m[1]) : 0 }
export const newest = (items: Item[]) => [...items].sort((a, b) => when(b.date) - when(a.date))

/** "novembar 2026." from "2. 11. 2026.", for a blog's archive. */
export const monthOf = (date = '') => { const m = date.match(/\d+\.\s*(\d+)\.\s*(\d{4})/); return m ? `${MONTHS[Number(m[1]) - 1]} ${m[2]}.` : '' }
