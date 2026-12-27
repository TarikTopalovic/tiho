import { useEffect, useState } from 'react'
import Blocks from './covers/Blocks'
import { allCredits, type Cover as C, type Item } from './covers'
// Each cover's own parts and styles. Imported here, not from the data files: the server reads those in plain Node.
import { view as arenaView } from './covers/arena.view'
import { view as boutiqueView } from './covers/boutique.view'
import { view as cosakView } from './covers/cosak.view'
import { view as enaView } from './covers/ena.view'
import { view as footballView } from './covers/football.view'
import { view as kuharView } from './covers/kuhar.view'
import { view as nanaView } from './covers/nana.view'
import { view as pizzaView } from './covers/pizza.view'
import { view as recipeView } from './covers/recipe.view'
import { view as weatherView } from './covers/weather.view'
import { view as wordsearchView } from './covers/wordsearch.view'
import { money, plural, Share } from './covers/ui'
import type { Ctx, Line, View } from './covers/view'
import AskPlace from './covers/AskPlace'
import { Pic } from './covers/Special'
import { CityTag } from './covers/WeatherParts'
import { link as url, parse, type Route } from './covers/urls'
import { placeOrder } from './order'

const VIEWS: Record<string, View> = { recipe: recipeView, pizza: pizzaView, boutique: boutiqueView, weather: weatherView, wordsearch: wordsearchView, football: footballView,
  kuhar: kuharView, arena: arenaView, cosak: cosakView, nana: nanaView, ena: enaView }

// A small, real-looking site: every link goes somewhere and every page has its own address (#/...),
// title and Back button, the way a normal recipe blog or web shop behaves.
const norm = (s: string) => s.trim().toLowerCase()
const words = (i: Item) => [i.name, i.desc, i.cat, i.intro, ...(i.puzzle?.words ?? []), ...(i.sections ?? []).flatMap((s) => s.items)].join(' ').toLowerCase()

const saved = (c: C): Line[] => { // the basket survives going from page to page, like any shop's
  try { return (JSON.parse(sessionStorage.getItem('korpa-' + c.id) ?? '[]') as Line[]).flatMap((l) => { const item = c.items.find((i) => i.slug === l.item.slug); return item ? [{ ...l, item }] : [] }) } catch { return [] }
}

