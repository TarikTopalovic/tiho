import { describe, expect, it, vi } from 'vitest'
import { pack } from '../src/tiho/pack'
import { group, periodKey, periodLabel } from '../src/tiho/period'
import type { Entry } from '../src/tiho/vault'
import { crc32, zip } from '../src/tiho/zip'

vi.hoisted(() => { vi.stubGlobal('indexedDB', { open: () => ({}) }) }) // Node has none; vault.ts opens it when loaded

const at = (s: string) => new Date(s).toISOString() // local time, as the diary's form gives it
const entry = (id: string, when: string, o: Partial<Entry> = {}): Entry => ({ id, at: at(when), kind: 'Prijetnja', text: 'zapis ' + id, photos: [], ...o })

describe('periods', () => {
  it('a week runs from Monday to Sunday, also across a new year', () => {
    expect(periodKey(at('2026-12-21T00:01'), 'week')).toBe('2026-12-21 - 2026-12-27')
    expect(periodKey(at('2026-12-27T23:59'), 'week')).toBe('2026-12-21 - 2026-12-27')
    expect(periodKey(at('2027-01-01T12:00'), 'week')).toBe('2026-12-28 - 2027-01-03')
    expect(periodLabel('2026-12-28 - 2027-01-03', 'week', 'bs')).toBe('28. 12. 2026. – 3. 1. 2027.')
    expect(periodLabel('2026-12-21 - 2026-12-27', 'week', 'bs')).toBe('21. 12. – 27. 12. 2026.')
    expect(periodLabel('2026-12-22', 'day', 'bs')).toBe('utorak, 22. 12. 2026.')
    expect(periodLabel('2026-12', 'month', 'rom')).toBe('decembar 2026.')
  })
  it('groups by day, week and month and keeps the order', () => {
    const es = [entry('c', '2026-12-22T20:00'), entry('b', '2026-12-22T08:00'), entry('a', '2026-11-30T08:00')]
    expect(group(es, 'day', 'bs').map((p) => p.entries.map((e) => e.id).join(''))).toEqual(['cb', 'a'])
    expect(group(es, 'month', 'bs').map((p) => p.key)).toEqual(['2026-12', '2026-11'])
    expect(group(es, 'day', 'en')[0].label).toBe('Tuesday, 22. 12. 2026.')
  })
})

describe('the export', () => {
  const es = [
    entry('1', '2026-12-22T14:30', { text: 'Vikao je <b>i</b> razbio čašu.', photos: [{ id: 'p', name: '', type: 'image/jpeg', sha256: 'aa11' }], video: [{ id: 'v', name: '', type: 'video/quicktime' }] }),
    entry('2', '2026-12-22T14:30', { photos: [{ id: 'q', name: '', type: 'image/jpeg' }] }),
  ]
  const blobOf = async (m: { id: string }) => new Blob([m.id])
  it('puts every file in the folder of its period, with one page that shows them all', async () => {
    const files = await pack(es, 'month', blobOf)
    expect(files.map((f) => f.name)).toEqual(['izvjestaj.html', '2026-12/2026-12-22 14.30 slika 1.jpg', '2026-12/2026-12-22 14.30 video 2.mov', '2026-12/2026-12-22 14.30 slika 2.jpg'])
    const page = new TextDecoder().decode(files[0].data)
    expect(page).toContain('aa11')
    expect(page).toContain('src="2026-12/2026-12-22%2014.30%20video%202.mov"')
    expect(page).not.toContain('<b>i</b>') // what a person wrote is text, never HTML
    expect(new Set(files.map((f) => f.name)).size).toBe(files.length)
  })
  it('makes a ZIP with right checksums, sizes and UTF-8 names', async () => {
    expect(crc32(new TextEncoder().encode('123456789'))).toBe(0xcbf43926)
    const data = new TextEncoder().encode('čaša')
    const u = new Uint8Array(await zip([{ name: 'šta.txt', data }, { name: 'b', data: new Uint8Array(3) }]).arrayBuffer()), v = new DataView(u.buffer)
    const end = u.length - 22
    expect(v.getUint32(end, true)).toBe(0x06054b50)
    expect(v.getUint16(end + 10, true)).toBe(2)
    const dir = v.getUint32(end + 16, true)
    expect(v.getUint32(dir, true)).toBe(0x02014b50)
    expect(v.getUint32(dir + 16, true)).toBe(crc32(data))
    expect(new TextDecoder().decode(u.subarray(dir + 46, dir + 46 + v.getUint16(dir + 28, true)))).toBe('šta.txt')
    expect(new TextDecoder().decode(u.subarray(30 + 8, 30 + 8 + data.length))).toBe('čaša')
  })
})
