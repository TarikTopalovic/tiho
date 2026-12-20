import 'fake-indexeddb/auto'
import { expect, it } from 'vitest'
import * as vault from '../src/tiho/vault'

it('creates a diary, refuses a wrong PIN, and keeps entries and photos only behind the right one', async () => {
  expect(await vault.exists()).toBe(false)
  expect(await vault.unlock('123456', true)).not.toBeNull()
  expect(await vault.unlock('000000')).toBeNull()
  const k = (await vault.unlock('123456'))!
  const photo = new File([new Uint8Array([1, 2, 3])], 'p.jpg', { type: 'image/jpeg' })
  await vault.save(k, { id: 'e1', at: '2026-12-01T10:00:00.000Z', kind: 'Drugo', text: 'tekst', photos: [] }, [photo])
  const [e] = await vault.list(k)
  expect(e.text).toBe('tekst')
  expect(new Uint8Array(await (await vault.photo(k, e.photos[0])).arrayBuffer())).toEqual(new Uint8Array([1, 2, 3]))
  await vault.remove(e)
  expect(await vault.list(k)).toEqual([])
  await vault.wipe()
  expect(await vault.exists()).toBe(false)
})
