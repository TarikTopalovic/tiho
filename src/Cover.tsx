import { useEffect, useState } from 'react'
import Blocks from './covers/Blocks'
// Each cover's own styles for the long sections. Imported here, not in the data files: the server reads those in plain Node.
import './covers/boutique.css'
import './covers/calc.css'
import './covers/calendar.css'
import './covers/football.css'
import './covers/pizza.css'
import './covers/recipe.css'
import './covers/sudoku.css'
import './covers/weather.css'
import './covers/wordsearch.css'
import './covers/shells/shells.css'
import { allCredits, type Cover as C, type Item } from './covers'
import AskPlace from './covers/AskPlace'
import { CITIES } from './covers/forecast'
import { SHELLS } from './covers/shells'
import { money, plural } from './covers/shells/format'
import { Crumbs, Pic, type Kit } from './covers/shells/kit'
import { ItemExtra } from './covers/Special'
import { link as url, parse } from './covers/urls'
import { CityForecast } from './covers/WeatherParts'
import { placeOrder } from './order'

// A small, real-looking site: every link goes somewhere and every page has its own address, title and Back button.
// This file is what all covers share (the address, the basket, the search that is also the door, and the pages
// every site has); how a page is laid out is up to the cover's shell (covers/shells): a blog, a shop, a local
// business, a portal or a tool.
const norm = (s: string) => s.trim().toLowerCase()
const words = (i: Item) => [i.name, i.desc, i.cat, i.intro, ...(i.puzzle?.words ?? []), ...(i.sections ?? []).flatMap((s) => s.items)].join(' ').toLowerCase()

type Line = { key: string; item: Item; opt?: string; unit: number; qty: number }

const saved = (c: C): Line[] => { // the basket survives going from page to page, like any shop's
  try { return (JSON.parse(sessionStorage.getItem('korpa-' + c.id) ?? '[]') as Line[]).flatMap((l) => { const item = c.items.find((i) => i.slug === l.item.slug); return item ? [{ ...l, item }] : [] }) } catch { return [] }
}

