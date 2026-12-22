import { expect, test, type Page } from '@playwright/test'
import { pastSignUp } from './help.ts'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { door } from './tenant.ts'

async function openHelp(page: Page) {
  await page.goto('/')
  const box = page.getByRole('searchbox')
  await box.fill(door)
  await box.press('Enter')
  await pastSignUp(page)
}
const startsWith = (s: string) => new RegExp('^' + s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64')

async function newDiary(page: Page, pin: string) {
  page.on('dialog', (d) => d.accept())
  await openHelp(page)
  await page.getByRole('button', { name: startsWith('Dnevnik') }).click()
  await page.getByLabel('PIN (najmanje 6 znakova)').fill(pin)
  await page.getByLabel('Ponovi PIN').fill(pin)
  await page.getByRole('button', { name: 'Napravi dnevnik' }).click()
  await expect(page.getByRole('heading', { name: startsWith('Dnevnik ·') })).toBeVisible()
}
async function addEntry(page: Page, text: string) {
  await page.getByRole('button', { name: 'Novi zapis' }).click()
  await page.getByLabel('Šta se desilo').fill(text)
  await page.getByRole('button', { name: 'Spremi' }).click()
  await expect(page.getByText(text)).toBeVisible()
}
async function unlock(page: Page, pin: string) {
  await page.getByLabel('PIN', { exact: true }).fill(pin)
  await page.getByRole('button', { name: 'Otključaj' }).click()
}
const lock = (page: Page) => page.getByRole('button', { name: 'Zaključaj' }).click()

test('a camera photo goes into the diary, and its fingerprint into the statement', async ({ page }) => {
  await newDiary(page, '123456')
  await page.getByRole('button', { name: 'Novi zapis' }).click()
  await page.getByLabel('Šta se desilo').fill('Vikao je i razbio čašu.')
  const camera = page.locator('input[type=file][accept="image/*"][capture=environment]')
  await expect(camera).toHaveCount(1)
  await camera.setInputFiles({ name: 'p.png', mimeType: 'image/png', buffer: png })
  await page.getByRole('button', { name: 'Spremi' }).click()
  await expect(page.locator('img.photo')).toHaveCount(1)
  await page.getByRole('button', { name: 'Izjava za policiju ili pravnicu' }).click()
  await expect(page.getByText(/^Zapis 1 ·/)).toBeVisible()
  await expect(page.locator('code', { hasText: createHash('sha256').update(png).digest('hex') })).toBeVisible()
  await page.getByRole('button', { name: 'Nazad' }).first().click()
  await lock(page)
  await unlock(page, '654321')
  await expect(page.getByText('Pogrešan PIN.')).toBeVisible()
  await unlock(page, '123456')
  await expect(page.getByText('Vikao je i razbio čašu.')).toBeVisible()
})

test('decoy and delete PINs, from the settings to a forced unlock', async ({ page }) => {
  await newDiary(page, '111111')
  await addEntry(page, 'pravi zapis')
  await page.getByRole('button', { name: startsWith('Sigurnost dnevnika') }).click()
  for (const [card, pin] of [['Lažni PIN', '222222'], ['PIN za brisanje', '333333']]) {
    await page.locator('section', { hasText: card }).getByRole('button', { name: 'Postavi' }).click()
    await page.getByLabel('Novi PIN', { exact: true }).fill(pin)
    await page.getByLabel('Ponovi PIN').fill(pin)
    await page.getByRole('button', { name: 'Spremi' }).click()
    await expect(page.getByText('Spremljeno.')).toBeVisible()
  }
  await page.getByRole('button', { name: 'Nazad' }).first().click()
  await lock(page)
  await unlock(page, '222222')
  await expect(page.getByRole('heading', { name: startsWith('Bilješke') })).toBeVisible()
  await expect(page.getByText('Kupiti brašno, jaja, kvasac i mlijeko.')).toBeVisible()
  await expect(page.getByText('pravi zapis')).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Izjava za policiju ili pravnicu' })).toHaveCount(0)
  await lock(page)
  await unlock(page, '333333')
  await expect(page.getByRole('heading', { name: startsWith('Bilješke') })).toBeVisible()
  await lock(page)
  await unlock(page, '111111')
  await expect(page.getByText('Pogrešan PIN.')).toBeVisible()
})

test('a backup restores the diary after a forgotten PIN', async ({ page }) => {
  await newDiary(page, '123456')
  await addEntry(page, 'zapis za kopiju')
  await page.getByRole('button', { name: startsWith('Sigurnost dnevnika') }).click()
  const [dl] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Preuzmi kopiju' }).click()])
  expect(dl.suggestedFilename()).toMatch(/^kuhinja-\d{4}-\d{2}-\d{2}\.bak$/)
  const backup = await dl.path()
  expect(readFileSync(backup).includes('zapis za kopiju')).toBe(false)
  await page.getByRole('button', { name: 'Nazad' }).first().click()
  await lock(page)
  await page.getByRole('button', { name: 'Zaboravila sam PIN' }).click()
  await expect(page.getByRole('button', { name: 'Napravi dnevnik' })).toBeVisible()
  await page.locator('label', { hasText: 'Vrati iz kopije' }).locator('input[type=file]').setInputFiles(backup)
  await expect(page.getByText('Kopija je vraćena.')).toBeVisible()
  await unlock(page, '123456')
  await expect(page.getByText('zapis za kopiju')).toBeVisible()
})

test('a voice note is recorded, saved and can be played', async ({ page, browserName, context }) => {
  test.skip(browserName === 'webkit', 'Playwright WebKit has no fake microphone; the iOS Simulator check covers Safari')
  if (browserName === 'chromium') await context.grantPermissions(['microphone'])
  await newDiary(page, '123456')
  await page.getByRole('button', { name: 'Novi zapis' }).click()
  await page.getByLabel('Šta se desilo').fill('Prijetio je preko telefona.')
  await page.getByRole('button', { name: 'Snimi glas' }).click()
  await page.waitForTimeout(1200)
  await page.getByRole('button', { name: startsWith('Zaustavi') }).click()
  await expect(page.getByText('0 × slika · 0 × video · 1 × glasovna bilješka')).toBeVisible()
  await page.getByRole('button', { name: 'Spremi' }).click()
  await expect(page.locator('audio[src^="blob:"]')).toHaveCount(1)
})

test('the diary by day, week and month, and one export with everything in folders', async ({ page }) => {
  await newDiary(page, '123456')
  const add = async (text: string, when: string, file?: { name: string; mimeType: string; buffer: Buffer }) => {
    await page.getByRole('button', { name: 'Novi zapis' }).click()
    await page.getByLabel('Kada').fill(when)
    await page.getByLabel('Šta se desilo').fill(text)
    if (file) await page.locator('input[type=file][multiple]').setInputFiles(file)
    await page.getByRole('button', { name: 'Spremi' }).click()
    await expect(page.locator('.entry-text', { hasText: text })).toBeVisible()
  }
  await add('ponedjeljak', '2026-09-14T08:00', { name: 'p.png', mimeType: 'image/png', buffer: png })
  await add('nedjelja', '2026-09-20T21:30', { name: 'v.mp4', mimeType: 'video/mp4', buffer: Buffer.from('not a real video') })
  await add('drugi mjesec', '2026-10-02T09:15')
  const periods = page.locator('.period h3')
  await expect(periods).toHaveCount(3)
  await page.locator('.seg').getByText('Sedmica').click() // the cover behind, hidden, can have the same word
  await expect(periods).toHaveText(['28. 9. – 4. 10. 2026. · zapisa: 1', '14. 9. – 20. 9. 2026. · zapisa: 2'])
  await page.locator('.seg').getByText('Mjesec').click()
  await expect(periods).toHaveText(['oktobar 2026. · zapisa: 1', 'septembar 2026. · zapisa: 2']) // Chrome has no Bosnian names of its own
  await expect(page.locator('video')).toHaveCount(1)

  await page.getByRole('button', { name: 'Izvezi sve' }).click()
  await expect(page.getByText('NIJE šifriran')).toBeVisible() // said before the file exists
  const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Preuzmi sve u jednom fajlu' }).click()])
  expect(file.suggestedFilename()).toMatch(/^kuhinja-\d{4}-\d\d-\d\d\.zip$/)
  const names = readFileSync(await file.path(), 'latin1')
  for (const n of ['izvjestaj.html', '2026-09/2026-09-14 08.00 slika 1.png', '2026-09/2026-09-20 21.30 video 1.mp4', 'drugi mjesec']) expect(names).toContain(n)

  await page.getByLabel('Pošalji policiji').selectOption('MUP Tuzlanskog kantona')
  await expect(page.getByText('kontakt@muptk.ba')).toBeVisible()
  await page.getByLabel('Pošalji policiji').selectOption('Policijska uprava Bijeljina') // publishes no e-mail
  await expect(page.getByText(/nema objavljen e-mail/)).toBeVisible()
  await expect(page.locator('.export a[href^="tel:"]')).toBeVisible()
})
