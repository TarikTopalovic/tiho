// The pizzeria's own parts (see view.ts): a menu like a delivery app's, the dish page with its choices, the pizza
// builder, offers, delivery zones, the allergen filter and the basket extras.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { Item } from '.'
import Blocks from './Blocks'
import { money, plural, Share, useStored } from './ui'
import type { Ctx, View } from './view'
import { ALLERGENS, ANY_ZONE, BUILDER, COLLAGE, configFor, CONTAINS, EMPTY, MENU, nutrition, OFTEN, optFor, PICKUP_TIME, ZONE_FEE, ZONES, type Allergen, type Sel } from './pizza-more.ts'
import './pizza.css'

const sum = (ctx: Ctx) => ({ count: ctx.cart.reduce((n, l) => n + l.qty, 0), total: ctx.cart.reduce((s, l) => s + l.unit * l.qty, 0) })
const info = (ctx: Ctx, v: string) => ctx.link({ p: 'info', v })

// ---- the clock: 0 while the page is written at build time, the current minute in a browser ----
const everyHalfMinute = (cb: () => void) => { const t = setInterval(cb, 30_000); return () => clearInterval(t) }
const useMinute = () => useSyncExternalStore(everyHalfMinute, () => Math.floor(Date.now() / 60_000), () => 0)
function openState(minute: number) {
  if (!minute) return { open: true, text: 'Otvoreno 10–23 h' }
  const d = new Date(minute * 60_000)
  const from = d.getMonth() === 0 && d.getDate() === 1 ? 12 : 10
  const open = d.getHours() >= from && d.getHours() < 23
  return { open, text: open ? 'Otvoreno do 23:00' : 'Zatvoreno' }
}

// ---- delivery or pickup, and the neighbourhood, remembered on the device ----
function useDelivery() {
  const [mode, setMode] = useStored<'dostava' | 'preuzimanje'>('pizza-mode', 'dostava')
  const [zone, setZone] = useStored('pizza-zone', '')
  const z = ZONES.find((x) => x.name === zone)
  const terms = mode === 'preuzimanje' ? { time: PICKUP_TIME, fee: 0, free: undefined, min: 0 } : z ? { time: z.time, min: z.min, ...ZONE_FEE[z.zone] } : ANY_ZONE
  const feeFor = (total: number) => (terms.free && total >= terms.free ? 0 : terms.fee)
  return { mode, setMode, zone: z?.name ?? '', setZone, ...terms, feeFor }
}
type Delivery = ReturnType<typeof useDelivery>

const ModeToggle = ({ d }: { d: Delivery }) => (
  <div className="pz-mode" role="group" aria-label="Način preuzimanja">
    {([['dostava', 'Dostava'], ['preuzimanje', 'Lično preuzimanje']] as const).map(([v, t]) => (
      <button type="button" key={v} aria-pressed={d.mode === v} onClick={() => d.setMode(v)}>{t}</button>
    ))}
  </div>
)

function Under(ctx: Ctx) {
  const d = useDelivery()
  const s = openState(useMinute())
  const { count, total } = sum(ctx)
  return (
    <>
      <div className="pz-under">
        <ModeToggle d={d} />
        <ul className="pz-facts">
          <li><b>{d.time}</b><span>{d.mode === 'dostava' ? 'vrijeme dostave' : 'spremno za preuzimanje'}</span></li>
          <li><b>{d.fee ? money(d.fee) : 'Besplatno'}</b><span>{d.mode === 'dostava' ? 'cijena dostave' : 'bez dostave'}</span></li>
          <li><b>{d.min ? money(d.min) : 'Bez minimuma'}</b><span>minimalna narudžba</span></li>
          <li className={s.open ? 'open' : 'shut'}><b>{s.text}</b>{s.open ? <span>svaki dan od 10 h</span> : <span>otvaramo u 10 h</span>}</li>
        </ul>
      </div>
      {count > 0 && ctx.route.p !== 'cart' && (
        <a className="pz-bar" href={ctx.link({ p: 'cart' })}><span className="pz-sr">Otvori </span>Korpa ({count}) · {money(total)}</a>
      )}
    </>
  )
}

function Nav({ route, link }: Ctx) {
  const on = (yes: boolean) => (yes ? 'on' : '')
  const page = (v: string, text: string) => <a href={link({ p: 'info', v })} className={on(route.p === 'info' && route.v === v)}>{text}</a>
  return (
    <>
      <a href={link({ p: 'home' })} className={on(route.p === 'home')}>Meni</a>
      {page('akcije', 'Akcije')}
      {page('napravi-pizzu', 'Napravi pizzu')}
      {page('dostava-zone', 'Dostava')}
      <a href={link({ p: 'about' })} className={on(route.p === 'about')}>O nama</a>
    </>
  )
}

// ---- menu rows ----
const Photo = ({ i, className }: { i: Item; className?: string }) => (COLLAGE[i.slug]
  ? <span className="pz-collage">{COLLAGE[i.slug].map((img) => <img key={img} src={`/img/${img}.jpg`} alt="" loading="lazy" />)}</span>
  : <img className={className} src={`/img/${i.img}.jpg`} alt={i.name} loading="lazy" />)

