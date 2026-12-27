// A web shop as most small ones look: a line about delivery, the logo, a long search and the basket, the categories
// under them; products in a grid with a price and a button; a footer with the shop's rules and address.
// LANA, the florist, the toy shop, the home textiles.
import { useState } from 'react'
import type { Item } from '..'
import Blocks from '../Blocks'
import { money } from '../ui'
import { InfoLinks, Pic, type Kit } from './kit'

function Product({ i, k }: { i: Item; k: Kit }) {
  const [added, setAdded] = useState(false)
  return (
    <div className="sp-prod">
      <a href={k.link({ p: 'item', v: i.slug })}>
        <span className="sp-img"><Pic i={i} />{i.badge && <span className="sp-badge">{i.badge}</span>}</span>
        <span className="sp-name">{i.name}</span>
        {i.price != null && <span className="sp-price">{money(i.price)}{i.old && <s>{money(i.old)}</s>}</span>}
      </a>
      {k.c.shop && i.price != null && <button type="button" className="sp-add" onClick={() => { k.add(i); setAdded(true) }}>{added ? k.c.shop.added : k.c.shop.add}<span className="sr-only">: {i.name}</span></button>}
    </div>
  )
}

export function List({ k, items }: { k: Kit; items: Item[] }) {
  const [sort, setSort] = useState('')
  const price = (i: Item) => i.price ?? 0
  const list = sort === 'low' ? [...items].sort((a, b) => price(a) - price(b)) : sort === 'high' ? [...items].sort((a, b) => price(b) - price(a)) : items
  return <>
    {items.length > 3 && (
      <label className="sp-sort">Poredaj
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">Preporučeno</option><option value="low">Cijena: od najniže</option><option value="high">Cijena: od najviše</option>
        </select>
      </label>
    )}
    <div className="sp-grid">{list.map((i) => <Product key={i.slug} i={i} k={k} />)}</div>
  </>
}

function Home({ k }: { k: Kit }) {
  const { c } = k
  const h = c.lead, top = h && k.find(h.slug)
  return <>
    <h1 className="sr-only">{k.c.brand}</h1>
    {h && top && (
      <a className="sp-banner" href={k.link({ p: 'item', v: h.slug })}>
        <Pic i={top} lazy={false} />
        <span className="sp-banner-text"><b>{h.title}</b><span>{h.text}</span><span className="sp-btn">{h.cta}</span></span>
      </a>
    )}
    <ul className="sp-cats" aria-label="Kategorije">
      {c.cats.map((n) => <li key={n}><a href={k.link({ p: 'cat', v: n })}><Pic i={c.items.find((i) => i.cat === n)!} /><span>{n}</span></a></li>)}
    </ul>
    <section className="sp-sec"><h2>{c.section}</h2><div className="sp-grid">{c.items.slice(0, 12).map((i) => <Product key={i.slug} i={i} k={k} />)}</div></section>
    {c.info?.lines && <ul className="sp-info">{c.info.lines.map((l) => <li key={l}>{l}</li>)}</ul>}
    <Blocks cover={c.path} blocks={c.home} comments />
  </>
}

const bag = <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" d="M5 8h14l-1.2 11H6.2zM9 8a3 3 0 0 1 6 0" /></svg>

export function Page({ k }: { k: Kit }) {
  const { c, route } = k
  return <>
    {c.strip && <p className="sp-strip" data-dress="strip">{c.strip}</p>}
    <header className="sp-head" data-dress="head">
      <a className="sp-logo" data-dress="brand" href={k.link({ p: 'home' })}>{c.brand}</a>
      {k.search}
      {c.shop && <a className="sp-cart" href={k.link({ p: 'cart' })} aria-label={`Korpa, ${k.count}`}>{bag}<span aria-hidden="true">Korpa</span>{k.count > 0 && <b aria-hidden="true">{k.count}</b>}</a>}
      <nav className="sp-nav" aria-label="Kategorije">
        {c.cats.map((n) => <a key={n} href={k.link({ p: 'cat', v: n })} className={route.p === 'cat' && route.v === n ? 'on' : undefined}>{n}</a>)}
        <a href={k.link({ p: 'about' })} className={route.p === 'about' ? 'on' : undefined}>{c.about.title}</a>
      </nav>
    </header>
    <main className="sp-main" data-dress="main">{k.ask}{k.body ?? <Home k={k} />}</main>
    <footer className="sp-foot" data-dress="foot">
      <div className="sp-foot-cols">
        <section><h2>{c.brand}</h2><p>{c.about.text[0]}</p></section>
        <nav aria-label="Kupovina"><h2>Kupovina</h2><InfoLinks k={k} /></nav>
        <nav aria-label="Sve kategorije"><h2>Kategorije</h2>{c.cats.map((n) => <a key={n} href={k.link({ p: 'cat', v: n })}>{n}</a>)}</nav>
        {c.info && (c.info.address || c.info.hours) && (
          <section><h2>Prodavnica</h2>{c.info.address && <p>{c.info.address}</p>}
            {c.info.hours && <dl>{c.info.hours.map(([d, t]) => <div key={d}><dt>{d}</dt><dd>{t}</dd></div>)}</dl>}</section>
        )}
      </div>
      <p className="sp-legal">{c.footer}</p>
    </footer>
  </>
}

