import { expect, test, type Page } from '@playwright/test'
import { readFileSync, readdirSync } from 'node:fs'

// The door and the ways out, on the production build, where the help is an encrypted file.
const { door } = JSON.parse(readFileSync('tenants/tiho.json', 'utf8')) as { door: string }

async function search(page: Page, q: string) {
  const box = page.getByRole('searchbox')
  await box.fill(q)
  await box.press('Enter')
}
const help = (page: Page) => page.getByRole('heading', { name: 'Hitni brojevi' })

test('an ordinary search stays on the cover', async ({ page }) => {
  await page.goto('/')
  await search(page, 'sir')
  await expect(page).toHaveURL(/#\/pretraga\/sir$/)
  await expect(help(page)).toHaveCount(0)
})

test('the door word opens the help, with no history entry and the cover title', async ({ page }) => {
  await page.goto('/')
  await expect(page).not.toHaveTitle('Recepti') // index.html's placeholder, until the cover sets its own title
  const title = await page.title()
  const length = await page.evaluate(() => history.length)
  await search(page, ` ${door.toUpperCase()} `)
  await expect(help(page)).toBeVisible()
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
    await page.getByRole('link', { name: 'O nama', exact: true }).first().click() // a history entry for Back
    await search(page, door)
    await expect(help(page)).toBeVisible()
    await act(page)
    await expect(help(page)).toHaveCount(0)
    await expect(page.getByRole('searchbox')).toBeVisible()
  })
}

test('when the help file cannot load, the word never reaches the address bar, the title or the history', async ({ page }) => {
  await page.route('**/*.bin', (r) => r.abort())
  await page.goto('/')
  const title = await page.title()
  const length = await page.evaluate(() => history.length)
  await search(page, door)
  await page.waitForTimeout(1000)
  expect(decodeURIComponent(page.url())).not.toContain(door)
  await expect(page).toHaveTitle(title)
  expect(await page.evaluate(() => history.length)).toBe(length)
  await expect(help(page)).toHaveCount(0)
})

test('the diary keeps an entry behind its PIN', async ({ page }) => {
  await page.goto('/')
  await search(page, door)
  await page.getByRole('button', { name: 'Dnevnik' }).click()
  await page.getByLabel('PIN (najmanje 6 znakova)').fill('123456')
  await page.getByLabel('Ponovi PIN').fill('123456')
  await page.getByRole('button', { name: 'Napravi dnevnik' }).click()
  await page.getByRole('button', { name: '+ Novi zapis' }).click()
  await page.getByLabel('Šta se desilo').fill('Vikao je i razbio čašu.')
  await page.getByRole('button', { name: 'Spremi' }).click()
  await expect(page.getByText('Vikao je i razbio čašu.')).toBeVisible()
  await page.getByRole('button', { name: 'Zaključaj' }).click()
  await page.getByLabel('PIN').fill('654321')
  await page.getByRole('button', { name: 'Otključaj' }).click()
  await expect(page.getByText('Pogrešan PIN.')).toBeVisible()
  await page.getByLabel('PIN').fill('123456')
  await page.getByRole('button', { name: 'Otključaj' }).click()
  await expect(page.getByText('Vikao je i razbio čašu.')).toBeVisible()
})

test('neither the word nor any help text is in the files the cover loads', () => {
  const files = readdirSync('dist', { recursive: true }).map(String).filter((f) => /\.(js|css|html)$/.test(f))
  expect(files.length).toBeGreaterThan(1)
  for (const f of files) {
    const text = readFileSync(`dist/${f}`, 'utf8')
    for (const w of [door, 'Hitni brojevi', 'SOS linija', 'nasilje', 'kuhinja-cache']) expect(text.includes(w), `"${w}" in ${f}`).toBe(false)
  }
})
