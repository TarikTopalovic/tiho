// The front page Hanan drew for his pizzeria and his recipe site (Pizzeria Ćošak, Nanina kuhinja), in the manner of a big
// fast-food site: a rounded banner of offers that slides, the menu's categories as big round pictures, and the picked
// category's dishes right under them, with photos. Each cover gives its own slides and words (cosak.view.tsx, nana.view.tsx).
import { useRef, useState, type ReactNode } from 'react'
import type { Ctx } from './view'
import './calm.css'

export type Slide = { kicker: string; title: string; text: string; cta: string; href: string; img: string; tone: string }

/** `menu`: the heading over the categories; `count`: the word after each category's number ("jela"); `children`: what
 *  comes between the menu and the about band. */
export function Front({ c, link, grid, slides, menu, count, children }: Ctx & { slides: Slide[]; menu: string; count: string; children?: ReactNode }) {
  const [tab, setTab] = useState(c.cats[0])
  const track = useRef<HTMLDivElement>(null)
  const go = (n: number) => { const el = track.current; if (el) el.scrollTo({ left: n * el.clientWidth, behavior: 'smooth' }) }
  const step = (d: number) => { const el = track.current; if (!el) return; const n = Math.round(el.scrollLeft / el.clientWidth) + d; go((n + slides.length) % slides.length) }
  return (
    <>
      <h1 className="sr-only">{c.brand}</h1>
      <section className="pz-slides" aria-label="Ponude">
        <div className="pz-track" ref={track}>
          {slides.map((x) => (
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
        <div className="pz-dots">{slides.map((x, n) => <button type="button" key={x.title} aria-label={`Ponuda ${n + 1}: ${x.title}`} onClick={() => go(n)} />)}</div>
      </section>
      <section className="cv-section pz-menu" id="ap-ponuda">
        <h2 className="pz-h">{menu}</h2>
        <div className="pz-cats" role="tablist" aria-label="Kategorije menija">
          {c.cats.map((n) => {
            const first = c.items.find((i) => i.cat === n)!
            return (
              <button type="button" role="tab" key={n} aria-selected={tab === n} className={tab === n ? 'on' : ''} onClick={() => setTab(n)}>
                <img src={`/img/${first.img}.jpg`} alt="" /><b>{n}</b><span>{c.items.filter((i) => i.cat === n).length} {count}</span>
              </button>
            )
          })}
        </div>
        <div role="tabpanel" aria-label={tab}>
          {c.catText?.[tab] && <p className="pz-cat-text">{c.catText[tab]}</p>}
          {grid(c.items.filter((i) => i.cat === tab))}
        </div>
      </section>
      {children}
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
