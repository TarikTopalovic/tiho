// macOS and Windows disks ignore letter case. There, './Weather' finds weather.ts before Weather.tsx and the build
// breaks, while CI on Linux stays green. So two files an import names without extension (.ts, .tsx, .js, .json...)
// may not share a folder and a name that differs only in case.
import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { expect, it } from 'vitest'

it('no two importable files in one folder have names that differ only in case', () => {
  const clashes: string[] = []
  const walk = (dir: string) => {
    const names = new Map<string, Set<string>>() // lower-case name -> the names as written
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory()) walk(join(dir, e.name))
      else if (/\.(m?[jt]sx?|json)$/.test(e.name)) {
        const stem = e.name.replace(/\.[^.]+$/, '')
        names.set(stem.toLowerCase(), (names.get(stem.toLowerCase()) ?? new Set()).add(stem))
      }
    }
    for (const s of names.values()) if (s.size > 1) clashes.push(join(dir, [...s].join(' / ')))
  }
  for (const d of ['src', 'server', 'scripts', 'partner', 'admin', 'sdk', 'tests', 'e2e']) walk(d)
  expect(clashes).toEqual([])
})
