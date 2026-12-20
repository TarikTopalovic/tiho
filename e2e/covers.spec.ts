import { expect, test, type Page } from '@playwright/test'
import { readFileSync } from 'node:fs'

// The four covers without a recipe, a menu or a shop: weather, horoscope, word search, football blog.
const { door } = JSON.parse(readFileSync('tenants/tiho.json', 'utf8')) as { door: string }
const help = (page: Page) => page.getByRole('heading', { name: 'Ovdje si na sigurnom.' })
async function search(page: Page, q: string) {
  const box = page.getByRole('searchbox')
  await box.fill(q)
  await box.press('Enter')
}

// What Open-Meteo answers for the ten cities (the real service is never called from a test).
const FORECAST_URL = '**/api.open-meteo.com/**'
const fake = Array.from({ length: 10 }, (_, n) => ({
  current: { temperature_2m: 3.4 + n, weather_code: n === 0 ? 61 : 3 },
  daily: {
    time: Array.from({ length: 7 }, (_, d) => `2026-12-${21 + d}`),
    weather_code: [61, 3, 0, 71, 95, 45, 2], temperature_2m_max: [5, 6, 7, 1, 4, 3, 8], temperature_2m_min: [-1, 0, 1, -4, 2, -2, 0],
    precipitation_sum: [4.2, 0, 0, 1.5, 9, 0, 0], wind_speed_10m_max: [12, 8, 5, 20, 30, 4, 9],
  },
}))
const withForecast = (page: Page) => page.route(FORECAST_URL, (r) => r.fulfill({ json: fake }))

