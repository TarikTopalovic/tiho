// A blog the way small ones are made: the name over a row of categories, posts newest first, and a sidebar with a
// note about the site, the categories, the most read posts and the archive. Recipes, knitting, garden, household.
import type { Item } from '..'
import Blocks from '../Blocks'
import { plural } from '../ui'
import { comments, monthOf, newest } from './format'
import { InfoLinks, Pic, type Kit } from './kit'

function Meta({ i, k }: { i: Item; k: Kit }) {
  const n = comments(i)
  return (
    <p className="bl-meta">
      {i.date && <span>{i.date}</span>}
      {i.by && <span>{i.by}</span>}
      <a href={k.link({ p: 'cat', v: i.cat })}>{i.cat}</a>
      {n > 0 && <span>{plural(n, ['komentar', 'komentara', 'komentara'])}</span>}
    </p>
  )
}

const post = (k: Kit, i: Item, lead = false) => {
  const href = k.link({ p: 'item', v: i.slug })
  return (
    <article key={i.slug} className={lead ? 'bl-post bl-lead' : 'bl-post'}>
      <a className="bl-img" href={href} tabIndex={-1} aria-hidden="true"><Pic i={i} lazy={!lead} /></a>
      <div className="bl-text">
        <h2 className="bl-h"><a href={href}>{i.name}</a></h2>
        <Meta i={i} k={k} />
        <p>{lead && i.intro ? i.intro : i.desc}</p>
        <a className="bl-more" href={href}>Pročitaj više<span className="sr-only">: {i.name}</span></a>
      </div>
    </article>
  )
}

function Home({ k }: { k: Kit }) {
  const posts = newest(k.c.items)
  const first = (k.c.lead && k.find(k.c.lead.slug)) || posts[0]
  const rest = posts.filter((i) => i !== first)
  return <>
    <h1 className="sr-only">{k.c.brand}</h1>
    {post(k, first, true)}
    <div className="bl-list">{rest.slice(0, 6).map((i) => post(k, i))}</div>
    {rest.length > 6 && (
      <section className="bl-older">
        <h2>Starije objave</h2>
        <ul>{rest.slice(6).map((i) => <li key={i.slug}><a href={k.link({ p: 'item', v: i.slug })}>{i.name}</a>{i.date && <span>{i.date}</span>}</li>)}</ul>
      </section>
    )}
    <Blocks cover={k.c.path} blocks={k.c.home} comments />
  </>
}

function Side({ k }: { k: Kit }) {
  const { c } = k
  const popular = [...c.items].sort((a, b) => (b.reviews ?? comments(b)) - (a.reviews ?? comments(a))).slice(0, 5)
  const archive = new Map<string, Item[]>()
  for (const i of newest(c.items)) { const m = monthOf(i.date); if (m) archive.set(m, [...(archive.get(m) ?? []), i]) }
  return (
    <aside className="bl-side" aria-label="Sa strane">
      <section className="bl-w"><h2>{c.about.title}</h2><p>{c.about.text[0]}</p><a href={k.link({ p: 'about' })}>Više o nama</a></section>
      <section className="bl-w"><h2>Kategorije</h2><ul>{c.cats.map((n) => <li key={n}><a href={k.link({ p: 'cat', v: n })}>{n}</a> <span>({c.items.filter((i) => i.cat === n).length})</span></li>)}</ul></section>
      <section className="bl-w"><h2>Najčitanije</h2><ol>{popular.map((i) => <li key={i.slug}><a href={k.link({ p: 'item', v: i.slug })}>{i.name}</a></li>)}</ol></section>
      {archive.size > 1 && <section className="bl-w"><h2>Arhiva</h2><ul>{[...archive].slice(0, 8).map(([m, is]) => <li key={m}><a href={k.link({ p: 'item', v: is[0].slug })}>{m}</a> <span>({is.length})</span></li>)}</ul></section>}
    </aside>
  )
}

export function Page({ k }: { k: Kit }) {
  const { c, route } = k
  const on = (x: boolean) => (x ? 'on' : undefined)
  return <>
    <header className="bl-head" data-dress="head">
      <div className="bl-mast">
        <a className="bl-title" data-dress="brand" href={k.link({ p: 'home' })}>{c.brand}</a>
        <p className="bl-tag">{c.tagline}</p>
      </div>
      {k.search}
      <nav className="bl-nav" aria-label="Kategorije">
        <a href={k.link({ p: 'home' })} className={on(route.p === 'home')}>Početna</a>
        {c.cats.map((n) => <a key={n} href={k.link({ p: 'cat', v: n })} className={on(route.p === 'cat' && route.v === n)}>{n}</a>)}
        <a href={k.link({ p: 'about' })} className={on(route.p === 'about')}>{c.about.title}</a>
      </nav>
    </header>
    <div className="bl-wrap">
      <main className="bl-main" data-dress="main">{k.ask}{k.body ?? <Home k={k} />}</main>
      <Side k={k} />
    </div>
    <footer className="bl-foot" data-dress="foot">
      <nav aria-label="Informacije"><InfoLinks k={k} /></nav>
      <p>{c.footer}</p>
    </footer>
  </>
}

export function List({ k, items }: { k: Kit; items: Item[] }) {
  return <div className="bl-list">{items.map((i) => post(k, i))}</div>
}
