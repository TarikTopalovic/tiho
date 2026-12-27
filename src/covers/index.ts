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
import creditsReading from './credits-reading.json'
import creditsCalendar from './credits-calendar.json'
import creditsSudoku from './credits-sudoku.json'
import creditsCalculator from './credits-calculator.json'
import creditsKnitting from './credits-knitting.json'
import creditsHousehold from './credits-household.json'
import creditsTextiles from './credits-textiles.json'
import creditsTailor from './credits-tailor.json'
import creditsSalon from './credits-salon.json'
import creditsCakes from './credits-cakes.json'
import creditsFlorist from './credits-florist.json'
import creditsToys from './credits-toys.json'
import creditsGarden from './credits-garden.json'
import creditsTravel from './credits-travel.json'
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
import { reading } from './reading'
import { calendar } from './calendar'
import { sudoku } from './sudoku'
import { calculator } from './calculator'
import { knitting } from './knitting'
import { household } from './household'
import { textiles } from './textiles'
import { tailor } from './tailor'
import { salon } from './salon'
import { cakes } from './cakes'
import { florist } from './florist'
import { toys } from './toys'
import { garden } from './garden'
import { travel } from './travel'

export type Section = { title: string; items: string[]; ordered?: boolean }
export type Item = {
  slug: string; img?: string; name: string; cat: string; desc: string
  meta?: string                                     // recipe: "75 min · Srednje"
  price?: number; old?: number; badge?: string      // shops
  tags?: string[]                                   // extra words the search finds it by
  options?: { label: string; values: { name: string; add?: number }[] }
  facts?: [string, string][]; intro?: string; sections?: Section[]; tip?: string
  blocks?: Block[]                                  // more about the item, under its sections (covers/Blocks.tsx)
  by?: string; date?: string; rating?: number; reviews?: number
  // No photo: a drawn icon takes its place (covers/Icons.tsx). The rest marks the pages that are more than text:
  icon?: string                                     // name in covers/Icons.tsx
  city?: number                                     // weather: index in covers/forecast.ts CITIES; the page shows the forecast
  puzzle?: { words: string[]; size: number; seed: number } // word search: the page shows the playable grid
  sudoku?: { level: 1 | 2 | 3; seed: number }      // sudoku: the page shows the playable grid (covers/SudokuBoard.tsx)
  calc?: 'km' | 'pdv' | 'popust' | 'kredit' | 'mjere' // calculators: the page shows that calculator (covers/CalcTool.tsx)
  month?: number                                    // calendar: 0 to 11, the page shows that month of this year (covers/CalendarMonth.tsx)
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

/** How a shell cover is built. Real sites of one kind look alike and unlike every other kind: a blog has posts and a
 *  sidebar, a shop a product grid and a basket, a local business its menu, hours and address, a portal its headlines,
 *  a tool site the tool itself. Each is one of these in its own colours, type and words (covers/shells). */
export type Shell = 'blog' | 'shop' | 'local' | 'portal' | 'tool'
/** A cover drawn by one of the shells (covers/shells/Site.tsx) instead of src/Cover.tsx and a view. */
export type ShellCover = Pick<Cover, 'id' | 'path' | 'title' | 'brand' | 'tagline' | 'strip' | 'cats' | 'unit' | 'section' | 'search' | 'items' | 'list' | 'about' | 'shop' | 'footer' | 'home' | 'pages' | 'catText'> & {
  shell: Shell
  mark: [text: string, bg: string, fg: string, serif?: boolean] // the tab icon: a letter or two on a square, like a small site's
  place?: string                                    // the location question in this site's words; without it the site never asks
  lead?: { slug: string; title: string; text: string; cta: string } // what the home page leads with
  info?: { address?: string; hours?: [string, string][]; lines?: string[] } // a shop or a local business: where, when, how
}
export type AnyCover = Cover | ShellCover
export const isShell = (c: AnyCover): c is ShellCover => 'shell' in c

/** The tab icon as a data: address (App.tsx sets it; scripts/prerender.ts writes it into every page): a shell cover's
 *  letters on a square, the other covers' emoji. */
export function favicon(c: AnyCover) {
  if (!isShell(c)) return 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><text y="52" font-size="52">${c.icon}</text></svg>`)
  const [t, bg, fg, serif] = c.mark
  const size = t.length > 1 ? 30 : 40
  return 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="10" fill="${bg}"/>` +
    `<text x="32" y="${32 + size * 0.35}" font-family="${serif ? 'Georgia,serif' : 'Arial,Helvetica,sans-serif'}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${fg}">${t}</text></svg>`)
}

export const COVERS: AnyCover[] = [recipe, pizza, boutique, weather, wordsearch, football, kuhar, arena, cosak, nana, ena, reading, calendar, sudoku, calculator, knitting, household, textiles, tailor, salon, cakes, florist, toys, garden, travel] // new covers go last: visitors' stored index stays theirs

/** The cover an address belongs to (/recept/…), like a real site; at "/" a different one from last time. Only an
 *  index is stored, nothing that hints at Tiho. */
export function pickCover(pathname = ''): AnyCover {
  const a = pathname.split('/')[1]
  let last = -1
  try { last = Number(localStorage.getItem('kc') ?? -1) } catch { /* storage is off: the site must still open */ }
  let i = COVERS.findIndex((c) => c.path === a)
  if (i < 0) i = (last + 1 + Math.floor(Math.random() * (COVERS.length - 1))) % COVERS.length
  try { localStorage.setItem('kc', String(i)) } catch { /* storage is off */ }
  return COVERS[i]
}

// Photo authors: one file per cover (credits-<id>.json) next to the shared one.
export const allCredits: Record<string, Credit> = { ...credits, ...creditsRecipe, ...creditsPizza, ...creditsKuhar, ...creditsBoutique, ...creditsWeather, ...creditsWordsearch, ...creditsFootball, ...creditsReading, ...creditsCalendar, ...creditsSudoku, ...creditsCalculator, ...creditsKnitting, ...creditsHousehold, ...creditsTextiles, ...creditsTailor, ...creditsSalon, ...creditsCakes, ...creditsFlorist, ...creditsToys, ...creditsGarden, ...creditsTravel }
