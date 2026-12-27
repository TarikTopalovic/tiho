// The boutique's own parts (see view.ts): a fashion shop in the grammar of the big regional ones.
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import type { Item as I } from '.'
import Blocks from './Blocks'
import { Card, ChartTable, Gallery, Heart, HeartIcon, Rail, Section, SizeChart, Stars, useToday, useWish } from './boutique-parts'
import { FREE_FROM, addWork, brands, extra, isNew, long, looks, lowest, orderDay, percent, room, shoeFor, short, stockOf, tiles, top10, wearFor, winter } from './boutique-more'
import { money, plural, Share, stars, useStored } from './ui'
import type { Ctx, View } from './view'
import './boutique.css'

const NAV = ['Novo', 'Odjeća', 'Obuća', 'Dodaci', 'Sniženje']
const komad = (n: number) => (n === 1 ? 'komad' : 'komada')
const pick = (ctx: Ctx, slugs: string[]) => slugs.flatMap((s) => { const i = ctx.find(s); return i ? [i] : [] })

// ---------- home ----------
const Icon = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round"><path d={d} /></svg>
const PERKS: [string, string, string][] = [
  ['M2 6h12v10H2zM14 10h4l3 3v3h-7M5.5 16a1.8 1.8 0 1 0 .01 0M15.5 16a1.8 1.8 0 1 0 .01 0', 'Besplatna dostava', 'Za narudžbe iznad 100 KM, a ispod toga 7 KM.'],
  ['M4 9h11a5 5 0 0 1 0 10H8M4 9l4-4M4 9l4 4', 'Povrat 14 dana', 'Zamjena u radnji je besplatna, bez objašnjavanja.'],
  ['M3 6h18v12H3zM12 9.5a2.5 2.5 0 1 0 .01 0', 'Plaćanje pouzećem', 'Gotovinom kuriru, kad paket stigne.'],
  ['M13 2 5 14h6l-1 8 8-12h-6z', 'Brza dostava', 'Sljedeći radni dan u Sarajevu i Zenici.'],
]

function Home(ctx: Ctx) {
  const { c, link } = ctx
  const cat = (v: string) => link({ p: 'cat', v })
  return (
    <>
      <section className="bq-hero">
        <img src="/img/boutique-zima.jpg" alt="Složeni šareni tkani šalovi i deke poredani na štandu" />
        <div className="bq-hero-text">
          <span className="cv-kicker">{c.kicker}</span>
          <h1 className="cv-h1">{c.hero}</h1>
          <p className="cv-lead">{c.heroText}</p>
          <div className="bq-hero-cta"><a className="cv-cta" href={cat('Novo')}>{c.cta}</a><a className="cv-ghost" href={cat('Sniženje')}>Sniženje do −30%</a></div>
        </div>
      </section>

      <nav className="bq-tiles" aria-label="Kategorije">
        {tiles.map(([n, img]) => <a key={n} href={cat(n)}><span className="bq-img"><img src={`/img/${img}.jpg`} alt="" loading="lazy" /></span><b>{n}</b></a>)}
      </nav>

      <Section title="Novo" to={cat('Novo')}>
        <Rail label="Novo u radnji">{c.items.filter(isNew).map((i) => <Card key={i.slug} ctx={ctx} i={i} />)}</Rail>
      </Section>

      <Section title="Top 10" to={cat('Odjeća')} more="Sva odjeća">
        <ol className="bq-top">{pick(ctx, top10).map((i, n) => <li key={i.slug}><Card ctx={ctx} i={i} rank={n + 1} /></li>)}</ol>
      </Section>

      <section className="cv-section bq-band">
        <div className="bq-sec-head"><h2>Zimska kolekcija</h2></div>
        <p>Topli slojevi za kraj godine: kaputi, džemper boje trešnje, kožne rukavice, filcani šešir i duge vunene čarape. Sve s opisom materijala i njege, i s brojem koji nam je ostao.</p>
        <div className="bq-grid">{pick(ctx, winter).map((i) => <Card key={i.slug} ctx={ctx} i={i} />)}</div>
      </section>

      <Section title="Cijeli izgled">
        <div className="bq-looks">
          {looks.map((l) => {
            const its = pick(ctx, l.items)
            return (
              <article className="bq-look" key={l.slug}>
                <div className="bq-mosaic">{its.map((i) => <a key={i.slug} className="bq-img" href={link({ p: 'item', v: i.slug })} aria-label={i.name}><img src={`/img/${i.img}.jpg`} alt="" loading="lazy" /></a>)}</div>
                <h3>{l.name}</h3>
                <p>{l.text}</p>
                <ul>{its.map((i) => <li key={i.slug}><a href={link({ p: 'item', v: i.slug })}>{i.name}</a><span>{money(i.price!)}</span></li>)}</ul>
                <p className="bq-look-sum"><span>Cijeli izgled</span><b>{money(its.reduce((s, i) => s + i.price!, 0))}</b></p>
              </article>
            )
          })}
        </div>
      </Section>

      <ul className="bq-perks">{PERKS.map(([d, t, x]) => <li key={t}><Icon d={d} /><b>{t}</b><span>{x}</span></li>)}</ul>

      <Blocks cover={c.path} blocks={c.home} />
      <section className="cv-about"><h2>{c.about.title}</h2><p>{c.about.text[0]}</p><a href={link({ p: 'about' })}>Pročitaj više</a></section>
    </>
  )
}

