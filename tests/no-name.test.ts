// The site must never say what it is. "tiho" is an everyday word and may stand in a cover's text ("na tihoj vatri"),
// but the project's name may not appear where a history list, a tab or a screen shows it: a cover's address, title or
// name, or any text of the help. A name she reads is a name she may search for later, and a search stays in the history.
import { expect, it } from 'vitest'
import { COVERS } from '../src/covers'
import ar from '../src/tiho/i18n/ar'
import bs from '../src/tiho/i18n/bs'
import en from '../src/tiho/i18n/en'
import fa from '../src/tiho/i18n/fa'
import rom from '../src/tiho/i18n/rom'
import ur from '../src/tiho/i18n/ur'

const strings = (v: unknown): string[] => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(strings) : [])

it('no cover names the project in an address, a title or a name', () => {
  const shown = COVERS.flatMap((c) => [c.path, c.title, c.brand, c.tagline, ...c.cats, ...c.items.map((i) => i.slug), ...(c.pages ?? []).map((p) => p.slug)])
  expect(shown.filter((s) => /tiho/i.test(s))).toEqual([])
})

it('the help never shows the project\'s name, in any language', () => {
  const named = Object.entries({ ar, bs, en, fa, rom, ur }).flatMap(([lang, t]) => strings(t).filter((s) => /\bTiho\b/.test(s)).map((s) => `${lang}: ${s}`))
  expect(named).toEqual([])
})
