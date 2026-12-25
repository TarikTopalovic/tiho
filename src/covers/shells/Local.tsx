// A local business's own site: its name over a photo of the place, the menu or price list, how to reach it and when
// it is open. One page you scroll, as such sites are. The pizzeria, the hair salon, the cake shop, the tailor.
import type { Item } from '..'
import Blocks from '../Blocks'
import { money } from '../ui'
import { InfoLinks, type Kit } from './kit'

export function List({ k, items }: { k: Kit; items: Item[] }) {
  return <ul className="lc-menu">
    {items.map((i) => (
      <li key={i.slug}>
        <a href={k.link({ p: 'item', v: i.slug })}>
          <span className="lc-name">{i.name}</span>
          {i.price != null && <span className="lc-price">{money(i.price)}</span>}
          <span className="lc-desc">{i.desc}</span>
        </a>
      </li>
    ))}
  </ul>
}

function Home({ k }: { k: Kit }) {
  const { c } = k
  const h = c.lead, top = h && k.find(h.slug)
  return <>
    <section className="lc-intro">
      {top?.img && <img src={`/img/${top.img}.jpg`} alt="" />}
      <div className="lc-intro-text">
        <h1>{c.brand}</h1>
        <p className="lc-tag">{c.tagline}</p>
        {h && <p className="lc-offer"><b>{h.title}.</b> {h.text}</p>}
        {h && <a className="lc-btn" href="#ponuda">{h.cta}</a>}
      </div>
    </section>
    <section id="ponuda" className="lc-sec">
      <h2>{c.section}</h2>
      {c.cats.map((n) => <div key={n} className="lc-group"><h3>{n}</h3><List k={k} items={c.items.filter((i) => i.cat === n)} /></div>)}
    </section>
    {c.list && <section className="lc-sec"><h2>{c.list.title}</h2><ul className="lc-rows">{c.list.rows.map(([a, b]) => <li key={a}><span>{a}</span><b>{b}</b></li>)}</ul></section>}
    <Blocks cover={c.path} blocks={c.home} comments />
    <section id="o-nama" className="lc-sec lc-about"><h2>{c.about.title}</h2><p>{c.about.text[0]}</p><a href={k.link({ p: 'about' })}>Više o nama</a></section>
    {c.info && (
      <section id="kontakt" className="lc-sec lc-contact">
        <h2>Gdje smo i kada radimo</h2>
        {c.info.address && <p className="lc-addr">{c.info.address}</p>}
        {c.info.hours && <dl>{c.info.hours.map(([d, t]) => <div key={d}><dt>{d}</dt><dd>{t}</dd></div>)}</dl>}
        {c.info.lines && <ul>{c.info.lines.map((l) => <li key={l}>{l}</li>)}</ul>}
      </section>
    )}
  </>
}

export function Page({ k }: { k: Kit }) {
  const { c } = k
  const home = k.link({ p: 'home' })
  return <>
    <header className="lc-head" data-dress="head">
      <a className="lc-logo" data-dress="brand" href={home}>{c.brand}</a>
      <nav className="lc-nav" aria-label="Glavni meni">
        <a href={home + '#ponuda'}>{c.section}</a>
        <a href={k.link({ p: 'about' })}>{c.about.title}</a>
        {c.info && <a href={home + '#kontakt'}>Kontakt</a>}
        {c.shop && <a href={k.link({ p: 'cart' })} aria-label={`Korpa, ${k.count}`}>Korpa{k.count > 0 && <b aria-hidden="true"> {k.count}</b>}</a>}
      </nav>
      {k.search}
    </header>
    <main className="lc-main" data-dress="main">{k.ask}{k.body ?? <Home k={k} />}</main>
    <footer className="lc-foot" data-dress="foot">
      <p><b>{c.brand}</b>{c.info?.address && <span>{c.info.address}</span>}</p>
      <nav aria-label="Informacije"><InfoLinks k={k} /></nav>
      <p>{c.footer}</p>
    </footer>
  </>
}

