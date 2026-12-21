import { useEffect, useState } from 'react'
import Blocks from './covers/Blocks'
import { COVERS, allCredits, type Cover as C, type Item } from './covers'
import { ItemExtra, Pic } from './covers/Special'
import { placeOrder } from './order'

// A small, real-looking site: every link goes somewhere and every page has its own address (#/...),
// title and Back button, the way a normal recipe blog or web shop behaves.
type Route = { p: 'home' | 'about' | 'photos' | 'cart' } | { p: 'cat' | 'item' | 'search' | 'info'; v: string }
const PATH = { cat: 'kategorija', search: 'pretraga', about: 'o-nama', photos: 'fotografije', cart: 'korpa', info: 'stranica' }

function parse(hash: string): Route {
  const [, a = '', ...rest] = hash.replace(/^#/, '').split('/')
  const v = decodeURIComponent(rest.join('/'))
  if (a === PATH.cat && v) return { p: 'cat', v }
  if (COVERS.some((c) => c.path === a) && v) return { p: 'item', v }
  if (a === PATH.info && v) return { p: 'info', v }
  if (a === PATH.search) return { p: 'search', v }
  if (a === PATH.about) return { p: 'about' }
  if (a === PATH.photos) return { p: 'photos' }
  if (a === PATH.cart) return { p: 'cart' }
  return { p: 'home' }
}

const norm = (s: string) => s.trim().toLowerCase()
const money = (n: number) => n.toFixed(2).replace('.', ',') + ' KM'
const plural = (n: number, [one, few, many]: [string, string, string]) =>
  `${n} ${n % 10 === 1 && n % 100 !== 11 ? one : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? few : many}`
const words = (i: Item) => [i.name, i.desc, i.cat, i.intro, ...(i.puzzle?.words ?? []), ...(i.sections ?? []).flatMap((s) => s.items)].join(' ').toLowerCase()

type Line = { key: string; item: Item; opt?: string; unit: number; qty: number }

export default function Cover({ c, onDoor }: { c: C; onDoor: (q: string) => Promise<'open' | 'search' | 'unchecked'> }) {
  const [route, setRoute] = useState(() => parse(location.hash))
  const [q, setQ] = useState('')
  const [cart, setCart] = useState<Line[]>([])
  const link = (r: Route) => '#/' + (r.p === 'home' ? '' : r.p === 'item' ? `${c.path}/${encodeURIComponent(r.v)}` : PATH[r.p] + ('v' in r ? '/' + encodeURIComponent(r.v) : ''))
  const find = (slug: string) => c.items.find((i) => i.slug === slug)

  useEffect(() => {
    const on = () => { setRoute(parse(location.hash)); scrollTo(0, 0) }
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])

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
    else if (door === 'search') location.hash = link({ p: 'search', v })
  }

  function add(i: Item, opt?: { name: string; add?: number }) {
    const key = i.slug + '|' + (opt?.name ?? '')
    setCart((cs) => cs.some((l) => l.key === key)
      ? cs.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l))
      : [...cs, { key, item: i, opt: opt?.name, unit: (i.price ?? 0) + (opt?.add ?? 0), qty: 1 }])
  }
  const count = cart.reduce((n, l) => n + l.qty, 0)

  // plain render helpers (not components), so typing in the search doesn't remount the grid
  const card = (i: Item) => (
    <a className="cv-card" key={i.slug} href={link({ p: 'item', v: i.slug })}>
      <span className="cv-card-img">{i.img ? <img src={`/img/${i.img}.jpg`} alt={i.name} loading="lazy" /> : <Pic i={i} />}{i.badge && <span className="cv-badge">{i.badge}</span>}</span>
      <span className="cv-card-body">
        <span className="cv-card-name">{i.name}</span>
        {i.price != null
          ? <span className="cv-price">{money(i.price)}{i.old && <s>{money(i.old)}</s>}</span>
          : <span className="cv-card-meta">{i.meta}{i.rating != null && ` · ★ ${i.rating.toFixed(1).replace('.', ',')}`}</span>}
        <span className="cv-card-desc">{i.desc}</span>
      </span>
    </a>
  )
  const grid = (items: Item[]) => <div className="cv-grid">{items.map(card)}</div>
  const crumbs = (trail: [string, string?][]) => (
    <nav className="cv-crumbs" aria-label="Putanja">
      <a href="#/">Početna</a>
      {trail.map(([t, h]) => <span key={t}><span aria-hidden="true">/</span>{h ? <a href={h}>{t}</a> : <span>{t}</span>}</span>)}
    </nav>
  )

  let body: React.ReactNode
  if (route.p === 'item' && item) body = <ItemPage key={item.slug} i={item} c={c} add={add} crumbs={crumbs([[item.cat, link({ p: 'cat', v: item.cat })], [item.name]])}
    related={grid([...c.items.filter((x) => x.cat === item.cat && x !== item), ...c.items.filter((x) => x.cat !== item.cat)].slice(0, 4))} />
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
        {list.length ? grid(list) : <p className="cv-none">Nema rezultata. Probaj drugu riječ ili pogledaj <a href="#/">sve {c.unit[2]}</a>.</p>}
      </section>
    )
  } else if (route.p === 'about') body = (
    <section className="cv-section cv-prose">{crumbs([[c.about.title]])}<h1>{c.about.title}</h1>{c.about.text.map((t) => <p key={t}>{t}</p>)}</section>
  )
  else if (info) body = <div className="cv-page">{crumbs([[info.title]])}<h1>{info.title}</h1><Blocks blocks={info.blocks} /></div>
  else if (route.p === 'photos') body = (
    <section className="cv-section cv-prose">
      {crumbs([['Fotografije']])}<h1>Fotografije</h1>
      <p>Fotografije su s Wikimedia Commons, pod slobodnim licencama.</p>
      <ul className="cv-credits">{photos.map(([img, name]) => { const k = allCredits[img]; return k && <li key={img}><a href={k.url} rel="noreferrer noopener" target="_blank">{name}</a><span>{k.author} · {k.license}</span></li> })}</ul>
    </section>
  )
  else if (route.p === 'cart' && c.shop) body = <CartPage c={c} cart={cart} setCart={setCart} crumbs={crumbs([['Korpa']])} onDoor={onDoor} />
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
      <Blocks blocks={c.home} />
      <section className="cv-about"><h2>{c.about.title}</h2><p>{c.about.text[0]}</p><a href={link({ p: 'about' })}>Pročitaj više</a></section>
    </>
  )

  return (
    <div className={`cover c-${c.id}`}>
      {c.strip && <div className="cv-strip">{c.strip}</div>}
      <header className="cv-head">
        <div className="cv-bar">
          <a className="cv-brand" href="#/">{c.brand}</a>
          <span className="cv-tag">{c.tagline}</span>
          {c.shop && (
            <a className="cv-cart" href={link({ p: 'cart' })} aria-label={`Korpa, ${count}`}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" d="M5 8h14l-1.2 11H6.2zM9 8a3 3 0 0 1 6 0" /></svg>
              {count > 0 && <span className="cv-dot">{count}</span>}
            </a>
          )}
        </div>
        <nav className="cv-nav">
          {c.cats.map((n) => <a key={n} href={link({ p: 'cat', v: n })} className={route.p === 'cat' && route.v === n ? 'on' : ''}>{n}</a>)}
          <a href={link({ p: 'about' })} className={route.p === 'about' ? 'on' : ''}>O nama</a>
        </nav>
        <form className="cv-search" role="search" onSubmit={submit}>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={c.search} aria-label={c.search} autoComplete="off" enterKeyHint="search" />
          <button type="submit" aria-label="Traži">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m20 20-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </form>
      </header>

      <main className="cv-main">{body}</main>

      <footer className="cv-foot">
        <div className="cv-foot-cols">
          <div><b>{c.brand}</b><span>{c.tagline}</span></div>
          <div><b>Kategorije</b>{c.cats.map((n) => <a key={n} href={link({ p: 'cat', v: n })}>{n}</a>)}</div>
          <div><b>Informacije</b><a href={link({ p: 'about' })}>O nama</a>{c.pages?.map((p) => <a key={p.slug} href={link({ p: 'info', v: p.slug })}>{p.title}</a>)}{photos.length > 0 && <a href={link({ p: 'photos' })}>Fotografije</a>}</div>
        </div>
        <span>{c.footer}</span>
      </footer>
    </div>
  )
}

