// The everyday sites Tiho hides behind. A different one shows on each visit, so the page never looks like
// the same "special" site twice. Typing the secret word into any cover's search opens the help.
import credits from '../credits.json'
import creditsRecipe from './credits-recipe.json'
import creditsPizza from './credits-pizza.json'
import creditsKuhar from './credits-kuhar.json'
import creditsBoutique from './credits-boutique.json'
import creditsWeather from './credits-weather.json'
import creditsWordsearch from './credits-wordsearch.json'
import creditsFootball from './credits-football.json'
import type { Block } from './types'
import { arena } from './arena'
import { boutique } from './boutique'
import { cosak } from './cosak'
import { ena } from './ena'
import { football } from './football'
import { kuhar } from './kuhar'
import { nana } from './nana'
import { pizza } from './pizza'
import { recipe } from './recipe'
import { weather } from './weather'
import { wordsearch } from './wordsearch'

export type Section = { title: string; items: string[]; ordered?: boolean }
export type Item = {
  slug: string; img?: string; name: string; cat: string; desc: string
  meta?: string                                     // recipe: "75 min · Srednje"
  price?: number; old?: number; badge?: string      // shops
  options?: { label: string; values: { name: string; add?: number }[] }
  facts?: [string, string][]; intro?: string; sections?: Section[]; tip?: string
  blocks?: Block[]                                  // more about the item, under its sections (covers/Blocks.tsx)
  by?: string; date?: string; rating?: number; reviews?: number
  // No photo: a drawn icon takes its place (covers/Icons.tsx). The rest marks the pages that are more than text:
  icon?: string                                     // name in covers/Icons.tsx
  city?: number                                     // weather: index in covers/forecast.ts CITIES; the page shows the forecast
  puzzle?: { words: string[]; size: number; seed: number } // word search: the page shows the playable grid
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
  home?: Block[]                                    // the home page, under the listing
  pages?: { slug: string; title: string; blocks: Block[] }[] // info pages (#/stranica/slug), linked in the footer
  catText?: Record<string, string>                  // a paragraph above each category's listing
}
export type Credit = { author: string; license: string; url: string }

export const COVERS: Cover[] = [recipe, pizza, boutique, weather, wordsearch, football, kuhar, arena, cosak, nana, ena] // new covers go last: visitors' stored index stays theirs

/** The cover an address belongs to (/recept/…), like a real site; at "/" a different one from last time. Only an
 *  index is stored, nothing that hints at Tiho. */
export function pickCover(pathname = ''): Cover {
  const a = pathname.split('/')[1]
  const last = Number(localStorage.getItem('kc') ?? -1)
  let i = COVERS.findIndex((c) => c.path === a)
  if (i < 0) i = (last + 1 + Math.floor(Math.random() * (COVERS.length - 1))) % COVERS.length
  localStorage.setItem('kc', String(i))
  return COVERS[i]
}

// Photo authors: one file per cover (credits-<id>.json) next to the shared one.
export const allCredits: Record<string, Credit> = { ...credits, ...creditsRecipe, ...creditsPizza, ...creditsKuhar, ...creditsBoutique, ...creditsWeather, ...creditsWordsearch, ...creditsFootball }