/** The round "+": adds the plain version. Dishes that ask for a choice first (combos, your own pizza) open their page. */
function Quick({ ctx, i }: { ctx: Ctx; i: Item }) {
  const n = ctx.cart.reduce((s, l) => s + (l.item.slug === i.slug ? l.qty : 0), 0)
  const inside = <>+{n > 0 && <b>{n}</b>}</>
  return COLLAGE[i.slug] || i.slug === BUILDER
    ? <a className="pz-add" href={ctx.link({ p: 'item', v: i.slug })} aria-label={`Izaberi: ${i.name}`}>{inside}</a>
    : <button type="button" className="pz-add" aria-label={`Dodaj: ${i.name}`} onClick={() => ctx.add(i, optFor(i))}>{inside}</button>
}

function Row({ ctx, i }: { ctx: Ctx; i: Item }) {
  return (
    <article className="cv-card pz-row">
      <span className="pz-row-text">
        <a className="cv-card-name" href={ctx.link({ p: 'item', v: i.slug })}>{i.name}</a>
        <span className="cv-card-desc">{i.desc}</span>
        <span className="cv-price">{(i.options || i.slug === BUILDER) && 'od '}{money(i.price!)}{i.old && <s>{money(i.old)}</s>}{i.badge && <em className="pz-tag">{i.badge}</em>}</span>
      </span>
      <span className="pz-pic"><Photo i={i} /><Quick ctx={ctx} i={i} /></span>
    </article>
  )
}
const Rows = ({ ctx, slugs }: { ctx: Ctx; slugs: string[] }) => <div className="pz-rows">{slugs.map((s) => <Row key={s} ctx={ctx} i={ctx.find(s)!} />)}</div>

// ---- the basket beside the menu (wide screens) ----
function Progress({ total, d }: { total: number; d: Delivery }) {
  const goal = total < d.min ? d.min : d.free && total < d.free ? d.free : 0
  if (!goal) return <p className="pz-ok-line">✓ {d.mode === 'preuzimanje' ? 'Spremamo za preuzimanje, bez minimuma.' : d.free && total >= d.free ? 'Dostava je besplatna.' : 'Minimalna narudžba je dostignuta.'}</p>
  return (
    <label className="pz-progress">
      <span>Još {money(goal - total)} do {total < d.min ? 'minimalne narudžbe' : 'besplatne dostave'}</span>
      <progress value={total} max={goal} />
    </label>
  )
}

function Side(ctx: Ctx) {
  const d = useDelivery()
  const s = openState(useMinute())
  const { total } = sum(ctx)
  return (
    <aside className="pz-side" aria-label="Vaša narudžba">
      <div className="pz-box">
        <h2>Vaša narudžba</h2>
        {!ctx.cart.length ? <p className="cv-count">Još ništa niste dodali. Dugme „+” pored jela ubacuje ga u narudžbu.</p> : (
          <>
            <ul>{ctx.cart.map((l) => <li key={l.key}><span>{l.qty} × {l.item.name}{l.opt && <small>{l.opt}</small>}</span><b>{money(l.unit * l.qty)}</b></li>)}</ul>
            <ul className="pz-totals">
              <li><span>{d.mode === 'dostava' ? 'Dostava' : 'Preuzimanje'}</span><b>{money(d.feeFor(total))}</b></li>
              <li><span>Za platiti</span><b>{money(total + d.feeFor(total))}</b></li>
            </ul>
            <Progress total={total} d={d} />
            <a className="cv-cta wide pz-go" href={ctx.link({ p: 'cart' })}>Idi na korpu</a>
          </>
        )}
      </div>
      <div className="pz-box">
        <h2>Radno vrijeme</h2>
        <p className="cv-count"><b>{s.text}.</b> Svaki dan 10–23 h, dostava do 22.30. {d.zone ? `Dostava za naselje ${d.zone}.` : 'Cijena i vrijeme zavise od naselja.'}</p>
        <a className="pz-link" href={info(ctx, 'dostava-zone')}>{d.zone ? 'Promijeni naselje' : 'Izaberi naselje'}</a>
      </div>
    </aside>
  )
}

// ---- home ----
const STARS = [[5, 81], [4, 13], [3, 4], [2, 1], [1, 1]]
const REVIEWS: [string, string, string, number, string, string?][] = [
  ['Ajla K.', '14. decembra', 'Margherita, tiramisu', 5, 'Stiglo za dvadeset i pet minuta, rub hrskav, a tiramisu kakav treba.'],
  ['Senad H.', '9. decembra', 'Porodični kombo', 5, 'Uzeli smo kombo za djecin drugi rođendan u mjesecu. Niko nije ostao gladan.'],
  ['Mirna P.', '3. decembra', 'Quattro formaggi', 4, 'Odlična, ali za mene malo slana. Sljedeći put ću probati s medom.', 'Hvala, Mirna. Recite pri narudžbi pa travnički sir stavimo u pola mjere.'],
  ['Damir O.', '27. novembra', 'Lazanje', 5, 'Posuda stigla vrela. Sena, svaka čast.'],
  ['Elma S.', '21. novembra', 'Vegetariana', 4, 'Povrće super, dostava je petkom kasnila desetak minuta, ali su javili.'],
  ['Nihad B.', '15. novembra', 'Diavola', 5, 'Kobasica ima pravi dim. Ljuto taman koliko piše.'],
]
const stars = (n: number) => '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n)

