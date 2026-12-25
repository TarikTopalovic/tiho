// Each cover must pass for a real site: every link leads to a page, every photo is here, credited and shown once, and
// the text carries none of the marks a generated page is known by. It reads every cover file in src/covers, so a new
// cover is checked before it is listed in COVERS.
import { expect, it } from 'vitest'
import { COVERS, type Credit, type ShellCover as Cover } from '../src/covers'

const files = import.meta.glob<Record<string, unknown>>('../src/covers/*.ts', { eager: true })
const covers = Object.values(files).flatMap((m) => Object.values(m)).filter((v): v is Cover => !!v && typeof v === 'object' && 'shell' in v && 'items' in v)
const credits: Record<string, Credit> = Object.assign({}, ...Object.values(import.meta.glob<Record<string, Credit>>(['../src/credits.json', '../src/covers/credits-*.json'], { eager: true, import: 'default' })))
const imgs = new Set(Object.keys(import.meta.glob('../public/img/*.jpg')).map((p) => p.slice(p.lastIndexOf('/') + 1, -4)))
const strings = (v: unknown): string[] => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(strings) : [])
const blocks = (c: Cover) => [...(c.home ?? []), ...(c.pages ?? []).flatMap((p) => p.blocks), ...c.items.flatMap((i) => i.blocks ?? [])]
const pics = (c: Cover) => [...c.items.map((i) => i.img), ...blocks(c).flatMap((b) => (b.type === 'gallery' ? b.items.map(([img]) => img) : b.type === 'cards' ? b.items.map((i) => i.img) : []))]
  .filter((x): x is string => !!x)
const twice = (xs: string[]) => xs.filter((x, n) => xs.indexOf(x) !== n)

it('every cover is its own site', () => {
  expect(covers.length).toBeGreaterThan(0)
  for (const key of ['id', 'path', 'brand'] as const) expect(twice(COVERS.map((c) => c[key]))).toEqual([]) // all covers, the views' too
  expect(covers.filter((c) => !COVERS.includes(c)).map((c) => c.id)).toEqual([])
})

for (const c of covers) {
  it(`${c.id}: every link leads to a page`, () => {
    const slugs = c.items.map((i) => i.slug)
    expect(twice(slugs)).toEqual([])
    for (const s of [c.path, ...slugs, ...(c.pages ?? []).map((p) => p.slug)]) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    expect(c.items.filter((i) => !c.cats.includes(i.cat)).map((i) => i.slug)).toEqual([])
    expect(c.cats.filter((k) => !c.items.some((i) => i.cat === k))).toEqual([])
    if (c.lead) expect(slugs).toContain(c.lead.slug)
  })
  it(`${c.id}: every photo is here, credited and on one item only`, () => {
    expect(pics(c).filter((p) => !imgs.has(p))).toEqual([])
    expect(pics(c).filter((p) => !credits[p])).toEqual([])
    expect(twice(c.items.flatMap((i) => (i.img ? [i.img] : [])))).toEqual([])
  })
  it(`${c.id}: no marks of a generated page`, () => {
    expect(strings(c).filter((s) => /—|lorem|TODO|\p{Emoji_Presentation}/iu.test(s))).toEqual([])
  })
}
