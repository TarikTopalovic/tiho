import { expect, test, type Page } from '@playwright/test'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'

const { door } = JSON.parse(readFileSync('tenants/tiho.json', 'utf8')) as { door: string }
async function openHelp(page: Page) {
  await page.goto('/')
  const box = page.getByRole('searchbox')
  await box.fill(door)
  await box.press('Enter')
  await expect(page.getByRole('heading', { name: 'Ovdje si na sigurnom.' })).toBeVisible()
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
  const camera = page.locator('input[type=file][capture=environment]')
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
  await expect(page.getByText('0 × slika · 1 × glasovna bilješka')).toBeVisible()
  await page.getByRole('button', { name: 'Spremi' }).click()
  await expect(page.locator('audio[src^="blob:"]')).toHaveCount(1)
})