// `at` is the address being written out by scripts/prerender.ts; in the browser it is the address bar.
export default function Cover({ c, onDoor, at }: { c: C; onDoor: (q: string) => Promise<'open' | 'search' | 'unchecked'>; at?: string }) {
  const route = parse(at ?? location.pathname, at ? '' : location.search, c.cats)
  const V = VIEWS[c.id] ?? {}
  const [q, setQ] = useState('')
  const [cart, setCart] = useState<Line[]>(() => (typeof sessionStorage === 'undefined' ? [] : saved(c)))
  useEffect(() => { if (cart.length) sessionStorage.setItem('korpa-' + c.id, JSON.stringify(cart)); else sessionStorage.removeItem('korpa-' + c.id) }, [cart, c])
  const link = (r: Route) => url(c.path, r)
  const find = (slug: string) => c.items.find((i) => i.slug === slug)

  const item = route.p === 'item' ? find(route.v) : undefined
  const info = route.p === 'info' ? c.pages?.find((x) => x.slug === route.v) : undefined
  const page = info ? info.title : route.p === 'cat' ? route.v : item?.name ?? (route.p === 'about' ? c.about.title : route.p === 'cart' ? 'Korpa' : route.p === 'photos' ? 'Fotografije' : route.p === 'search' ? `Pretraga: ${route.v}` : '')
  useEffect(() => { document.title = page && !V.keepTitle ? `${page} – ${c.brand}` : c.title }, [page, c, V.keepTitle])
  // every photo this cover shows, for the credits page
  const photos = [...new Map([...c.items.flatMap((i) => (i.img ? [[i.img, i.name] as const] : [])),
    ...[...(c.home ?? []), ...(c.pages ?? []).flatMap((p) => p.blocks), ...c.items.flatMap((i) => i.blocks ?? [])]
      .flatMap((b) => (b.type === 'gallery' ? b.items : b.type === 'cards' ? b.items.flatMap((i) => (i.img ? [[i.img, i.title] as const] : [])) : []))])]

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const v = q.trim()
    if (!v) return
    const door = await onDoor(v) // src/door.ts; opening the help leaves no history entry
    if (door === 'open') setQ('')
    // 'unchecked': the help file didn't load, so this may be the word. A search would write it into the address bar,
    // the title and the history, so nothing happens; the next try loads the file again.
    else if (door === 'search') location.assign(link({ p: 'search', v }))
  }

  function add(i: Item, opt?: { name: string; add?: number }, qty = 1) {
    const key = i.slug + '|' + (opt?.name ?? '')
    setCart((cs) => cs.some((l) => l.key === key)
      ? cs.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l))
      : [...cs, { key, item: i, opt: opt?.name, unit: (i.price ?? 0) + (opt?.add ?? 0), qty }])
  }
  const count = cart.reduce((n, l) => n + l.qty, 0)

  // plain render helpers (not components), so typing in the search doesn't remount the grid
  const card = (i: Item) => (
    <a className="cv-card" key={i.slug} href={link({ p: 'item', v: i.slug })}>
      <span className="cv-card-img">{i.img ? <img src={`/img/${i.img}.jpg`} alt={i.name} loading="lazy" /> : <Pic i={i} />}{i.city !== undefined && <CityTag city={i.city} />}{i.badge && <span className="cv-badge">{i.badge}</span>}</span>
      <span className="cv-card-body">
        <span className="cv-card-name">{i.name}</span>
        {i.price != null
          ? <span className="cv-price">{money(i.price)}{i.old && <s>{money(i.old)}</s>}</span>
          : <span className="cv-card-meta">{i.meta}{i.rating != null && ` · ★\u00a0${i.rating.toFixed(1).replace('.', ',')}`}</span>}
        <span className="cv-card-desc">{i.desc}</span>
      </span>
    </a>
  )
  const grid = (items: Item[]) => <div className="cv-grid">{items.map(card)}</div>
  const crumbs = (trail: [string, string?][]) => (
    <nav className="cv-crumbs" aria-label="Putanja">
      <a href={link({ p: 'home' })}>Početna</a>
      {trail.map(([t, h]) => <span key={t}><span aria-hidden="true">/</span>{h ? <a href={h}>{t}</a> : <span>{t}</span>}</span>)}
    </nav>
  )

  const ctx: Ctx = { c, route, link, find, card, grid, crumbs, cart, add, door: onDoor }
  const Own = info ? V.pages?.[info.slug] : undefined

  let body: React.ReactNode
  if (route.p === 'item' && item && V.Item) body = <V.Item key={item.slug} {...ctx} i={item} />
  else if (route.p === 'item' && item) body = <ItemPage key={item.slug} i={item} c={c} add={add} brief={V.brief} crumbs={crumbs([[item.cat, link({ p: 'cat', v: item.cat })], [item.name]])}
    related={grid([...c.items.filter((x) => x.cat === item.cat && x !== item), ...c.items.filter((x) => x.cat !== item.cat)].slice(0, 4))} />
  else if (route.p === 'cat' || route.p === 'search') {
    const list = route.p === 'cat' ? c.items.filter((i) => i.cat === route.v) : c.items.filter((i) => words(i).includes(norm(route.v)))
    body = V.List ? <V.List {...ctx} title={route.p === 'cat' ? route.v : `Rezultati za „${route.v}”`} items={list} /> : (
      <section className="cv-section">
        {crumbs([[route.p === 'cat' ? route.v : 'Pretraga']])}
        <div className="cv-title-row">
          <h1>{route.p === 'cat' ? route.v : `Rezultati za „${route.v}”`}</h1>
          <span className="cv-count">{plural(list.length, c.unit)}</span>
        </div>
        {route.p === 'cat' && c.catText?.[route.v] && <p className="cv-prose">{c.catText[route.v]}</p>}
        {list.length ? grid(list) : <p className="cv-none">Nema rezultata. Probaj drugu riječ ili pogledaj <a href={link({ p: 'home' })}>sve {c.unit[2]}</a>.</p>}
      </section>
    )
  } else if (route.p === 'about') body = (
    <section className="cv-section cv-prose">{crumbs([[c.about.title]])}<h1>{c.about.title}</h1>{c.about.text.map((t) => <p key={t}>{t}</p>)}</section>
  )
  else if (info) body = <div className="cv-page">{crumbs([[info.title]])}<h1>{info.title}</h1>{Own && <Own {...ctx} />}<Blocks cover={c.path} blocks={info.blocks} /></div>
  else if (route.p === 'photos') body = (
    <section className="cv-section cv-prose">
      {crumbs([['Fotografije']])}<h1>Fotografije</h1>
      <p>Fotografije su s Wikimedia Commons, pod slobodnim licencama. Neke su izrezane ili zamućene.</p>
      <ul className="cv-credits">{photos.map(([img, name]) => { const k = allCredits[img]; return k && <li key={img}><a href={k.url} rel="noreferrer noopener" target="_blank">{name}</a><span>{k.author} · {k.license}</span></li> })}</ul>
    </section>
  )
  else if (route.p === 'cart' && c.shop) body = <CartPage c={c} cart={cart} setCart={setCart} crumbs={crumbs([['Korpa']])} onDoor={onDoor} top={V.CartTop && <V.CartTop {...ctx} total={cart.reduce((s, l) => s + l.unit * l.qty, 0)} />} />
  else if (V.Home) body = <V.Home {...ctx} />
  else body = (
    <>
      <a className="cv-hero" href={link({ p: 'item', v: c.heroSlug })}>
        {find(c.heroSlug)!.img ? <img src={`/img/${find(c.heroSlug)!.img}.jpg`} alt="" /> : <span className="cv-hero-art">{find(c.heroSlug)!.puzzle ? [...find(c.heroSlug)!.cat.toUpperCase()].slice(0, 6).map((l, n) => <span key={n}>{l}</span>) : <Pic i={find(c.heroSlug)!} size={96} />}</span>}
        <span className="cv-hero-text">
          <span className="cv-kicker">{c.kicker}</span>
          <span className="cv-h1">{c.hero}</span>
          <span className="cv-lead">{c.heroText}</span>
          <span className="cv-cta">{c.cta}</span>
        </span>
      </a>
      {c.perks && <ul className="cv-perks">{c.perks.map((p) => <li key={p}>{p}</li>)}</ul>}
      <section className="cv-section"><h2>{c.section}</h2>{grid(c.items)}</section>
      {c.list && (
        <section className="cv-section">
          <h2>{c.list.title}</h2>
          <ul className="cv-list">{c.list.rows.map(([a, b]) => <li key={a}><span>{a}</span><b>{b}</b></li>)}</ul>
        </section>
      )}
      <Blocks cover={c.path} blocks={c.home} />
      <section className="cv-about"><h2>{c.about.title}</h2><p>{c.about.text[0]}</p><a href={link({ p: 'about' })}>Pročitaj više</a></section>
    </>
  )

  return (
    <div className={`cover c-${c.id}${V.className ? ' ' + V.className : ''}`}>
      {c.strip && <div className="cv-strip">{c.strip}</div>}
      <header className="cv-head">
        <div className="cv-bar">
          <a className="cv-brand" href={link({ p: 'home' })}>{c.brand}</a>
          <span className="cv-tag">{c.tagline}</span>
          {V.Tools && <V.Tools {...ctx} />}
          {c.shop && (
            <a className="cv-cart" href={link({ p: 'cart' })} aria-label={`Korpa, ${count}`}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" d="M5 8h14l-1.2 11H6.2zM9 8a3 3 0 0 1 6 0" /></svg>
              {count > 0 && <span className="cv-dot">{count}</span>}
            </a>
          )}
        </div>
        <nav className="cv-nav">
          {V.Nav ? <V.Nav {...ctx} /> : <>
            {c.cats.map((n) => <a key={n} href={link({ p: 'cat', v: n })} className={route.p === 'cat' && route.v === n ? 'on' : ''}>{n}</a>)}
            <a href={link({ p: 'about' })} className={route.p === 'about' ? 'on' : ''}>O nama</a>
          </>}
        </nav>
        {!(V.ownSearch && route.p === 'home') && (
          <form className="cv-search" role="search" method="dialog" onSubmit={submit}>
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={c.search} aria-label={c.search} autoComplete="off" enterKeyHint="search" />
            <button type="submit" aria-label="Traži">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m20 20-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
          </form>
        )}
      </header>
      {V.Under && <V.Under {...ctx} />}

      <main className="cv-main">
        <AskPlace text={c.id === 'weather' ? 'Dozvoli lokaciju i vidi prognozu tačno za mjesto na kojem si.' : 'Dozvoli lokaciju da ti prikažemo sadržaj za tvoj kraj.'} />
        {body}
      </main>

      <footer className="cv-foot">
        {V.Foot && <V.Foot {...ctx} />}
        <div className="cv-foot-cols">
          <div className="cv-foot-brand"><b>{c.brand}</b><span>{c.tagline}</span><span>{c.about.text[0]}</span></div>
          <nav aria-label="Kategorije"><b>Kategorije</b>{c.cats.map((n) => <a key={n} href={link({ p: 'cat', v: n })}>{n}</a>)}</nav>
          <nav aria-label="Popularno"><b>Popularno</b>{c.items.slice(0, 6).map((i) => <a key={i.slug} href={link({ p: 'item', v: i.slug })}>{i.name}</a>)}</nav>
          <nav aria-label="Informacije"><b>Informacije</b><a href={link({ p: 'about' })}>O nama</a>{c.pages?.map((p) => <a key={p.slug} href={link({ p: 'info', v: p.slug })}>{p.title}</a>)}{photos.length > 0 && <a href={link({ p: 'photos' })}>Fotografije</a>}</nav>
        </div>
        <div className="cv-foot-end"><span>{c.footer}</span><a href={link({ p: 'home' })}>Početna stranica</a></div>
      </footer>
    </div>
  )
}

