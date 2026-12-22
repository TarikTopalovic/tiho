import { expect, test, type Page } from '@playwright/test'
import { pastSignUp } from './help.ts'
import { door } from './tenant.ts'

// The four machine-translated languages, on the production build: the right direction, the machine-translation note,
// and nothing wider than the screen on the screens that carry the longest lines (Latin names inside right-to-left text).
const langs = [
  { id: 'ar', rtl: true, label: 'العربية' },
  { id: 'fa', rtl: true, label: 'دری / فارسی' },
  { id: 'ur', rtl: true, label: 'اردو' },
  { id: 'rom', rtl: false, label: 'Romani' },
]
const noSideScroll = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)

for (const l of langs) {
  test(`${l.id}: direction, the machine note and no sideways scroll`, async ({ page }) => {
    await page.goto('/')
    const box = page.getByRole('searchbox')
    await box.fill(door)
    await box.press('Enter')
    await page.locator('.su-lang select').selectOption(l.id) // the sign-up page first, then the help in the same language
    await expect(page.locator('.su-card')).toHaveAttribute('dir', l.rtl ? 'rtl' : 'ltr')
    expect(await noSideScroll(page)).toBe(true)
    await page.locator('.su-lang select').selectOption('bs')
    await pastSignUp(page)
    await page.locator('.t-lang select').selectOption(l.id)
    const root = page.locator('.tiho')
    await expect(root).toHaveAttribute('dir', l.rtl ? 'rtl' : 'ltr')
    await expect(root).toHaveAttribute('lang', l.id)
    await expect(root).not.toContainText(/\bTiho\b/)
    await expect(page.locator('.note')).toContainText('1265')
    expect(await noSideScroll(page)).toBe(true)
    await page.locator('.choice .answer').nth(1).click() // "no, not right now": the menu
    expect(await noSideScroll(page)).toBe(true)
    await page.locator('.items .item').nth(8).click() // the rights screen, with its laws and numbers
    await expect(page.locator('.line-num').first()).toBeVisible()
    expect(await noSideScroll(page)).toBe(true)
  })
}
