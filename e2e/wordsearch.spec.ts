import { expect, test, type Page } from '@playwright/test'

// The word search cover's own parts: dragging, hints, the maker, the statistics. Solving by tapping is in covers.spec.ts.
type Cell = [number, number]
async function where(page: Page, word: string): Promise<Cell[]> {
  const grid = await page.locator('.cv-cell').allInnerTexts(), n = Math.sqrt(grid.length), w = [...word]
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]])
    if (w.every((ch, k) => { const y = r + dr * k, x = c + dc * k; return y >= 0 && x >= 0 && y < n && x < n && grid[y * n + x] === ch }))
      return [[r, c], [r + dr * (w.length - 1), c + dc * (w.length - 1)]]
  throw new Error(word + ' is not in the grid')
}
const at = async (page: Page, [r, c]: Cell) => { const b = (await page.locator(`[data-rc="${r},${c}"]`).boundingBox())!; return [b.x + b.width / 2, b.y + b.height / 2] as const }

test('dragging from the first letter to the last marks a word', async ({ page }) => {
  await page.goto('/osmosmjerka/voce-1/')
  await page.locator('.cv-grid-words').scrollIntoViewIfNeeded()
  const word = (await page.locator('.cv-words li').first().innerText()).trim()
  const [from, to] = await where(page, word)
  await page.mouse.move(...(await at(page, from)))
  await page.mouse.down()
  await page.mouse.move(...(await at(page, to)), { steps: 5 })
  await page.mouse.up()
  await expect(page.locator('.cv-words li.done')).toHaveCount(1)
  await expect(page.locator('.cv-cell.found')).toHaveCount([...word].length)
})

test('the hint marks a first letter, and a finished puzzle is remembered', async ({ page }) => {
  await page.goto('/osmosmjerka/voce-1/')
  await page.getByRole('button', { name: 'Pomoć' }).click()
  await expect(page.locator('.cv-cell.hint')).toHaveCount(1)
  for (const word of await page.locator('.cv-words li').allInnerTexts()) {
    const [from, to] = await where(page, word.trim())
    await page.locator(`[data-rc="${from[0]},${from[1]}"]`).click()
    await page.locator(`[data-rc="${to[0]},${to[1]}"]`).click()
  }
  await expect(page.getByText('Bravo!')).toBeVisible()
  await page.goto('/osmosmjerka/stranica/statistika/')
  await expect(page.getByRole('row', { name: /Voće 1/ })).toBeVisible()
})

test('make your own: typed words become a grid, and nothing goes to the address', async ({ page }) => {
  await page.goto('/osmosmjerka/stranica/napravi/')
  await page.getByLabel('Riječi (od 3 do 12').fill('leptir pčela mrav bubamara')
  await page.getByRole('button', { name: 'Složi mrežu' }).click()
  await expect(page.locator('.cv-words li')).toHaveCount(4)
  expect(await page.locator('.cv-cell').count()).toBeGreaterThanOrEqual(100)
  expect(page.url()).toMatch(/\/napravi\/$/)
  await page.getByLabel('Riječi (od 3 do 12').fill('a b')
  await page.getByRole('button', { name: 'Složi mrežu' }).click()
  await expect(page.getByText('Upiši bar tri riječi')).toBeVisible()
})
