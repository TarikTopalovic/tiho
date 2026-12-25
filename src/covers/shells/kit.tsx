// What every shell (covers/shells) gets from Site.tsx: the cover, the page being shown and the pieces that are the
// same on every kind of site. A shell decides only where they go and how the home page and the lists look.
import type { ReactNode } from 'react'
import type { Item, ShellCover } from '..'
import CalcTool from '../CalcTool'
import CalendarMonth from '../CalendarMonth'
import Icon from '../Icons'
import SudokuBoard from '../SudokuBoard'
import type { Route } from '../urls'

export type Kit = {
  c: ShellCover; route: Route
  link: (r: Route) => string
  find: (slug: string) => Item | undefined
  search: ReactNode                 // the search form: the door (src/door.ts), on every page of every shell
  ask: ReactNode                    // the location question, where the cover has one
  count: number                     // what is in the basket
  add: (i: Item) => void
  body: ReactNode                   // the page of this address; null on the home page, which the shell draws itself
  credits: boolean                  // the cover shows photos, so the footer links to their authors
}
/** An item's photo, or the drawn icon of an item that has none. */
export function Pic({ i, lazy = true }: { i: Item; lazy?: boolean }) {
  if (!i.img && !i.icon) return null
  return (
    <span className="cv-pic-box">
      {i.img ? <img src={`/img/${i.img}.jpg`} alt="" loading={lazy ? 'lazy' : undefined} /> : <span className="cv-pic"><Icon name={i.icon ?? 'ball'} size={48} /></span>}
    </span>
  )
}

export function Crumbs({ k, trail }: { k: Kit; trail: [string, string?][] }) {
  return (
    <nav className="cv-crumbs" aria-label="Putanja">
      <a href={k.link({ p: 'home' })}>Početna</a>
      {trail.map(([t, h]) => <span key={t}><span aria-hidden="true">/</span>{h ? <a href={h}>{t}</a> : <span>{t}</span>}</span>)}
    </nav>
  )
}

/** The links every site has at the bottom: its info pages, about, and the photo credits. */
export function InfoLinks({ k }: { k: Kit }) {
  return <>
    <a href={k.link({ p: 'about' })}>{k.c.about.title}</a>
    {k.c.pages?.map((p) => <a key={p.slug} href={k.link({ p: 'info', v: p.slug })}>{p.title}</a>)}
    {k.credits && <a href={k.link({ p: 'photos' })}>Fotografije</a>}
  </>
}

/** What an item's page adds under its text: the game or the tool it is. */
export function ItemExtra({ i }: { i: Item }) {
  if (i.sudoku) return <SudokuBoard key={i.slug} {...i.sudoku} />
  if (i.calc) return <CalcTool key={i.slug} kind={i.calc} />
  if (i.month !== undefined) return <CalendarMonth key={i.slug} month={i.month} />
  return null
}
