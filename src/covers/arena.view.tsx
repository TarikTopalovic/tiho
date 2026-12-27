// Arena 387, Hanan's sports portal: one big banner in the colours of the flag, then a row of tabs with pictures, one per
// sport. Only the picked tab's stories show, so the first screen stays calm.
/* oxlint-disable react/only-export-components -- a view hands its parts over as one object (view.ts), like every cover's */
import { useState } from 'react'
import { clubs } from './arena-world'
import type { Ctx, View } from './view'
import './calm.css' // the about band at the end of the home page
import './arena.css'

const TABS: [string, string, string[]][] = [
  ['Najnovije', 'Vijesti ove sedmice', ['Vijesti']], ['BiH', 'Fudbal, klubovi, legende', ['Historija', 'Igrači']], ['Evropa', 'Lige i Liga prvaka', ['Evropske lige']], ['NBA', 'Košarka', ['NBA']],
  ['NHL', 'Hokej na ledu', ['NHL']], ['Zimski', 'Skijanje i 1984.', ['Zimski sportovi']], ['Ljetni', 'Rijeke, mostovi, odbojka', ['Ljetni sportovi']], ['Za djecu', 'Pravila i trening', ['Pravila', 'Za djecu']],
]

function Home({ c, find, grid, link }: Ctx) {
  const [stab, setStab] = useState('Najnovije')
  const cur = TABS.find((t) => t[0] === stab) ?? TABS[0]
  const list = c.items.filter((i) => cur[2].includes(i.cat))
  const hero = find(c.heroSlug)!
  return (
    <>
      <h1 className="sr-only">{c.brand}</h1>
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

export const view: View = { Home }