// ---------- list: a category, the new ones, the sale, the search ----------
const SIZE_ORDER = ['XS', 'S', 'M', 'L', 'XL', '35–38', '39–42', '43–46', '36', '37', '38', '39', '40', '41', '42', '43', '44', '6,5', '7', '7,5', '8', '8,5', '85', '95', '105', '115']
const PRICES: [string, number, number][] = [['Sve cijene', 0, Infinity], ['do 50 KM', 0, 50], ['50 do 100 KM', 50, 100], ['100 do 200 KM', 100, 200], ['preko 200 KM', 200, Infinity]]
const SORTS: [string, string][] = [['rec', 'Preporučeno'], ['new', 'Najnovije'], ['low', 'Cijena: od najniže'], ['high', 'Cijena: od najviše'], ['sale', 'Najveći popust']]
const flip = (set: (f: (a: string[]) => string[]) => void, v: string) => set((a) => (a.includes(v) ? a.filter((x) => x !== v) : [...a, v]))

function List(ctx: Ctx & { title: string; items: I[] }) {
  const { c, title, route, crumbs } = ctx
  const base = useMemo(() => {
    if (route.p === 'search') return ctx.items
    if (title === 'Novo') return c.items.filter(isNew)
    if (title === 'Sniženje') return c.items.filter((i) => i.old)
    if (title === 'Dodaci') return c.items.filter((i) => i.cat === 'Dodaci' || i.cat === 'Torbe')
    return ctx.items
  }, [c, title, route.p, ctx.items])
  const [sizes, setSizes] = useState<string[]>([])
  const [cols, setCols] = useState<string[]>([])
  const [price, setPrice] = useState(0)
  const [sale, setSale] = useState(false)
  const [type, setType] = useState('')
  const [sort, setSort] = useState('rec')

  const sizeList = [...new Set(base.flatMap((i) => i.options?.values.map((v) => v.name) ?? []))].sort((a, b) => (SIZE_ORDER.indexOf(a) + 1 || 99) - (SIZE_ORDER.indexOf(b) + 1 || 99))
  const colList = [...new Map(base.flatMap((i) => extra[i.slug].colours.map(([, hex, g]) => [g, hex] as const))).entries()]
  const types = [...new Set(base.map((i) => extra[i.slug].type))]
  const [, lo, hi] = PRICES[price]
  const list = base.filter((i) => (!type || extra[i.slug].type === type)
    && (!sizes.length || sizes.some((s) => i.options?.values.some((v) => v.name === s) && stockOf(i.slug, s) > 0))
    && (!cols.length || extra[i.slug].colours.some(([, , g]) => cols.includes(g)))
    && i.price! > lo && i.price! <= hi && (!sale || i.old))
  list.sort((a, b) => sort === 'low' ? a.price! - b.price! : sort === 'high' ? b.price! - a.price! : sort === 'sale' ? percent(b) - percent(a) : sort === 'new' ? +isNew(b) - +isNew(a) : 0)
  const active = sizes.length + cols.length + (price ? 1 : 0) + (sale ? 1 : 0)
  const reset = () => { setSizes([]); setCols([]); setPrice(0); setSale(false); setType('') }

  return (
    <section className="cv-section bq-list">
      {crumbs([[title]])}
      <header className="bq-list-head">
        <h1>{title}</h1>
        {route.p === 'cat' && c.catText?.[title] && <p className="cv-prose">{c.catText[title]}</p>}
      </header>
      {types.length > 1 && (
        <div className="bq-types" role="group" aria-label="Vrsta">
          {['', ...types].map((t) => <button type="button" key={t} aria-pressed={type === t} onClick={() => setType(t)}>{t || 'Sve'}</button>)}
        </div>
      )}
      <div className="bq-bar">
        <button type="button" className="cv-ghost bq-filter-btn" popoverTarget="bq-filters">Filteri{active ? ` (${active})` : ''}</button>
        <span className="cv-count" role="status">{plural(list.length, c.unit)}</span>
        <label className="bq-sort">Sortiraj<select value={sort} onChange={(e) => setSort(e.target.value)}>{SORTS.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select></label>
      </div>
      <div className="bq-layout">
        <div id="bq-filters" popover="auto" className="bq-filters" aria-label="Filteri">
          <div className="bq-fhead"><h2>Filteri</h2><button type="button" className="bq-x" popoverTarget="bq-filters" popoverTargetAction="hide" aria-label="Zatvori filtere">×</button></div>
          {sizeList.length > 0 && (
            <fieldset><legend>Veličina</legend><div className="bq-chips">{sizeList.map((s) => <button type="button" key={s} aria-pressed={sizes.includes(s)} onClick={() => flip(setSizes, s)}>{s}</button>)}</div></fieldset>
          )}
          <fieldset><legend>Boja</legend><div className="bq-chips">{colList.map(([g, hex]) => <button type="button" key={g} aria-pressed={cols.includes(g)} onClick={() => flip(setCols, g)}><i style={{ background: hex }} />{g}</button>)}</div></fieldset>
          <fieldset><legend>Cijena</legend>{PRICES.map(([t], n) => <label key={t} className="bq-radio"><input type="radio" checked={price === n} onChange={() => setPrice(n)} />{t}</label>)}</fieldset>
          <label className="bq-radio"><input type="checkbox" checked={sale} onChange={(e) => setSale(e.target.checked)} />Samo sniženo</label>
          <div className="bq-fact">
            <button type="button" className="cv-cta" popoverTarget="bq-filters" popoverTargetAction="hide">Prikaži {plural(list.length, c.unit)}</button>
            <button type="button" className="cv-ghost" onClick={reset}>Poništi filtere</button>
          </div>
        </div>
        {list.length
          ? <div className="bq-grid">{list.map((i) => <Card key={i.slug} ctx={ctx} i={i} />)}</div>
          : <p className="cv-none">Nema proizvoda za odabrane filtere. <button type="button" className="bq-link" onClick={reset}>Poništi filtere</button> ili pogledaj <a href={ctx.link({ p: 'cat', v: 'Novo' })}>novo u radnji</a>.</p>}
      </div>
    </section>
  )
}

// ---------- one item ----------
const fitText = (f?: [number, number, number]) => !f ? '' : f[2] > 20 ? 'Kroj je prostran: većina kupaca bira jednu veličinu manju nego inače.' : f[0] > 15 ? 'Kalup je uži od uobičajenog: ako ste između dvije veličine, uzmite veću.' : 'Veličine odgovaraju našoj tablici. Ako ste između dvije, uzmite veću.'
const fastDay = (d: Date) => addWork(d.getHours() >= 12 || d.getDay() % 6 === 0 ? addWork(d, 1) : d, 1)

function ItemPage(ctx: Ctx & { i: I }) {
  const { c, i, link, crumbs, add, cart } = ctx
  const x = extra[i.slug]
  const today = useToday()
  const [size, setSize] = useState('')
  const [col, setCol] = useState(0)
  const [ask, setAsk] = useState(false)
  const [added, setAdded] = useState(false)
  const [seen, setSeen] = useStored<string[]>('lana-gledano', [])
  const dlg = useRef<HTMLDialogElement>(null)
  const sizesBox = useRef<HTMLFieldSetElement>(null)
  useEffect(() => { setSeen((s) => [i.slug, ...s.filter((y) => y !== i.slug)].slice(0, 12)) }, [i.slug]) // eslint-disable-line react-hooks/exhaustive-deps

  const sizeWord = i.options?.label === 'Dužina' ? 'dužinu' : 'veličinu'
  const left = size ? stockOf(i.slug, size) : 9
  const choice = [x.colours.length > 1 ? x.colours[col][0] : '', size].filter(Boolean).join(', ')
  const low = lowest(i)
  const full = !!size && room(cart, c.id, i.slug, choice) <= 0
  const note = full ? ` Svi komadi u veličini ${size} koje imamo već su u korpi.` : left <= 3 ? ` Samo još ${left} ${komad(left)} u veličini ${size}` : low ? ` Samo još ${low} ${komad(low)}${i.options ? ' u nekim veličinama' : ''}` : ''
  const off = percent(i)
  const chartPage = link({ p: 'info', v: 'tablica-velicina' })
  const deliveryPage = link({ p: 'info', v: 'dostava-i-povrat' })
  const mat = i.facts?.find(([k]) => k.startsWith('Materijal') || k === 'Sastav')?.[1]
  const quotes = i.blocks?.find((b) => b.type === 'quotes')
  const rest = (i.blocks ?? []).filter((b) => b.type !== 'quotes')
  const look = looks.find((l) => l.items.includes(i.slug))
  const complete = look ? pick(ctx, look.items.filter((s) => s !== i.slug)) : c.items.filter((o) => o.cat !== i.cat && o.slug !== 'poklon-bon').slice(0, 3)
  const similar = c.items.filter((o) => o !== i && o.slug !== 'poklon-bon').sort((a, b) => +(extra[b.slug].type === x.type) * 2 + +(b.cat === i.cat) - +(extra[a.slug].type === x.type) * 2 - +(a.cat === i.cat)).slice(0, 4)
  const recent = pick(ctx, seen.filter((s) => s !== i.slug)).slice(0, 6)
  const d = today && orderDay(today)

  function go() {
    if (i.options && !size) { setAsk(true); sizesBox.current?.querySelector<HTMLButtonElement>('button:not(:disabled)')?.focus(); return }
    setAsk(false)
    if (full) return setAdded(false)
    add(i, choice ? { name: choice } : undefined)
    setAdded(true)
  }

  return (
    <article className="cv-section bq-item">
      {crumbs([[i.cat, link({ p: 'cat', v: i.cat })], [i.name]])}
      <div className="bq-pdp">
        <Gallery imgs={x.photos ?? [i.img!]} alt={i.name} />
        <div className="bq-info">
          {note && <p className="bq-stock">{note}</p>}
          <p className="bq-brand">{x.brand}</p>
          <h1>{i.name}</h1>
          <p className="bq-rate"><Stars n={x.rating} /><a href="#recenzije">{stars(x.rating)} · {plural(x.votes, ['ocjena', 'ocjene', 'ocjena'])}</a></p>
          <p className="cv-price big"><span className={off ? 'bq-now' : ''}>{money(i.price!)}</span>{i.old && <s>{money(i.old)}</s>}{off > 0 && <span className="bq-tag sale">−{off}%</span>}</p>
          <p className="cv-count">Cijena s PDV-om, bez dostave.</p>

          {x.colours.length > 1
            ? <fieldset className="bq-cols"><legend>Boja: <b>{x.colours[col][0]}</b></legend><div>{x.colours.map(([n, hex], k) => <button type="button" key={n} aria-pressed={col === k} aria-label={n} onClick={() => { setCol(k); setAdded(false) }}><i style={{ background: hex }} /></button>)}</div></fieldset>
            : <p className="bq-colour"><i style={{ background: x.colours[0][1] }} />Boja: <b>{x.colours[0][0]}</b></p>}

          {i.options && (
            <fieldset className="bq-sizes" ref={sizesBox}>
              <legend>{size ? ` ${i.options.label}: ${size}` : ` Odaberi ${sizeWord}`}</legend>
              <div>
                {i.options.values.map((v) => {
                  const n = stockOf(i.slug, v.name)
                  return <button type="button" key={v.name} disabled={n === 0} aria-pressed={size === v.name} onClick={() => { setSize(v.name); setAsk(false); setAdded(false) }}>{v.name}{n === 0 && <span className="sr-only"> rasprodano</span>}{n > 0 && n <= 2 && <small>još {n}</small>}</button>
                })}
              </div>
              {ask && !size && <p className="bq-ask" role="alert">Odaberi {sizeWord} prije nego dodaš u korpu.</p>}
              {x.chart && <button type="button" className="bq-link" onClick={() => dlg.current?.showModal()}>Tablica veličina</button>}
            </fieldset>
          )}

          <div className="bq-buy">
            <button type="button" className="cv-cta bq-add" onClick={go}>{c.shop!.add}</button>
            <Heart i={i} />
          </div>
          {added && <p className="bq-added" role="status"><span>{c.shop!.added}.</span><a href={link({ p: 'cart' })}>Pogledaj korpu</a></p>}
          <Share i={i} />

          <ul className="bq-deliv">
            <li><b>{i.price! >= FREE_FROM ? 'Besplatna dostava' : ` Dostava 7 KM, besplatna iznad ${FREE_FROM} KM`}</b></li>
            <li><b>Dostava 2–4 radna dana</b><span>{d ? ` Stiže od ${short(addWork(d, 2))} do ${short(addWork(d, 4))}` : 'Rok se računa od dana narudžbe.'}</span></li>
            <li><b>Brza dostava, Sarajevo i Zenica</b><span>{today ? ` Za narudžbu do 12 h stiže ${long(fastDay(today))}. 12 KM.` : 'Sljedeći radni dan, za narudžbe do 12 h. 12 KM.'}</span></li>
            <li><b>Povrat u roku od 14 dana</b><span>Zamjena u radnji je besplatna.</span><a href={deliveryPage}>Više o dostavi i povratu</a></li>
          </ul>

          <div className="bq-acc">
            <details open><summary>Dizajn i dodaci</summary><div><p>{i.intro}</p>{i.facts && <dl className="cv-rows">{i.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}</div></details>
            {x.chart && <details><summary>Veličina i kroj</summary><div><p>{fitText(x.fit)}</p><ChartTable kind={x.chart} /><p><a href={chartPage}>Cijela tablica i vodič za veličine</a></p></div></details>}
            {mat && <details><summary>Materijal i njega</summary><div><p><b>{mat}</b>. {i.tip}</p><p><a href={link({ p: 'info', v: 'odrzavanje' })}>Kako njegovati materijale</a></p></div></details>}
            <details><summary>Informacije o proizvođaču</summary><div><p><b>{x.brand}</b>, {brands[x.brand].place}, Bosna i Hercegovina.</p><p>{brands[x.brand].text}</p><p>Prodaje LANA, radnje u Sarajevu i Zenici.</p></div></details>
          </div>
        </div>
      </div>
      {x.chart && <SizeChart kind={x.chart} dlg={dlg} page={chartPage} />}

      <section className="bq-reviews cv-section" id="recenzije">
        <h2>Ocjene i recenzije</h2>
        <div className="bq-rsum"><b>{stars(x.rating)}</b><Stars n={x.rating} /><span>{plural(x.votes, ['ocjena', 'ocjene', 'ocjena'])}</span></div>
        {x.fit && (
          <div className="bq-fit">
            <h3>Kako stoji veličina</h3>
            <div className="bq-fitbar" role="img" aria-label={`Manje ${x.fit[0]}%, tačno ${x.fit[1]}%, veće ${x.fit[2]}%`}>{x.fit.map((p, k) => <span key={k} style={{ flexBasis: p + '%' }} />)}</div>
            <dl className="bq-fitkey"><div><dt>Manje</dt><dd>{x.fit[0]}%</dd></div><div><dt>Tačno</dt><dd>{x.fit[1]}%</dd></div><div><dt>Veće</dt><dd>{x.fit[2]}%</dd></div></dl>
          </div>
        )}
        {quotes?.type === 'quotes' && <ul className="bq-revs">{quotes.items.map(([who, text, date]) => <li key={who + text}><p>{text}</p><small>{who}{date && ` · ${date}`}</small></li>)}</ul>}
      </section>

      <Section title="Upotpuni izgled">
        {look && <p className="cv-count">Uz ovaj komad, iz izgleda „{look.name}”: {look.text}</p>}
        <Rail label="Upotpuni izgled">{complete.map((o) => <Card key={o.slug} ctx={ctx} i={o} />)}</Rail>
      </Section>
      <Section title="Slični artikli"><div className="bq-grid">{similar.map((o) => <Card key={o.slug} ctx={ctx} i={o} />)}</div></Section>
      <Blocks cover={c.path} blocks={rest} />
      {recent.length > 0 && <Section title="Nedavno gledano"><Rail label="Nedavno gledano">{recent.map((o) => <Card key={o.slug} ctx={ctx} i={o} />)}</Rail></Section>}
      <nav className="bq-more cv-section" aria-label="Otkrij još kategorija">
        <h2>Otkrij još kategorija</h2>
        <div>{c.cats.filter((n) => n !== i.cat).map((n) => <a key={n} href={link({ p: 'cat', v: n })}>{n}</a>)}</div>
      </nav>
    </article>
  )
}

// ---------- the pages ----------
function Wish(ctx: Ctx) {
  const { list, clear } = useWish()
  const items = pick(ctx, list)
  return items.length ? (
    <>
      <div className="bq-bar"><span className="cv-count" role="status">{plural(items.length, ctx.c.unit)} na listi</span><button type="button" className="cv-ghost" onClick={clear}>Isprazni listu</button></div>
      <div className="bq-grid">{items.map((i) => <Card key={i.slug} ctx={ctx} i={i} />)}</div>
    </>
  ) : <p className="cv-none">Lista želja je prazna. Pritisni srce na proizvodu koji ti se sviđa i naći ćeš ga ovdje. <a href={ctx.link({ p: 'cat', v: 'Novo' })}>Pogledaj novo</a>.</p>
}

function Finder() {
  const [tab, setTab] = useState<'shoe' | 'wear'>('shoe')
  const [v, setV] = useState('')
  const n = Number(v.replace(',', '.'))
  const ok = v !== '' && Number.isFinite(n) && n > 0
  const res = !ok ? '' : tab === 'shoe' ? shoeFor(n) : wearFor(n)
  return (
    <section className="bq-finder" aria-label="Pronađi svoju veličinu">
      <div className="bq-types" role="group" aria-label="Šta mjerite">
        <button type="button" aria-pressed={tab === 'shoe'} onClick={() => { setTab('shoe'); setV('') }}>Obuća</button>
        <button type="button" aria-pressed={tab === 'wear'} onClick={() => { setTab('wear'); setV('') }}>Odjeća</button>
      </div>
      <label htmlFor="bq-measure">{tab === 'shoe' ? 'Dužina stopala u centimetrima' : 'Obim grudi u centimetrima'}</label>
      <input id="bq-measure" type="text" inputMode="decimal" autoComplete="off" value={v} onChange={(e) => setV(e.target.value)} placeholder={tab === 'shoe' ? 'npr. 24,5' : 'npr. 94'} />
      <p className="bq-result" role="status">{!ok ? 'Upiši mjeru da vidiš preporuku.' : res ? ` Preporučena ${tab === 'shoe' ? 'obuća' : 'veličina'}: ${res}` : 'Mjera je izvan naše tablice. Javi nam se u radnji, probat ćemo naći nešto za tebe.'}</p>
    </section>
  )
}

const REGIONS: [string, number, number, number][] = [['Sarajevo i Zenica', 1, 2, 7], ['Ostatak Federacije', 2, 3, 7], ['RS i Brčko', 2, 4, 8]]
function Courier({ cart }: Ctx) {
  const today = useToday()
  const [r, setR] = useState(0)
  const [val, setVal] = useState('')
  const total = cart.reduce((s, l) => s + l.unit * l.qty, 0)
  const eff = val === '' ? total : Number(val.replace(',', '.'))
  const [name, from, to, fee] = REGIONS[r]
  const d = today && orderDay(today)
  return (
    <section className="bq-finder" aria-label="Izračun dostave">
      <label htmlFor="bq-region">Kuda šaljemo</label>
      <select id="bq-region" value={r} onChange={(e) => setR(Number(e.target.value))}>{REGIONS.map(([n], k) => <option key={n} value={k}>{n}</option>)}</select>
      <label htmlFor="bq-val">Vrijednost narudžbe u KM</label>
      <input id="bq-val" type="text" inputMode="decimal" autoComplete="off" value={val} onChange={(e) => setVal(e.target.value)} placeholder={total ? money(total) : 'npr. 89'} />
      <p className="bq-result" role="status">
        {Number.isFinite(eff) && eff >= 0 ? <>{name}: dostava {eff >= FREE_FROM ? 'je besplatna' : ` košta ${money(fee)}. Do besplatne dostave fali još ${money(FREE_FROM - eff)}`}.{' '}{d ? ` Stiže od ${short(addWork(d, from))} do ${short(addWork(d, to))}` : ` Rok je ${from}–${to} radna dana.`}</> : 'Upiši iznos u markama.'}
      </p>
    </section>
  )
}

function News() {
  const [done, setDone] = useState(false)
  const [mail, setMail] = useState('')
  const send = (e: FormEvent) => { e.preventDefault(); setMail(''); setDone(true) } // ponytail: nothing is stored or sent; a real list needs a mail service
  return (
    <section className="bq-news" aria-labelledby="bq-news-h">
      <div><h2 id="bq-news-h">Prijavi se na obavještenja</h2><p>Javimo kad stigne nova serija i kad krene sniženje. Ne više od jedne poruke sedmično.</p></div>
      <form method="dialog" onSubmit={send}>
        <label htmlFor="bq-mail" className="sr-only">E-mail adresa</label>
        <input id="bq-mail" type="email" required autoComplete="email" placeholder="Tvoja e-mail adresa" value={mail} onChange={(e) => { setMail(e.target.value); setDone(false) }} />
        <button type="submit" className="cv-cta">Prijavi se</button>
        {done && <p role="status">Hvala na prijavi.</p>}
      </form>
    </section>
  )
}

export const view: View = {
  Nav: ({ route, link }) => <>{NAV.map((n) => <a key={n} href={link({ p: 'cat', v: n })} className={[route.p === 'cat' && (route.v === n || (n === 'Dodaci' && route.v === 'Torbe')) ? 'on' : '', n === 'Sniženje' ? 'bq-sale' : ''].join(' ').trim()}>{n}</a>)}</>,
  Tools: ({ link }) => {
    const { list } = useWish()
    return <a className="bq-wish" href={link({ p: 'info', v: 'lista-zelja' })} aria-label={`Lista želja, ${list.length}`}><HeartIcon />{list.length > 0 && <span className="cv-dot">{list.length}</span>}</a>
  },
  Home, List, Item: ItemPage,
  pages: {
    'lista-zelja': Wish,
    'tablica-velicina': () => <Finder />,
    'dostava-i-povrat': Courier,
  },
  CartTop: ({ total }) => total > 0 ? <p className="bq-free" role="status">{total >= FREE_FROM ? 'Dostava je besplatna.' : ` Još ${money(FREE_FROM - total)} do besplatne dostave.`}<progress max={FREE_FROM} value={Math.min(total, FREE_FROM)} aria-hidden="true" /></p> : null,
  Foot: () => <News />,
}
