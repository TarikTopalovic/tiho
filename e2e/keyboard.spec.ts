import { expect, test, type Page } from '@playwright/test'
import { door } from './tenant.ts'

// Keyboard only: from the cover's search box through the door, the menu and a topic, back out, and Esc. Focus must always
// be visible, the order must follow the page, and Esc must leave the help. Chromium and Firefox only (touch projects have no keyboard).

// WebKit is left out on purpose: Safari's default is not to Tab onto buttons and links (Option+Tab does), so there is nothing
// of the app to test there. The app uses native buttons and links, so it follows whatever the browser is set to.
test.beforeEach(({ isMobile, browserName }) => test.skip(isMobile || browserName === 'webkit', 'keyboard in desktop Chromium and Firefox'))

/** The focused element, as the person sees it: its box, and whether a focus ring (outline or shadow, own or its label's) is drawn. */
const focused = (page: Page) => page.evaluate(() => {
  const el = document.activeElement as HTMLElement
  const ring = (e: Element) => { const s = getComputedStyle(e); return (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none' }
  const r = el.getBoundingClientRect()
  return {
    tag: el.tagName.toLowerCase(), text: (el.textContent || (el as HTMLInputElement).value || el.getAttribute('aria-label') || '').trim().slice(0, 40),
    ring: ring(el) || (!!el.closest('label') && ring(el.closest('label')!)), top: r.top + scrollY, inHelp: !!el.closest('.tiho'), inView: r.bottom > 0 && r.top < innerHeight,
  }
})
/** Presses Tab n times and returns what got focus each time, asserting a visible ring and that the page scrolled the stop into view. */
async function tabs(page: Page, n: number, key = 'Tab') {
  const seen = []
  for (let i = 0; i < n; i++) {
    await page.keyboard.press(key)
    const f = await focused(page)
    expect(f.ring, 'no focus ring on ' + f.tag + ' "' + f.text + '"').toBe(true)
    expect(f.inView, f.tag + ' "' + f.text + '" is focused but off screen').toBe(true)
    seen.push(f)
  }
  return seen
}
async function openByKeyboard(page: Page) {
  await page.goto('/recept/')
  let n = 0
  while (n++ < 30 && (await page.evaluate(() => document.activeElement?.getAttribute('type'))) !== 'search') await page.keyboard.press('Tab')
  expect(n, 'the cover search box is reachable by Tab').toBeLessThan(30)
  await page.keyboard.type(door)
  await page.keyboard.press('Enter')
  await expect(page.getByRole('heading', { name: 'Ovdje si na sigurnom.' })).toBeVisible()
}

test('the whole door and journey works with the keyboard alone', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await openByKeyboard(page)
  // the heading takes focus, so a screen reader starts there and Tab continues from it
  expect((await focused(page)).text).toBe('Ovdje si na sigurnom.')

  // Tab order on the first screen follows the page: the two answers, then the two shortcuts
  const home = await tabs(page, 4)
  expect(home.map((f) => f.text.slice(0, 7))).toEqual(['Da, tre', 'Ne, ne ', 'Svi bro', 'Dnevnik'])
  expect(home.map((f) => f.top)).toEqual([...home.map((f) => f.top)].sort((a, b) => a - b))
  // and the way out is a few Shift+Tab away: Exit is the last of the header's three controls
  await page.locator('h1').focus()
  expect((await tabs(page, 1, 'Shift+Tab'))[0].text).toBe('Izlaz')
  expect((await tabs(page, 1, 'Shift+Tab'))[0].tag).toBe('select')
  expect((await tabs(page, 1, 'Shift+Tab'))[0].text).toBe('Početna') // the help's home button: no name on her screen

  // Enter on "No" opens the menu; its rows are reached top to bottom, each with a ring
  await page.getByRole('button', { name: 'Ne, ne trenutno' }).focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('heading', { level: 1, name: 'Sve teme' })).toBeFocused()
  const rows = await page.locator('.t-main button.item').count()
  const menu = await tabs(page, rows)
  expect(menu.map((f) => f.top)).toEqual([...menu.map((f) => f.top)].sort((a, b) => a - b))
  expect(new Set(menu.map((f) => f.text)).size).toBe(rows)

  // a topic, a checkbox ticked with Space, and Back with Shift+Tab, Enter
  await page.locator('.t-main button.item', { hasText: 'Je li ovo nasilje?' }).focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('heading', { level: 1, name: 'Je li ovo nasilje?' })).toBeFocused()
  await tabs(page, 1)
  await page.keyboard.press('Space')
  await expect(page.getByText('Ovo što si označila je nasilje.')).toBeVisible()
  await page.locator('h1').focus()
  await page.keyboard.press('Shift+Tab')
  expect((await focused(page)).text).toBe('Nazad')
  await page.keyboard.press('Enter')
  await expect(page.getByRole('heading', { level: 1, name: 'Sve teme' })).toBeVisible()

  // Esc leaves the help, nothing of it stays focusable, and the cover can be tabbed again
  await page.keyboard.press('Escape')
  await expect(page.locator('.tiho')).toHaveCount(0)
  expect((await page.evaluate(() => !!document.activeElement?.closest('.tiho')))).toBe(false)
  await page.keyboard.press('Tab')
  expect((await focused(page)).inHelp).toBe(false)
  expect(errors).toEqual([])
})

test('Exit with the keyboard also works from the diary form', async ({ page }) => {
  await openByKeyboard(page)
  await page.getByRole('button', { name: 'Ne, ne trenutno' }).focus()
  await page.keyboard.press('Enter')
  await page.locator('.t-main button.item', { hasText: 'Dnevnik' }).focus()
  await page.keyboard.press('Enter')
  // PIN fields are reached in reading order: PIN, repeat PIN, create
  await page.getByLabel('PIN (najmanje 6 znakova)').focus()
  await page.keyboard.type('123456')
  await page.keyboard.press('Tab')
  await page.keyboard.type('123456')
  await page.keyboard.press('Tab')
  expect((await focused(page)).text).toBe('Napravi dnevnik')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('heading', { name: 'Ovdje si na sigurnom.' })).toHaveCount(0)
})