function Home(ctx: Ctx) {
  const { c, link, find } = ctx
  const [on, setOn] = useState(MENU[0].id)
  const tabs = useRef<HTMLDivElement>(null)
  const jump = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }
  useEffect(() => { // scroll-spy: the tab of the last section that has passed the tab bar
    const spy = () => setOn(MENU.reduce((now, s) => ((document.getElementById('m-' + s.id)?.getBoundingClientRect().top ?? 1e9) <= 140 ? s.id : now), MENU[0].id))
    addEventListener('scroll', spy, { passive: true })
    const first = requestAnimationFrame(spy)
    return () => { removeEventListener('scroll', spy); cancelAnimationFrame(first) }
  }, [])
  useEffect(() => { // keep the current tab in view inside the bar, without moving the page
    const bar = tabs.current, tab = bar?.querySelector<HTMLElement>('[aria-current]')
    if (bar && tab) bar.scrollTo({ left: tab.offsetLeft - bar.clientWidth / 2 + tab.offsetWidth / 2 })
  }, [on])
  return (
    <>
      <header className="pz-hero">
        <img src="/img/pizza-pec.jpg" alt="Vatra u krušnoj peći" />
        <div>
          <h1>{c.brand}</h1>
          <p><span className="pz-stars">★ 4,7</span> <a className="pz-link" href="#ocjene" onClick={jump('ocjene')}>1.240 ocjena</a> · pizza i tjestenina · Tuzla, kod Trga slobode</p>
          <ul className="pz-chips">{c.perks!.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      </header>
      <div className="pz-cols">
        <div className="pz-menu">
          <nav className="pz-tabs" aria-label="Dijelovi menija">
            <div ref={tabs}>{MENU.map((s) => <a key={s.id} href={'#m-' + s.id} aria-current={on === s.id ? 'true' : undefined} onClick={jump('m-' + s.id)}>{s.tab}</a>)}</div>
          </nav>
          {MENU.map((s) => (
            <section key={s.id} id={'m-' + s.id} className="cv-section pz-sec">
              <h2>{s.title}</h2>
              {s.note && <p className="cv-count">{s.note}</p>}
              {s.id === 'akcije' && (
                <a className="pz-promo" href={info(ctx, 'akcije')}>
                  <span className="cv-kicker">{c.kicker}</span>
                  <b>{c.hero}</b>
                  <span>{c.heroText}</span>
                  <span className="cv-cta">{c.cta}</span>
                </a>
              )}
              <Rows ctx={ctx} slugs={s.slugs} />
            </section>
          ))}
        </div>
        <Side {...ctx} />
      </div>

      <section id="ocjene" className="cv-section">
        <h2>Ocjene gostiju</h2>
        <div className="pz-rating">
          <p><b>4,7</b><span className="pz-stars" aria-label="4,7 od 5">{stars(5)}</span><span className="cv-count">1.240 ocjena</span></p>
          <ul>{STARS.map(([n, share]) => <li key={n}><span>{n} ★</span><progress value={share} max={100} aria-label={`${n} zvjezdica`} /><span>{share}%</span></li>)}</ul>
        </div>
        <ul className="pz-revs">
          {REVIEWS.map(([who, when, what, n, text, reply]) => (
            <li key={who}>
              <span className="pz-stars" aria-label={`${n} od 5`}>{stars(n)}</span>
              <p>{text}</p>
              <small>{who} · {when} · {what}</small>
              {reply && <p className="pz-reply"><b>Odgovor pizzerije:</b> {reply}</p>}
            </li>
          ))}
        </ul>
      </section>

      <section className="cv-section cv-b cv-b-steps">
        <h2>Kako radi dostava</h2>
        <ol className="cv-how">
          <li><b>Izaberite naselje</b><span>Cijena, vrijeme i minimalna narudžba pokažu se odmah. <a className="pz-link" href={info(ctx, 'dostava-zone')}>Zone dostave</a></span></li>
          <li><b>Složite narudžbu</b><span>Dodajte jela dugmetom „+” ili na stranici jela izaberite veličinu, tijesto i dodatke.</span></li>
          <li><b>Pečemo tek tada</b><span>Tijesto razvlačimo kad je dostavljač tu ili na povratku.</span></li>
          <li><b>Plaćanje na vratima</b><span>Gotovinom. Ko dolazi sam, plaća u lokalu, i karticom.</span></li>
        </ol>
      </section>

      <Blocks cover={c.path} blocks={c.home} />
      <section className="cv-about">
        <h2>{c.about.title}</h2>
        <p>{c.about.text[0]}</p>
        <a href={link({ p: 'about' })}>Pročitaj više</a>
        {find(BUILDER) && <a href={info(ctx, 'napravi-pizzu')}>Napravi svoju pizzu</a>}
      </section>
    </>
  )
}