const covers = [
  { name: 'weather', hash: '#/grad/sarajevo', h1: 'Sarajevo', brand: 'Vremenar' },
  { name: 'horoscope', hash: '#/znak/lav', h1: 'Lav', brand: 'Nebeski krug' },
  { name: 'word search', hash: '#/osmosmjerka/voce-1', h1: 'Voće 1', brand: 'Slovolov' },
  { name: 'football blog', hash: '#/clanak/ofsajd', h1: 'Ofsajd objašnjen jednostavno', brand: 'Dvanaesti igrač' },
]
for (const c of covers) {
  test(`${c.name}: a deep link renders the cover, and its search is still the door`, async ({ page }) => {
    await withForecast(page)
    await page.goto('/' + c.hash)
    await expect(page.getByRole('heading', { level: 1, name: c.h1 })).toBeVisible()
    await expect(page.getByRole('link', { name: c.brand, exact: true }).first()).toBeVisible()
    await expect(page.getByRole('link', { name: 'O nama', exact: true }).first()).toBeVisible()
    await expect(page).toHaveTitle(new RegExp(c.brand))
    await search(page, 'zzzz') // an ordinary search stays on the cover
    await expect(page).toHaveURL(/#\/pretraga\/zzzz$/)
    const length = await page.evaluate(() => history.length)
    await search(page, door)
    await expect(help(page)).toBeVisible()
    expect(decodeURIComponent(page.url())).not.toContain(door)
    expect(await page.evaluate(() => history.length)).toBe(length)
    await page.keyboard.press('Escape')
    await expect(help(page)).toHaveCount(0)
  })
  test(`${c.name}: the about page and the home page work`, async ({ page }) => {
    await withForecast(page)
    await page.goto('/' + c.hash)
    await page.getByRole('link', { name: 'O nama', exact: true }).first().click()
    await expect(page.getByRole('heading', { level: 1, name: 'O nama' })).toBeVisible()
    await page.getByRole('link', { name: c.brand, exact: true }).first().click()
    await expect(page.locator('.cv-card').first()).toBeVisible()
  })
}

// These tests block or fake the weather service with page.route, which cannot see requests from a page that a service
// worker controls (WebKit). The covers do not depend on the service worker, so it is blocked here.
test.use({ serviceWorkers: 'block' })

test('weather: a forecast table for seven days, and the cards on the home page show the temperature', async ({ page }) => {
  await withForecast(page)
  await page.goto('/#/grad/sarajevo')
  await expect(page.getByRole('heading', { name: 'Prognoza za sedam dana' })).toBeVisible()
  const rows = page.locator('.cv-table tbody tr')
  await expect(rows).toHaveCount(7)
  await expect(rows.first()).toContainText('Danas')
  await expect(rows.first()).toContainText('Kiša')
  await expect(rows.nth(1)).toContainText('uto')
  await page.getByRole('link', { name: 'Vremenar', exact: true }).first().click()
  await expect(page.locator('.cv-card').first().locator('.cv-temp')).toHaveText('3°')
  await expect(page.locator('.cv-card')).toHaveCount(10)
  await expect(page.locator('img')).toHaveCount(0) // icons are drawn, no photos
})

test('weather: blocked network shows the notice and never breaks the page, and Try again recovers', async ({ page }) => {
  await page.route(FORECAST_URL, (r) => r.abort())
  await page.goto('/#/grad/mostar')
  await expect(page.getByText('Prognoza trenutno nije dostupna')).toBeVisible()
  await expect(page.getByRole('heading', { level: 1, name: 'Mostar' })).toBeVisible()
  await page.getByRole('link', { name: 'Vremenar', exact: true }).first().click() // the home page survives it too
  await expect(page.locator('.cv-card')).toHaveCount(10)
  await page.getByRole('link', { name: 'Mostar' }).first().click()
  await expect(page.getByText('Prognoza trenutno nije dostupna')).toBeVisible()
  await search(page, 'zzzz')
  await expect(page).toHaveURL(/#\/pretraga\/zzzz$/) // the search box works offline
  await page.goBack()
  await expect(page.getByText('Prognoza trenutno nije dostupna')).toBeVisible() // wait for the failed load before the network comes back
  await page.unroute(FORECAST_URL)
  await withForecast(page)
  await page.getByRole('button', { name: 'Pokušaj ponovo' }).click()
  await expect(page.locator('.cv-table tbody tr')).toHaveCount(7)
})

test('weather: a strange answer from the service is "not available", not a crash', async ({ page }) => {
  await page.route(FORECAST_URL, (r) => r.fulfill({ json: { error: true, reason: 'nope' } }))
  await page.goto('/#/grad/tuzla')
  await expect(page.getByText('Prognoza trenutno nije dostupna')).toBeVisible()
  await page.unroute(FORECAST_URL)
  await page.route(FORECAST_URL, (r) => r.fulfill({ status: 500, body: 'oops' }))
  await page.getByRole('button', { name: 'Pokušaj ponovo' }).click()
  await expect(page.getByText('Prognoza trenutno nije dostupna')).toBeVisible()
})

test('horoscope: the weekly text is shown and changes with the week', async ({ page }) => {
  const text = async (d: Date) => {
    await page.clock.setFixedTime(d)
    await page.reload()
    await expect(page.getByRole('heading', { name: 'Horoskop za ovu sedmicu' })).toBeVisible()
    return page.locator('.cv-weekly').innerText()
  }
  await page.clock.install({ time: new Date(2026, 11, 21, 12) })
  await page.goto('/#/znak/ovan')
  await expect(page.getByText('Sedmica 52 · 21. – 27. 12. 2026.')).toBeVisible()
  const a = await text(new Date(2026, 11, 21, 12))
  expect(await text(new Date(2026, 11, 27, 20))).toBe(a) // same week, same text
  expect(await text(new Date(2026, 11, 28, 9))).not.toBe(a) // next Monday, new text
  await expect(page.getByText('Sedmica 53')).toBeVisible()
  await page.getByRole('link', { name: 'Vatra', exact: true }).first().click()
  await expect(page.locator('.cv-card')).toHaveCount(3) // categories are the elements
})

test('football blog: photos are credited, text articles have an icon card', async ({ page }) => {
  await page.goto('/#/clanak/edin-dzeko')
  await expect(page.locator('img.cv-item-img')).toBeVisible()
  expect(await page.locator('img.cv-item-img').evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true)
  await page.getByRole('link', { name: 'Fotografije' }).click()
  await expect(page.locator('.cv-credits li')).toHaveCount(5)
  await expect(page.getByText('Oldelpaso · CC BY-SA 3.0')).toBeVisible()
  await page.goto('/#/clanak/ofsajd')
  await expect(page.locator('.cv-item-art svg')).toBeVisible()
})

test('horoscope and word search have no photos page link', async ({ page }) => {
  await page.goto('/#/znak/bik')
  await expect(page.getByRole('link', { name: 'Fotografije' })).toHaveCount(0)
  await expect(page.locator('img')).toHaveCount(0)
})

// ---- the word search ----
// The test solves the puzzle from what is on screen (letters and word list), independent of the generator's code.
type Cell = [number, number]
async function solve(page: Page) {
  const letters = await page.locator('.cv-cell').allInnerTexts()
  const words = await page.locator('.cv-words li').allInnerTexts()
  const n = Math.sqrt(letters.length)
  const at = (r: number, c: number) => (r >= 0 && c >= 0 && r < n && c < n ? letters[r * n + c] : '')
  return words.map((raw) => {
    const w = [...raw.replace(/\s*\(pronađeno\)/, '')]
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]])
      if (w.every((ch, k) => at(r + dr * k, c + dc * k) === ch)) return { word: w.join(''), cells: w.map((_, k) => [r + dr * k, c + dc * k] as Cell) }
    throw new Error(`${raw} is not in the grid`)
  })
}
const cell = (page: Page, [r, c]: Cell) => page.locator(`[data-rc="${r},${c}"]`)
async function mark(page: Page, cells: Cell[], backwards = false) {
  const ends = backwards ? [cells[cells.length - 1], cells[0]] : [cells[0], cells[cells.length - 1]]
  await cell(page, ends[0]).click()
  await cell(page, ends[1]).click()
}