// `at` is the address being written out by scripts/prerender.ts; in the browser it is the address bar.
export default function Cover({ c, onDoor, at }: { c: C; onDoor: (q: string) => Promise<'open' | 'search' | 'unchecked'>; at?: string }) {
  const route = parse(at ?? location.pathname, at ? '' : location.search, c.cats)
  const [q, setQ] = useState('')
  const [cart, setCart] = useState<Line[]>(() => (typeof sessionStorage === 'undefined' ? [] : saved(c)))
  useEffect(() => { if (cart.length) sessionStorage.setItem('korpa-' + c.id, JSON.stringify(cart)); else sessionStorage.removeItem('korpa-' + c.id) }, [cart, c])
  const find = (slug: string) => c.items.find((i) => i.slug === slug)
  const S = SHELLS[c.shell]

  const item = route.p === 'item' ? find(route.v) : undefined
  const info = route.p === 'info' ? c.pages?.find((x) => x.slug === route.v) : undefined
  const page = info ? info.title : route.p === 'cat' ? route.v : item?.name ?? (route.p === 'about' ? c.about.title : route.p === 'cart' ? 'Korpa' : route.p === 'photos' ? 'Fotografije' : route.p === 'search' ? `Pretraga: ${route.v}` : '')
  useEffect(() => { document.title = page ? `${page} – ${c.brand}` : c.title }, [page, c])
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
    else if (door === 'search') location.assign(url(c.path, { p: 'search', v }))
  }

  function add(i: Item, opt?: { name: string; add?: number }) {
    const key = i.slug + '|' + (opt?.name ?? '')
    setCart((cs) => cs.some((l) => l.key === key)
      ? cs.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l))
      : [...cs, { key, item: i, opt: opt?.name, unit: (i.price ?? 0) + (opt?.add ?? 0), qty: 1 }])
  }

  // The pieces every page shares; `body` (this address's page) is added once it is known, below.
  const k: Kit = {
    c, route, find, link: (r) => url(c.path, r), count: cart.reduce((n, l) => n + l.qty, 0), add: (i) => add(i), body: null, credits: photos.length > 0,
    ask: c.place ? <AskPlace text={c.place} /> : null,
    search: (
      <form className="cv-search" role="search" method="dialog" onSubmit={submit}>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={c.search} aria-label={c.search} autoComplete="off" enterKeyHint="search" />
        <button type="submit" aria-label="Traži">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m20 20-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </button>
      </form>
    ),
  }
  const crumbs = (trail: [string, string?][]) => <Crumbs k={k} trail={trail} />
  const related = (i: Item) => [...c.items.filter((x) => x.cat === i.cat && x !== i), ...c.items.filter((x) => x.cat !== i.cat)].slice(0, 4)

  let body: React.ReactNode = null
  if (item && item.city !== undefined) body = (
    <article className="cv-section">
      {crumbs([[item.cat, k.link({ p: 'cat', v: item.cat })], [item.name]])}
      <header className="wx-banner">
        <img src={`/img/${item.img}.jpg`} alt={item.name} />
        <div><h1>{item.name}</h1><p>{item.cat}, {CITIES[item.city].alt} m nadmorske visine</p></div>
      </header>
      <CityForecast city={item.city} />
      <section className="cv-block">
        <h2>O gradu</h2>
        <p className="cv-lead">{item.intro}</p>
        <dl className="cv-facts">{item.facts!.map(([f, v]) => <div key={f}><dt>{f}</dt><dd>{v}</dd></div>)}</dl>
      </section>
      <Blocks cover={c.path} blocks={item.blocks} />
      <section className="cv-section"><h2>Drugi gradovi</h2><S.List k={k} items={c.items.filter((x) => x !== item).slice(0, 4)} /></section>
    </article>
  )
  else if (item) body = <ItemPage key={item.slug} i={item} c={c} add={add} crumbs={crumbs([[item.cat, k.link({ p: 'cat', v: item.cat })], [item.name]])} related={<S.List k={k} items={related(item)} />} />
  else if (route.p === 'cat' || route.p === 'search') {
    const list = route.p === 'cat' ? c.items.filter((i) => i.cat === route.v) : c.items.filter((i) => words(i).includes(norm(route.v)))
    body = (
      <section className="cv-section">
        {crumbs([[route.p === 'cat' ? route.v : 'Pretraga']])}
        <div className="cv-title-row">
          <h1>{route.p === 'cat' ? route.v : `Rezultati za „${route.v}”`}</h1>
          <span className="cv-count">{plural(list.length, c.unit)}</span>
        </div>
        {route.p === 'cat' && c.catText?.[route.v] && <p className="cv-prose">{c.catText[route.v]}</p>}
        {list.length ? <S.List k={k} items={list} /> : <p className="cv-none">Nema rezultata. Probaj drugu riječ ili pogledaj <a href={k.link({ p: 'home' })}>sve {c.unit[2]}</a>.</p>}
      </section>
    )
  } else if (route.p === 'about') body = (
    <section className="cv-section cv-prose">{crumbs([[c.about.title]])}<h1>{c.about.title}</h1>{c.about.text.map((t) => <p key={t}>{t}</p>)}</section>
  )
  else if (info) body = <div className="cv-page">{crumbs([[info.title]])}<h1>{info.title}</h1><Blocks cover={c.path} blocks={info.blocks} /></div>
  else if (route.p === 'photos') body = (
    <section className="cv-section cv-prose">
      {crumbs([['Fotografije']])}<h1>Fotografije</h1>
      <p>Fotografije su s Wikimedia Commons, pod slobodnim licencama.</p>
      <ul className="cv-credits">{photos.map(([img, name]) => { const f = allCredits[img]; return f && <li key={img}><a href={f.url} rel="noreferrer noopener" target="_blank">{name}</a><span>{f.author}, {f.license}</span></li> })}</ul>
    </section>
  )
  else if (route.p === 'cart' && c.shop) body = <CartPage c={c} cart={cart} setCart={setCart} crumbs={crumbs([['Korpa']])} onDoor={onDoor} />

  return <div className={`cover c-${c.id} sh-${c.shell}`}><S.Page k={{ ...k, body }} /></div>
}

