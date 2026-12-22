import { expect, test, type Page } from '@playwright/test'

// The pizzeria cover's own working parts: the menu's "+", the choices on a dish, your own pizza, zones and allergens.
test.use({ serviceWorkers: 'block' })
const basket = (page: Page) => page.getByRole('link', { name: /^Korpa/ }) // the header's link; the phone's bottom bar is named otherwise
const add = (page: Page) => page.getByRole('button', { name: 'Dodaj u korpu', exact: true })

test('pizzeria: "+" on the menu fills the basket', async ({ page }) => {
  await page.goto('/jelo/')
  const plus = page.getByRole('button', { name: 'Dodaj: Margherita', exact: true })
  await plus.click()
  await plus.click()
  await expect(basket(page)).toHaveCount(1)
  await expect(basket(page)).toHaveAccessibleName('Korpa, 2')
  await basket(page).click()
  await expect(page.locator('.cv-lines li')).toHaveCount(1)
  await expect(page.locator('.cv-lines li')).toContainText('Mala, 26 cm')
  await expect(page.locator('.cv-total b')).toHaveText('18,00 KM')
})

test('pizzeria: size, dough and extras change the total and the basket line', async ({ page }) => {
  await page.goto('/jelo/margherita/')
  await expect(page.locator('.pz-dish .pz-rows')).not.toContainText('Pizza Mama') // it is only ever chosen, never suggested
  await page.getByRole('radio', { name: /Porodična/ }).check()
  await page.getByRole('radio', { name: /Rub punjen/ }).check()
  await page.getByRole('checkbox', { name: /šampinjoni/ }).check()
  await page.getByRole('button', { name: 'Više', exact: true }).click()
  await expect(page.locator('.pz-total b')).toHaveText('43,00 KM')
  await add(page).click()
  await basket(page).click()
  await expect(page.locator('.cv-lines li')).toContainText('Porodična, 42 cm · rub punjen travničkim sirom · + šampinjoni')
  await expect(page.locator('.cv-total b')).toHaveText('43,00 KM')
})

test('pizzeria: Pizza Mama still goes through the plain shop flow', async ({ page }) => {
  await page.goto('/jelo/pizza-mama/')
  await add(page).click() // exactly one such button: strict mode fails on a second
  await basket(page).click()
  await page.getByRole('button', { name: 'Naruči', exact: true }).click()
  await expect(page.getByText(/privremeno isključene/)).toBeVisible() // no saved contact: an ordinary closed shop
})

test('pizzeria: your own pizza draws the toppings and prices them', async ({ page }) => {
  await page.goto('/jelo/stranica/napravi-pizzu/')
  const plate = page.getByRole('img', { name: /^Pregled pizze/ })
  await expect(plate).toHaveAccessibleName('Pregled pizze: pelat, mozzarella, bez dodataka')
  await page.getByRole('radio', { name: /Porodična/ }).check()
  await page.getByRole('checkbox', { name: /^šampinjoni/ }).check()
  await page.getByLabel('Gdje ide: šampinjoni').selectOption('lijeva')
  await expect(plate).toHaveAccessibleName(/šampinjoni \(lijeva polovina\)/)
  await expect(page.locator('.pz-made b')).toHaveText('18,50 KM')
  await add(page).click()
  await basket(page).click()
  await expect(page.locator('.cv-lines li')).toContainText('+ šampinjoni (lijeva polovina)')
})

test('pizzeria: a chosen neighbourhood sets the fee and minimum, and pickup drops them', async ({ page }) => {
  await page.goto('/jelo/stranica/dostava-zone/')
  await page.getByRole('button', { name: /Irac i Miladije/ }).click()
  await page.goto('/jelo/')
  const facts = page.locator('.pz-facts')
  await expect(facts).toContainText('18,00 KM')
  await expect(facts).toContainText('3,00 KM')
  await page.getByRole('button', { name: 'Lično preuzimanje' }).click()
  await expect(facts).toContainText('Bez minimuma')
})

test('pizzeria: the allergen filter leaves out what contains the ticked allergen', async ({ page }) => {
  await page.goto('/jelo/stranica/alergeni/')
  await page.getByRole('checkbox', { name: 'bez: gluten' }).check()
  await expect(page.locator('.pz-list').getByRole('link', { name: 'Caprese' })).toBeVisible()
  await expect(page.locator('.pz-list').getByRole('link', { name: 'Margherita' })).toHaveCount(0)
})

test('pizzeria: no page scrolls sideways on a narrow phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto('/jelo/')
  await page.getByRole('button', { name: 'Dodaj: Margherita', exact: true }).click() // so the basket has something in it
  for (const at of ['/jelo/', '/jelo/margherita/', '/jelo/porodicni-kombo/', '/jelo/po-mjeri/', '/jelo/korpa/', '/jelo/kategorija/pica/', '/jelo/stranica/akcije/', '/jelo/stranica/dostava-zone/', '/jelo/stranica/alergeni/']) {
    await page.goto(at)
    await expect(page.locator('.cv-main')).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), at).toBe(true)
  }
})
