// Nanina kuhinja, Hanan's recipe site: her sliding front page (calm-parts.tsx), with a Ramazan corner and the long
// guides of the home page under the recipes.
/* oxlint-disable react/only-export-components -- a view hands its parts over as one object (view.ts), like every cover's */
import Blocks from './Blocks'
import { Front, type Slide } from './calm-parts'
import { ramazanNote } from './nana-ramazan'
import type { Ctx, View } from './view'
import './nana.css'

function Home(ctx: Ctx) {
  const { c, find, grid, link } = ctx
  const img = (slug: string) => `/img/${find(slug)!.img}.jpg`
  const dish = (slug: string, kicker: string, tone: string): Slide => { const d = find(slug)!; return { kicker, title: d.name, text: d.desc ?? '', cta: 'Pogledaj recept', href: link({ p: 'item', v: slug }), img: img(slug), tone } }
  const slides: Slide[] = [
    { kicker: 'Ramazan 2027.', title: 'Iftarski jelovnici', text: 'Porodični iftar, iftar s pitama, lagani iftar i sofra za goste. Sa planom pripreme od jutra do akšama.', cta: 'Pogledaj jelovnike', href: link({ p: 'cat', v: 'Ramazan' }), img: img('iftar-porodicni'), tone: 'night' },
    { kicker: c.kicker, title: c.hero, text: c.heroText, cta: c.cta, href: link({ p: 'item', v: c.heroSlug }), img: img(c.heroSlug), tone: 'basil' },
    dish('burek', 'Pite', 'clay'), dish('sarma', 'Glavna jela', 'basil'), dish('begova-corba', 'Čorbe', 'night'),
    dish('baklava', 'Kolači s agdom', 'clay'), dish('bosanska-kahva', 'Uz kahvu', 'night'),
  ]
  return (
    <Front {...ctx} slides={slides} menu="Recepti" count="recepata">
      <section className="rc-ramazan">
        <div className="rc-ramazan-head">
          <span className="rc-moon" aria-hidden="true">☾</span>
          <div><span className="pz-kicker">Ramazanska ponuda</span><h2>Iftar kao kod nane</h2><p>{ramazanNote}</p></div>
        </div>
        {grid(c.items.filter((i) => i.cat === 'Ramazan'))}
        <a className="cv-cta" href={link({ p: 'cat', v: 'Ramazan' })}>Svi ramazanski jelovnici</a>
      </section>
      {c.home && <div className="rc-home"><Blocks cover={c.path} blocks={c.home.filter((b) => b.type !== 'gallery')} /></div>}
    </Front>
  )
}

export const view: View = { Home, className: 'c-calm' }
