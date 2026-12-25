import { expect, test, type Page } from '@playwright/test'
import { execFileSync } from 'node:child_process'
import { readFileSync, rmSync } from 'node:fs'
import { preview, type PreviewServer } from 'vite'
import { tenant as running } from '../scripts/tenant.ts'

// One NGO, one build: TENANT=example-ngo makes a build that opens with that NGO's own word, not the default one,
// and whose contact list starts in that NGO's country. The default build is tested by every other spec.
const OUT = 'dist-example-ngo'
const ngo = JSON.parse(readFileSync('tenants/example-ngo.json', 'utf8')) as { door: string; country: string }
const DEFAULT_DOOR = 'kamilica' // tenants/tiho.json; the build under test must not open with it
let server: PreviewServer

test.describe.configure({ mode: 'serial' })
test.beforeAll(async () => {
  test.skip(test.info().project.name !== 'chromium', 'one build is enough')
  test.setTimeout(240_000)
  const env = { ...process.env, TENANT: 'example-ngo', OUT }
  execFileSync('npx', ['vite', 'build', '--config', 'vite.tiho.config.ts'], { env, stdio: 'ignore' })
  execFileSync('npx', ['vite', 'build'], { env, stdio: 'ignore' })
  // from port 4480 up to the next free one, so parallel test runs on one machine don't collide
  server = await preview({ configFile: false, root: '.', build: { outDir: OUT }, preview: { port: 4480, strictPort: false } })
})
test.afterAll(async () => {
  await server?.close()
  rmSync(OUT, { recursive: true, force: true })
  rmSync(`${OUT}-tiho`, { recursive: true, force: true })
})

async function search(page: Page, q: string) {
  const box = page.getByRole('searchbox')
  await box.fill(q)
  await box.press('Enter')
}

test("a build for another NGO opens with its own word, starts in its country, and ignores the default word", async ({ page }) => {
  expect(ngo.door).not.toBe(DEFAULT_DOOR)
  expect(running.id).toBe('tiho') // this test process itself runs with the default tenant
  const url = server.resolvedUrls!.local[0]
  const help = page.getByRole('heading', { name: 'Ovdje si na sigurnom.' }) // no server in this build, so no sign-up page: nobody would get the report
  await page.goto(url)
  await search(page, DEFAULT_DOOR)
  // only an ordinary search here: a page of results, or on the meal helper (Šta Skuhati) an answer on the same page
  await expect.poll(async () => /\/pretraga\/\?q=/.test(page.url()) || (await page.locator('#ap-idea').isVisible())).toBe(true)
  await expect(help).toHaveCount(0)
  await page.goto(url)
  await search(page, ngo.door)
  await expect(help).toBeVisible()
  await page.getByRole('button', { name: 'Ne, ne trenutno' }).click()
  await page.getByRole('button', { name: /^Svi brojevi/ }).first().click()
  await expect(page.getByLabel('Država')).toHaveValue(ngo.country)
  await expect(page.locator('a[href="tel:0800100600"]').first()).toBeVisible()
})