// ---- category and search results ----
function List({ title, items, ...ctx }: Ctx & { title: string; items: Item[] }) {
  const { c, route, link, crumbs } = ctx
  return (
    <div className="pz-cols">
      <section className="cv-section pz-menu">
        {crumbs([[route.p === 'cat' ? route.v : 'Pretraga']])}
        <div className="cv-title-row"><h1>{title}</h1><span className="cv-count">{plural(items.length, ['stavka', 'stavke', 'stavki'])}</span></div>
        {route.p === 'cat' && c.catText?.[route.v] && <p className="cv-prose">{c.catText[route.v]}</p>}
        <nav className="pz-cats" aria-label="Sve kategorije">{c.cats.map((n) => <a key={n} href={link({ p: 'cat', v: n })} aria-current={route.p === 'cat' && route.v === n ? 'page' : undefined}>{n}</a>)}</nav>
        {items.length
          ? <div className="pz-rows">{items.map((i) => <Row key={i.slug} ctx={ctx} i={i} />)}</div>
          : <p className="cv-none">Nema rezultata. Probaj drugu riječ ili se vrati na <a href={link({ p: 'home' })}>početnu stranicu</a>.</p>}
      </section>
      <Side {...ctx} />
    </div>
  )
}

// ---- a dish ----
const Stepper = ({ qty, set }: { qty: number; set: (n: number) => void }) => (
  <span className="cv-qty">
    <button type="button" aria-label="Manje" disabled={qty <= 1} onClick={() => set(qty - 1)}>−</button>
    <span aria-live="polite">{qty}</span>
    <button type="button" aria-label="Više" disabled={qty >= 20} onClick={() => set(qty + 1)}>+</button>
  </span>
)

const Note = ({ value, set }: { value: string; set: (v: string) => void }) => (
  <label className="pz-note">
    <span>Napomena za kuhinju</span>
    <textarea rows={2} maxLength={140} value={value} onChange={(e) => set(e.target.value)} placeholder="npr. jače zapečeno, ne rezati" autoComplete="off" />
  </label>
)

function Buy({ ctx, unit, onAdd }: { ctx: Ctx; unit: number; onAdd: (qty: number) => void }) {
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  return (
    <div className="pz-buy">
      <Stepper qty={qty} set={setQty} />
      <span className="pz-total">Ukupno <b>{money(unit * qty)}</b></span>
      <button type="button" className="cv-cta" onClick={() => { onAdd(qty); setAdded(true) }}>{ctx.c.shop!.add}</button>
      {added && <a className="pz-link" href={ctx.link({ p: 'cart' })}>✓ {ctx.c.shop!.added}. Pogledaj korpu</a>}
    </div>
  )
}

