import { describe, expect, it } from 'vitest'
import ar from '../src/tiho/i18n/ar'
import bs from '../src/tiho/i18n/bs'
import en from '../src/tiho/i18n/en'
import fa from '../src/tiho/i18n/fa'
import { LANGS, T } from '../src/tiho/i18n'
import rom from '../src/tiho/i18n/rom'
import ur from '../src/tiho/i18n/ur'

// The four machine-translated languages are written as full files, not partials: a key left out would silently show
// English to a frightened reader. These tests are what makes "complete" checkable.
const translated: Record<string, unknown> = { ar, fa, ur, rom }

type Leaf = [path: string, text: string]
function leaves(v: unknown, path = ''): Leaf[] {
  if (typeof v === 'string') return [[path, v]]
  if (Array.isArray(v)) return v.flatMap((x, i) => leaves(x, path + '[' + i + ']'))
  if (v && typeof v === 'object') return Object.entries(v).flatMap(([k, x]) => leaves(x, path ? path + '.' + k : k))
  return [[path, String(v)]]
}
/** The shape of a value: the same keys, the same array lengths, strings at the same places. */
function shape(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(shape)
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)]).sort(([a], [b]) => String(a).localeCompare(String(b))))
  return typeof v
}
const enLeaves = leaves(en)
const enText = new Map(enLeaves)
// phone numbers, and every other number that must not change: +387…, 080 05 03 05, 122, 1265, article and law numbers
const numbers = (s: string) => s.match(/\+?\d+/g) ?? []
const phones = (s: string) => s.match(/\d{3} \d{2} \d{2} \d{2}/g) ?? []

describe.each(Object.keys(translated))('translation %s', (lang) => {
  const tr = translated[lang]
  const own = new Map(leaves(tr))

  it('has every key en has, with the same list lengths (risk.qs, abuse.forms, kinds, decoyKinds, tips, …)', () => {
    expect(shape(tr)).toEqual(shape(en))
    expect(T[lang as keyof typeof T].risk.qs).toHaveLength(en.risk.qs.length)
    expect(T[lang as keyof typeof T].abuse.forms).toHaveLength(en.abuse.forms.length)
    expect(T[lang as keyof typeof T].kinds).toHaveLength(en.kinds.length)
    expect(T[lang as keyof typeof T].decoyKinds).toHaveLength(en.decoyKinds.length)
  })

  it('has no empty text', () => {
    expect([...own].filter(([, s]) => !s.trim()).map(([p]) => p)).toEqual([])
  })

  it('keeps every phone number and every other number of the English text, identically, in the same string', () => {
    const bad: string[] = []
    for (const [path, e] of enLeaves) {
      const s = own.get(path) ?? ''
      for (const n of [...numbers(e), ...phones(e)]) if (!s.includes(n)) bad.push(path + ': ' + n)
    }
    expect(bad).toEqual([])
  })

  it('does not invent phone numbers', () => {
    const bad: string[] = []
    for (const [path, s] of own) for (const p of phones(s)) if (!(enText.get(path) ?? '').includes(p)) bad.push(path + ': ' + p)
    expect(bad).toEqual([])
  })

  it('says it is a machine translation, in its own language, with both SOS numbers', () => {
    const auto = own.get('ui.auto')!
    expect(auto).not.toBe(en.ui.auto)
    expect(auto).toContain('1265')
    expect(auto).toContain('1264')
  })

  it('is not left in English: only names and numbers may equal the English text', () => {
    const same = [...own].filter(([p, s]) => s === enText.get(p)).map(([p]) => p)
    // names (dir.*), screen ids (others.*.lines), "Android", the first menu path, "Plan" and "Republika Srpska" may be the same
    expect(same.filter((p) => !/^dir\.|\.lines\[|^phone\.sections\[(2\]\.title|0\]\.items\[0\])$|^groups\.plan$|^rights\.regions\.rs\.name$/.test(p))).toEqual([])
  })

  it('is flagged as machine-translated, and as right-to-left where it is', () => {
    const meta = LANGS.find((l) => l.id === lang)!
    expect(meta.auto).toBe(true)
    expect(!!meta.rtl).toBe(lang !== 'rom')
  })
})

describe('source texts', () => {
  it('bs and en have the same shape', () => expect(shape(bs)).toEqual(shape(en)))
})
