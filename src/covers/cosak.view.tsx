// Pizzeria Ćošak, Hanan's pizzeria: her sliding front page (calm-parts.tsx) and a short dish page, the rest of it under
// "Više o jelu".
/* oxlint-disable react/only-export-components -- a view hands its parts over as one object (view.ts), like every cover's */
import { Front, type Slide } from './calm-parts'
import { money } from './ui'
import type { Ctx, View } from './view'
import './cosak.css'

function Home(ctx: Ctx) {
  const { c, find, link } = ctx
  const img = (slug: string) => `/img/${find(slug)!.img}.jpg`
  const slides: Slide[] = [
    { kicker: c.kicker, title: c.hero, text: c.heroText, cta: c.cta, href: link({ p: 'item', v: c.heroSlug }), img: img(c.heroSlug), tone: 'basil' },
    ...(['diavola', 'quattro-formaggi', 'capricciosa', 'pizza-mama', 'funghi'] as const).map((slug) => {
      const p = find(slug)!
      return { kicker: 'Pizza · od ' + money(p.price!), title: p.name, text: p.desc ?? '', cta: 'Pogledaj', href: link({ p: 'item', v: slug }), img: img(slug), tone: 'basil' }
    }),
    { kicker: 'Novo na meniju', title: 'Jela iz svijeta', text: 'Od burgera i tacosa do ramena i paelle. Šesnaest jela, iz iste kuhinje.', cta: 'Pogledaj jela', href: link({ p: 'cat', v: 'Iz svijeta' }), img: img('burger'), tone: 'clay' },
    { kicker: 'Dostava', title: 'Topla za 30–45 minuta', text: 'Po cijelom gradu, svaki dan od 11 do 23 h. Dostava je besplatna iznad 30 KM.', cta: 'Pogledaj pizze', href: link({ p: 'cat', v: 'Pizze' }), img: img('diavola'), tone: 'night' },
  ]
  return <Front {...ctx} slides={slides} menu="Naš meni" count="jela" />
}

export const view: View = { Home, brief: true, className: 'c-calm' }
