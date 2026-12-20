import { expect, test, type Page } from '@playwright/test'
import { door } from './tenant.ts'

// What the covers and the help show when something is missing: no weather service, no Tiho server, no connection at all.
// None of these may leave a blank screen or an uncaught error.

const fails = (page: Page) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  return errors
}
async function openHelp(page: Page) {
  const box = page.getByRole('searchbox')
  await box.fill(door)
  await box.press('Enter')
  await expect(page.getByRole('heading', { name: 'Ovdje si na sigurnom.' })).toBeVisible()
}

test.describe('services blocked (page.route cannot see a service worker, so it is blocked here)', () => {
  test.use({ serviceWorkers: 'block' })

  test('weather service blocked: the city page says so and offers a retry', async ({ page }) => {
    const errors = fails(page)
    await page.route('**/api.open-meteo.com/**', (r) => r.abort())
    await page.goto('/#/grad/sarajevo')
    await expect(page.getByRole('heading', { level: 1, name: 'Sarajevo' })).toBeVisible()
    await expect(page.getByText('Prognoza trenutno nije dostupna')).toBeVisible()
    await expect(page.getByRole('button', { name: 'Pokušaj ponovo' })).toBeVisible()
    expect(errors).toEqual([])
  })

  test('Tiho server down: chat and the silent SOS say so, in the person\'s words', async ({ page }) => {
    const errors = fails(page)
    await page.goto('/#/recept')
    await page.route('http://localhost:8887/**', (r) => r.abort())
    await openHelp(page)
    await page.getByRole('button', { name: 'Ne, ne trenutno' }).click()
    await page.locator('.t-main button.item', { hasText: 'Razgovor sa savjetnicom' }).click()
    await page.getByRole('button', { name: 'Započni razgovor' }).click()
    await expect(page.getByText('Nema veze sa serverom. Pokušavamo ponovo.')).toBeVisible()
    await page.locator('.back').click()
    await page.locator('.t-main button.item', { hasText: 'Tihi SOS i provjera' }).click()
    await page.getByLabel('Broj telefona').fill('+38761123456')
    await page.getByRole('button', { name: 'Sačuvaj' }).click()
    await expect(page.getByText('Sačuvano na ovom uređaju.')).toBeVisible()
    await page.getByRole('button', { name: 'Pošalji probnu poruku' }).click()
    await expect(page.getByText('Slanje nije uspjelo. Provjeri broj i vezu.')).toBeVisible()
    expect(errors).toEqual([])
  })
})

test('no connection at all: the cover and the help open from the saved copy, and the diary still works', async ({ page, context }) => {
  const errors = fails(page)
  await page.goto('/#/recept')
  // the service worker takes over, and the encrypted help file (fetched a moment after load) is saved
  await page.evaluate(() => navigator.serviceWorker.ready)
  await expect.poll(() => page.evaluate(async () => (await (await caches.open('v1')).keys()).some((r) => r.url.endsWith('.bin'))), { timeout: 15_000 }).toBe(true)
  await context.setOffline(true)
  await page.reload()
  await expect(page.getByRole('searchbox')).toBeVisible()
  await openHelp(page)
  await page.getByRole('button', { name: 'Ne, ne trenutno' }).click()
  await page.locator('.t-main button.item', { hasText: 'Dnevnik' }).click()
  page.once('dialog', (d) => d.accept())
  await page.getByLabel('PIN (najmanje 6 znakova)').fill('123456')
  await page.getByLabel('Ponovi PIN').fill('123456')
  await page.getByRole('button', { name: 'Napravi dnevnik' }).click()
  await expect(page.getByText('Još nema zapisa.')).toBeVisible()
  await page.getByRole('button', { name: 'Novi zapis' }).click()
  await page.getByLabel('Šta se desilo').fill('Zapis bez veze.')
  await page.getByRole('button', { name: 'Spremi' }).click()
  await expect(page.getByText('Zapis bez veze.')).toBeVisible()
  expect(errors).toEqual([])
})