function ItemPage({ i, c, add, crumbs, related }: { i: Item; c: C; add: (i: Item, o?: { name: string; add?: number }) => void; crumbs: React.ReactNode; related: React.ReactNode }) {
  const [opt, setOpt] = useState(0)
  const [added, setAdded] = useState(false)
  const [shared, setShared] = useState('')
  const o = i.options?.values[opt]
  const play = !!(i.puzzle || i.sudoku || i.calc || i.month !== undefined) // a page that is a game or a tool shows that, not a picture
  return (
    <article className="cv-section">
      {crumbs}
      <div className={`cv-item${play && !i.img ? ' solo' : ''}`}>
        {i.img ? <img className="cv-item-img" src={`/img/${i.img}.jpg`} alt={i.name} /> : !play && <span className="cv-item-img cv-item-art"><Pic i={i} /></span>}
        <div className="cv-item-info">
          {i.badge && <span className="cv-chip">{i.badge}</span>}
          <h1>{i.name}</h1>
          {(i.by || i.date) && (
            <p className="cv-byline">
              {i.by && <span>{i.by}</span>}{i.date && <span>{i.date}</span>}{c.shell === 'portal' && i.meta && <span>{i.meta}</span>}
              {i.rating != null && <span>Ocjena {i.rating.toFixed(1).replace('.', ',')} od 5 ({i.reviews} ocjena)</span>}
            </p>
          )}
          {i.price != null && <p className="cv-price big">{money(i.price + (o?.add ?? 0))}{i.old && <s>{money(i.old)}</s>}</p>}
          {i.intro && <p className="cv-lead">{i.intro}</p>}
          {i.facts && <dl className="cv-facts">{i.facts.map(([f, v]) => <div key={f}><dt>{f}</dt><dd>{v}</dd></div>)}</dl>}
          {i.options && (
            <fieldset className="cv-opts">
              <legend>{i.options.label}</legend>
              <div>{i.options.values.map((v, n) => <button type="button" key={v.name} className={n === opt ? 'on' : ''} aria-pressed={n === opt} onClick={() => setOpt(n)}>{v.name}</button>)}</div>
            </fieldset>
          )}
          {c.shop && i.price != null && (
            <div className="cv-buy">
              <button type="button" className="cv-cta" onClick={() => { add(i, o); setAdded(true) }}>{c.shop.add}</button>
              {added && <a href={url(c.path, { p: 'cart' })}>{c.shop.added}. Pogledaj korpu</a>}
            </div>
          )}
        </div>
      </div>
      <ItemExtra i={i} />
      {i.sections?.map((s) => {
        const L = s.ordered ? 'ol' : 'ul'
        return <section key={s.title} className="cv-block"><h2>{s.title}</h2><L className={s.ordered ? 'cv-steps' : 'cv-bullets'}>{s.items.map((x) => <li key={x}>{x}</li>)}</L></section>
      })}
      {i.share && (
        <div className="cv-buy">
          <button type="button" className="cv-cta" onClick={async () => setShared((await placeOrder()) ? i.share!.done : i.share!.failed)}>{i.share.label}</button>
          {shared && <p className="cv-notice" role="status">{shared}</p>}
        </div>
      )}
      <Blocks cover={c.path} blocks={i.blocks} />
      {i.tip && <aside className="cv-tip"><b>Savjet</b><p>{i.tip}</p></aside>}
      <section className="cv-section cv-related"><h2>{c.shop ? 'Možda vam se svidi' : c.shell === 'blog' ? 'Slične objave' : c.shell === 'portal' ? 'Pročitajte i' : 'Pogledajte i'}</h2>{related}</section>
    </article>
  )
}

type Door = (q: string) => Promise<'open' | 'search' | 'unchecked'>

function CartPage({ c, cart, setCart, crumbs, onDoor }: { c: C; cart: Line[]; setCart: React.Dispatch<React.SetStateAction<Line[]>>; crumbs: React.ReactNode; onDoor: Door }) {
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