test('word search: tapping the first and last letter crosses the word out; a wrong pair does not', async ({ page }) => {
  await page.goto('/#/osmosmjerka/voce-1')
  await expect(page.locator('.cv-cell')).toHaveCount(100)
  const [first] = await solve(page)
  const [r, c] = first.cells[0]
  await cell(page, [r, c]).click()
  await expect(cell(page, [r, c])).toHaveAttribute('aria-pressed', 'true')
  await cell(page, [r, c]).click() // the same letter again clears it
  await expect(cell(page, [r, c])).toHaveAttribute('aria-pressed', 'false')
  await cell(page, [r, c]).click()
  await cell(page, [(r + 1) % 10, (c + 3) % 10]).click() // not a straight line to a word
  await expect(page.locator('.cv-words li.done')).toHaveCount(0)
  await mark(page, first.cells)
  await expect(page.locator('.cv-words li.done')).toHaveCount(1)
  await expect(page.locator('.cv-words li.done s')).toContainText(first.word)
  await expect(page.getByText('Pronađeno 1 od 8')).toBeVisible()
  expect(await page.locator('.cv-cell.found').count()).toBeGreaterThanOrEqual(first.cells.length)
})

test('word search: the last letter first works too, and finding all eight ends the game', async ({ page }) => {
  await page.goto('/#/osmosmjerka/voce-1')
  const all = await solve(page)
  for (const [k, w] of all.entries()) await mark(page, w.cells, k % 2 === 1)
  await expect(page.locator('.cv-words li.done')).toHaveCount(8)
  await expect(page.getByText('Bravo! Pronašli ste svih 8 riječi.')).toBeVisible()
  await page.getByRole('button', { name: 'Igraj ponovo' }).click()
  await expect(page.locator('.cv-words li.done')).toHaveCount(0)
  await expect(page.getByText('Bravo!')).toHaveCount(0)
})

test('word search: it can be played with the keyboard alone', async ({ page }) => {
  await page.goto('/#/osmosmjerka/voce-1')
  const [{ cells }] = await solve(page)
  const [r0, c0] = cells[0], [r1, c1] = cells[cells.length - 1]
  await cell(page, [0, 0]).focus()
  for (let i = 0; i < r0; i++) await page.keyboard.press('ArrowDown')
  for (let i = 0; i < c0; i++) await page.keyboard.press('ArrowRight')
  await expect(cell(page, [r0, c0])).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(cell(page, [r0, c0])).toHaveAttribute('aria-pressed', 'true')
  const move = async (key: string, n: number) => { for (let i = 0; i < Math.abs(n); i++) await page.keyboard.press(key) }
  await move(r1 > r0 ? 'ArrowDown' : 'ArrowUp', r1 - r0)
  await move(c1 > c0 ? 'ArrowRight' : 'ArrowLeft', c1 - c0)
  await expect(cell(page, [r1, c1])).toBeFocused()
  await page.keyboard.press('Space')
  await expect(page.locator('.cv-words li.done')).toHaveCount(1)
})

test('word search: the grid fits the screen with no sideways scroll', async ({ page }) => {
  await page.goto('/#/osmosmjerka/gradovi-bih-1')
  await expect(page.locator('.cv-cell')).toHaveCount(100)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})

test('no cover scrolls sideways on the narrowest phone', async ({ page }) => {
  await withForecast(page)
  await page.setViewportSize({ width: 320, height: 640 })
  for (const hash of ['#/grad/banja-luka', '#/grad/', '#/znak/skorpija', '#/kategorija/Zrak', '#/osmosmjerka/zivotinje-3', '#/kategorija/Za djecu', '#/clanak/zmajevi-2014']) {
    await page.goto('about:blank')
    await page.goto('/' + hash)
    await expect(page.locator('.cv-main')).toBeVisible()
    await page.waitForTimeout(150)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), hash).toBe(true)
  }
})
