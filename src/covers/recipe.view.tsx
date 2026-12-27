// The recipe cover's own parts (see view.ts): magazine home, recipe page with servings, shopping list and cooking
// mode, and the working pages listed in recipe.ts. Everything remembered stays on the device (useStored).
import { useEffect, useRef, useState } from 'react'
import type { Item } from '.'
import Blocks from './Blocks'
import { amount, COLLECTIONS, DAYS, form, GROUPS, INGREDIENTS, MEALS, scale, SERVE, STEP_PHOTOS, WEEK, yieldOf } from './recipe-more'
import { plural, Share, stars, useStored } from './ui'
import { slug } from './urls'
import type { Ctx, View } from './view'
import './recipe.css'

type Entry = { slug: string; name: string; label: string; lines: string[]; done: number[] }
type Note = { stars: number; text: string; photo?: string; date: string }
const LIST = 'kuhinja-popis', SAVED = 'kuhinja-spremljeno', NOTES = 'kuhinja-komentari'
const RATINGS: [string, string, string] = ['ocjena', 'ocjene', 'ocjena']

const ingredients = (i: Item) => i.sections?.find((s) => s.title === 'Sastojci')?.items ?? []
const fact = (i: Item, name: string) => i.facts?.find(([k]) => k === name)?.[1]
const today = () => { const d = new Date(); return `${d.getDate()}. ${d.getMonth() + 1}. ${d.getFullYear()}.` }
const uses = (i: Item) => { const text = ingredients(i).join(' | '); return INGREDIENTS.filter((g) => g.find.test(text)) }
const day = (date = '') => { const [d, m, y] = date.split('.').map(Number); return y * 10000 + m * 100 + d }
const src = (img?: string) => `/img/${img}.jpg`
const weekday = () => (new Date().getDay() + 6) % 7 // Monday is 0, like the week plan

function useList() {
  const [list, setList] = useStored<Entry[]>(LIST, [])
  // updating a recipe already on the list keeps its ticks, as long as its lines are all still there
  const add = (i: Item, label: string, lines: string[]) =>
    setList((l) => {
      const old = l.find((e) => e.slug === i.slug)
      const entry = { slug: i.slug, name: i.name, label, lines, done: old?.lines.length === lines.length ? old.done : [] }
      return old ? l.map((e) => (e === old ? entry : e)) : [...l, entry]
    })
  return { list: Array.isArray(list) ? list : [], setList, add }
}
const baseLabel = (i: Item) => { const [n, , unit] = yieldOf(i.slug, fact(i, 'Porcije') ?? ''); return `${amount(n)} ${form(n, unit)}` }

// ---------- header ----------
const NAV: [string, string][] = [['recepti', 'Recepti'], ['jela', 'Jela'], ['namirnice', 'Namirnice'], ['inspiracija', 'Inspiracija'], ['spremljeno', 'Spremljeno']]
function Nav({ link, route }: Ctx) {
  return NAV.map(([s, t]) => <a key={s} href={link({ p: 'info', v: s })} className={route.p === 'info' && route.v === s ? 'on' : ''}>{t}</a>)
}

function Tools({ link }: Ctx) {
  const { list } = useList()
  return (
    <a className="rc-tool" href={link({ p: 'info', v: 'popis-za-kupovinu' })} aria-label={`Popis za kupovinu, ${list.length}`}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 6h11M9 12h11M9 18h11M3 6l1 1 2-2M3 12l1 1 2-2M3 18l1 1 2-2" /></svg>
      {list.length > 0 && <span className="cv-dot">{list.length}</span>}
    </a>
  )
}

// ---------- home ----------
function Letter() {
  const [said, setSaid] = useState(false)
  return (
    <section className="rc-letter">
      <div>
        <h2>Recept petkom</h2>
        <p>Jedan recept sedmično, sa spiskom za pijacu i savjetom iz naše kuhinje.</p>
      </div>
      {/* nothing is sent or stored: method="dialog" keeps the address out of the URL */}
      <form method="dialog" onSubmit={(e) => { e.preventDefault(); e.currentTarget.reset(); setSaid(true) }}>
        <input type="email" required aria-label="E-mail adresa" placeholder="Tvoja e-mail adresa" autoComplete="off" />
        <button type="submit" className="cv-cta">Prijavi se</button>
        {said && <p className="cv-notice" role="status">Hvala! Prijave na pismo trenutno ne primamo. Novi recepti svakog petka izlaze na naslovnoj.</p>}
      </form>
    </section>
  )
}

