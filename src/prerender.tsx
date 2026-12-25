// Build time only (scripts/prerender.ts loads it): the HTML of one cover page.
import { renderToStaticMarkup } from 'react-dom/server'
import Cover from './Cover'
import { COVERS, favicon, isShell } from './covers'
import Site from './covers/shells/Site'
import { link, type Route } from './covers/urls'

const door = async () => 'unchecked' as const // nothing opens at build time

export function pages() {
  return COVERS.flatMap((c) => {
    const routes: Route[] = [{ p: 'home' }, { p: 'about' }, { p: 'photos' }, ...(c.shop ? [{ p: 'cart' } as const] : []),
      ...c.cats.map((v) => ({ p: 'cat', v }) as const), ...c.items.map((i) => ({ p: 'item', v: i.slug }) as const),
      ...(c.pages ?? []).map((p) => ({ p: 'info', v: p.slug }) as const)]
    return routes.map((r) => {
      const at = link(c.path, r)
      const name = r.p === 'cat' ? r.v : r.p === 'item' ? c.items.find((i) => i.slug === r.v)!.name : r.p === 'info' ? c.pages!.find((p) => p.slug === r.v)!.title
        : r.p === 'about' ? c.about.title : r.p === 'cart' ? 'Korpa' : r.p === 'photos' ? 'Fotografije' : ''
      return { at, title: name ? `${name} – ${c.brand}` : c.title, icon: favicon(c), html: renderToStaticMarkup(isShell(c) ? <Site c={c} at={at} onDoor={door} /> : <Cover c={c} at={at} onDoor={door} />) }
    })
  })
}