function Values({ slug, contains }: { slug: string; contains: Allergen[] }) {
  const t = nutrition(slug)
  return (
    <section className="cv-section">
      <h2>Alergeni i hranjive vrijednosti</h2>
      <p><b>Sadrži:</b> {contains.length ? contains.join(', ') : 'nema glavnih alergena sa spiska'}. Kuhinja je mala, pa su tragovi glutena, mlijeka i jaja mogući.</p>
      {t && (
        <div className="cv-scroll" tabIndex={0} role="region" aria-label="Hranjive vrijednosti">
          <table className="cv-table">
            <thead><tr>{t.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>{t.rows.map(([k, a, b]) => <tr key={k}><th scope="row">{k}</th><td>{a}</td><td>{b}</td></tr>)}</tbody>
          </table>
        </div>
      )}
      {t && <p className="cv-count">Prosječne vrijednosti, izračunate iz recepture. Pizza se razvlači rukom, pa se porcije razlikuju.</p>}
    </section>
  )
}

function Dish({ i, ...ctx }: Ctx & { i: Item }) {
  const { c, link, crumbs } = ctx
  const [sel, setSel] = useState<Sel>(EMPTY)
  const cfg = configFor(i)
  const opt = optFor(i, sel)
  const flip = (list: 'extras' | 'without', name: string) => setSel({ ...sel, [list]: sel[list].includes(name) ? sel[list].filter((x) => x !== name) : [...sel[list], name] })
  const often = (OFTEN[i.cat] ?? []).filter((s) => s !== i.slug && !ctx.find(s)?.order)
  return (
    <article className="cv-section pz-dish">
      {crumbs([[i.cat, link({ p: 'cat', v: i.cat })], [i.name]])}
      <div className="pz-dish-cols">
        <div className="pz-media">
          <Photo i={i} className="cv-item-img" />
          {i.badge && <span className="pz-tag">{i.badge}</span>}
          <h1>{i.name}</h1>
          <p className="cv-price big">{money(i.price! + (opt?.add ?? 0))}{i.old && <s>{money(i.old)}</s>}</p>
          <p className="cv-lead">{i.intro}</p>
          {i.facts && <dl className="cv-facts">{i.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
        </div>
        <div className="pz-form">
          {cfg.groups.map((g) => g.id.startsWith('p') ? (
            <label key={g.id} className="pz-note">
              <span>{g.label}</span>
              <select value={sel.pick[g.id] ?? 0} onChange={(e) => setSel({ ...sel, pick: { ...sel.pick, [g.id]: +e.target.value } })}>
                {g.values.map((v, n) => <option key={v.name} value={n}>{v.name}</option>)}
              </select>
            </label>
          ) : (
            <fieldset key={g.id} className="pz-set">
              <legend>{g.label}</legend>
              {g.values.map((v, n) => (
                <label key={v.name}>
                  <input type="radio" name={g.id} checked={(sel.pick[g.id] ?? 0) === n} onChange={() => setSel({ ...sel, pick: { ...sel.pick, [g.id]: n } })} />
                  <span>{v.name}</span>{v.add ? <b>+{money(v.add)}</b> : null}
                </label>
              ))}
            </fieldset>
          ))}
          {cfg.extras.length > 0 && (
            <fieldset className="pz-set">
              <legend>Dodaci</legend>
              {cfg.extras.map((x) => <label key={x.name}><input type="checkbox" checked={sel.extras.includes(x.name)} onChange={() => flip('extras', x.name)} /><span>{x.name}</span><b>+{money(x.add!)}</b></label>)}
            </fieldset>
          )}
          {cfg.removals.length > 0 && (
            <fieldset className="pz-set">
              <legend>Izbaci sastojak</legend>
              {cfg.removals.map((x) => <label key={x}><input type="checkbox" checked={sel.without.includes(x)} onChange={() => flip('without', x)} /><span>bez: {x}</span></label>)}
            </fieldset>
          )}
          <Note value={sel.note} set={(note) => setSel({ ...sel, note })} />
          <Buy ctx={ctx} unit={i.price! + (opt?.add ?? 0)} onAdd={(qty) => ctx.add(i, opt, qty)} />
          <Share i={i} />
        </div>
      </div>
      <section className="cv-section"><h2>Često se naručuje uz ovo</h2><Rows ctx={ctx} slugs={often} /></section>
      {i.sections?.map((s) => <section key={s.title} className="cv-section"><h2>{s.title}</h2><ul className="cv-bullets">{s.items.map((x) => <li key={x}>{x}</li>)}</ul></section>)}
      <Values slug={i.slug} contains={CONTAINS[i.slug] ?? []} />
      <Blocks cover={c.path} blocks={i.blocks} />
      {i.tip && <aside className="cv-tip"><b>Savjet</b><p>{i.tip}</p></aside>}
    </article>
  )
}

// ---- build your own, with a drawing of what goes where ----
type Where = 'cijela' | 'lijeva' | 'desna'
type Kind = keyof typeof SHAPES
const SHAPES = {
  mozz: <ellipse rx="9" ry="7" fill="#fbf3dc" stroke="#e8d9b0" />,
  crumb: <path d="M-5-3 0-6 6-2 4 5-4 4Z" fill="#fffdf4" stroke="#cfc09a" />,
  blue: <><path d="M-5-4 2-6 6 1 0 6-6 2Z" fill="#eeead6" stroke="#b9b79a" /><circle cx="-1" cy="-1" r="1.6" fill="#4a6b66" /><circle cx="2" cy="2" r="1.1" fill="#4a6b66" /></>,
  shaving: <path d="M-7 2Q0-7 7-1 1 0-7 2Z" fill="#f6e6a6" stroke="#cdb768" />,
  ham: <rect x="-6" y="-5" width="12" height="10" rx="2" fill="#e99a92" stroke="#c46d66" />,
  salami: <><circle r="7.5" fill="#9d2f27" stroke="#6f1d18" /><circle cx="-2" cy="-2" r="1.3" fill="#e9c4ad" /><circle cx="3" cy="1" r="1.1" fill="#e9c4ad" /><circle cx="-1" cy="4" r="1" fill="#e9c4ad" /></>,
  mushroom: <path d="M-8 0Q-7-8 0-8T8 0H3V6Q0 8-3 6V0Z" fill="#dcc7a6" stroke="#8a6c48" />,
  olive: <circle r="3.6" fill="none" stroke="#231b21" strokeWidth="3" />,
  egg: <><circle r="8" fill="#fffef8" stroke="#dcd6c4" /><circle r="3.6" fill="#f2b51d" /></>,
  pepper: <path d="M-8 3Q0-7 8 3" fill="none" stroke="#d9471f" strokeWidth="3.6" strokeLinecap="round" />,
  zucchini: <><circle r="7" fill="#e3edbd" stroke="#4d7a2b" strokeWidth="2" /><circle r="2" fill="#cbd98f" /></>,
  artichoke: <path d="M0-8Q8-2 4 7 0 4-4 7-8-2 0-8Z" fill="#a3b463" stroke="#60752f" />,
  onion: <circle r="6" fill="none" stroke="#8d3f83" strokeWidth="1.8" />,
  corn: <ellipse rx="2.8" ry="2.2" fill="#f5c21b" stroke="#c48f00" strokeWidth=".6" />,
  chili: <path d="M-7 4Q0 3 7-5" fill="none" stroke="#9aab1f" strokeWidth="4" strokeLinecap="round" />,
  tomato: <><path d="M-7 0A7 7 0 0 1 7 0Z" fill="#d8361f" stroke="#9e2012" /><circle cx="-2" cy="-2.5" r="1" fill="#f6d28a" /><circle cx="2.5" cy="-2" r="1" fill="#f6d28a" /></>,
  arugula: <path d="M-10 0Q-6-5-3-2 0-7 3-2 7-5 10 0 7 4 3 2 0 6-3 2-6 4-10 0Z" fill="#417a2c" stroke="#2a571a" />,
}
const TOPPINGS: { name: string; add: number; kind: Kind; n: number; has?: Allergen }[] = [
  { name: 'dupla mozzarella', add: 2.5, kind: 'mozz', n: 10, has: 'mlijeko' },
  { name: 'travnički sir', add: 2, kind: 'crumb', n: 14, has: 'mlijeko' },
  { name: 'gorgonzola', add: 2, kind: 'blue', n: 11, has: 'mlijeko' },
  { name: 'parmezan', add: 1.5, kind: 'shaving', n: 12, has: 'mlijeko' },
  { name: 'pileća šunka', add: 2, kind: 'ham', n: 13 },
  { name: 'goveđa kobasica', add: 2.5, kind: 'salami', n: 12 },
  { name: 'šampinjoni', add: 1.5, kind: 'mushroom', n: 12 },
  { name: 'pečena paprika', add: 1.5, kind: 'pepper', n: 12 },
  { name: 'tikvice', add: 1.5, kind: 'zucchini', n: 11 },
  { name: 'crne masline', add: 1.5, kind: 'olive', n: 14 },
  { name: 'artičoke', add: 2, kind: 'artichoke', n: 9 },
  { name: 'crveni luk', add: 1, kind: 'onion', n: 12 },
  { name: 'kukuruz', add: 1, kind: 'corn', n: 34 },
  { name: 'feferoni', add: 1, kind: 'chili', n: 9 },
  { name: 'cherry paradajz', add: 1.5, kind: 'tomato', n: 11 },
  { name: 'kuhano jaje', add: 1, kind: 'egg', n: 7, has: 'jaja' },
  { name: 'rukola', add: 1.5, kind: 'arugula', n: 13 },
  { name: 'svježi bosiljak', add: 0, kind: 'arugula', n: 6 },
]
const MAX_TOPPINGS = 7
const SAUCES = ['Pelat', 'Bijela, bez pelata']
const CHEESES = ['Mozzarella', 'Bez sira']

/** Where the pieces of the t-th topping lie: spread evenly over the whole pizza or one half, the same on every render. */
function spots(t: number, n: number, radius: number, where: Where) {
  const count = where === 'cijela' ? n : Math.ceil(n * 0.6)
  return Array.from({ length: count }, (_, k) => {
    const r = radius * Math.sqrt((((k + 0.5) / count) * 0.93) + 0.03)
    const a = where === 'cijela' ? k * 2.39996 + t * 1.7 : (where === 'lijeva' ? 0.5 : -0.5) * Math.PI + (((k * 0.618034 + t * 0.23) % 1) * 0.84 + 0.08) * Math.PI
    return [100 + r * Math.cos(a), 100 + r * Math.sin(a), (k * 73 + t * 41) % 360].map((v) => Math.round(v * 10) / 10)
  })
}

function Pie({ size, dough, white, cheese, tops, label }: { size: number; dough: number; white: boolean; cheese: boolean; tops: [number, Where][]; label: string }) {
  const R = [78, 88, 96][size]
  const rim = [13, 7, 13, 17][dough]
  const inner = R - rim
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={label}>
      <circle cx="100" cy="100" r={R} fill={dough === 2 ? '#c47d35' : '#e0a85a'} stroke="#a86a28" strokeWidth="2" />
      {Array.from({ length: 11 }, (_, k) => <circle key={k} cx={100 + (R - rim / 2) * Math.cos(k * 2.4)} cy={100 + (R - rim / 2) * Math.sin(k * 2.4)} r={dough === 2 ? 3.4 : 2.2} fill="#7c4315" opacity=".55" />)}
      {dough === 3 && <circle cx="100" cy="100" r={R - 8} fill="none" stroke="#fff3cf" strokeWidth="5" strokeDasharray="14 5" />}
      <circle cx="100" cy="100" r={inner} fill={white ? '#f4e8c4' : '#c33a24'} />
      {cheese && spots(5, 13, inner - 9, 'cijela').map(([x, y, a], k) => <ellipse key={k} cx={x} cy={y} rx={k % 3 ? 13 : 16} ry="10" fill="#fbf0d0" opacity=".9" transform={`rotate(${a} ${x} ${y})`} />)}
      {tops.map(([t, where]) => (
        <g key={TOPPINGS[t].name}>
          {spots(t, TOPPINGS[t].n, inner - 7, where).map(([x, y, a], k) => <g key={k} transform={`translate(${x} ${y}) rotate(${a})`}>{SHAPES[TOPPINGS[t].kind]}</g>)}
        </g>
      ))}
    </svg>
  )
}

function Builder({ i, ...ctx }: Ctx & { i: Item }) {
  const [pick, setPick] = useState({ size: 0, dough: 0, sauce: 0, cheese: 0 })
  const [on, setOn] = useState<Record<string, Where>>({})
  const [note, setNote] = useState('')
  const groups = [...configFor(i).groups, { id: 'sauce', label: 'Sos', values: SAUCES.map((name) => ({ name })) }, { id: 'cheese', label: 'Sir', values: CHEESES.map((name) => ({ name })) }] as { id: keyof typeof pick; label: string; values: { name: string; add?: number }[] }[]
  const family = pick.size === 2
  const chosen = TOPPINGS.flatMap((t, n) => (on[t.name] ? [[n, family ? on[t.name] : 'cijela'] as [number, Where]] : []))
  const named = chosen.map(([n, where]) => TOPPINGS[n].name + (where === 'cijela' ? '' : ` (${where} polovina)`))
  const add = groups.reduce((s, g) => s + (g.values[pick[g.id]].add ?? 0), 0) + chosen.reduce((s, [n]) => s + TOPPINGS[n].add, 0)
  const said = [...groups.filter((g) => g.id === 'size' || pick[g.id]).map((g) => (g.id === 'size' ? g.values[pick[g.id]].name : g.values[pick[g.id]].name.toLowerCase())),
    named.length ? '+ ' + named.join(', ') : '', note.trim() ? 'napomena: ' + note.trim() : ''].filter(Boolean).join(' · ')
  const contains = ALLERGENS.filter((a) => a === 'gluten' || (a === 'mlijeko' && (!pick.cheese || pick.dough === 3)) || chosen.some(([n]) => TOPPINGS[n].has === a))
  const toggle = (name: string) => setOn(({ [name]: was, ...rest }) => (was ? rest : { ...rest, [name]: 'cijela' }))
  const label = `Pregled pizze: ${SAUCES[pick.sauce].toLowerCase()}, ${CHEESES[pick.cheese].toLowerCase()}${named.length ? ', ' + named.join(', ') : ', bez dodataka'}`
  return (
    <div className="pz-build">
      <div className="pz-plate">
        <Pie size={pick.size} dough={pick.dough} white={pick.sauce === 1} cheese={!pick.cheese} tops={chosen} label={label} />
        <p className="pz-made" aria-live="polite"><b>{money(i.price! + add)}</b> <span>{said}</span></p>
        <p className="cv-count">Sadrži: {contains.join(', ')}.</p>
      </div>
      <div className="pz-form">
        {groups.map((g) => (
          <fieldset key={g.id} className="pz-set">
            <legend>{g.label}</legend>
            {g.values.map((v, n) => (
              <label key={v.name}>
                <input type="radio" name={g.id} checked={pick[g.id] === n} onChange={() => setPick({ ...pick, [g.id]: n })} />
                <span>{v.name}</span>{v.add ? <b>+{money(v.add)}</b> : null}
              </label>
            ))}
          </fieldset>
        ))}
        <fieldset className="pz-set">
          <legend>Dodaci · {chosen.length} od {MAX_TOPPINGS}</legend>
          <p className="cv-count">{family ? 'Na porodičnoj svaki dodatak može na cijelu pizzu ili na jednu polovinu.' : 'Pola-pola se može samo na porodičnoj.'}</p>
          <div className="pz-tops">
            {TOPPINGS.map((t) => (
              <div key={t.name}>
                <label>
                  <input type="checkbox" checked={!!on[t.name]} disabled={!on[t.name] && chosen.length >= MAX_TOPPINGS} onChange={() => toggle(t.name)} />
                  <span>{t.name}<small>{t.add ? '+' + money(t.add) : 'bez doplate'}</small></span>
                </label>
                {family && on[t.name] && (
                  <select aria-label={`Gdje ide: ${t.name}`} value={on[t.name]} onChange={(e) => setOn({ ...on, [t.name]: e.target.value as Where })}>
                    <option value="cijela">cijela pizza</option>
                    <option value="lijeva">lijeva polovina</option>
                    <option value="desna">desna polovina</option>
                  </select>
                )}
              </div>
            ))}
          </div>
        </fieldset>
        <Note value={note} set={setNote} />
        <Buy ctx={ctx} unit={i.price! + add} onAdd={(qty) => ctx.add(i, { name: said, add }, qty)} />
        <Share i={i} />
      </div>
    </div>
  )
}

function OwnPizza({ i, ...ctx }: Ctx & { i: Item }) {
  return (
    <article className="cv-section pz-dish">
      {ctx.crumbs([[i.cat, ctx.link({ p: 'cat', v: i.cat })], [i.name]])}
      <h1>{i.name}</h1>
      <p className="cv-lead">{i.intro}</p>
      <Builder i={i} {...ctx} />
      <Values slug={i.slug} contains={CONTAINS[i.slug]} />
      <Blocks cover={ctx.c.path} blocks={i.blocks} />
    </article>
  )
}

// ---- the working parts of the pizzeria's own pages ----
const DEALS: { title: string; when: string; days: number[]; text: string }[] = [
  { title: 'Treća pizza gratis', when: 'utorak i četvrtak', days: [2, 4], text: 'Uz dvije porodične pizze treća porodična je na račun kuće.' },
  { title: 'Studentski popust 10%', when: 'ponedjeljak i srijeda, 12–16 h', days: [1, 3], text: 'Na sve pizze u lokalu, uz indeks na uvid.' },
  { title: 'Jedanaesta porodična gratis', when: 'svaki dan', days: [], text: 'Za firme i velika društva: uz deset porodičnih, jedanaesta ne košta.' },
  { title: 'Hljeb uz preuzimanje', when: 'svaki dan', days: [], text: 'Sami dolazite po porodičnu pizzu? Dobijete i topao hljeb iz peći.' },
]
function Offers(ctx: Ctx) {
  const minute = useMinute()
  const today = minute ? new Date(minute * 60_000).getDay() : -1
  return (
    <>
      <ul className="pz-deals">
        {DEALS.map((d) => (
          <li key={d.title} className={d.days.includes(today) ? 'now' : ''}>
            <span className="pz-tag">{d.days.includes(today) ? 'Vrijedi danas' : d.when}</span>
            <b>{d.title}</b>
            <span>{d.text}</span>
          </li>
        ))}
      </ul>
      <section className="cv-section"><h2>Kombo meniji</h2><Rows ctx={ctx} slugs={MENU[0].slugs} /></section>
    </>
  )
}

function Zones() {
  const d = useDelivery()
  return (
    <section className="cv-section">
      <h2>Cijena dostave po zonama</h2>
      <dl className="cv-rows pz-fees">
        {(Object.keys(ZONE_FEE) as (keyof typeof ZONE_FEE)[]).map((k) => <div key={k}><dt>Zona {k}</dt><dd>{money(ZONE_FEE[k].fee)}{ZONE_FEE[k].free ? `, besplatno od ${ZONE_FEE[k].free} KM` : ''}</dd></div>)}
      </dl>
      <h2>Izaberite naselje</h2>
      <div className="pz-zones">
        {ZONES.map((z) => (
          <button type="button" key={z.name} aria-pressed={d.zone === z.name} onClick={() => { d.setZone(z.name); d.setMode('dostava') }}>
            <b>{z.name}</b><span>Zona {z.zone} · {z.time} · min. {z.min} KM</span>
          </button>
        ))}
      </div>
      <p className="cv-notice" role="status">{d.zone && d.mode === 'dostava' ? `${d.zone}: ${d.time}, dostava ${money(d.fee)}, minimalna narudžba ${money(d.min)}.` : 'Kad izaberete naselje, cijena i vrijeme na vrhu stranice i u narudžbi računaju se za njega.'}</p>
    </section>
  )
}

function Allergy(ctx: Ctx) {
  const [off, setOff] = useState<Allergen[]>([])
  const ok = ctx.c.items.filter((i) => i.slug !== BUILDER && CONTAINS[i.slug] && !CONTAINS[i.slug].some((a) => off.includes(a)))
  return (
    <section className="cv-section">
      <h2>Filtriraj meni</h2>
      <p>Označite šta ne smijete jesti, a ostaju jela koja to u receptu nemaju. Kuhinja je mala i tragovi su mogući u svakom jelu.</p>
      <div className="pz-checks">
        {ALLERGENS.map((a) => <label key={a}><input type="checkbox" checked={off.includes(a)} onChange={() => setOff(off.includes(a) ? off.filter((x) => x !== a) : [...off, a])} />bez: {a}</label>)}
      </div>
      {off.length > 0 && (
        <>
          <p className="cv-notice" role="status">Bez označenog u receptu: {plural(ok.length, ['stavka', 'stavke', 'stavki'])}.</p>
          <ul className="pz-list">{ok.map((i) => <li key={i.slug}><a href={ctx.link({ p: 'item', v: i.slug })}>{i.name}</a></li>)}</ul>
        </>
      )}
    </section>
  )
}

// ---- in the basket ----
const SUGGEST = ['sok-bazga', 'tiramisu', 'focaccia', 'kisela-voda', 'hljeb', 'mijesana-salata', 'pannacotta', 'limunada']
function CartTop({ total, ...ctx }: Ctx & { total: number }) {
  const d = useDelivery()
  const fee = d.feeFor(total)
  const more = SUGGEST.filter((s) => !ctx.cart.some((l) => l.item.slug === s)).slice(0, 4)
  return (
    <>
      <div className="pz-top">
        <ModeToggle d={d} />
        <dl className="pz-sum">
          <div><dt>{d.mode === 'dostava' ? `Dostava · ${d.zone || 'cijeli grad'}` : 'Preuzimanje u lokalu'}</dt><dd>{d.time}</dd></div>
          {total > 0 && <div><dt>{d.mode === 'dostava' ? 'Cijena dostave' : 'Dostava'}</dt><dd>{money(fee)}</dd></div>}
          {total > 0 && <div><dt>Za platiti</dt><dd>{money(total + fee)}</dd></div>}
          {d.mode === 'dostava' && <div><dt><a className="pz-link" href={info(ctx, 'dostava-zone')}>{d.zone ? 'Promijeni naselje' : 'Izaberi naselje'}</a></dt><dd /></div>}
        </dl>
        {total > 0 && <Progress total={total} d={d} />}
      </div>
      {total > 0 && (
        <section className="pz-more" aria-label="Prijedlozi">
          <h2>Dodajte još</h2>
          <ul>
            {more.map((s) => ctx.find(s)!).map((i) => (
              <li key={i.slug}>
                <img src={`/img/${i.img}.jpg`} alt="" />
                <span><b>{i.name}</b>{money(i.price!)}</span>
                <Quick ctx={ctx} i={i} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}

export const view: View = {
  Nav,
  Under,
  Home,
  List,
  Item: (p) => (p.i.slug === BUILDER ? <OwnPizza {...p} /> : <Dish {...p} />),
  CartTop,
  pages: {
    'napravi-pizzu': (p) => <Builder {...p} i={p.find(BUILDER)!} />,
    akcije: (p) => <Offers {...p} />,
    'dostava-zone': () => <Zones />,
    alergeni: (p) => <Allergy {...p} />,
  },
}
