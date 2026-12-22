// Pieces of the boutique pages (see boutique.view.tsx): hearts, cards, rails, the size chart, the gallery.
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import type { Item } from '.'
import type { Ctx } from './view'
import { money, stars, useStored } from './ui'
import { beltChart, extra, gloveChart, isNew, lowest, percent, shoeRows, sockChart, wearChart, wearHead } from './boutique-more'

/** The visitor's today, known only in the browser: the built page shows the fixed texts. */
export function useToday() {
  const [d, set] = useState<Date | null>(null)
  useEffect(() => { set(new Date()) }, [])
  return d
}

/** The wish list lives on this device only, like any shop's. */
export function useWish() {
  const [list, set] = useStored<string[]>('lana-zelje', [])
  return { list, has: (s: string) => list.includes(s), toggle: (s: string) => set((w) => (w.includes(s) ? w.filter((y) => y !== s) : [...w, s])), clear: () => set([]) }
}

export const HEART = 'M12 20.5s-7.5-4.6-7.5-10.3A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 2.6c0 5.7-7.5 10.3-7.5 10.3z'
export const HeartIcon = ({ on }: { on?: boolean }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d={HEART} fill={on ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>
)
export function Heart({ i }: { i: Item }) {
  const { has, toggle } = useWish()
  const on = has(i.slug)
  return <button type="button" className="bq-heart" aria-pressed={on} aria-label={on ? `Ukloni ${i.name} s liste želja` : `Dodaj ${i.name} na listu želja`} onClick={() => toggle(i.slug)}><HeartIcon on={on} /></button>
}

export const Stars = ({ n }: { n: number }) => (
  <span className="bq-stars" style={{ '--p': `${(n / 5) * 100}%` } as CSSProperties} role="img" aria-label={`Ocjena ${stars(n)} od 5`}>★★★★★</span>
)

/** One product card: photo, brand, name, price with the sale percent, low stock, and the heart. The link keeps the shell's class. */
export function Card({ ctx, i, rank }: { ctx: Ctx; i: Item; rank?: number }) {
  const off = percent(i), low = i.options ? 0 : lowest(i) // with sizes the count is per size, so it is shown on the item page
  return (
    <div className="bq-card">
      <a className="cv-card" href={ctx.link({ p: 'item', v: i.slug })}>
        <span className="cv-card-img bq-img">
          <img src={`/img/${i.img}.jpg`} alt="" loading="lazy" />
          {rank != null && <span className="bq-rank" aria-hidden="true">{rank}</span>}
          {(off > 0 || isNew(i)) && <span className="bq-tags">{isNew(i) && <span className="bq-tag">Novo</span>}{off > 0 && <span className="bq-tag sale">−{off}%</span>}</span>}
        </span>
        <span className="cv-card-body">
          <span className="bq-brand">{extra[i.slug].brand}</span>
          <span className="cv-card-name">{i.name}</span>
          <span className={`cv-price${off ? ' sale' : ''}`}>{money(i.price!)}{i.old && <s>{money(i.old)}</s>}</span>
          {low > 0 && <span className="bq-low">Samo još {low}</span>}
        </span>
      </a>
      <Heart i={i} />
    </div>
  )
}

export const Section = ({ title, to, more = 'Pogledaj sve', children }: { title: string; to?: string; more?: string; children: ReactNode }) => (
  <section className="cv-section bq-sec">
    <div className="bq-sec-head"><h2>{title}</h2>{to && <a href={to}>{more}</a>}</div>
    {children}
  </section>
)

/** A row of cards that scrolls sideways: by finger, or by the two buttons on a wide screen. */
export function Rail({ label, children }: { label: string; children: ReactNode }) {
  const r = useRef<HTMLDivElement>(null)
  const go = (d: number) => r.current?.scrollBy({ left: d * r.current.clientWidth * 0.8, behavior: 'smooth' })
  const [wide, setWide] = useState(true)
  useEffect(() => {
    const el = r.current
    if (!el) return
    const see = () => setWide(el.scrollWidth > el.clientWidth + 1)
    see()
    const ro = new ResizeObserver(see)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <div className="bq-railwrap">
      <div className="bq-rail" ref={r} tabIndex={0} role="region" aria-label={label}>{children}</div>
      <button type="button" className="bq-rail-btn prev" aria-label="Prethodni proizvodi" hidden={!wide} onClick={() => go(-1)}>‹</button>
      <button type="button" className="bq-rail-btn next" aria-label="Sljedeći proizvodi" hidden={!wide} onClick={() => go(1)}>›</button>
    </div>
  )
}

/** The photos of one item: swipe, or the thumbnails (only when there is more than one photo of it). */
export function Gallery({ imgs, alt }: { imgs: string[]; alt: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(0)
  const show = (n: number) => box.current?.scrollTo({ left: n * box.current.clientWidth, behavior: 'smooth' })
  return (
    <div className="bq-gal">
      <div className="bq-slides" ref={box} onScroll={(e) => setOn(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        {imgs.map((s, n) => <div className="bq-slide bq-img" key={s}><img src={`/img/${s}.jpg`} alt={n ? `${alt}, fotografija ${n + 1}` : alt} /></div>)}
      </div>
      {imgs.length > 1 && (
        <div className="bq-thumbs">
          {imgs.map((s, n) => <button type="button" key={s} className="bq-img" aria-label={`Fotografija ${n + 1} od ${imgs.length}`} aria-current={on === n} onClick={() => show(n)}><img src={`/img/${s}.jpg`} alt="" /></button>)}
        </div>
      )}
    </div>
  )
}

const CHARTS: Record<string, [head: string[], rows: string[][]]> = {
  shoe: [['Broj', 'Stopalo', 'Uložak'], shoeRows()],
  wear: [wearHead, wearChart],
  glove: [['Veličina', 'Obim dlana'], gloveChart],
  sock: [['Veličina', 'Stopalo'], sockChart],
  belt: [['Obim struka preko odjeće', 'Dužina kaiša'], beltChart],
}
export const ChartTable = ({ kind }: { kind: string }) => {
  const [head, rows] = CHARTS[kind]
  return (
    <div className="cv-scroll" tabIndex={0} role="region" aria-label="Tablica veličina">
      <table className="cv-table">
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, n) => (n ? <td key={n}>{c}</td> : <th key={n} scope="row">{c}</th>))}</tr>)}</tbody>
      </table>
    </div>
  )
}

/** The size chart as a dialog (the browser's own <dialog>: Esc closes it, focus stays inside). */
export function SizeChart({ kind, dlg, page }: { kind: string; dlg: React.RefObject<HTMLDialogElement | null>; page: string }) {
  return (
    <dialog ref={dlg} className="bq-dialog" aria-labelledby="bq-sc" onClick={(e) => { if (e.target === e.currentTarget) dlg.current?.close() }}>
      <form method="dialog" className="bq-dialog-in">
        <div className="bq-dhead"><h2 id="bq-sc">Tablica veličina</h2><button type="submit" className="bq-x" aria-label="Zatvori">×</button></div>
        <ChartTable kind={kind} />
        <p className="cv-count">Između dvije veličine uzmite veću. Mjere su u centimetrima.</p>
        <a href={page}>Cijela tablica i vodič</a>
      </form>
    </dialog>
  )
}
