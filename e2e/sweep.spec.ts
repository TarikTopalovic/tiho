import { expect, test, type Page } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { door } from './tenant.ts'

// The size sweep. Every listed size runs in Chromium; a spread of them also in Firefox and WebKit (the mobile device
// projects are skipped here, they have their own sizes and the sweep sets the viewport itself). For each size: the
// home page of all 7 covers, then the help (home, danger, menu, every topic, the diary with its create form, list,
// new-entry form, statement and settings, contacts). Every stop asserts: no sideways scrolling, the Exit button in
// view without scrolling, and no console error anywhere. SWEEP_SHOTS=<dir> also saves a screenshot of every stop.

const SIZES: [number, number][] = [
  // phones, portrait then landscape (short heights)
  [320, 568], [360, 740], [375, 667], [390, 844], [412, 915], [430, 932],
  [568, 320], [740, 360], [667, 375], [844, 390], [915, 412], [932, 430],
  // tablets, both ways
  [768, 1024], [820, 1180], [1024, 1366], [1024, 768], [1180, 820], [1366, 1024],
  // laptops and monitors
  [1280, 720], [1366, 768], [1440, 900], [1536, 864], [1920, 1080], [2560, 1440], [3440, 1440], [3840, 2160],
  // a 1280x720 window zoomed to 200% and 400% (what a 1280 window shows at those zoom levels)
  [640, 360], [320, 180],
]
// In Firefox and WebKit: the extremes and one of each class, so each engine meets small, medium, large and short screens.
const OTHER_ENGINES = new Set(['320x568', '375x667', '932x430', '568x320', '768x1024', '1024x768', '1280x720', '1920x1080', '3440x1440', '3840x2160'])
const COVERS: [string, string][] = [['recept', 'Domaća kuhinja'], ['jelo', 'Pizzeria Bašta'], ['proizvod', 'LANA'], ['grad', 'Vremenar'], ['osmosmjerka', 'Slovolov'], ['clanak', 'Dvanaesti igrač'], ['uzorak', 'Petlja po petlja'], ['savjet', 'Kod nas u kući'], ['vrt', 'Bašta na terasi'], ['izlet', 'Izlet BiH'], ['lektira', 'Školska polica'], ['buket', 'Zumbul'], ['igracka', 'Vrtuljak'], ['tekstil', 'Platno'], ['usluga', 'Krojačka radnja Mirsada'], ['frizura', 'Salon Zora'], ['torta', 'Torte Aida'], ['sudoku', 'Kockica'], ['kalkulator', 'Računaj'], ['kalendar', 'Kalendarko']]
const SHOTS = process.env.SWEEP_SHOTS
test.use({ serviceWorkers: 'block' }) // page.route cannot see what a service worker fetches (WebKit), and no test may reach the real weather service

const forecast = Array.from({ length: 10 }, () => ({
  current: { temperature_2m: 3.4, weather_code: 3 },
  daily: {
    time: Array.from({ length: 7 }, (_, d) => '2026-12-' + (21 + d)), weather_code: [61, 3, 0, 71, 95, 45, 2],
    temperature_2m_max: [5, 6, 7, 1, 4, 3, 8], temperature_2m_min: [-1, 0, 1, -4, 2, -2, 0],
    precipitation_sum: [4.2, 0, 0, 1.5, 9, 0, 0], wind_speed_10m_max: [12, 8, 5, 20, 30, 4, 9],
  },
}))

/** Collects what goes wrong on the page; returns the check to call at every stop and the list of problems. */
function watch(page: Page, label: string) {
  const problems: string[] = []
  page.on('pageerror', (e) => problems.push('page error: ' + e.message))
  page.on('console', (m) => {
    if (m.type() !== 'error') return
    // Known and by design: opening the help probes /api/ask, which answers 503 on a server without an AI key (src/tiho/Tiho.tsx).
    if (m.location().url.endsWith('/api/ask') && m.text().includes('503')) return
    problems.push('console error: ' + m.text() + ' @ ' + m.location().url)
  })
  let n = 0
  const stop = async (what: string, help = true) => {
    const at = label + ' / ' + what
    const m = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth, ih: innerHeight }))
    if (m.sw > m.iw) problems.push(at + ': sideways scroll, page is ' + m.sw + ' wide in a ' + m.iw + ' window')
    if (help) {
      const box = await page.locator('.exit').boundingBox()
      if (!box) problems.push(at + ': Exit button missing')
      else if (box.y < 0 || box.x < 0 || box.y + box.height > m.ih || box.x + box.width > m.iw) problems.push(at + ': Exit button not in view')
    }
    if (SHOTS) await page.screenshot({ path: SHOTS + '/' + label + '-' + String(++n).padStart(2, '0') + '-' + what.replace(/\W+/g, '_') + '.png' })
  }
  return { problems, stop }
}