function Home({ c, link, find, grid }: Ctx) {
  const lead = find(c.heroSlug)!
  const info = (v: string) => link({ p: 'info', v })
  const tiles: [string, string, string, string][] = [
    [link({ p: 'item', v: 'sarma' }), 'sarma', 'Recept', 'Sarma iz velikog lonca'],
    [info('jufka'), 'recipe-jufka', 'Iz kuhinje', 'Jufka od nule, korak po korak'],
    [info('pita-nedoumice'), 'burek', 'Članak', 'Devet nedoumica oko pite'],
    [link({ p: 'item', v: 'tufahije' }), 'tufahije', 'Recept', 'Tufahije za goste'],
    [info('zimska-spajza'), 'recipe-kupus', 'Članak', 'Špajz za zimu'],
    [link({ p: 'item', v: 'baklava' }), 'baklava', 'Recept', 'Baklava s orasima'],
  ]
  const newest = [...c.items].sort((a, b) => day(b.date) - day(a.date)).slice(0, 8)
  const most = [...c.items].sort((a, b) => b.reviews! - a.reviews!).slice(0, 6)
  const now = weekday()
  return (
    <>
      <h1 className="sr-only">{c.brand}</h1>
      <div className="rc-mosaic">
        <a className="rc-feature rc-lead" href={link({ p: 'item', v: lead.slug })}>
          <img src={src(lead.img)} alt="" />
          <span className="rc-over">
            <span className="cv-kicker">{c.kicker}</span>
            <span className="cv-h1">{c.hero}</span>
            <span>{c.heroText}</span>
            <span className="cv-cta">{c.cta}</span>
          </span>
        </a>
        {tiles.map(([href, img, kicker, title]) => (
          <a className="rc-feature" key={title} href={href}>
            <img src={src(img)} alt="" />
            <span className="rc-over"><span className="cv-kicker">{kicker}</span><b>{title}</b></span>
          </a>
        ))}
      </div>
      {c.perks && <ul className="cv-perks">{c.perks.map((p) => <li key={p}>{p}</li>)}</ul>}

      <section className="cv-section">
        <div className="rc-h"><h2>Jelovnik za danas</h2><span className="cv-count">{DAYS[now]}</span><a href={info('jelovnik')}>Cijela sedmica</a></div>
        <div className="rc-three">
          {WEEK[now].map((s, n) => { const i = find(s)!; return (
            <a className="cv-card rc-meal" key={MEALS[n]} href={link({ p: 'item', v: s })}>
              <img src={src(i.img)} alt={i.name} loading="lazy" />
              <span className="cv-card-body"><span className="rc-label">{MEALS[n]}</span><span className="cv-card-name">{i.name}</span><span className="cv-card-meta">{i.meta}</span></span>
            </a>
          ) })}
        </div>
      </section>

      <section className="cv-section">
        <div className="rc-h"><h2>Tematske kolekcije</h2><a href={info('inspiracija')}>Sve kolekcije</a></div>
        <div className="rc-collections">
          {COLLECTIONS.map((k) => (
            <a className="cv-card" key={k.id} href={`${info('inspiracija')}#${k.id}`}>
              <img src={src(k.img)} alt="" loading="lazy" />
              <span className="cv-card-body"><span className="cv-card-name">{k.title}</span><span className="cv-card-desc">{k.text}</span><span className="cv-card-meta">{plural(k.slugs.length, c.unit)}</span></span>
            </a>
          ))}
        </div>
      </section>

      <section className="cv-section">
        <div className="rc-h"><h2>Šta imaš u kuhinji?</h2><a href={info('namirnice')}>Sve namirnice</a></div>
        <div className="rc-rounds">
          {['spinat', 'brasno', 'luk', 'meso', 'riza', 'orasi', 'kupus', 'zova'].map((id) => { const g = INGREDIENTS.find((x) => x.id === id)!; return (
            <a key={id} href={`${info('namirnice')}#${id}`}><img src={src(g.img)} alt="" loading="lazy" /><span>{g.name}</span></a>
          ) })}
        </div>
      </section>

      <Blocks cover={c.path} blocks={c.home?.filter((b) => b.type === 'cards')} />

      <section className="cv-section">
        <div className="rc-h"><h2>{c.section}</h2><a href={info('recepti')}>Svi recepti</a></div>
        {grid(newest)}
      </section>

      <section className="cv-section">
        <h2>Najčešće spremano</h2>
        <ol className="rc-ranked">
          {most.map((i, n) => (
            <li key={i.slug}>
              <a className="cv-card rc-row" href={link({ p: 'item', v: i.slug })}>
                <b>{n + 1}</b>
                <img src={src(i.img)} alt="" loading="lazy" />
                <span className="cv-card-body"><span className="cv-card-name">{i.name}</span><span className="cv-card-meta">★ {stars(i.rating!)} · {plural(i.reviews!, RATINGS)}</span></span>
              </a>
            </li>
          ))}
        </ol>
      </section>

      <Blocks cover={c.path} blocks={c.home?.filter((b) => b.type !== 'cards')} />
      <Letter />
      <section className="cv-about"><h2>{c.about.title}</h2><p>{c.about.text[0]}</p><a href={link({ p: 'about' })}>Pročitaj više</a></section>
    </>
  )
}