function ItemPage({ i, c, add, crumbs, related, brief }: { i: Item; c: C; add: (i: Item, o?: { name: string; add?: number }) => void; crumbs: React.ReactNode; related: React.ReactNode; brief?: boolean }) {
  const [opt, setOpt] = useState(0)
  const [added, setAdded] = useState(false)
  const o = i.options?.values[opt]
  const facts = i.facts && <dl className="cv-facts">{i.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
  const tip = i.tip && <aside className="cv-tip"><b>Savjet</b><p>{i.tip}</p></aside>
  return (
    <article className="cv-section">
      {crumbs}
      <div className={`cv-item${i.puzzle ? ' solo' : ''}`}>
        {i.img ? <img className="cv-item-img" src={`/img/${i.img}.jpg`} alt={i.name} /> : !i.puzzle && <span className="cv-item-img cv-item-art"><Pic i={i} size={96} /></span>}
        <div className="cv-item-info">
          {i.badge && <span className="cv-chip">{i.badge}</span>}
          <h1>{i.name}</h1>
          {i.by && <p className="cv-byline">{i.rating != null && `★ ${i.rating.toFixed(1).replace('.', ',')} (${i.reviews} ocjena) · `}{i.by} · {i.date}</p>}
          {i.price != null && <p className="cv-price big">{money(i.price + (o?.add ?? 0))}{i.old && <s>{money(i.old)}</s>}</p>}
          {brief ? i.desc && <p className="cv-lead">{i.desc}</p> : i.intro && <p className="cv-lead">{i.intro}</p>}
          {!brief && facts}
          {i.options && (
            <fieldset className="cv-opts">
              <legend>{i.options.label}</legend>
              <div>{i.options.values.map((v, n) => <button type="button" key={v.name} className={n === opt ? 'on' : ''} aria-pressed={n === opt} onClick={() => setOpt(n)}>{v.name}</button>)}</div>
            </fieldset>
          )}
          {c.shop && (
            <div className="cv-buy">
              <button type="button" className="cv-cta" onClick={() => { add(i, o); setAdded(true) }}>{c.shop.add}</button>
              {added && <a href={url(c.path, { p: 'cart' })}>✓ {c.shop.added}. Pogledaj korpu</a>}
            </div>
          )}
        </div>
      </div>
      {i.sections?.map((s) => {
        const L = s.ordered ? 'ol' : 'ul'
        return <section key={s.title} className="cv-block"><h2>{s.title}</h2><L className={s.ordered ? 'cv-steps' : 'cv-bullets'}>{s.items.map((x) => <li key={x}>{x}</li>)}</L></section>
      })}
      {brief && (i.intro || i.facts || i.blocks?.length || i.tip) && (
        <details className="pz-more">
          <summary>Više o jelu<span aria-hidden="true">›</span></summary>
          {i.intro && <p className="cv-lead">{i.intro}</p>}
          {facts}
          <Blocks cover={c.path} blocks={i.blocks} />
          {tip}
        </details>
      )}
      <Share i={i} />
      {!brief && <Blocks cover={c.path} blocks={i.blocks} />}
      {!brief && tip}
      <section className="cv-section"><h2>{c.shop ? 'Možda vam se svidi' : 'Probajte i ovo'}</h2>{related}</section>
    </article>
  )
}

type Door = (q: string) => Promise<'open' | 'search' | 'unchecked'>

export function CartPage({ c, cart, setCart, crumbs, onDoor, top }: { c: Pick<C, 'path' | 'shop'>; cart: Line[]; setCart: React.Dispatch<React.SetStateAction<Line[]>>; crumbs: React.ReactNode; onDoor: Door; top?: React.ReactNode }) {
  const home = url(c.path, { p: 'home' })
  const [tried, setTried] = useState<'closed' | 'done' | null>(null)
  const [busy, setBusy] = useState(false)
  const [code, setCode] = useState('')
  const [bad, setBad] = useState(false)
  // The discount code is a second door, natural in a shop: the secret word opens the help, any other code is just
  // "not valid", and nothing reaches the address bar or the history either way.
  async function apply(e: React.FormEvent) {
    e.preventDefault()
    if (!code.trim()) return
    const door = await onDoor(code)
    setBad(door !== 'open')
    if (door === 'open') setCode('')
  }
  // Checkout is "off" for everyone, except that certain items place the visitor's standing order (src/order.ts), when they have one.
  async function order() {
    setBusy(true)
    const sent = cart.some((l) => l.item.order) && (await placeOrder())
    setTried(sent ? 'done' : 'closed')
    setBusy(false)
  }
  const qty = (key: string, d: number) => setCart((cs) => cs.map((l) => (l.key === key ? { ...l, qty: l.qty + d } : l)).filter((l) => l.qty > 0))
  const total = cart.reduce((s, l) => s + l.unit * l.qty, 0)
  const codeForm = (
    <form className="cv-code" method="dialog" onSubmit={apply}>
      <label htmlFor="cv-code">Kod za popust</label>
      <div>
        <input id="cv-code" value={code} onChange={(e) => { setCode(e.target.value); setBad(false) }} autoComplete="off" autoCapitalize="off" spellCheck={false} />
        <button type="submit" className="cv-cta">Primijeni</button>
      </div>
      {bad && <p className="cv-notice" role="status">Kod nije važeći.</p>}
    </form>
  )
  return (
    <section className="cv-section">
      {crumbs}
      <h1>Korpa</h1>
      {top}
      {!cart.length ? <><p className="cv-none">Korpa je prazna. <a href={home}>Nastavi kupovinu</a></p>{codeForm}</> : (
        <>
          <ul className="cv-lines">
            {cart.map((l) => (
              <li key={l.key}>
                <img src={`/img/${l.item.img}.jpg`} alt="" />
                <span className="cv-line-info"><b>{l.item.name}</b>{l.opt && <span>{l.opt}</span>}<span>{money(l.unit)}</span></span>
                <span className="cv-qty">
                  <button type="button" aria-label="Manje" onClick={() => qty(l.key, -1)}>−</button>
                  <span>{l.qty}</span>
                  <button type="button" aria-label="Više" onClick={() => qty(l.key, 1)}>+</button>
                </span>
              </li>
            ))}
          </ul>
          <p className="cv-total"><span>Ukupno</span><b>{money(total)}</b></p>
          {codeForm}
          <button type="button" className="cv-cta wide" disabled={busy} onClick={order}>Naruči</button>
          {tried && <p className="cv-notice" role="status">{tried === 'done' ? c.shop!.done : c.shop!.closed}</p>}
        </>
      )}
    </section>
  )
}
