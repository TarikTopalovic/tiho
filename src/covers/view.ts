import type { ReactNode } from 'react'
import type { Cover, Item } from '.'
import type { Route } from './urls'

// The shared shell (src/Cover.tsx) draws the header, search, footer, basket and the plain pages. Each cover can draw
// its own parts instead, in <id>.view.tsx. A view is a React component: it may use hooks, but it is also rendered at
// build time (scripts/prerender.ts), so nothing may touch window or storage while rendering (see ui.tsx useStored).

export type Line = { key: string; item: Item; opt?: string; unit: number; qty: number }

export type Ctx = {
  c: Cover
  route: Route
  link: (r: Route) => string
  find: (slug: string) => Item | undefined
  card: (i: Item) => ReactNode                       // the standard card
  grid: (items: Item[]) => ReactNode                 // a grid of standard cards
  crumbs: (trail: [string, string?][]) => ReactNode  // "Početna / …"
  cart: Line[]
  /** Into the basket. `opt.name` describes the choice ("32 cm, + sir"), `opt.add` is what it adds to the price. */
  add: (i: Item, opt?: { name: string; add?: number }, qty?: number) => void
}

export type View = {
  Nav?: (p: Ctx) => ReactNode    // the links in the header's nav, instead of the categories and "O nama"
  Tools?: (p: Ctx) => ReactNode  // icon links beside the brand, before the basket (saved, wish list)
  Under?: (p: Ctx) => ReactNode  // a strip under the header (delivery info, score ticker)
  Home?: (p: Ctx) => ReactNode
  Item?: (p: Ctx & { i: Item }) => ReactNode
  List?: (p: Ctx & { title: string; items: Item[] }) => ReactNode // a category, and the search results
  pages?: Record<string, (p: Ctx) => ReactNode> // the working part of /<cover>/stranica/<slug>/; list the slug in cover.pages too
  CartTop?: (p: Ctx & { total: number }) => ReactNode // in the basket, above the discount code
  Foot?: (p: Ctx) => ReactNode   // above the footer columns (newsletter, apps)
}
