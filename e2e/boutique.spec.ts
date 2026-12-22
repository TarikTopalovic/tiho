import { expect, test, type Page } from '@playwright/test'
import { readFileSync } from 'node:fs'

// The clothes shop (LANA): wish list, sizes, filters, remembered views, the extra pages. Each test gets a clean browser, so nothing is remembered.
const { door } = JSON.parse(readFileSync('tenants/tiho.json', 'utf8')) as { door: string }
const add = (page: Page) => page.getByRole('button', { name: 'Dodaj u korpu' })

test('home: the nav, the sections of the reference and the door in the search', async ({ page }) => {
  await page.goto('/proizvod/')
  const nav = page.getByRole('navigation').first()
  for (const n of ['Novo', 'Odjeća', 'Obuća', 'Dodaci', 'Sniženje']) await expect(nav.getByRole('link', { name: n, exact: true })).toBeVisible()
  for (const h of ['Novo', 'Top 10', 'Zimska kolekcija', 'Cijeli izgled', 'Prijavi se na obavještenja']) await expect(page.getByRole('heading', { name: h, exact: true }).first()).toBeVisible()
  await expect(page.getByRole('region', { name: /Novo/ }).first()).toBeVisible()
  expect(await page.locator('.bq-top .cv-card').count()).toBe(10)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  const box = page.getByRole('searchbox')
  await box.fill(door)
  await box.press('Enter')
  await expect(page.getByRole('heading', { name: 'Ovdje si na sigurnom.' })).toBeVisible()
})

test('wish list: a heart on a card counts in the header, lists the item and survives a reload', async ({ page }) => {
  await page.goto('/proizvod/')
  await expect(page.getByRole('link', { name: 'Lista želja, 0' })).toBeVisible()
  const heart = page.getByRole('button', { name: /^Dodaj .* na listu želja$/ }).first()
  const label = (await heart.getAttribute('aria-label'))!
  const name = label.replace(/^Dodaj /, '').replace(/ na listu želja$/, '')
  await heart.click()
  await expect(page.getByRole('link', { name: 'Lista želja, 1' })).toBeVisible()
  await page.reload()
  await page.getByRole('link', { name: 'Lista želja, 1' }).click()
  await expect(page.getByRole('heading', { name: 'Lista želja', level: 1 })).toBeVisible()
  await expect(page.getByRole('link', { name: new RegExp(name) }).first()).toBeVisible()
  await page.getByRole('button', { name: 'Isprazni listu' }).click()
  await expect(page.getByRole('link', { name: 'Lista želja, 0' })).toBeVisible()
})

test('item: a size is asked for first, a sold-out size is disabled, the basket gets the item', async ({ page }) => {
  await page.goto('/proizvod/cizme/')
  await expect(page.getByText(/Stiže od (pon|uto|sri|čet|pet|sub|ned) \d+\.\d+\. do /).first()).toBeVisible()
  await add(page).click()
  await expect(page.getByRole('alert')).toContainText('Odaberi veličinu')
  await expect(page.getByRole('button', { name: /^41/ })).toBeDisabled()
  await expect(page.locator('.bq-stock')).toContainText('Samo još 1 komad')
  await page.getByRole('button', { name: /^38/ }).click()
  await add(page).click()
  await expect(page.getByRole('link', { name: 'Korpa, 1' })).toBeVisible()
  for (const a of ['Dizajn i dodaci', 'Veličina i kroj', 'Materijal i njega', 'Informacije o proizvođaču']) await expect(page.getByText(a, { exact: true })).toBeVisible()
  for (const h of ['Upotpuni izgled', 'Slični artikli', 'Ocjene i recenzije']) await expect(page.getByRole('heading', { name: h })).toBeVisible()
})

test('item: the size chart opens as a dialog and closes again', async ({ page }) => {
  await page.goto('/proizvod/cizme/')
  await page.getByRole('button', { name: /Tablica veličina/ }).click()
  const dlg = page.getByRole('dialog', { name: 'Tablica veličina' })
  await expect(dlg).toBeVisible()
  await expect(dlg.getByText('22,5 cm')).toBeVisible()
  await dlg.getByRole('button', { name: 'Zatvori' }).click()
  await expect(dlg).toBeHidden()
})

test('item: what he looked at is remembered and shown on the next item', async ({ page }) => {
  await page.goto('/proizvod/cizme/')
  await page.goto('/proizvod/mokasine/')
  const seen = page.locator('section', { has: page.getByRole('heading', { name: 'Nedavno gledano' }) })
  await expect(seen.getByText('Čizme na vezanje')).toBeVisible()
})

test('the voucher still orders without a size', async ({ page }) => {
  await page.goto('/proizvod/poklon-bon/')
  await add(page).click()
  await page.getByRole('link', { name: /^Korpa/ }).click()
  await expect(page.getByRole('button', { name: 'Naruči', exact: true })).toBeVisible()
})

test('list: a size narrows it, the sort orders by price', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 }) // the filters stand open beside the list; on a phone they are a sheet, tested below
  await page.goto('/proizvod/kategorija/obuca/')
  const count = page.getByRole('status').filter({ hasText: /proizvod/ }).first()
  const all = (await count.textContent())!
  await page.getByRole('group').filter({ hasText: '44' }).getByRole('button', { name: '44', exact: true }).click()
  await expect(count).not.toHaveText(all)
  await page.getByRole('button', { name: '44', exact: true }).click()
  await expect(count).toHaveText(all)
  await page.getByLabel('Sortiraj').selectOption({ label: 'Cijena: od najniže' })
  const prices = (await page.locator('.bq-card').allTextContents()).map((t) => Number(/(\d+),00 KM/.exec(t)![1]))
  expect(prices.length).toBeGreaterThan(2)
  expect(prices).toEqual([...prices].sort((a, b) => a - b))
})

test.describe('phone', () => {
  test.use({ viewport: { width: 360, height: 780 } })
  test('the filters are a sheet that opens and closes', async ({ page }) => {
    await page.goto('/proizvod/kategorija/odjeca/')
    const sheet = page.getByRole('group', { name: 'Filteri' }).or(page.locator('#bq-filters'))
    await expect(sheet).toBeHidden()
    await page.getByRole('button', { name: /^Filteri/ }).click()
    await expect(sheet).toBeVisible()
    await sheet.getByRole('button', { name: 'S', exact: true }).click()
    await sheet.getByRole('button', { name: /^Prikaži/ }).click()
    await expect(sheet).toBeHidden()
    await expect(page.getByRole('button', { name: /^Filteri \(1\)/ })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  })
})

test('size guide: the foot length gives a shoe size; the courier page counts a price', async ({ page }) => {
  await page.goto('/proizvod/stranica/tablica-velicina/')
  await page.getByLabel('Dužina stopala u centimetrima').fill('24,5')
  await expect(page.getByRole('status').filter({ hasText: 'Preporučena obuća: 39' })).toBeVisible()
  await page.goto('/proizvod/stranica/dostava-i-povrat/')
  await page.getByLabel('Vrijednost narudžbe u KM').fill('150')
  await expect(page.getByRole('status').filter({ hasText: 'dostava je besplatna' })).toBeVisible()
})
