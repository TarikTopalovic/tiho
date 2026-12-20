import { expect, test, type Page } from '@playwright/test'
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
const tel = (page: Page, n: string) => page.locator(`a[href="tel:${n}"]`).first()
const menu = async (page: Page) => { await openHelp(page); await page.getByRole('button', { name: 'Ne, ne trenutno' }).click() }
const topic = (page: Page, name: string) => page.getByRole('button', { name: startsWith(name) }).first().click()

test('danger now: the emergency numbers are one tap away', async ({ page }) => {
  await openHelp(page)
  await page.getByRole('button', { name: 'Da, treba mi pomoć sada' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Pomoć sada' })).toBeVisible()
  for (const n of ['122', '124', '1265', '1264']) await expect(tel(page, n)).toBeVisible()
})

test('every topic opens, ends in a next step, and adds nothing to the browser history', async ({ page }) => {
  await openHelp(page)
  const length = await page.evaluate(() => history.length)
  await page.getByRole('button', { name: 'Ne, ne trenutno' }).click()
  const topics = ['Je li ovo nasilje?', 'Znakovi velike opasnosti', 'Tvoja prava', 'Plan sigurnosti', 'Želim otići', 'Je li moj telefon praćen?',
    'Pomoć sada', 'Svi brojevi', 'Djeca, muškarci, stariji, LGBTI, migranti', 'Brinem za nekoga']
  for (const name of topics) {
    await topic(page, name)
    await expect(page.getByRole('heading', { level: 1, name })).toBeVisible()
    if (name !== 'Svi brojevi') await expect(page.getByRole('heading', { name: 'Sljedeći korak' })).toBeVisible()
    await page.getByRole('button', { name: 'Nazad' }).click()
    await expect(page.getByRole('heading', { level: 1, name: 'Sve teme' })).toBeVisible()
  }
  expect(await page.evaluate(() => history.length)).toBe(length)
  expect(new URL(page.url()).hash).toBe('')
})

test('ticking a form of abuse answers at once, and nothing is stored', async ({ page }) => {
  await menu(page)
  await topic(page, 'Je li ovo nasilje?')
  await page.getByLabel('Uzima ti sav novac ili ti daje „džeparac”.').check()
  await expect(page.getByText('Ovo što si označila je nasilje.')).toBeVisible()
  expect(await page.evaluate(() => Object.keys(localStorage))).toEqual(['kc'])
  expect(await page.evaluate(() => Object.keys(sessionStorage))).toEqual([])
})

test('one yes among the danger signs shows the warning and the SOS lines', async ({ page }) => {
  await menu(page)
  await topic(page, 'Znakovi velike opasnosti')
  await expect(page.getByText('Označila si znakove veće opasnosti.')).toHaveCount(0)
  await page.getByRole('radio', { name: 'Da' }).first().check()
  await expect(page.getByText('Označila si znakove veće opasnosti.')).toBeVisible()
  await expect(tel(page, '1265')).toBeVisible()
})

test('the rights follow the part of BiH chosen', async ({ page }) => {
  await menu(page)
  await topic(page, 'Tvoja prava')
  await expect(page.getByText(/hitne mjere do 48 sati/)).toBeVisible()
  await page.getByRole('radio', { name: 'Republika Srpska' }).check()
  await expect(page.getByText(/traju do 30 dana/)).toBeVisible()
  await expect(tel(page, '051233570')).toBeVisible()
  await page.getByRole('radio', { name: 'Brčko distrikt' }).check()
  await expect(page.getByText(/Osnovni sud/)).toBeVisible()
})

test('the numbers switch with the country', async ({ page }) => {
  await menu(page)
  await topic(page, 'Svi brojevi')
  await expect(tel(page, '1265')).toBeVisible()
  await page.getByLabel('Država').selectOption('hrv')
  await expect(tel(page, '0800655222')).toBeVisible()
  await expect(page.locator('a[href="tel:1265"]')).toHaveCount(0)
})

test('the language can change, and Arabic reads right to left', async ({ page }) => {
  await openHelp(page)
  await page.getByLabel('Jezik').selectOption('en')
  await expect(page.getByRole('heading', { name: 'You are safe here.' })).toBeVisible()
  await page.getByLabel('Language').selectOption('ar')
  await expect(page.locator('.tiho')).toHaveAttribute('dir', 'rtl')
})
