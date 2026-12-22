// A site that is a tool: the tool itself on the first screen, its other pages as a plain list under it.
// The weather, the word search, sudoku, calculators, the calendar.
import { useState } from 'react'
import type { Item } from '..'
import Blocks from '../Blocks'
import { ItemExtra } from '../Special'
import { WeatherHero } from '../WeatherParts'
import { InfoLinks, Pic, type Kit } from './kit'

export function List({ k, items }: { k: Kit; items: Item[] }) {
  return items.some((i) => i.img)
  ? <div className="tl-cards">{items.map((i) => <a key={i.slug} className="tl-card" href={k.link({ p: 'item', v: i.slug })}><Pic i={i} /><b>{i.name}</b><span>{i.meta ?? i.desc}</span></a>)}</div>
  : <ul className="tl-list">{items.map((i) => <li key={i.slug}><a href={k.link({ p: 'item', v: i.slug })}><b>{i.name}</b><span>{i.meta ?? i.desc}</span></a></li>)}</ul>
}

function Home({ k }: { k: Kit }) {
  const { c } = k
  const h = c.hero, top = h && k.find(h.slug)
  const [month] = useState(() => new Date().getMonth()) // a calendar opens on this month
  return <>
    {c.id === 'weather' ? <WeatherHero link={(v) => k.link({ p: 'item', v })} /> : h && top && (
      <section className="tl-tool">
        <h1>{h.title}</h1>
        <p>{h.text}</p>
        <ItemExtra i={top.month !== undefined ? { ...top, month } : top} />
      </section>
    )}
    <section className="tl-sec"><h2>{c.section}</h2><List k={k} items={c.items} /></section>
    <Blocks cover={c.path} blocks={c.home} />
  </>
}

export function Page({ k }: { k: Kit }) {
  const { c, route } = k
  return <>
    <header className="tl-head">
      <a className="tl-logo" href={k.link({ p: 'home' })}>{c.brand}</a>
      <nav className="tl-nav" aria-label="Glavni meni">
        {c.cats.map((n) => <a key={n} href={k.link({ p: 'cat', v: n })} className={route.p === 'cat' && route.v === n ? 'on' : undefined}>{n}</a>)}
        <a href={k.link({ p: 'about' })} className={route.p === 'about' ? 'on' : undefined}>{c.about.title}</a>
      </nav>
      {k.search}
    </header>
    <main className="tl-main">{k.ask}{k.body ?? <Home k={k} />}</main>
    <footer className="tl-foot">
      <p><b>{c.brand}</b> {c.tagline}</p>
      <nav aria-label="Informacije"><InfoLinks k={k} /></nav>
      <p>{c.footer}</p>
    </footer>
  </>
}

