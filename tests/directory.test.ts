import { expect, it } from 'vitest'
import { LINES, mergeLines } from '../src/tiho/directory'

const sos = LINES.bih.filter((l) => l.cat === 'sos')

it('a server line with a bundled key replaces it, in place, in the person\'s language', () => {
  const out = mergeLines(sos, [{ key: 'sosFbih', num: '1265 99', cat: 'sos', name: { bs: 'Nova SOS', en: 'New SOS' }, note: { en: 'Open 24/7' } }], 'en')
  expect(out).toHaveLength(sos.length)
  expect(out[0]).toMatchObject({ key: 'sosFbih', num: '1265 99', text: ['New SOS', 'Open 24/7'] })
  expect(out[0].region).toBe('fbih') // what the server does not say stays as bundled
})

it('a new key is added, and a missing language falls back to Bosnian, then English', () => {
  const out = mergeLines(sos, [{ key: 'x1', num: '033 1', cat: 'sos', name: { bs: 'Ime' }, note: {} }, { key: 'x2', num: '033 2', cat: 'sos', name: { en: 'Name' }, note: {} }], 'ar')
  expect(out.slice(-2).map((l) => l.text)).toEqual([['Ime', ''], ['Name', '']])
})

it('without server lines the bundled numbers are untouched', () => {
  expect(mergeLines(sos, [], 'bs')).toEqual(sos)
})
