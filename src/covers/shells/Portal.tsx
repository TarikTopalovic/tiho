// A news-style portal: the date, the name and a row of sections; the lead story with three more beside it, then the
// latest headlines of each section and a column of the most read. Football, day trips, school readings.
import type { Item } from '..'
import Blocks from '../Blocks'
import { comments, newest, today } from './format'
import { InfoLinks, Pic, type Kit } from './kit'

const Meta = ({ i }: { i: Item }) => <p className="pt-meta">{i.by && <span>{i.by}</span>}{i.date && <span>{i.date}</span>}{i.meta && <span>{i.meta}</span>}</p>

export function List({ k, items }: { k: Kit; items: Item[] }) {
  return <ul className="pt-list">
    {items.map((i) => (
      <li key={i.slug}>
        <a href={k.link({ p: 'item', v: i.slug })}><Pic i={i} /><span><b>{i.name}</b><span className="pt-meta"><span>{i.date}</span>{i.meta && <span>{i.meta}</span>}</span></span></a>
      </li>
    ))}
  </ul>
}

function Home({ k }: { k: Kit }) {
  const { c } = k
  const all = newest(c.items)
  const lead = (c.lead && k.find(c.lead.slug)) || all[0]
  const next = all.filter((i) => i !== lead).slice(0, 3)
  const popular = [...c.items].sort((a, b) => (b.reviews ?? comments(b)) - (a.reviews ?? comments(a))).slice(0, 5)
  const href = (i: Item) => k.link({ p: 'item', v: i.slug })
  return <>
    <div className="pt-top">
      <article className="pt-lead">
        {lead.img && <a className="pt-img" href={href(lead)} tabIndex={-1} aria-hidden="true"><Pic i={lead} lazy={false} /></a>}
        <h1 className="pt-h"><a href={href(lead)}>{c.lead?.title ?? lead.name}</a></h1>
        <p>{c.lead?.text ?? lead.desc}</p>
        <Meta i={lead} />
      </article>
      <div className="pt-next">
        {next.map((i) => (
          <article key={i.slug} className={i.img || i.icon ? 'pt-card' : 'pt-card pt-text'}>
            {(i.img || i.icon) && <a className="pt-img" href={href(i)} tabIndex={-1} aria-hidden="true"><Pic i={i} /></a>}
            <h2><a href={href(i)}>{i.name}</a></h2>
            <Meta i={i} />
          </article>
        ))}
      </div>
    </div>
    <div className="pt-cols">
      <div className="pt-secs">
        {c.cats.map((n) => {
          const its = all.filter((i) => i.cat === n && i !== lead).slice(0, 4)
          return its.length > 0 && <section key={n} className="pt-sec"><h2><a href={k.link({ p: 'cat', v: n })}>{n}</a></h2><List k={k} items={its} /></section>
        })}
      </div>
      <aside className="pt-aside" aria-label="Sa strane">
        <section><h2>Najčitanije</h2><ol>{popular.map((i) => <li key={i.slug}><a href={href(i)}>{i.name}</a></li>)}</ol></section>
        <section><h2>{c.about.title}</h2><p>{c.about.text[0]}</p><a href={k.link({ p: 'about' })}>Više o nama</a></section>
      </aside>
    </div>
    <Blocks cover={c.path} blocks={c.home} comments />
  </>
}

export function Page({ k }: { k: Kit }) {
  const { c, route } = k
  return <>
    <header className="pt-head" data-dress="head">
      <p className="pt-date">{today()}</p>
      <div className="pt-bar">
        <a className="pt-logo" data-dress="brand" href={k.link({ p: 'home' })}>{c.brand}</a>
        {k.search}
      </div>
      <nav className="pt-nav" aria-label="Rubrike">
        {c.cats.map((n) => <a key={n} href={k.link({ p: 'cat', v: n })} className={route.p === 'cat' && route.v === n ? 'on' : undefined}>{n}</a>)}
        <a href={k.link({ p: 'about' })} className={route.p === 'about' ? 'on' : undefined}>{c.about.title}</a>
      </nav>
    </header>
    <main className="pt-main" data-dress="main">{k.ask}{k.body ?? <Home k={k} />}</main>
    <footer className="pt-foot" data-dress="foot">
      <p><b>{c.brand}</b> {c.tagline}</p>
      <nav aria-label="Informacije"><InfoLinks k={k} /></nav>
      <p>{c.footer}</p>
    </footer>
  </>
}

