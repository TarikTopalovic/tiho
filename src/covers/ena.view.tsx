// ENA, Hanan's fashion house: one big photo with a few words, the departments as tall pictures, the picked department's
// pieces under them, and one quiet story at the end. Black, white and a lot of air.
/* oxlint-disable react/only-export-components -- a view hands its parts over as one object (view.ts), like every cover's */
import { useState } from 'react'
import type { Ctx, View } from './view'
import './calm.css' // for its keyframes: the page rises as it scrolls
import './ena.css'

function Home({ c, find, grid, link }: Ctx) {
  const [ltab, setLtab] = useState('Odjeća')
  const pic = (slug: string) => `/img/${find(slug)!.img}.jpg`
  const dep = c.items.filter((i) => i.cat === ltab)
  const heroSlug = find('crvena-haljina') ? 'crvena-haljina' : c.heroSlug
  return (
    <>
      <h1 className="sr-only">{c.brand}</h1>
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

export const view: View = { Home }
