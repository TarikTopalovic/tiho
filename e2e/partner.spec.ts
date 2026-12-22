import { expect, test, type Page } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { doorHash, ITER, newSalt } from '../scripts/door-hash.ts'
import { pastSignUp } from './help.ts'
import { door } from './tenant.ts'

// The partner site (partner/, built to dist-partner and served on the next hundred port, so on another origin than the
// cover): the Safe Door script in the demo portal, the evidence verifier, the recipe cards and the other pages.
const PORT = Number(process.env.E2E_PORT ?? 4273) // same default as playwright.config.ts
const COVER = `http://localhost:${PORT}/`
const PARTNER = `http://localhost:${PORT + 100}`
const help = 'Već imaš nalog?' // on the first page behind the door

const SALT = newSalt()
const portal = (o: { host?: string; salt?: string; iter?: number } = {}) => {
  const salt = o.salt ?? SALT, iter = o.iter ?? ITER
  return `${o.host ?? PARTNER}/demo-portal.html?help=${encodeURIComponent(COVER)}&salt=${salt}&iter=${iter}&hash=${doorHash(door, salt, iter)}`
}
const box = (page: Page) => page.getByRole('searchbox', { name: 'Traži vijesti' })
const overlay = (page: Page) => page.getByRole('dialog')
const inside = (page: Page) => page.frameLocator('iframe').getByRole('button', { name: help })
async function search(page: Page, q: string) {
  await box(page).fill(q)
  await box(page).press('Enter')
}

test.describe('Safe Door in a partner site', () => {
  test('the word opens the help in an overlay: search box emptied, no history, host sees nothing', async ({ page }) => {
    await page.goto(portal())
    const length = await page.evaluate(() => history.length)
    await search(page, ` ${door.toUpperCase()} `)
    await expect(overlay(page)).toBeVisible()
    await expect(inside(page)).toBeVisible()
    await expect(page.getByRole('button', { name: 'Izlaz' })).toBeVisible()
    await expect(box(page)).toHaveValue('')
    expect(await page.evaluate(() => history.length)).toBe(length)
    expect(page.url()).not.toContain(door)
    // the portal cannot look inside: the frame belongs to another origin
    expect(await page.evaluate(() => { try { return !!document.querySelector('iframe')!.contentDocument } catch { return false } })).toBe(false)
    expect(await page.evaluate(() => document.body.inert)).toBe(true) // the page behind is out of reach
    // inside the frame the word is gone from the address at once, and no entry was added there either
    const frame = page.frames().find((f) => f.url().startsWith(COVER))!
    expect(frame.url()).toBe(COVER) // the word is not in the frame's address
    expect(await frame.evaluate(() => history.length)).toBe(await page.evaluate(() => history.length))
    expect(await page.evaluate(() => document.title)).toBe('Dnevne vijesti')
  })

  test('the Izlaz button, Esc on the page and Esc or Exit inside the help each close it', async ({ page }) => {
    await page.goto(portal())
    const length = await page.evaluate(() => history.length)
    const closed = async () => {
      await expect(overlay(page)).toHaveCount(0)
      expect(await page.evaluate(() => document.body.inert)).toBe(false)
      expect(await page.evaluate(() => history.length)).toBe(length)
    }
    await search(page, door); await expect(inside(page)).toBeVisible()
    await page.getByRole('button', { name: 'Izlaz' }).click(); await closed()
    await search(page, door); await expect(inside(page)).toBeVisible()
    await page.locator('body').press('Escape'); await closed() // the page's own listener
    await search(page, door); await expect(inside(page)).toBeVisible()
    await page.frameLocator('iframe').getByRole('button', { name: /Izlaz/ }).click(); await closed() // the page's own cross
    await search(page, door); await expect(inside(page)).toBeVisible()
    await page.frameLocator('iframe').locator('.su-lead').click()
    await page.keyboard.press('Escape'); await closed() // the help's own Esc
  })

  test('other searches behave normally: the portal alone answers, nothing opens', async ({ page }) => {
    await page.goto(portal())
    const length = await page.evaluate(() => history.length)
    await search(page, 'jabuka')
    await expect(page.getByRole('heading', { level: 1, name: 'Rezultati za „jabuka”: 1' })).toBeVisible()
    await search(page, 'ne postoji')
    await expect(page.getByRole('heading', { level: 1, name: 'Rezultati za „ne postoji”: 0' })).toBeVisible()
    await page.getByRole('button', { name: 'Traži' }).click() // an empty search is the portal's business too
    await expect(overlay(page)).toHaveCount(0)
    expect(await page.evaluate(() => history.length)).toBe(length)
    await expect(page.locator('iframe')).toHaveCount(0)
  })

  test('the script refuses a weak setting (too few iterations, no salt) and the search is just a search', async ({ page }) => {
    const warnings: string[] = []
    page.on('console', (m) => { if (m.type() === 'warning') warnings.push(m.text()) })
    await page.goto(portal({ iter: 1000 }))
    await search(page, door)
    await expect(page.getByRole('heading', { level: 1, name: new RegExp(`^Rezultati za „${door}”`) })).toBeVisible()
    await expect(overlay(page)).toHaveCount(0)
    expect(warnings.join()).toContain('not running')
    await page.goto(portal().replace(/&salt=[^&]*/, '').replace(/&iter=[^&]*/, '&iter=200000') + '&salt=') // an empty salt
    await search(page, door)
    await expect(overlay(page)).toHaveCount(0)
  })

  test('a wrong word still does not open', async ({ page }) => {
    await page.goto(portal())
    await search(page, door + '2')
    await expect(overlay(page)).toHaveCount(0)
  })

  test('the cover opens the word from nobody: not from #door=, not on a page of its own', async ({ page }) => {
    await page.goto(`${COVER}#door=${door}`)
    await expect(page.getByRole('searchbox')).toBeVisible()
    await expect(page.getByRole('button', { name: help })).toHaveCount(0)
    await page.evaluate(() => postMessage({ door: 'x' }, '*')) // a message to itself is not a parent either
    await expect(page.getByRole('searchbox')).toBeVisible()
  })

  test('a site that is not on the partner list cannot open the help, even with the right word and the real script', async ({ page }) => {
    const other = PARTNER.replace('localhost', '127.0.0.1') // the same site on another origin, which is not on the list
    await page.goto(portal({ host: other }))
    await search(page, door)
    await expect(overlay(page)).toBeVisible() // the overlay itself is the script's, the cover decides
    const frame = page.frameLocator('iframe')
    await expect(frame.getByRole('searchbox')).toBeVisible({ timeout: 8000 }) // just the cover
    await page.waitForTimeout(500)
    await expect(inside(page)).toHaveCount(0)
    await expect(frame.getByRole('button', { name: help })).toHaveCount(0)
  })

  test('a listed site that is not the frame\'s parent cannot send the word: a stranger frame in between is ignored', async ({ page }) => {
    // the cover framed by the partner portal; a hostile script on that page posts its own word from the wrong source
    await page.goto(`${PARTNER}/demo-portal.html`)
    await page.evaluate((src) => { const f = document.createElement('iframe'); f.src = src; f.id = 'x'; document.body.append(f) }, COVER)
    const frame = page.frameLocator('#x')
    await expect(frame.getByRole('searchbox')).toBeVisible({ timeout: 8000 }) // nobody answered the hello: the cover appears
    await expect(frame.getByRole('button', { name: help })).toHaveCount(0)
  })
})

