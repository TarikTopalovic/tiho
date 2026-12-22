import { expect, test, type Page } from '@playwright/test'
import { readFileSync } from 'node:fs'

// The recipe cover's own working parts: servings, ticks, saved, shopping list, cooking mode, comments, the pages.
const { door } = JSON.parse(readFileSync('tenants/tiho.json', 'utf8')) as { door: string }
test.use({ serviceWorkers: 'block' })

const NEW_PAGES = ['recepti', 'jela', 'namirnice', 'inspiracija', 'jelovnik', 'spremljeno', 'popis-za-kupovinu', 'pita-nedoumice', 'zimska-spajza']

test('the servings stepper rescales the quantities, and leaves names like T-400 alone', async ({ page }) => {
  await page.goto('/recept/somun/')
  const flour = page.locator('.rc-ingr label').first()
  await expect(flour).toContainText('500 g brašna T-400')
  await page.getByRole('button', { name: 'Više' }).click()
  await expect(page.locator('.rc-ingr output')).toHaveText('5 somuna')
  await expect(flour).toContainText('625 g brašna T-400')
  await expect(page.getByText('Preračunato s 4 somuna')).toBeVisible()
  await page.getByRole('button', { name: 'Manje' }).click()
  await page.getByRole('button', { name: 'Manje' }).click()
  await expect(flour).toContainText('375 g brašna T-400') // 3 somuna
  // nouns follow the number: 1 kašika, 2 kašike, 5 kašika
  await page.goto('/recept/tufahije/')
  await expect(page.locator('.rc-ingr label').first()).toContainText('6 čvrstih kiselih jabuka')
  for (let n = 0; n < 3; n++) await page.getByRole('button', { name: 'Manje' }).click() // 3 tufahije
  await expect(page.locator('.rc-ingr label').first()).toContainText('3 čvrste kisele jabuke')
  await expect(page.locator('.rc-ingr label', { hasText: 'vode' })).toContainText('½ l vode')
})

test('ingredients can be ticked', async ({ page }) => {
  await page.goto('/recept/burek/')
  const first = page.locator('.rc-ingr input[type=checkbox]').first()
  await first.check()
  await expect(first).toBeChecked()
  expect(await first.evaluate((e) => getComputedStyle(e.nextElementSibling!).textDecorationLine)).toBe('line-through')
})

