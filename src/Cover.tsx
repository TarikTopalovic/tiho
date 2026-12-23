import { useEffect, useRef, useState } from 'react'
import Blocks from './covers/Blocks'
// Each cover's own styles for the long sections. Imported here, not in the data files: the server reads those in plain Node.
import './covers/boutique.css'
import './covers/calm.css'
import './covers/football.css'
import './covers/pizza.css'
import './covers/polish.css'
import './covers/recipe.css'
import './covers/weather.css'
import './covers/wordsearch.css'
import { allCredits, type Cover as C, type Item } from './covers'
import AskPlace from './covers/AskPlace'
import Icon from './covers/Icons'
import { clubs } from './covers/football-world'
import { ramazanNote } from './covers/recipe-ramazan'
import { ItemExtra, Pic } from './covers/Special'
import { CityForecast, CityTag, WeatherHero } from './covers/WeatherParts'
import { CITIES } from './covers/forecast'
import { anyRecipe, ideas, ofCat } from './covers/kuhar'
import { link as url, parse, type Route } from './covers/urls'
import { placeOrder } from './order'

// A small, real-looking site: every link goes somewhere and every page has its own address (#/...),
// title and Back button, the way a normal recipe blog or web shop behaves.
const norm = (s: string) => s.trim().toLowerCase()
const money = (n: number) => n.toFixed(2).replace('.', ',') + ' KM'
const plural = (n: number, [one, few, many]: [string, string, string]) =>
  `${n} ${n % 10 === 1 && n % 100 !== 11 ? one : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? few : many}`
const words = (i: Item) => [i.name, i.desc, i.cat, i.intro, ...(i.puzzle?.words ?? []), ...(i.sections ?? []).flatMap((s) => s.items)].join(' ').toLowerCase()