// ---------- recipe page ----------
/** One step per screen, and the screen stays on while cooking. A native dialog: focus stays inside, Escape closes. */
function Cooking({ i, steps, lines, onClose }: { i: Item; steps: string[]; lines: string[]; onClose: () => void }) {
  const box = useRef<HTMLDialogElement>(null)
  const [n, setN] = useState(0)
  const [list, setList] = useState(false)
  useEffect(() => {
    if (!box.current?.open) box.current?.showModal()
    let lock: WakeLockSentinel | undefined
    let open = true
    // the lock is dropped whenever the page is hidden, so it is asked for again on the way back
    const keep = () => { if (document.visibilityState === 'visible') navigator.wakeLock?.request('screen').then((l) => { if (open) lock = l; else void l.release() }, () => {}) }
    keep()
    document.addEventListener('visibilitychange', keep)
    return () => { open = false; document.removeEventListener('visibilitychange', keep); void lock?.release() }
  }, [])
  const photo = STEP_PHOTOS[i.slug]?.[n]
  const last = n === steps.length - 1
  return (
    <dialog ref={box} className="rc-cook" aria-label={`Kuhanje: ${i.name}`} onClose={onClose}>
      <header><b>{i.name}</b><button type="button" className="rc-btn" onClick={() => box.current?.close()}>Zatvori</button></header>
      <div className="rc-cook-bar">
        <span aria-live="polite">Korak {n + 1} od {steps.length}</span>
        <button type="button" className="rc-btn" aria-pressed={list} onClick={() => setList(!list)}>Sastojci</button>
        <progress value={n + 1} max={steps.length} />
      </div>
      <div className="rc-cook-body">
        {list ? <ul>{lines.map((l) => <li key={l}>{l}</li>)}</ul> : <>
          <p>{steps[n]}</p>
          {photo && <img src={src(photo[0])} alt={photo[1]} />}
        </>}
      </div>
      <footer>
        <button type="button" className="rc-btn" disabled={n === 0} onClick={() => { setN(n - 1); setList(false) }}>Nazad</button>
        <button type="button" className="cv-cta" onClick={() => { if (last) box.current?.close(); else { setN(n + 1); setList(false) } }}>{last ? 'Gotovo' : 'Dalje'}</button>
      </footer>
    </dialog>
  )
}