test.describe('the evidence file and its verifier', () => {
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64')

  async function exportBundle(page: Page) {
    page.on('dialog', (d) => d.accept())
    await page.goto('/')
    await page.getByRole('searchbox').fill(door)
    await page.getByRole('searchbox').press('Enter')
    await pastSignUp(page)
    await page.getByRole('button', { name: 'Ne, ne trenutno' }).click()
    await page.getByRole('button', { name: /^Dnevnik/ }).first().click()
    await page.getByLabel('PIN (najmanje 6 znakova)').fill('123456')
    await page.getByLabel('Ponovi PIN').fill('123456')
    await page.getByRole('button', { name: 'Napravi dnevnik' }).click()
    await page.getByRole('button', { name: 'Novi zapis' }).click()
    await page.getByLabel('Šta se desilo').fill('Vikao je i razbio čašu.')
    await page.locator('input[type=file][accept="image/*"][capture=environment]').setInputFiles({ name: 'p.png', mimeType: 'image/png', buffer: png })
    await page.getByRole('button', { name: 'Spremi' }).click()
    await expect(page.locator('img.photo')).toHaveCount(1)
    await page.getByRole('button', { name: 'Izjava za policiju ili pravnicu' }).click()
    // the warning comes first, and cancelling exports nothing
    await page.getByRole('button', { name: 'Izvezi dokaze (za sud)' }).click()
    await expect(page.getByRole('alert').filter({ hasText: 'NIJE šifriran' })).toBeVisible()
    await page.getByRole('button', { name: 'Odustani' }).click()
    await expect(page.getByRole('alert')).toHaveCount(0)
    await page.getByRole('button', { name: 'Izvezi dokaze (za sud)' }).click()
    const [dl] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Razumijem, izvezi nešifriran fajl' }).click()])
    expect(dl.suggestedFilename()).toMatch(/^kuhinja-\d{4}-\d{2}-\d{2}\.json$/)
    await expect(page.getByRole('status').filter({ hasText: /([0-9a-f]{4} ){7}[0-9a-f]{4}/ })).toBeVisible()
    return (await dl.path())!
  }

  test('an exported file verifies; one changed byte or word makes it fail', async ({ page, browser }) => {
    const file = await exportBundle(page)
    const text = readFileSync(file, 'utf8')
    expect(text).toContain('Vikao je i razbio čašu.') // plain, as the warning says
    const v = await (await browser.newContext()).newPage()
    await v.goto(`${PARTNER}/verify.html`)
    const drop = v.locator('#fajl')
    await drop.setInputFiles(file)
    await expect(v.getByText('Sve je u redu')).toBeVisible()
    await expect(v.getByText('Zapis 1: prošao')).toBeVisible()
    await expect(v.getByText(/Slika p\.png: otisak se slaže/)).toBeVisible()

    const b = JSON.parse(text)
    b.entries[0].text = 'Nije me udario.'
    await drop.setInputFiles({ name: 'x.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(b)) })
    await expect(v.getByText('Zapis 1: pao')).toBeVisible()
    await expect(v.getByText('Tekst zapisa se razlikuje')).toBeVisible()

    const c = JSON.parse(text)
    const id = Object.keys(c.media)[0]
    const bytes = Buffer.from(c.media[id], 'base64'); bytes[bytes.length - 1] ^= 1
    c.media[id] = bytes.toString('base64')
    await drop.setInputFiles({ name: 'y.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(c)) })
    await expect(v.getByText('Slika ili snimak je promijenjen')).toBeVisible()

    await drop.setInputFiles({ name: 'z.json', mimeType: 'application/json', buffer: Buffer.from('not json') })
    await expect(v.getByText(/Ovo nije fajl s dokazima/)).toBeVisible()
  })

  test('the verifier page cannot send anything anywhere', async ({ page }) => {
    await page.goto(`${PARTNER}/verify.html`)
    const sent = await page.evaluate(() => fetch(location.href).then(() => true, () => false))
    expect(sent).toBe(false) // connect-src 'none'
  })
})

test.describe('the partner pages', () => {
  const pages: [string, string][] = [['index.html', 'Tiho: pomoć koja izgleda kao obična stranica'], ['kit/pharmacy.html', 'Apoteke: kako pomoći, a da nikoga ne ugrozite'],
    ['kit/telecom.html', 'Prijedlog za BH Telecom, m:tel i HT Eronet'], ['kit/cards.html', 'Kartice s receptom'], ['verify.html', 'Provjera fajla s dokazima']]
  for (const [path, h1] of pages) {
    test(`${path} loads, has its heading and nothing overflows sideways`, async ({ page }) => {
      const errors: string[] = []
      page.on('pageerror', (e) => errors.push(e.message))
      await page.goto(`${PARTNER}/${path}`)
      await expect(page.getByRole('heading', { level: 1, name: h1 })).toBeVisible()
      await page.waitForLoadState('load')
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true) // a pixel of rounding is no overflow
      expect(errors).toEqual([])
    })
  }

  test('the recipe cards: eight per sheet, the word is an ingredient, the QR points at the cover', async ({ page }) => {
    await page.goto(`${PARTNER}/kit/cards.html`)
    await page.getByLabel('Adresa sajta (bez https://)').fill('https://Moja-Kuhinja.ba/recepti?x=1')
    await page.getByLabel('Tajna riječ (kako se upisuje u pretragu)').fill('lipa')
    const cards = page.locator('.rcard')
    await expect(cards).toHaveCount(8)
    await expect(cards.first()).toContainText('1 kašika suhog cvijeta: lipa')
    await expect(cards.first()).toContainText('moja-kuhinja.ba · traži: lipa')
    await expect(cards.first().locator('svg.qr')).toHaveAttribute('aria-label', 'QR kod: https://moja-kuhinja.ba/')
    expect(await cards.first().locator('svg.qr path').getAttribute('d')).toMatch(/^M/)
    // a word with markup stays text
    await page.getByLabel('Tajna riječ (kako se upisuje u pretragu)').fill('<img src=x onerror=alert(1)>')
    await expect(cards.first().locator('img')).toHaveCount(0)
    expect(await page.locator('.cards').evaluate((e) => getComputedStyle(e).gridTemplateColumns.split(' ').length)).toBe(2)
  })

  test('the pharmacy kit has the protocol with the numbers, and a poster', async ({ page }) => {
    await page.goto(`${PARTNER}/kit/pharmacy.html`)
    for (const n of ['1265', '1264', '122']) await expect(page.locator('#protokol')).toContainText(n)
    await expect(page.locator('#plakat')).toContainText('kamilicu na recept') // the poster names nothing anyone could search for
  })
})
