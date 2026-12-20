import { expect, test } from 'vitest'
import { LANGS, T } from '../src/tiho/i18n'

test('every language the picker offers is really translated, not English in disguise', () => {
  for (const l of LANGS) if (l.id !== 'en') expect(T[l.id].home.safe, l.id).not.toBe(T.en.home.safe)
})