function Comments({ i }: { i: Item }) {
  const [all, setAll] = useStored<Record<string, Note>>(NOTES, {})
  const mine = all[i.slug]
  const [rating, setRating] = useState(0)
  const [text, setText] = useState('')
  const [photo, setPhoto] = useState<string>()
  const [said, setSaid] = useState('')
  const theirs = (i.blocks ?? []).flatMap((b) => (b.type === 'quotes' ? b.items : []))

  async function pick(input: HTMLInputElement) {
    const file = input.files?.[0]
    input.value = ''
    if (!file) return
    try {
      if (!file.type.startsWith('image/')) throw new Error('not a photo')
      const bitmap = await createImageBitmap(file)
      const k = Math.min(1, 720 / Math.max(bitmap.width, bitmap.height))
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(bitmap.width * k)
      canvas.height = Math.round(bitmap.height * k)
      canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
      setPhoto(canvas.toDataURL('image/jpeg', 0.7))
      setSaid('')
    } catch { setSaid('Fotografiju nije moguće učitati. Probaj drugu.') }
  }
  function send(e: React.FormEvent) {
    e.preventDefault()
    if (!rating && !text.trim() && !photo) return setSaid('Dodaj ocjenu, komentar ili fotografiju.')
    const note: Note = { stars: rating, text: text.trim(), photo, date: today() }
    setAll((a) => ({ ...a, [i.slug]: note }))
    // useStored is quiet when the device has no room: keep what was typed and say so
    let kept = false
    try { kept = !!localStorage.getItem(NOTES)?.includes(JSON.stringify(note)) } catch { /* storage is off */ }
    if (!kept) return setSaid('Nije sačuvano: na uređaju nema mjesta ili je pohrana isključena.')
    setRating(0); setText(''); setPhoto(undefined); setSaid('Sačuvano na ovom uređaju.')
  }

  return (
    <section className="cv-section rc-comments" id="komentari">
      <h2>Kako je tebi ispalo?</h2>
      <ul className="rc-talk">
        {theirs.map(([who, words, when]) => (
          <li key={who + words} className={when === 'odgovor' ? 'reply' : ''}><b>{who}</b><small>{when}</small><p>{words}</p></li>
        ))}
      </ul>
      {mine && (
        <div className="rc-mine">
          <p><b>Tvoj komentar</b> · {mine.date}{mine.stars > 0 && ` · ${'★'.repeat(mine.stars)}`}</p>
          {mine.text && <p>{mine.text}</p>}
          {mine.photo && <img src={mine.photo} alt="Tvoja fotografija jela" />}
          <button type="button" className="rc-btn" onClick={() => { setAll((a) => Object.fromEntries(Object.entries(a).filter(([k]) => k !== i.slug))); setSaid('') }}>Obriši moj komentar</button>
        </div>
      )}
      <form className="rc-form" method="dialog" onSubmit={send}>
        <fieldset className="rc-stars">
          <legend>Tvoja ocjena</legend>
          {[1, 2, 3, 4, 5].map((s) => (
            <label key={s} className={s <= rating ? 'on' : ''}>
              <input type="radio" name="ocjena" checked={rating === s} onChange={() => setRating(s)} />
              <span aria-hidden="true">★</span><span className="sr-only">{s} od 5</span>
            </label>
          ))}
        </fieldset>
        <label className="rc-field">Tvoj komentar
          <textarea value={text} maxLength={1000} rows={3} onChange={(e) => setText(e.target.value)} placeholder="Šta je ispalo drugačije, koliko je trajalo, ko je pojeo?" />
        </label>
        <label className="rc-btn rc-file">{photo ? 'Promijeni fotografiju' : 'Dodaj fotografiju'}<input type="file" accept="image/*" onChange={(e) => pick(e.target)} /></label>
        {photo && <img className="rc-preview" src={photo} alt="Odabrana fotografija" />}
        <button type="submit" className="cv-cta">Sačuvaj komentar</button>
        <p className="cv-count">Komentar i fotografija ostaju samo na ovom uređaju.</p>
        {said && <p className="cv-notice" role="status">{said}</p>}
      </form>
    </section>
  )
}

