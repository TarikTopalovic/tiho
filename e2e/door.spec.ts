import { expect, test, type Page } from '@playwright/test'
import { readFileSync, readdirSync } from 'node:fs'
import { pastSignUp } from './help.ts'
import { door } from './tenant.ts'

// The door and the ways out, on the production build, where the help is an encrypted file.

async function search(page: Page, q: string) {
  const box = page.getByRole('searchbox')
  await box.fill(q)
  await box.press('Enter')
}
const help = (page: Page) => page.getByRole('button', { name: 'Već imaš nalog?' }) // on the first page behind the door (src/tiho/SignUp.tsx)

test('an ordinary search stays on the cover', async ({ page }) => {
  await page.goto('/')
  await search(page, 'sir')
  // a page of results, or on the meal helper (Šta Skuhati) an answer on the same page
  await expect.poll(async () => /pretraga\/\?q=sir$/.test(page.url()) || (await page.locator('#ap-idea').isVisible())).toBe(true)
  await expect(help(page)).toHaveCount(0)
})

test('the door word opens the help, with no history entry and the cover title', async ({ page }) => {
  await page.goto('/')
  await expect(page).not.toHaveTitle('Recepti') // index.html's placeholder, until the cover sets its own title
  const title = await page.title()
  const length = await page.evaluate(() => history.length)
  await search(page, ` ${door.toUpperCase()} `)
  await expect(help(page)).toBeVisible()
  await expect(page.locator('body')).not.toContainText(/\bTiho\b/) // no name anywhere on her screen (the help may wear the cover's clothes)
  await expect(page).toHaveTitle(title)
  expect(await page.evaluate(() => history.length)).toBe(length)
  expect(new URL(page.url()).hash).toBe('')
})

const ways: [string, (p: Page) => Promise<unknown>][] = [
  ['Esc', (p) => p.keyboard.press('Escape')],
  ['the Exit button', (p) => p.getByRole('button', { name: /Izlaz/ }).click()],
  ['the Back button', (p) => p.goBack()],
]
for (const [name, act] of ways) {
  test(`${name} hides the help and brings back a cover`, async ({ page }) => {
    await page.goto('/')
    await page.locator('a[href$="/o-nama/"]:visible').first().click() // a history entry for Back (each cover names its about page in its own words)
    await page.waitForURL('**/o-nama/')
    await search(page, door)
    await expect(help(page)).toBeVisible()
    await act(page)
    await expect(help(page)).toHaveCount(0)
    await expect(page.getByRole('searchbox')).toBeVisible()
  })
}

test.describe(() => {
  test.use({ serviceWorkers: 'block' }) // page.route cannot see what a service worker fetches
  test('when the help file cannot load, the word never reaches the address bar, the title or the history', async ({ page }) => {
  await page.route('**/*.bin', (r) => r.abort())
  await page.goto('/')
  await expect(page).not.toHaveTitle('Recepti') // index.html's placeholder, until the cover sets its own title
  const title = await page.title()
  const length = await page.evaluate(() => history.length)
  await search(page, door)
  await page.waitForTimeout(1000)
  expect(decodeURIComponent(page.url())).not.toContain(door)
  await expect(page).toHaveTitle(title)
  expect(await page.evaluate(() => history.length)).toBe(length)
  await expect(help(page)).toHaveCount(0)
  })
})

test('neither the word nor any help text is in the files the cover loads', () => {
  const files = readdirSync('dist', { recursive: true }).map(String).filter((f) => /\.(js|css|html)$/.test(f))
  expect(files.length).toBeGreaterThan(1)
  for (const f of files) {
    const text = readFileSync(`dist/${f}`, 'utf8')
    for (const w of [door, 'Ovdje si na sigurnom', 'SOS linija', 'nasilje', 'kuhinja-cache', 'Republika Srpska', 'localhost:8887', 'Tihi SOS', 'savjetnic', 'maps.google.com', '/api/', 'safe-door', 'evidence-bundle', 'zacini', 'Izvezi dokaze']) expect(text.includes(w), `"${w}" in ${f}`).toBe(false)
  }
})

test('in a shop, the discount code is a second door, and any other code is just not valid', async ({ page }) => {
  await page.goto('/jelo/margherita/') // the pizzeria cover
  await page.getByRole('link', { name: /^Korpa/ }).click()
  await page.waitForURL('**/korpa/')
  const code = page.getByLabel('Kod za popust')
  await code.fill('POPUST10')
  await page.getByRole('button', { name: 'Primijeni' }).click()
  await expect(page.getByText('Kod nije važeći.')).toBeVisible()
  await code.fill(door)
  await page.getByRole('button', { name: 'Primijeni' }).click()
  await expect(help(page)).toBeVisible()
  expect(decodeURIComponent(page.url())).not.toContain(door)
})

test('the help hides while the window is not in front, and comes back', async ({ page }) => {
  await page.goto('/')
  await search(page, door)
  // The sign-up page is a page of the cover, so it stays; what was typed on it does not show.
  const place = page.locator('.su').getByLabel('Adresa')
  await place.fill('Zenica')
  await page.evaluate(() => dispatchEvent(new Event('blur')))
  await expect(place).toHaveCSS('color', 'rgba(0, 0, 0, 0)')
  await page.evaluate(() => dispatchEvent(new Event('focus')))
  await expect(place).not.toHaveCSS('color', 'rgba(0, 0, 0, 0)')

  await pastSignUp(page)
  const title = page.getByRole('heading', { name: 'Ovdje si na sigurnom.' })
  await page.evaluate(() => dispatchEvent(new Event('blur')))
  await expect(title).toBeHidden()
  await page.evaluate(() => dispatchEvent(new Event('focus')))
  await expect(title).toBeVisible()
})

test('without a connection, the cover and the help still work after one visit', async ({ page, context, browserName }) => {
  test.skip(browserName !== 'chromium', 'offline service-worker control in Playwright is reliable in Chromium only')
  await page.goto('/')
  await page.evaluate(() => navigator.serviceWorker.ready)
  await page.reload() // the second load goes through the service worker and fills its cache
  await expect(page).not.toHaveTitle('Recepti')
  await page.waitForTimeout(2500) // the encrypted help file is fetched 1.5 s after load
  await context.setOffline(true)
  await page.reload()
  await expect(page.getByRole('searchbox')).toBeVisible()
  await search(page, door)
  await expect(help(page)).toBeVisible()
  await context.setOffline(false)
})
