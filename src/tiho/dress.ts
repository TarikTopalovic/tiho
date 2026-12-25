// The clothes of the cover the door was opened from: its name, its colours, its header and footer. The help wears them,
// so a glance at the screen sees the same site as before. The cover stays in the page, hidden, while the help is open.
const cover = () => document.querySelector<HTMLElement>('#root .cover')
const DROP = 'script, dialog, form:not(.cv-search)'
// src/Cover.tsx marks the parts with its cv- classes; the shells' covers (covers/shells) mark theirs with data-dress.

export const brand = () => cover()?.querySelector('.cv-brand, [data-dress=brand]')?.textContent ?? ''
/** 'pizza', 'boutique', … or '' */
export const coverId = () => cover()?.className.match(/\bc-(\w+)/)?.[1] ?? ''
/** All of the cover's classes ('cover c-pizza', with a shared style 'cover c-kuhar c-calm', a shell cover's 'cover sh sh-blog c-knitting'), for a page that wears its parts. */
export const coverClass = () => cover()?.className ?? 'cover'
export const photo = () => cover()?.querySelector<HTMLImageElement>('.cv-main img, [data-dress=main] img')?.getAttribute('src') ?? null
export const colours = () => {
  const c = cover()
  if (!c) return {}
  const s = getComputedStyle(c)
  return Object.fromEntries(['--accent', '--soft', '--line', '--bg'].map((v) => [v, s.getPropertyValue(v)]))
}
/** A part of the cover as HTML, exactly as it was, without what only its own code can work and without anything typed. */
export function part(...selectors: string[]) {
  return selectors.map((sel) => {
    const el = cover()?.querySelector(sel)?.cloneNode(true) as HTMLElement | undefined
    if (!el) return ''
    el.querySelectorAll(DROP).forEach((x) => x.remove())
    el.querySelectorAll('[id]').forEach((x) => x.removeAttribute('id'))
    el.querySelectorAll('input').forEach((x) => x.removeAttribute('value'))
    return el.outerHTML
  }).join('')
}
