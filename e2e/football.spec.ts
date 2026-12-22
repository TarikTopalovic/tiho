import { expect, test } from '@playwright/test'

// The football blog as a news portal: menu, score strip, poll, comments (kept on the device), tables.
test('football home: menu, score strip and the widgets', async ({ page }) => {
  await page.goto('/clanak/')
  await expect(page.locator('nav.cv-nav a')).toHaveText(['Najnovije', 'Premijer liga', 'Reprezentacija', 'Evropa', 'Priče', 'Tabele'])
  await expect(page.locator('.fb-score a')).toHaveCount(6)
  for (const h of ['Najčitanije', 'Anketa', 'Aktuelno', 'Najnovije'])
    await expect(page.getByRole('heading', { level: 2, name: h, exact: true }).first()).toBeVisible()
  await page.locator('.fb-score a').first().click()
  await expect(page.getByRole('heading', { level: 1, name: 'Rezultati i raspored' })).toBeVisible()
})

test('football home: the poll vote stays on the device', async ({ page }) => {
  await page.goto('/clanak/')
  await page.getByRole('button', { name: 'Preko televizije' }).click()
  await expect(page.getByText('Preko televizije (vaš glas)')).toBeVisible()
  await page.reload()
  await expect(page.getByText('Preko televizije (vaš glas)')).toBeVisible()
  await page.getByRole('button', { name: 'Glasaj ponovo' }).click()
  await expect(page.getByRole('button', { name: 'Na stadionu' })).toBeVisible()
})

test('football article: parts of the page, reading aloud, own comment and like stay on the device', async ({ page }) => {
  await page.goto('/clanak/jesen-2026/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.locator('img.cv-item-img')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Poslušaj članak' })).toBeVisible()
  await expect(page.locator('.fb-rel').first()).toBeVisible() // a "Povezano" box between the paragraphs
  await expect(page.getByRole('heading', { name: /Više iz rubrike/ })).toBeVisible()

  const comments = page.getByRole('heading', { name: /^Komentari \(\d+\)$/ })
  const before = Number((await comments.innerText()).match(/\d+/)![0])
  await page.getByLabel('Vaš komentar').fill('  ')
  await page.getByRole('button', { name: 'Objavi komentar' }).click()
  await expect(page.getByText('Napišite bar nekoliko riječi.')).toBeVisible() // an empty comment is refused
  await page.getByLabel('Ime (nije obavezno)').fill('Probni čitalac')
  await page.getByLabel('Vaš komentar').fill('Hvala na pregledu jeseni.')
  await page.getByRole('button', { name: 'Objavi komentar' }).click()
  await expect(page.getByText('Hvala na pregledu jeseni.')).toBeVisible()
  await expect(comments).toHaveText(`Komentari (${before + 1})`)

  const like = page.getByRole('button', { name: /^Sviđa mi se/ }).first()
  await like.click()
  await expect(like).toHaveAttribute('aria-pressed', 'true')

  await page.reload()
  await expect(page.getByText('Hvala na pregledu jeseni.')).toBeVisible()
  await expect(page.getByRole('button', { name: /^Sviđa mi se/ }).first()).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: 'Obriši' }).click()
  await expect(page.getByText('Hvala na pregledu jeseni.')).toHaveCount(0)
})

test('football pages: tables carry the date, results and squad are real pages', async ({ page }) => {
  await page.goto('/clanak/stranica/tabele/')
  await expect(page.getByRole('heading', { level: 1, name: 'Tabele' })).toBeVisible()
  await expect(page.getByText(/Stanje \d+\. \d+\. 2026\./).first()).toBeVisible()
  expect(await page.locator('table.fb-tab').first().locator('tbody tr').count()).toBe(10) // ten clubs in the league
  await page.goto('/clanak/stranica/rezultati/')
  await expect(page.getByRole('heading', { level: 1, name: 'Rezultati i raspored' })).toBeVisible()
  await page.goto('/clanak/stranica/reprezentacija/')
  await expect(page.getByRole('heading', { level: 1, name: 'Spisak reprezentacije' })).toBeVisible()
  await expect(page.getByText('Sead Kolašinac').first()).toBeVisible()
  await page.getByRole('link', { name: 'Najnovije', exact: true }).first().click()
  await expect(page.getByRole('heading', { level: 1, name: 'Najnovije' })).toBeVisible()
})

test('football: a rubrika lists its articles, every article has a photo or an icon card', async ({ page }) => {
  await page.goto('/clanak/kategorija/reprezentacija/')
  await expect(page.getByRole('heading', { level: 1, name: 'Reprezentacija' })).toBeVisible()
  await expect(page.locator('.fb-tiles a.cv-card').first()).toBeVisible()
  await page.goto('/clanak/kako-igra-liga/')
  await expect(page.locator('.cv-item-art svg')).toBeVisible()
})

test('football: no sideways scroll on a small phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  for (const u of ['/clanak/', '/clanak/jesen-2026/', '/clanak/stranica/tabele/', '/clanak/stranica/reprezentacija/']) {
    await page.goto(u)
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.documentElement.scrollWidth), u).toBeLessThanOrEqual(320)
  }
})