function ItemPage({ i, c, add, crumbs, related }: { i: Item; c: C; add: (i: Item, o?: { name: string; add?: number }) => void; crumbs: React.ReactNode; related: React.ReactNode }) {
  const [opt, setOpt] = useState(0)
  const [added, setAdded] = useState(false)
  const [shared, setShared] = useState('')
  const o = i.options?.values[opt]
  return (
    <article className="cv-section">
      {crumbs}
      <div className={`cv-item${i.city !== undefined || i.puzzle ? ' solo' : ''}`}>
        {i.img ? <img className="cv-item-img" src={`/img/${i.img}.jpg`} alt={i.name} /> : i.city === undefined && !i.puzzle && <span className="cv-item-img cv-item-art"><Pic i={i} size={96} /></span>}
        <div className="cv-item-info">
          {i.badge && <span className="cv-chip">{i.badge}</span>}
          <h1>{i.name}</h1>
          {i.by && <p className="cv-byline">{i.rating != null && `★ ${i.rating.toFixed(1).replace('.', ',')} (${i.reviews} ocjena) · `}{i.by} · {i.date}</p>}
          {i.price != null && <p className="cv-price big">{money(i.price + (o?.add ?? 0))}{i.old && <s>{money(i.old)}</s>}</p>}
          {i.intro && <p className="cv-lead">{i.intro}</p>}
          {i.facts && <dl className="cv-facts">{i.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
          {i.options && (
            <fieldset className="cv-opts">
              <legend>{i.options.label}</legend>
              <div>{i.options.values.map((v, n) => <button type="button" key={v.name} className={n === opt ? 'on' : ''} aria-pressed={n === opt} onClick={() => setOpt(n)}>{v.name}</button>)}</div>
            </fieldset>
          )}
          {c.shop && (
            <div className="cv-buy">
              <button type="button" className="cv-cta" onClick={() => { add(i, o); setAdded(true) }}>{c.shop.add}</button>
              {added && <a href="#/korpa">✓ {c.shop.added}. Pogledaj korpu</a>}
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
      <Blocks blocks={i.blocks} />
      {i.tip && <aside className="cv-tip"><b>Savjet</b><p>{i.tip}</p></aside>}
      <section className="cv-section"><h2>{c.shop ? 'Možda vam se svidi' : 'Probajte i ovo'}</h2>{related}</section>
    </article>
  )
}

type Door = (q: string) => Promise<'open' | 'search' | 'unchecked'>

function CartPage({ c, cart, setCart, crumbs, onDoor }: { c: C; cart: Line[]; setCart: React.Dispatch<React.SetStateAction<Line[]>>; crumbs: React.ReactNode; onDoor: Door }) {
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
    <form className="cv-code" onSubmit={apply}>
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
      {!cart.length ? <><p className="cv-none">Korpa je prazna. <a href="#/">Nastavi kupovinu</a></p>{codeForm}</> : (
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