function Recipe({ i, c, link, crumbs, grid }: Ctx & { i: Item }) {
  const lines0 = ingredients(i)
  const steps = i.sections?.find((s) => s.title === 'Priprema')?.items ?? []
  const [base, step, unit] = yieldOf(i.slug, fact(i, 'Porcije') ?? '')
  const [n, setN] = useState(base)
  const lines = lines0.map((l) => scale(l, n / base))
  const [ticked, setTicked] = useState<number[]>([])
  const [saved, setSaved] = useStored<string[]>(SAVED, [])
  const { list, add } = useList()
  const [cooking, setCooking] = useState(false)
  const [said, setSaid] = useState('')
  const isSaved = saved.includes(i.slug)
  const amountText = `${amount(n)} ${form(n, unit)}`
  const listed = list.find((e) => e.slug === i.slug)
  const added = listed?.label === amountText

  async function share() {
    try {
      if (navigator.share) await navigator.share({ title: i.name, url: location.href })
      else { await navigator.clipboard.writeText(location.href); setSaid('Link je kopiran.') }
    } catch (e) { if ((e as Error).name !== 'AbortError') setSaid('Dijeljenje nije uspjelo. Kopiraj adresu iz preglednika.') }
  }

  const mine = uses(i)
  const collections = COLLECTIONS.filter((k) => k.slugs.includes(i.slug))
  const tags: [string, string][] = [
    [i.cat, link({ p: 'cat', v: i.cat })],
    ...mine.slice(0, 4).map((g): [string, string] => [g.name, `${link({ p: 'info', v: 'namirnice' })}#${g.id}`]),
    ...collections.map((k): [string, string] => [k.title, `${link({ p: 'info', v: 'inspiracija' })}#${k.id}`]),
  ]
  const others = c.items.filter((x) => x !== i)
  const same = others.filter((x) => x.cat === i.cat).slice(0, 4)
  const shared = (x: Item) => uses(x).filter((g) => mine.includes(g)).length
  const similar = others.filter((x) => !same.includes(x) && shared(x) > 0).sort((a, b) => shared(b) - shared(a)).slice(0, 4)
  const different = others.filter((x) => x.cat !== i.cat && !similar.includes(x) && collections.some((k) => k.slugs.includes(x.slug))).slice(0, 4)
  const groups = GROUPS[i.slug] ?? [['Za ovaj recept', lines.length]]

  return (
    <article className="rc-recipe">
      {crumbs([[i.cat, link({ p: 'cat', v: i.cat })], [i.name]])}
      <div className="rc-top">
        <img className="rc-photo" src={src(i.img)} alt={i.name} />
        <div className="rc-head">
          <div className="rc-meta"><span>{i.date} · {i.by}</span><button type="button" className="rc-btn" onClick={share}>Podijeli</button></div>
          {said && <p className="cv-notice" role="status">{said}</p>}
          <h1>{i.name}</h1>
          <p className="rc-time">{[fact(i, 'Priprema'), fact(i, 'Težina'), baseLabel(i)].join(' · ')}</p>
          <a className="rc-rating" href="#komentari">★ {stars(i.rating!)} · {plural(i.reviews!, RATINGS)}</a>
          <p className="cv-lead">{i.intro}</p>
          <div className="rc-actions">
            <button type="button" className="rc-btn" aria-pressed={isSaved} onClick={() => setSaved((s) => (s.includes(i.slug) ? s.filter((x) => x !== i.slug) : [...s, i.slug]))}>{isSaved ? 'Spremljeno' : 'Spremi'}</button>
            <a className="rc-btn" href="#komentari">Komentiraj</a>
            <button type="button" className="rc-btn" onClick={() => window.print()}>Ispiši</button>
            <button type="button" className="cv-cta" onClick={() => setCooking(true)}>Počni kuhati</button>
          </div>
          <Share i={i} />
        </div>
      </div>
      {i.facts && <dl className="cv-facts rc-facts">{i.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}

      <div className="rc-cols">
        <aside className="rc-ingr">
          <h2>Sastojci</h2>
          <div className="rc-stepper" role="group" aria-label="Količina">
            <button type="button" aria-label="Manje" disabled={n <= step} onClick={() => setN(n - step)}>−</button>
            <output aria-live="polite">{amountText}</output>
            <button type="button" aria-label="Više" disabled={n >= base * 4} onClick={() => setN(n + step)}>+</button>
          </div>
          {n !== base && <p className="cv-count">Preračunato s {baseLabel(i)}. Posudu i vrijeme pečenja prilagodi količini.</p>}
          {groups.map(([name, count], g) => {
            const from = groups.slice(0, g).reduce((sum, [, k]) => sum + k, 0)
            return (
              <fieldset key={name}>
                <legend>{name}</legend>
                {lines.slice(from, from + count).map((l, k) => (
                  <label key={from + k}>
                    <input type="checkbox" checked={ticked.includes(from + k)} onChange={(e) => setTicked(e.target.checked ? [...ticked, from + k] : ticked.filter((x) => x !== from + k))} />
                    <span>{l}</span>
                  </label>
                ))}
              </fieldset>
            )
          })}
          <button type="button" className="cv-cta rc-add" onClick={() => add(i, amountText, lines)}>{added ? 'Dodano na popis ✓' : listed ? 'Ažuriraj popis za kupovinu' : 'Dodaj na popis za kupovinu'}</button>
          {listed && <a className="rc-more" href={link({ p: 'info', v: 'popis-za-kupovinu' })}>Otvori popis za kupovinu</a>}
        </aside>

        <div className="rc-method">
          <section className="cv-section">
            <h2>Priprema</h2>
            <ol className="rc-steps">
              {steps.map((x, k) => { const photo = STEP_PHOTOS[i.slug]?.[k]; return (
                <li key={x}>
                  <p>{x}</p>
                  {photo && <figure><img src={src(photo[0])} alt={photo[1]} loading="lazy" /><figcaption>{photo[1]}</figcaption></figure>}
                </li>
              ) })}
            </ol>
          </section>
          {SERVE[i.slug] && <section className="cv-section"><h2>Posluživanje</h2><p>{SERVE[i.slug]}</p></section>}
          {i.tip && <aside className="cv-tip"><b>Savjet</b><p>{i.tip}</p></aside>}
          <nav className="rc-tags" aria-label="Tagovi">{tags.map(([t, href]) => <a key={t} href={href}>{t}</a>)}</nav>
          <Blocks cover={c.path} blocks={i.blocks?.filter((b) => b.type !== 'quotes')} />
        </div>
      </div>

      <Comments i={i} />
      {same.length > 0 && <section className="cv-section rc-related"><h2>Još recepata za ovo jelo</h2>{grid(same)}</section>}
      {similar.length > 0 && <section className="cv-section rc-related"><h2>Recepti sa sličnim sastojcima</h2>{grid(similar)}</section>}
      {different.length > 0 && <section className="cv-section rc-related"><h2>Slično, a opet drugačije</h2>{grid(different)}</section>}
      {cooking && <Cooking i={i} steps={steps} lines={lines} onClose={() => setCooking(false)} />}
    </article>
  )
}

// ---------- the working pages (recipe.ts lists them; scripts/prerender.ts writes each one) ----------
const minutes = (meta = '') => [...meta.split(' · ')[0].matchAll(/(\d+)\s*(h|min)/g)].reduce((sum, [, n, u]) => sum + Number(n) * (u === 'h' ? 60 : 1), 0)
const ORDERS: Record<string, [string, (a: Item, b: Item) => number]> = {
  new: ['Najnoviji', (a, b) => day(b.date) - day(a.date)],
  best: ['Najbolje ocijenjeni', (a, b) => b.rating! - a.rating! || b.reviews! - a.reviews!],
  fast: ['Najbrži', (a, b) => minutes(a.meta) - minutes(b.meta)],
}

function AllRecipes({ c, grid }: Ctx) {
  const [pick, setPick] = useState('Sve')
  const [order, setOrder] = useState('new')
  const filters: [string, (i: Item) => boolean][] = [
    ['Sve', () => true],
    ...c.cats.map((n): [string, (i: Item) => boolean] => [n, (i) => i.cat === n]),
    ['Do sat i po', (i) => minutes(i.meta) <= 90],
    ['Lako', (i) => !!i.meta?.includes('Lako')],
    ['Bez mesa', (i) => !uses(i).some((g) => g.id === 'meso' || g.id === 'piletina')],
  ]
  const shown = c.items.filter(filters.find(([n]) => n === pick)![1]).sort(ORDERS[order][1])
  return (
    <>
      <div className="rc-chips" role="group" aria-label="Filter">{filters.map(([n]) => <button type="button" className="rc-btn" key={n} aria-pressed={pick === n} onClick={() => setPick(n)}>{n}</button>)}</div>
      <section className="cv-section">
        <div className="rc-sort">
          <span className="cv-count" role="status">{plural(shown.length, c.unit)}</span>
          <label>Poredaj <select value={order} onChange={(e) => setOrder(e.target.value)}>{Object.entries(ORDERS).map(([k, [name]]) => <option key={k} value={k}>{name}</option>)}</select></label>
        </div>
        {grid(shown)}
      </section>
    </>
  )
}

function Dishes({ c, link, grid }: Ctx) {
  return (
    <>
      <nav className="rc-tags" aria-label="Vrste jela">{c.cats.map((n) => <a key={n} href={`#${slug(n)}`}>{n}</a>)}</nav>
      {c.cats.map((n) => { const items = c.items.filter((i) => i.cat === n); return (
        <section className="cv-section rc-dish" key={n} id={slug(n)}>
          <img className="rc-banner" src={src(items[0].img)} alt="" loading="lazy" />
          <div className="rc-h"><h2>{n}</h2><span className="cv-count">{plural(items.length, c.unit)}</span><a href={link({ p: 'cat', v: n })}>Cijela kategorija</a></div>
          <p>{c.catText?.[n]}</p>
          {grid(items.slice(0, 4))}
        </section>
      ) })}
    </>
  )
}

function Ingredients({ c, link }: Ctx) {
  const letters = [...new Set(INGREDIENTS.map((g) => g.name[0]))]
  return (
    <>
      <p className="cv-prose">Imaš nešto u frižideru, a ne znaš šta s tim? Nađi namirnicu po slovu i otvori recept u kojem se koristi.</p>
      <nav className="rc-tags rc-letters" aria-label="Slova">{letters.map((l) => <a key={l} href={`#${INGREDIENTS.find((g) => g.name[0] === l)!.id}`}>{l}</a>)}</nav>
      <ul className="rc-az">
        {INGREDIENTS.map((g) => (
          <li key={g.id} id={g.id}>
            {g.img ? <img src={src(g.img)} alt="" loading="lazy" /> : <span className="rc-initial" aria-hidden="true">{g.name[0]}</span>}
            <div><h2>{g.name}</h2><p>{g.tip}</p></div>
            <div className="rc-tags">{c.items.filter((i) => uses(i).includes(g)).map((i) => <a key={i.slug} href={link({ p: 'item', v: i.slug })}>{i.name}</a>)}</div>
          </li>
        ))}
      </ul>
    </>
  )
}

function Inspiration({ c, link, find, grid }: Ctx) {
  return (
    <>
      <nav className="rc-tags" aria-label="Kolekcije">{COLLECTIONS.map((k) => <a key={k.id} href={`#${k.id}`}>{k.title}</a>)}<a href={link({ p: 'info', v: 'jelovnik' })}>Jelovnik za sedmicu</a></nav>
      {COLLECTIONS.map((k) => (
        <section className="cv-section rc-dish" key={k.id} id={k.id}>
          <img className="rc-banner" src={src(k.img)} alt="" loading="lazy" />
          <div className="rc-h"><h2>{k.title}</h2><span className="cv-count">{plural(k.slugs.length, c.unit)}</span></div>
          <p>{k.text}</p>
          {grid(k.slugs.map((s) => find(s)!))}
        </section>
      ))}
    </>
  )
}

function Week({ link, find }: Ctx) {
  const { list, add } = useList()
  const now = weekday()
  return (
    <>
      <p className="cv-prose">Doručak, ručak i večera za svaki dan. Dugme ispod dana stavlja sve sastojke na popis za kupovinu.</p>
      <ul className="rc-week">
        {WEEK.map((meals, d) => { const all = meals.every((s) => list.some((e) => e.slug === s)); return (
          <li key={DAYS[d]} className={d === now ? 'now' : ''}>
            <h2>{DAYS[d]} {d === now && <span className="cv-chip">danas</span>}</h2>
            {meals.map((s, n) => { const i = find(s)!; return (
              <a className="cv-card rc-meal" key={MEALS[n]} href={link({ p: 'item', v: s })}>
                <img src={src(i.img)} alt="" loading="lazy" />
                <span className="cv-card-body"><span className="rc-label">{MEALS[n]}</span><span className="cv-card-name">{i.name}</span></span>
              </a>
            ) })}
            {/* a recipe already on the list is left as it is: its amounts and ticks are the cook's own */}
            <button type="button" className="rc-btn rc-noprint" disabled={all} onClick={() => meals.forEach((s) => { if (!list.some((e) => e.slug === s)) add(find(s)!, baseLabel(find(s)!), ingredients(find(s)!)) })}>{all ? 'Na popisu ✓' : 'Sastojke na popis'}</button>
          </li>
        ) })}
      </ul>
    </>
  )
}

function Saved({ c, link, find, card, grid }: Ctx) {
  const [saved, setSaved] = useStored<string[]>(SAVED, [])
  const items = (Array.isArray(saved) ? saved : []).flatMap((s) => find(s) ?? [])
  if (!items.length) return (
    <>
      <div className="rc-empty">
        <p>Još nema spremljenih recepata. Otvori recept i pritisni „Spremi“, pa će te čekati ovdje.</p>
        <a className="cv-cta" href={link({ p: 'info', v: 'recepti' })}>Pogledaj sve recepte</a>
      </div>
      <section className="cv-section"><h2>Za početak</h2>{grid([...c.items].sort(ORDERS.best[1]).slice(0, 4))}</section>
    </>
  )
  return (
    <section className="cv-section">
      <span className="cv-count">{plural(items.length, c.unit)}</span>
      <div className="cv-grid">
        {items.map((i) => (
          <div className="rc-saved" key={i.slug}>
            {card(i)}
            <button type="button" className="rc-btn" onClick={() => setSaved((s) => s.filter((x) => x !== i.slug))}>Ukloni</button>
          </div>
        ))}
      </div>
    </section>
  )
}

function Shopping({ link }: Ctx) {
  const { list, setList } = useList()
  if (!list.length) return (
    <div className="rc-empty">
      <p>Popis je prazan. Na stranici recepta odaberi količinu i pritisni „Dodaj na popis za kupovinu“.</p>
      <a className="cv-cta" href={link({ p: 'info', v: 'recepti' })}>Pogledaj sve recepte</a>
    </div>
  )
  const total = list.reduce((sum, e) => sum + e.lines.length, 0)
  const bought = list.reduce((sum, e) => sum + e.done.length, 0)
  const tick = (slug: string, k: number, on: boolean) => setList((l) => l.map((e) => (e.slug === slug ? { ...e, done: on ? [...e.done, k] : e.done.filter((x) => x !== k) } : e)))
  return (
    <>
      <div className="rc-sort">
        <b role="status">Kupljeno {bought} od {total}</b>
        <div className="rc-chips rc-noprint">
          <button type="button" className="rc-btn" onClick={() => window.print()}>Ispiši</button>
          <button type="button" className="rc-btn" disabled={!bought} onClick={() => setList((l) => l.map((e) => ({ ...e, lines: e.lines.filter((_, k) => !e.done.includes(k)), done: [] })).filter((e) => e.lines.length))}>Ukloni kupljeno</button>
          <button type="button" className="rc-btn" onClick={() => { if (confirm('Isprazniti cijeli popis?')) setList([]) }}>Isprazni popis</button>
        </div>
      </div>
      <div className="rc-shop">
        {list.map((e) => (
          <section className="rc-ingr" key={e.slug} aria-label={e.name}>
            <h2><a href={link({ p: 'item', v: e.slug })}>{e.name}</a></h2>
            <span className="cv-count">{e.label}</span>
            <fieldset>
              {e.lines.map((line, k) => (
                <label key={line}>
                  <input type="checkbox" checked={e.done.includes(k)} onChange={(ev) => tick(e.slug, k, ev.target.checked)} />
                  <span>{line}</span>
                </label>
              ))}
            </fieldset>
            <button type="button" className="rc-btn rc-noprint" onClick={() => setList((l) => l.filter((x) => x.slug !== e.slug))}>Ukloni recept</button>
          </section>
        ))}
      </div>
    </>
  )
}

export const view: View = {
  Nav, Tools, Home, Item: Recipe,
  pages: { recepti: AllRecipes, jela: Dishes, namirnice: Ingredients, inspiracija: Inspiration, jelovnik: Week, spremljeno: Saved, 'popis-za-kupovinu': Shopping },
}