test('save is remembered, and the saved page lists it and removes it', async ({ page }) => {
  await page.goto('/recept/burek/')
  const save = page.getByRole('button', { name: 'Spremi', exact: true })
  await save.click()
  await expect(page.getByRole('button', { name: 'Spremljeno', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await page.reload()
  await expect(page.getByRole('button', { name: 'Spremljeno', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('navigation').getByRole('link', { name: 'Spremljeno' }).click()
  await expect(page.locator('.cv-card', { hasText: 'Burek' })).toBeVisible()
  await page.getByRole('button', { name: 'Ukloni' }).click()
  await expect(page.getByText('Još nema spremljenih recepata')).toBeVisible()
})

test('shopping list: add a recipe, tick, remove', async ({ page }) => {
  await page.goto('/recept/zeljanica/')
  await page.getByRole('button', { name: 'Dodaj na popis za kupovinu' }).click()
  await expect(page.getByRole('button', { name: 'Dodano na popis' })).toBeVisible()
  await page.getByRole('link', { name: /^Popis za kupovinu, 1/ }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Popis za kupovinu' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Zeljanica' })).toBeVisible()
  await expect(page.getByText('Kupljeno 0 od 9')).toBeVisible()
  await page.locator('.rc-shop input[type=checkbox]').nth(1).check()
  await expect(page.getByText('Kupljeno 1 od 9')).toBeVisible()
  await page.reload()
  await expect(page.getByText('Kupljeno 1 od 9')).toBeVisible() // remembered
  await page.getByRole('button', { name: 'Ukloni kupljeno' }).click()
  await expect(page.getByText('Kupljeno 0 od 8')).toBeVisible()
  await page.getByRole('button', { name: 'Ukloni recept' }).click()
  await expect(page.getByText('Popis je prazan')).toBeVisible()
})

test('own rating and comment stay on the device and can be deleted', async ({ page }) => {
  await page.goto('/recept/sirnica/')
  await page.getByLabel('4 od 5').check()
  await page.getByLabel('Tvoj komentar').fill('Nama je ispalo odlično.')
  await page.getByRole('button', { name: 'Sačuvaj komentar' }).click()
  await expect(page.getByText('Sačuvano na ovom uređaju.')).toBeVisible()
  await expect(page.locator('.rc-mine')).toContainText('Nama je ispalo odlično.')
  await page.reload()
  await expect(page.locator('.rc-mine')).toContainText('★★★★')
  expect(await page.evaluate(() => /\d+\. \d+\. \d{4}\./.test(document.querySelector('.rc-mine')!.textContent!))).toBe(true)
  await page.getByRole('button', { name: 'Obriši moj komentar' }).click()
  await expect(page.locator('.rc-mine')).toHaveCount(0)
  await page.getByRole('button', { name: 'Sačuvaj komentar' }).click() // an empty comment is not saved
  await expect(page.getByText('Dodaj ocjenu, komentar ili fotografiju.')).toBeVisible()
})

test('share uses the share sheet, and copies the link without one', async ({ page, context }) => {
  await page.addInitScript(() => { (navigator as unknown as { share: unknown }).share = async (d: unknown) => { (window as unknown as { shared: unknown }).shared = d } })
  await page.goto('/recept/burek/')
  await page.getByRole('button', { name: 'Podijeli' }).click()
  expect(await page.evaluate(() => (window as unknown as { shared: { title: string; url: string } }).shared)).toEqual({ title: 'Burek', url: page.url() })
  const second = await context.newPage()
  await second.addInitScript(() => { // only Chromium lets a test read the real clipboard
    Object.defineProperty(navigator, 'share', { value: undefined })
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (t: string) => { (window as unknown as { copied: string }).copied = t } } })
  })
  await second.goto('/recept/burek/')
  await second.getByRole('button', { name: 'Podijeli' }).click()
  await expect(second.getByText('Link je kopiran.')).toBeVisible()
  expect(await second.evaluate(() => (window as unknown as { copied: string }).copied)).toBe(second.url())
})

test('cooking mode: one step per screen, the screen is kept awake, Escape leaves', async ({ page }) => {
  await page.addInitScript(() => {
    const w = window as unknown as { locks: number; released: number }
    w.locks = 0; w.released = 0
    Object.defineProperty(navigator, 'wakeLock', { value: { request: async () => { w.locks++; return { release: async () => { w.released++ } } } } })
  })
  await page.goto('/recept/caj-od-kamilice/')
  await page.getByRole('button', { name: 'Počni kuhati' }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await expect(dialog).toContainText('Korak 1 od 4')
  await expect(dialog).toContainText('Vodu zagrij do ključanja')
  await expect.poll(() => page.evaluate(() => (window as unknown as { locks: number }).locks)).toBeGreaterThan(0)
  await dialog.getByRole('button', { name: 'Dalje' }).click()
  await expect(dialog).toContainText('Korak 2 od 4')
  await dialog.getByRole('button', { name: 'Sastojci' }).click()
  await expect(dialog).toContainText('kamilice')
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect.poll(() => page.evaluate(() => (window as unknown as { released: number }).released)).toBeGreaterThan(0)
})

test('the tea recipe keeps its hidden button next to the ordinary share', async ({ page }) => {
  await page.goto('/recept/caj-od-kamilice/')
  await expect(page.getByRole('button', { name: 'Podijeli' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Pošalji recept prijateljici' })).toBeVisible()
  await page.goto('/recept/burek/')
  await expect(page.getByRole('button', { name: 'Pošalji recept prijateljici' })).toHaveCount(0)
})

test('home: the menu for today, collections, newsletter that stores nothing', async ({ page }) => {
  await page.goto('/recept/')
  await expect(page.getByRole('heading', { name: 'Jelovnik za danas' })).toBeVisible()
  await expect(page.locator('.rc-meal')).toHaveCount(3)
  await expect(page.locator('.rc-collections .cv-card')).toHaveCount(6)
  const before = await page.evaluate(() => JSON.stringify({ ...localStorage }))
  await page.getByLabel('E-mail adresa').fill('ime@primjer.ba')
  await page.getByRole('button', { name: 'Prijavi se' }).click()
  await expect(page.getByRole('status').filter({ hasText: 'Hvala!' })).toBeVisible()
  expect(page.url()).not.toContain('?')
  expect(await page.evaluate(() => JSON.stringify({ ...localStorage }))).toBe(before)
})

test('namirnice: A to Z index links to the recipes', async ({ page }) => {
  await page.goto('/recept/stranica/namirnice/')
  const spinach = page.locator('#spinat')
  await expect(spinach).toContainText('Špinat')
  await spinach.getByRole('link', { name: 'Zeljanica' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Zeljanica' })).toBeVisible()
})

test('recepti: filters and sorting', async ({ page }) => {
  await page.goto('/recept/stranica/recepti/')
  await expect(page.locator('.cv-card')).toHaveCount(17)
  await page.getByRole('button', { name: 'Napici' }).click()
  await expect(page.locator('.cv-card')).toHaveCount(3)
  await page.getByRole('button', { name: 'Sve', exact: true }).click()
  await page.getByLabel('Poredaj').selectOption('fast')
  await expect(page.locator('.cv-card').first()).toContainText('Čaj od kamilice')
  await page.getByRole('button', { name: 'Bez mesa' }).click()
  await expect(page.locator('.cv-card', { hasText: 'Burek' })).toHaveCount(0)
})

test('jelovnik: the week plan puts a day on the shopping list', async ({ page }) => {
  await page.goto('/recept/stranica/jelovnik/')
  await expect(page.locator('.rc-week > li')).toHaveCount(7)
  await expect(page.locator('.rc-week > li.now')).toHaveCount(1)
  await page.locator('.rc-week > li').first().getByRole('button', { name: 'Sastojke na popis' }).click()
  await page.getByRole('link', { name: /^Popis za kupovinu, 3/ }).click()
  await expect(page.locator('.rc-shop section')).toHaveCount(3)
})

test('every new page renders, has no sideways scroll at 360 wide, and the search is still the door', async ({ page }) => {
  test.slow() // ten page loads
  await page.setViewportSize({ width: 360, height: 780 })
  for (const slug of NEW_PAGES) {
    await page.goto('/recept/stranica/' + slug + '/')
    await expect(page.locator('.cv-page h1')).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), slug).toBe(true)
  }
  await openDoor(page)
})

async function openDoor(page: Page) {
  const box = page.getByRole('searchbox')
  await box.fill(door)
  await box.press('Enter')
  await expect(page.getByRole('heading', { name: 'Ovdje si na sigurnom.' })).toBeVisible()
  expect(decodeURIComponent(page.url())).not.toContain(door)
}
