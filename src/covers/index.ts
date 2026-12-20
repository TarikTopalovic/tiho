// The everyday sites Tiho hides behind. A different one shows on each visit, so the page never looks like
// the same "special" site twice. Typing the secret word into any cover's search opens the help.
import credits from '../credits.json'
import { boutique } from './boutique'
import { pizza } from './pizza'
import { recipe } from './recipe'

export type Section = { title: string; items: string[]; ordered?: boolean }
export type Item = {
  slug: string; img: keyof typeof credits; name: string; cat: string; desc: string
  meta?: string                                     // recipe: "75 min · Srednje"
  price?: number; old?: number; badge?: string      // shops
  options?: { label: string; values: { name: string; add?: number }[] }
  facts?: [string, string][]; intro?: string; sections?: Section[]; tip?: string
  by?: string; date?: string; rating?: number; reviews?: number
  order?: boolean                                   // ordering it places the visitor's standing order, if they have one (src/order.ts)
  share?: { label: string; done: string; failed: string } // a button that does the same, on a recipe
}
export type Cover = {
  id: string; path: string; title: string; icon: string; brand: string; tagline: string; strip?: string
  cats: string[]; unit: [string, string, string]    // "1 recept / 2 recepta / 5 recepata"
  kicker: string; hero: string; heroText: string; heroSlug: string; cta: string
  section: string; search: string; items: Item[]
  perks?: string[]; list?: { title: string; rows: [string, string][] }
  about: { title: string; text: string[] }
  shop?: { add: string; added: string; closed: string; done: string }
  footer: string
}

export const COVERS: Cover[] = [recipe, pizza, boutique]

/** The cover a link or reload points at (#/recept/..., #/kategorija/Pite), like a real site; otherwise a different
 *  one from last time. Only an index is stored, nothing that hints at Tiho. */
export function pickCover(hash = ''): Cover {
  const [, a = '', v = ''] = hash.split('/'), cat = decodeURIComponent(v)
  const last = Number(localStorage.getItem('kc') ?? -1)
  let i = COVERS.findIndex((c) => c.path === a || (a === 'kategorija' && c.cats.includes(cat)))
  if (i < 0) i = (last + 1 + Math.floor(Math.random() * (COVERS.length - 1))) % COVERS.length
  localStorage.setItem('kc', String(i))
  return COVERS[i]
}

export { credits }