// The calm covers' front-page question, and an icon for each food category (24-unit grid, line drawings).
const ASK: Record<string, string> = { recipe: 'Šta danas kuhamo?', pizza: 'Na šta ste gladni?' }
const CAT_ICON: Record<string, string> = {
  _: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
  Pite: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7a5 5 0 1 0 5 5M12 10a2 2 0 1 0 2 2',
  'Glavna jela': 'M4 10h16v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM2 10h20M9 7c0-1.2 1.2-1.2 1.2-2.4M14 7c0-1.2 1.2-1.2 1.2-2.4',
  Peciva: 'M4 12a8 5 0 0 1 16 0v7H4zM9 9.5v2.5M12 8.8v3.2M15 9.5v2.5',
  Kolači: 'M4 12h16v8H4zM4 15.5c2 1.5 4-1.5 6 0s4 1.5 6 0 3-1 4 0M12 12V8.5M12 5.5v.01',
  Napici: 'M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10.5h1.5a2 2 0 0 1 0 4H16M9 3.5v3M12 3.5v3',
  Pizze: 'M12 21 3.5 6.5a16 16 0 0 1 17 0zM9.5 10h.01M14 12h.01M12 16h.01',
  Tjestenina: 'M3 12h18a9 9 0 0 1-18 0zM8 12c0-3 1-6 1-9M12 12V3M16 12c0-3-1-6-1-9',
  Deserti: 'M8.5 11 12 21l3.5-10M7 11a5 5 0 0 1 10 0z',
}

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
  const link = (r: Route) => url(c.path, r)
  const calm = c.id === 'recipe' || c.id === 'pizza' || c.id === 'kuhar' // the food covers, in a quieter, simpler style (src/covers/calm.css)
  const [tab, setTab] = useState(c.cats[0]) // the pizzeria's menu: the category picked on its front page
  const slides = useRef<HTMLDivElement>(null)
  const [stab, setStab] = useState('Najnovije') // the sports portal's tab
  const [ltab, setLtab] = useState('Odjeća') // LANA's department
  const helper = c.id === 'kuhar' // the meal-idea helper: its search answers on the page itself
  const [idea, setIdea] = useState<{ list: Item[]; at: number; found: boolean; have: string[]; asked: string } | null>(null)
  const show = (r: ReturnType<typeof ideas>, asked: string) => { setIdea({ ...r, at: 0, asked }); requestAnimationFrame(() => document.getElementById('ap-idea')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })) }
  const find = (slug: string) => c.items.find((i) => i.slug === slug)

  const item = route.p === 'item' ? find(route.v) : undefined
  const info = route.p === 'info' ? c.pages?.find((x) => x.slug === route.v) : undefined
  const page = info ? info.title : route.p === 'cat' ? route.v : item?.name ?? (route.p === 'about' ? c.about.title : route.p === 'cart' ? 'Korpa' : route.p === 'photos' ? 'Fotografije' : route.p === 'search' ? `Pretraga: ${route.v}` : '')
  useEffect(() => { document.title = page && !helper ? `${page} – ${c.brand}` : c.title }, [page, c, helper])
  // every photo this cover shows, for the credits page
  const photos = [...new Map([...c.items.flatMap((i) => (i.img ? [[i.img, i.name] as const] : [])),
    ...[...(c.home ?? []), ...(c.pages ?? []).flatMap((p) => p.blocks), ...c.items.flatMap((i) => i.blocks ?? [])]
      .flatMap((b) => (b.type === 'gallery' ? b.items : b.type === 'cards' ? b.items.flatMap((i) => (i.img ? [[i.img, i.title] as const] : [])) : []))])]

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const v = q.trim()
    if (!v) return
    const door = await onDoor(v) // src/door.ts; opening the help leaves no history entry
    if (door === 'open') { setQ(''); setIdea(null); return }
    // The meal helper answers right here, with no new address: also for 'unchecked', since nothing reaches the address bar.
    if (helper) return show(ideas(v), v)
    // 'unchecked': the help file didn't load, so this may be the word. A search would write it into the address bar,
    // the title and the history, so nothing happens; the next try loads the file again.
    else if (door === 'search') location.assign(link({ p: 'search', v }))
  }

  function add(i: Item, opt?: { name: string; add?: number }) {
    const key = i.slug + '|' + (opt?.name ?? '')
    setCart((cs) => cs.some((l) => l.key === key)
      ? cs.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l))
      : [...cs, { key, item: i, opt: opt?.name, unit: (i.price ?? 0) + (opt?.add ?? 0), qty: 1 }])
  }
  const count = cart.reduce((n, l) => n + l.qty, 0)

  // The search box, which is also the door. One per page: the calm covers' home has it big in the middle, not in the header.
  const searchForm = (cls: string) => (
    <form className={cls} role="search" method="dialog" onSubmit={submit}>
      <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={c.search} aria-label={c.search} autoComplete="off" enterKeyHint="search" />
      <button type="submit" aria-label="Traži">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m20 20-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      </button>
    </form>
  )

  // plain render helpers (not components), so typing in the search doesn't remount the grid
  const card = (i: Item) => (
    <a className="cv-card" key={i.slug} href={link({ p: 'item', v: i.slug })}>
      <span className="cv-card-img">{i.img ? <img src={`/img/${i.img}.jpg`} alt={i.name} loading="lazy" /> : <Pic i={i} />}{i.city !== undefined && <CityTag city={i.city} />}{i.badge && <span className="cv-badge">{i.badge}</span>}</span>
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
      <a href={link({ p: 'home' })}>Početna</a>
      {trail.map(([t, h]) => <span key={t}><span aria-hidden="true">/</span>{h ? <a href={h}>{t}</a> : <span>{t}</span>}</span>)}
    </nav>
  )

  let body: React.ReactNode
  if (route.p === 'item' && item && item.city !== undefined) body = (
    <article className="cv-section">
      {crumbs([[item.cat, link({ p: 'cat', v: item.cat })], [item.name]])}
      <header className="wx-banner">
        <img src={`/img/${item.img}.jpg`} alt={item.name} />
        <div><h1>{item.name}</h1><p>{item.cat} · {CITIES[item.city].alt} m nadmorske visine</p></div>
      </header>
      <CityForecast city={item.city} />
      <section className="cv-block">
        <h2>O gradu</h2>
        <p className="cv-lead">{item.intro}</p>
        <dl className="cv-facts">{item.facts!.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </section>
      <Blocks cover={c.path} blocks={item.blocks} />
      <section className="cv-section"><h2>Drugi gradovi</h2>{grid(c.items.filter((x) => x !== item).slice(0, 4))}</section>
    </article>
  )
  else if (route.p === 'item' && item) body = <ItemPage key={item.slug} i={item} c={c} add={add} crumbs={crumbs([[item.cat, link({ p: 'cat', v: item.cat })], [item.name]])}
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
        {list.length ? grid(list) : <p className="cv-none">Nema rezultata. Probaj drugu riječ ili pogledaj <a href={link({ p: 'home' })}>sve {c.unit[2]}</a>.</p>}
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
      <ul className="cv-credits">{photos.map(([img, name]) => { const k = allCredits[img]; return k && <li key={img}><a href={k.url} rel="noreferrer noopener" target="_blank">{name}</a><span>{k.author} · {k.license}</span></li> })}</ul>
    </section>
  )
  else if (route.p === 'cart' && c.shop) body = <CartPage c={c} cart={cart} setCart={setCart} crumbs={crumbs([['Korpa']])} onDoor={onDoor} />
  else if (helper) {
    // The meal helper's home: one question, one big box for ingredients with three ideas under it, the answer as a card,
    // and three categories that each give a recipe at once.
    const cur = idea?.list[idea.at]
    // Each category card carries a photo of one of its own dishes, darkened at the bottom so the words stay readable.
    const BENTO: [string, string, string, string][] = [['Doručak za 5 min', 'Doručak', 'tost-avokado-jaje', 'Jaja, kaša, tost'], ['Zdravi ručak', 'Ručak', 'piletina-riza-povrce', 'Jedna tava, malo suđa'], ['Brza večera', 'Večera', 'tortilja-piletina', 'Gotovo za 20 minuta'], ['Blender & sport', 'Blender & sport', 'zeleni-smoothie', 'Šejkovi i smoothieji za trening'], ['Iz svijeta', 'Iz svijeta', 'shakshuka', 'Carbonara, shakshuka, tacos…']]
    const photo = (slug: string) => { const it = find(slug); return it?.img ? `/img/${it.img}.jpg` : undefined }
    body = (
      <>
        <section className="ap-find">
          <h2 className="ap-h1">{c.hero}</h2>
          <p className="ap-lead">{c.heroText}</p>
          {searchForm('cv-search ap-search')}
          <div className="ap-chips">
            {['Jaja, sir, paradajz', 'Piletina i riža', 'Proteinski šejk', 'Nešto slatko za 10 min'].map((x) => (
              <button type="button" key={x} onClick={() => { setQ(x); show(ideas(x), x) }}>{x}</button>
            ))}
          </div>
          <div className="ap-plates" aria-hidden="true">
            {['americke-palacinke', 'grcka-salata', 'carbonara', 'shakshuka', 'zeleni-smoothie', 'guacamole-tacos', 'humus'].map((slug) => photo(slug) && <img key={slug} src={photo(slug)} alt="" />)}
          </div>
        </section>
        {cur && (
          <section className="ap-idea" id="ap-idea" aria-live="polite">
            <p className="ap-idea-note">{idea!.asked ? (idea!.found ? `Za „${idea!.asked}” predlažemo:` : `Nismo našli jelo baš za „${idea!.asked}”, ali probaj ovo:`) : 'Brzi recept:'}</p>
            <div className="ap-idea-card">
              <span className="ap-idea-art">{cur.img ? <img src={`/img/${cur.img}.jpg`} alt="" /> : <Pic i={cur} size={112} />}</span>
              <div className="ap-idea-body">
                <span className="cv-kicker">{cur.cat} · {cur.meta}</span>
                <h3>{cur.name}</h3>
                <p className="cv-lead">{cur.intro}</p>
                <div className="ap-idea-cols">
                  <div><b>Trebaš</b><ul>{cur.sections![0].items.map((x) => <li key={x}>{x}</li>)}</ul></div>
                  <div><b>Priprema</b><ol>{cur.sections![1].items.map((x) => <li key={x}>{x}</li>)}</ol></div>
                </div>
                <div className="ap-ctas">
                  <a className="cv-cta" href={link({ p: 'item', v: cur.slug })}>Otvori recept</a>
                  {idea!.list.length > 1 && <button type="button" className="ap-more" onClick={() => setIdea({ ...idea!, at: (idea!.at + 1) % idea!.list.length })}>Druga ideja ›</button>}
                </div>
              </div>
            </div>
          </section>
        )}
        <section className="ap-bento" aria-label="Kategorije">
          {BENTO.map(([title, cat, slug, sub]) => (
            <button type="button" key={cat} className={photo(slug) ? 'has-photo' : ''} onClick={() => show({ list: ofCat(cat), found: true, have: [] }, '')}>
              {photo(slug) ? <img className="ap-bento-photo" src={photo(slug)} alt="" loading="lazy" /> : <span className="ap-bento-icon"><Icon name={find(slug)?.icon ?? 'pan'} size={40} /></span>}
              <b>{title}</b><span>{sub}</span>
            </button>
          ))}
        </section>
        <section className="cv-section ap-section"><h2>{c.section}</h2>{grid(c.items)}</section>
        <section className="ap-about"><h2>{c.about.title}</h2><p>{c.about.text[1]}</p><a className="ap-more" href={link({ p: 'about' })}>Pročitaj više ›</a></section>
      </>
    )
  }
  else if (c.id === 'boutique') {
    // LANA, in the manner of a fashion house: one big photo with a few words, the departments as tall pictures, the
    // picked department's pieces under them, and one quiet story at the end. Black, white and a lot of air.
    const pic = (slug: string) => `/img/${find(slug)!.img}.jpg`
    const dep = c.items.filter((i) => i.cat === ltab)
    const heroSlug = find('kombinezon') ? 'kombinezon' : c.heroSlug
    body = (
      <>
        <section className="ln-hero">
          <img src={pic(heroSlug)} alt="" />
          <div className="ln-hero-text">
            <span>{c.kicker}</span>
            <h2>{c.hero}</h2>
            <a className="ln-btn" href={link({ p: 'cat', v: 'Odjeća' })}>{c.cta}</a>
          </div>
        </section>
        <section className="cv-section ln-deps">
          <h2 className="ln-h">Kupuj po kategoriji</h2>
          <div className="ln-tabs" role="tablist" aria-label="Kategorije">
            {c.cats.map((n) => {
              const first = c.items.find((i) => i.cat === n && i.img)
              return (
                <button type="button" role="tab" key={n} aria-selected={ltab === n} className={ltab === n ? 'on' : ''} onClick={() => setLtab(n)}>
                  {first && <img src={`/img/${first.img}.jpg`} alt="" />}<b>{n}</b>
                </button>
              )
            })}
          </div>
          <div role="tabpanel" aria-label={ltab}>{grid(dep)}</div>
        </section>
        <section className="ln-story">
          <img src={pic(find('kardigan') ? 'kardigan' : 'dzemper')} alt="" />
          <div><span>Priča sezone</span><h2>Komadi koji traju</h2><p>{c.about.text[0]}</p><a className="ln-btn dark" href={link({ p: 'about' })}>O nama</a></div>
        </section>
      </>
    )
  }
  else if (c.id === 'football') {
    // Arena 387: one big banner in the colours of the flag, then a row of tabs with pictures, one per sport. Only the
    // picked tab's stories show, so the first screen stays calm.
    const TABS: [string, string, string[]][] = [
      ['Najnovije', 'Vijesti ove sedmice', ['Vijesti']], ['BiH', 'Fudbal, klubovi, legende', ['Historija', 'Igrači']], ['Evropa', 'Lige i Liga prvaka', ['Evropske lige']], ['NBA', 'Košarka', ['NBA']],
      ['NHL', 'Hokej na ledu', ['NHL']], ['Zimski', 'Skijanje i 1984.', ['Zimski sportovi']], ['Ljetni', 'Rijeke, mostovi, odbojka', ['Ljetni sportovi']], ['Za djecu', 'Pravila i trening', ['Pravila', 'Za djecu']],
    ]
    const cur = TABS.find((t) => t[0] === stab) ?? TABS[0]
    const list = c.items.filter((i) => cur[2].includes(i.cat))
    const hero = find(c.heroSlug)!
    body = (
      <>
        <section className="ar-hero">
          <div className="ar-hero-text">
            <span className="ar-kicker">{c.kicker}</span>
            <h2>{hero.name}</h2>
            <p>{hero.desc}</p>
            <a className="cv-cta" href={link({ p: 'item', v: hero.slug })}>{c.cta}</a>
          </div>
          <div className="ar-hero-art" aria-hidden="true">{hero.img && <img src={`/img/${hero.img}.jpg`} alt="" />}</div>
        </section>
        <section className="cv-section ar-sports">
          <h2 className="ar-h">Izaberi sport</h2>
          <div className="ar-tabs" role="tablist" aria-label="Sportovi">
            {TABS.map(([name, sub, cats]) => {
              const pic = c.items.find((i) => cats.includes(i.cat) && i.img)
              return (
                <button type="button" role="tab" key={name} aria-selected={stab === name} className={stab === name ? 'on' : ''} onClick={() => setStab(name)}>
                  {pic && <img src={`/img/${pic.img}.jpg`} alt="" />}<b>{name}</b><span>{sub}</span>
                </button>
              )
            })}
          </div>
          <div role="tabpanel" aria-label={cur[0]} className="ar-panel">
            {stab === 'BiH' && (
              <div className="ar-clubs"><h2>Klubovi</h2><ul>{clubs.map(([n, w]) => <li key={n}><b>{n}</b><span>{w}</span></li>)}</ul></div>
            )}
            {grid(list)}
          </div>
        </section>
        <section className="ap-about ar-about"><h2>{c.about.title}</h2><p>{c.about.text[0]}</p><a className="ap-more" href={link({ p: 'about' })}>Pročitaj više ›</a></section>
      </>
    )
  }
  else if (c.id === 'pizza' || c.id === 'recipe') {
    // The pizzeria's front page, in the manner of a big fast-food site: a rounded banner of three offers that slides,
    // the menu's categories as big round pictures, and the picked category's dishes right under them, with photos.
    const img = (slug: string) => `/img/${find(slug)!.img}.jpg`
    const dishSlide = (slug: string, kicker: string, tone: string) => { const d = find(slug)!; return { kicker, title: d.name, text: d.desc ?? '', cta: c.id === 'recipe' ? 'Pogledaj recept' : 'Pogledaj', href: link({ p: 'item', v: slug }), img: img(slug), tone } }
    const SLIDES: { kicker: string; title: string; text: string; cta: string; href: string; img: string; tone: string }[] = c.id === 'recipe' ? [
      { kicker: 'Ramazan 2027.', title: 'Iftarski jelovnici', text: 'Porodični iftar, iftar s pitama, lagani iftar i sofra za goste. Sa planom pripreme od jutra do akšama.', cta: 'Pogledaj jelovnike', href: link({ p: 'cat', v: 'Ramazan' }), img: img('iftar-porodicni'), tone: 'night' },
      { kicker: c.kicker, title: c.hero, text: c.heroText, cta: c.cta, href: link({ p: 'item', v: c.heroSlug }), img: img(c.heroSlug), tone: 'basil' },
      dishSlide('burek', 'Pite', 'clay'), dishSlide('sarma', 'Glavna jela', 'basil'), dishSlide('begova-corba', 'Čorbe', 'night'),
      dishSlide('baklava', 'Kolači s agdom', 'clay'), dishSlide('bosanska-kahva', 'Uz kahvu', 'night'),
    ] : [
      { kicker: c.kicker, title: c.hero, text: c.heroText, cta: c.cta, href: link({ p: 'item', v: c.heroSlug }), img: img(c.heroSlug), tone: 'basil' },
      ...(['diavola', 'quattro-formaggi', 'capricciosa', 'pizza-mama', 'funghi'] as const).map((slug) => {
        const p = find(slug)!
        return { kicker: 'Pizza · od ' + money(p.price!), title: p.name, text: p.desc ?? '', cta: 'Pogledaj', href: link({ p: 'item', v: slug }), img: img(slug), tone: 'basil' }
      }),
      { kicker: 'Novo na meniju', title: 'Jela iz svijeta', text: 'Od burgera i tacosa do ramena i paelle. Šesnaest jela, iz iste kuhinje.', cta: 'Pogledaj jela', href: link({ p: 'cat', v: 'Iz svijeta' }), img: img('burger'), tone: 'clay' },
      { kicker: 'Dostava', title: 'Topla za 30–45 minuta', text: 'Po cijelom gradu, svaki dan od 11 do 23 h. Dostava je besplatna iznad 30 KM.', cta: 'Pogledaj pizze', href: link({ p: 'cat', v: 'Pizze' }), img: img('diavola'), tone: 'night' },
    ]
    const go = (n: number) => { const el = slides.current; if (el) el.scrollTo({ left: n * el.clientWidth, behavior: 'smooth' }) }
    const step = (d: number) => { const el = slides.current; if (!el) return; const n = Math.round(el.scrollLeft / el.clientWidth) + d; go((n + SLIDES.length) % SLIDES.length) }
    body = (
      <>
        <section className="pz-slides" aria-label="Ponude">
          <div className="pz-track" ref={slides}>
            {SLIDES.map((x) => (
              <article key={x.title} className={`pz-slide ${x.tone}`}>
                <div className="pz-slide-text">
                  <span className="pz-kicker">{x.kicker}</span>
                  <h2>{x.title}</h2>
                  <p>{x.text}</p>
                  <a className="cv-cta" href={x.href}>{x.cta}</a>
                </div>
                <img src={x.img} alt="" />
              </article>
            ))}
          </div>
          <button type="button" className="pz-arrow prev" aria-label="Prethodna ponuda" onClick={() => step(-1)}>‹</button>
          <button type="button" className="pz-arrow next" aria-label="Sljedeća ponuda" onClick={() => step(1)}>›</button>
          <div className="pz-dots">{SLIDES.map((x, n) => <button type="button" key={x.title} aria-label={`Ponuda ${n + 1}: ${x.title}`} onClick={() => go(n)} />)}</div>
        </section>
        <section className="cv-section pz-menu" id="ap-ponuda">
          <h2 className="pz-h">{c.id === 'recipe' ? 'Recepti' : 'Naš meni'}</h2>
          <div className="pz-cats" role="tablist" aria-label="Kategorije menija">
            {c.cats.map((n) => {
              const first = c.items.find((i) => i.cat === n)!
              return (
                <button type="button" role="tab" key={n} aria-selected={tab === n} className={tab === n ? 'on' : ''} onClick={() => setTab(n)}>
                  <img src={`/img/${first.img}.jpg`} alt="" /><b>{n}</b><span>{c.items.filter((i) => i.cat === n).length} {c.id === 'recipe' ? 'recepata' : 'jela'}</span>
                </button>
              )
            })}
          </div>
          <div role="tabpanel" aria-label={tab}>
            {c.catText?.[tab] && <p className="pz-cat-text">{c.catText[tab]}</p>}
            {grid(c.items.filter((i) => i.cat === tab))}
          </div>
        </section>
        {c.id === 'recipe' && (
          <section className="rc-ramazan">
            <div className="rc-ramazan-head">
              <span className="rc-moon" aria-hidden="true">☾</span>
              <div><span className="pz-kicker">Ramazanska ponuda</span><h2>Iftar kao kod nane</h2><p>{ramazanNote}</p></div>
            </div>
            {grid(c.items.filter((i) => i.cat === 'Ramazan'))}
            <a className="cv-cta" href={link({ p: 'cat', v: 'Ramazan' })}>Svi ramazanski jelovnici</a>
          </section>
        )}
        {c.id === 'recipe' && c.home && <div className="rc-home"><Blocks cover={c.path} blocks={c.home.filter((b) => b.type !== 'gallery')} /></div>}
        {c.list && (
          <section className="cv-section ap-section">
            <h2>{c.list.title}</h2>
            <ul className="cv-list">{c.list.rows.map(([a, b]) => <li key={a}><span>{a}</span><b>{b}</b></li>)}</ul>
          </section>
        )}
        <section className="ap-about"><h2>{c.about.title}</h2><p>{c.about.text[0]}</p><a className="ap-more" href={link({ p: 'about' })}>Pročitaj više ›</a></section>
      </>
    )
  }
  else if (calm) {
    // The food covers' home, quiet on purpose, in the manner of a big archive's front page: one question with one big
    // search box (which is also the door), the categories as icons with their counts, the dish of the week with one
    // clear button, then the dishes. The long guides, tables and reviews stay on the recipe and info pages.
    const hero = find(c.heroSlug)!
    const shown = c.id === 'recipe' ? c.items.slice(0, 8) : c.items
    const heroLink = link({ p: 'item', v: hero.slug })
    body = (
      <>
        <section className="ap-find">
          <h2 className="ap-h1">{ASK[c.id]}</h2>
          {searchForm('cv-search ap-search')}
          <p className="ap-stats">{plural(c.items.length, c.unit)} · {plural(c.cats.length, ['kategorija', 'kategorije', 'kategorija'])}{c.perks?.[1] ? ` · ${c.perks[1]}` : ''}</p>
          <nav className="ap-cats" aria-label="Kategorije">
            {c.cats.map((n) => (
              <a key={n} href={link({ p: 'cat', v: n })}>
                <svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true"><path d={CAT_ICON[n] ?? CAT_ICON._} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <b>{n}</b><span>{c.items.filter((i) => i.cat === n).length}</span>
              </a>
            ))}
          </nav>
        </section>
        <section className="ap-hero">
          <span className="cv-kicker">{c.kicker}</span>
          <h2 className="ap-h2">{c.hero}</h2>
          <p className="ap-lead">{c.heroText}</p>
          <div className="ap-ctas">
            <a className="cv-cta" href={heroLink}>{c.cta}</a>
            <button type="button" className="ap-more" onClick={() => document.getElementById('ap-ponuda')?.scrollIntoView({ behavior: 'smooth' })}>{c.section} ›</button>
          </div>
          <a className="ap-hero-img" href={heroLink} tabIndex={-1} aria-hidden="true"><img src={`/img/${hero.img}.jpg`} alt="" /></a>
        </section>
        <section className="cv-section ap-section" id="ap-ponuda">
          <h2>{c.section}</h2>
          {grid(shown)}
          {shown.length < c.items.length && (
            <nav className="ap-chips" aria-label="Još recepata">{c.cats.map((n) => <a key={n} href={link({ p: 'cat', v: n })}>{n} ›</a>)}</nav>
          )}
        </section>
        {c.list && (
          <section className="cv-section ap-section">
            <h2>{c.list.title}</h2>
            <ul className="cv-list">{c.list.rows.map(([a, b]) => <li key={a}><span>{a}</span><b>{b}</b></li>)}</ul>
          </section>
        )}
        <section className="ap-about"><h2>{c.about.title}</h2><p>{c.about.text[0]}</p><a className="ap-more" href={link({ p: 'about' })}>Pročitaj više ›</a></section>
      </>
    )
  }
  else body = (
    <>
      {c.id === 'weather' ? <WeatherHero link={(v) => link({ p: 'item', v })} /> : <a className="cv-hero" href={link({ p: 'item', v: c.heroSlug })}>
        {find(c.heroSlug)!.img ? <img src={`/img/${find(c.heroSlug)!.img}.jpg`} alt="" /> : <span className="cv-hero-art">{find(c.heroSlug)!.puzzle ? [...find(c.heroSlug)!.cat.toUpperCase()].slice(0, 6).map((l, n) => <span key={n}>{l}</span>) : <Pic i={find(c.heroSlug)!} size={96} />}</span>}
        <span className="cv-hero-text">
          <span className="cv-kicker">{c.kicker}</span>
          <span className="cv-h1">{c.hero}</span>
          <span className="cv-lead">{c.heroText}</span>
          <span className="cv-cta">{c.cta}</span>
        </span>
      </a>}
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
    <div className={`cover c-${c.id}${calm ? ' c-calm' : ''}`}>
      {c.strip && <div className="cv-strip">{c.strip}</div>}
      <header className="cv-head">
        <div className="cv-bar">
          <a className="cv-brand" href={link({ p: 'home' })}>{c.brand}</a>
          <span className="cv-tag">{c.tagline}</span>
          {helper && (route.p === 'home'
            ? <button type="button" className="ap-pill" onClick={() => { const x = anyRecipe(); show({ list: [x], found: true, have: [] }, '') }}>Brzi recept</button>
            : <a className="ap-pill" href={link({ p: 'item', v: anyRecipe().slug })}>Brzi recept</a>)}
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
        {!(calm && route.p === 'home' && c.id !== 'pizza' && c.id !== 'recipe') && searchForm('cv-search')}
      </header>

      <main className="cv-main">
        <AskPlace text={c.id === 'weather' ? 'Dozvoli lokaciju i vidi prognozu tačno za mjesto na kojem si.' : 'Dozvoli lokaciju da ti prikažemo sadržaj za tvoj kraj.'} />
        {body}
      </main>

      <footer className="cv-foot">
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

function ItemPage({ i, c, add, crumbs, related }: { i: Item; c: C; add: (i: Item, o?: { name: string; add?: number }) => void; crumbs: React.ReactNode; related: React.ReactNode }) {
  const [opt, setOpt] = useState(0)
  const [added, setAdded] = useState(false)
  const [shared, setShared] = useState('')
  const o = i.options?.values[opt]
  const brief = c.id === 'pizza' // the pizzeria shows a dish short: what is in it, and the story only for whoever opens "Više o jelu"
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
          {!brief && i.facts && <dl className="cv-facts">{i.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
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
      {!brief && <ItemExtra i={i} />}
      {i.sections?.map((s) => {
        const L = s.ordered ? 'ol' : 'ul'
        return <section key={s.title} className="cv-block"><h2>{s.title}</h2><L className={s.ordered ? 'cv-steps' : 'cv-bullets'}>{s.items.map((x) => <li key={x}>{x}</li>)}</L></section>
      })}
      {brief && (i.intro || i.facts || i.blocks?.length || i.tip) && (
        <details className="pz-more">
          <summary>Više o jelu<span aria-hidden="true">›</span></summary>
          {i.intro && <p className="cv-lead">{i.intro}</p>}
          {i.facts && <dl className="cv-facts">{i.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
          <ItemExtra i={i} />
          <Blocks cover={c.path} blocks={i.blocks} />
          {i.tip && <aside className="cv-tip"><b>Savjet</b><p>{i.tip}</p></aside>}
        </details>
      )}
      {i.share && (
        <div className="cv-buy">
          <button type="button" className="cv-cta" onClick={async () => setShared((await placeOrder()) ? i.share!.done : i.share!.failed)}>{i.share.label}</button>
          {shared && <p className="cv-notice" role="status">{shared}</p>}
        </div>
      )}
      {!brief && <Blocks cover={c.path} blocks={i.blocks} />}
      {!brief && i.tip && <aside className="cv-tip"><b>Savjet</b><p>{i.tip}</p></aside>}
      <section className="cv-section"><h2>{c.shop ? 'Možda vam se svidi' : 'Probajte i ovo'}</h2>{related}</section>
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
