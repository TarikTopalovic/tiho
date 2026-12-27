// Every page of a cover has its own address and its own file: /recept/, /recept/burek/, /recept/stranica/dostava/ …
// scripts/prerender.ts writes those files; a link is an ordinary link and loads the next page.
export type Route = { p: 'home' | 'about' | 'photos' | 'cart' } | { p: 'cat' | 'item' | 'search' | 'info'; v: string }
const PATH = { cat: 'kategorija', info: 'stranica', search: 'pretraga', about: 'o-nama', photos: 'fotografije', cart: 'korpa' }

/** Lower case without diacritics, so "cevap" finds ćevap however it was typed. */
export const fold = (s: string) => s.toLowerCase().replace(/đ/g, 'dj').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
export const slug = (s: string) => fold(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export function link(cover: string, r: Route): string {
  const base = '/' + cover + '/'
  if (r.p === 'home') return base
  if (r.p === 'item') return base + r.v + '/'
  if (r.p === 'search') return base + PATH.search + '/?q=' + encodeURIComponent(r.v)
  return base + PATH[r.p] + '/' + ('v' in r ? slug(r.v) + '/' : '')
}

/** The route of an address; `cats` turns a category's address back into its name. */
export function parse(pathname: string, search: string, cats: string[]): Route {
  const [, , a = '', v = ''] = pathname.split('/')
  if (!a) return { p: 'home' }
  if (a === PATH.cat) {
    let name = v
    try { name = decodeURIComponent(v) } catch { /* a mangled address stays as typed */ }
    return { p: 'cat', v: cats.find((c) => slug(c) === slug(name)) ?? name }
  }
  if (a === PATH.info) return { p: 'info', v }
  if (a === PATH.search) return { p: 'search', v: new URLSearchParams(search).get('q') ?? '' }
  if (a === PATH.about) return { p: 'about' }
  if (a === PATH.photos) return { p: 'photos' }
  if (a === PATH.cart) return { p: 'cart' }
  return { p: 'item', v: a }
}

/** Links written in the cover data as #/stranica/x, #/kategorija/X or #/<cover>/<item>. */
export function fromData(cover: string, href: string): string {
  if (!href.startsWith('#/')) return href
  const [, a = '', v = ''] = href.split('/')
  if (!a) return link(cover, { p: 'home' })
  if (a === PATH.about) return link(cover, { p: 'about' })
  if (a === PATH.cart) return link(cover, { p: 'cart' })
  if (a === PATH.info) return link(cover, { p: 'info', v: decodeURIComponent(v) })
  if (a === PATH.cat) return link(cover, { p: 'cat', v: decodeURIComponent(v) })
  return link(cover, { p: 'item', v })
}