for (const [w, h] of SIZES) {
  test('sweep ' + w + 'x' + h, async ({ page }, info) => {
    test.skip(!['chromium', 'firefox', 'webkit'].includes(info.project.name), 'desktop engines only')
    test.skip(info.project.name !== 'chromium' && !OTHER_ENGINES.has(w + 'x' + h), 'a spread of sizes in the other engines')
    test.setTimeout(180_000)
    if (SHOTS) mkdirSync(SHOTS, { recursive: true })
    await page.route('**/api.open-meteo.com/**', (r) => r.fulfill({ json: forecast }))
    await page.setViewportSize({ width: w, height: h })
    const { problems, stop } = watch(page, info.project.name + '-' + w + 'x' + h)

    for (const [c, brand] of COVERS) {
      await page.goto('about:blank') // a new page load: the cover is chosen at load, a hash change alone keeps the old one
      await page.goto('/' + c + '/')
      await expect(page.getByRole('link', { name: brand, exact: true }).first()).toBeVisible()
      await expect(page.getByRole('searchbox')).toBeVisible()
      await stop('cover-' + c, false)
    }

    await page.goto('/recept/')
    const box = page.getByRole('searchbox')
    await box.fill(door)
    await box.press('Enter')
    await expect(page.getByRole('heading', { name: 'Ovdje si na sigurnom.' })).toBeVisible()
    await stop('help-home')
    const back = page.locator('.back')

    await page.getByRole('button', { name: 'Da, treba mi pomoć sada' }).click()
    await expect(page.getByRole('heading', { level: 1, name: 'Pomoć sada' })).toBeVisible()
    await stop('danger')
    await back.click()
    await page.getByRole('button', { name: 'Ne, ne trenutno' }).click()
    await expect(page.getByRole('heading', { level: 1, name: 'Sve teme' })).toBeVisible()
    await stop('menu')

    const rows = page.locator('.t-main button.item')
    const names = (await rows.locator('b').allTextContents())
    expect(names.length).toBeGreaterThanOrEqual(10)
    for (const name of names) {
      await page.locator('.t-main button.item', { hasText: name }).first().click()
      await expect(page.getByRole('heading', { level: 1, name })).toBeVisible()
      await stop('topic-' + name)
      if (name === 'Dnevnik') {
        page.once('dialog', (d) => d.accept())
        await page.getByLabel('PIN (najmanje 6 znakova)').fill('123456')
        await page.getByLabel('Ponovi PIN').fill('123456')
        await page.getByRole('button', { name: 'Napravi dnevnik' }).click()
        await expect(page.getByRole('heading', { name: /^Dnevnik ·/ })).toBeVisible()
        await stop('diary-empty')
        await page.getByRole('button', { name: 'Novi zapis' }).click()
        await stop('diary-new-entry')
        await page.getByLabel('Šta se desilo').fill('Vikao je i razbio čašu.')
        await page.getByRole('button', { name: 'Spremi' }).click()
        await expect(page.getByText('Vikao je i razbio čašu.')).toBeVisible()
        await stop('diary-list')
        for (const sub of ['Izjava za policiju ili pravnicu', 'Sigurnost dnevnika']) {
          await page.getByRole('button', { name: new RegExp('^' + sub) }).click()
          await expect(page.getByRole('heading', { level: 1, name: sub })).toBeVisible()
          await stop('diary-' + sub)
          await back.click()
        }
        await page.getByRole('button', { name: 'Zaključaj' }).click()
        await page.getByLabel('PIN', { exact: true }).fill('000000')
        await page.getByRole('button', { name: 'Otključaj' }).click()
        await expect(page.getByText('Pogrešan PIN.')).toBeVisible()
        await stop('diary-wrong-pin')
      }
      await back.click()
      await expect(page.getByRole('heading', { level: 1, name: 'Sve teme' })).toBeVisible()
    }
    expect(problems).toEqual([])
  })
}

// The other languages (their files are the machine-translated ones; Arabic, Persian and Urdu run right to left).
test('sweep languages at 320 wide', async ({ page }, info) => {
  test.skip(info.project.name !== 'chromium', 'one engine is enough for the language files')
  await page.route('**/api.open-meteo.com/**', (r) => r.fulfill({ json: forecast }))
  await page.setViewportSize({ width: 320, height: 568 })
  const { problems, stop } = watch(page, 'lang')
  await page.goto('/recept/')
  const box = page.getByRole('searchbox')
  await box.fill(door)
  await box.press('Enter')
  await expect(page.getByRole('heading', { name: 'Ovdje si na sigurnom.' })).toBeVisible()
  const options = await page.locator('.t-lang select option').evaluateAll((o) => o.map((x) => (x as HTMLOptionElement).value))
  for (const lang of options) {
    await page.locator('.t-lang select').selectOption(lang)
    await stop(lang + '-home')
    await page.locator('.choice button').nth(1).click()
    await stop(lang + '-menu')
    await page.locator('.t-logo').click()
  }
  expect(problems).toEqual([])
})

// A phone in landscape has the notch beside the page: with viewport-fit=cover the page must keep clear of it (iOS Safari reports
// it as env(safe-area-inset-*); Chromium can fake it).
test('landscape notch: the cover and the help stay clear of the side insets', async ({ page, context }, info) => {
  test.skip(info.project.name !== 'chromium', 'Chromium can fake safe-area insets')
  await page.route('**/api.open-meteo.com/**', (r) => r.fulfill({ json: forecast }))
  await page.setViewportSize({ width: 844, height: 390 })
  await page.goto('/recept/')
  await (await context.newCDPSession(page)).send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 0, left: 59, bottom: 21, right: 59 } })
  const brand = page.getByRole('link', { name: 'Domaća kuhinja', exact: true }).first()
  await expect(brand).toBeVisible()
  expect((await brand.boundingBox())!.x).toBeGreaterThanOrEqual(59)
  const box = page.getByRole('searchbox')
  await box.fill(door)
  await box.press('Enter')
  await expect(page.getByRole('heading', { name: 'Ovdje si na sigurnom.' })).toBeVisible()
  expect((await page.locator('.t-logo').boundingBox())!.x).toBeGreaterThanOrEqual(59)
  const exit = (await page.locator('.exit').boundingBox())!
  expect(exit.x + exit.width).toBeLessThanOrEqual(844 - 59)
  expect((await page.locator('h1').boundingBox())!.x).toBeGreaterThanOrEqual(59)
})
