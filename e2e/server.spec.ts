import { expect, test, type BrowserContext, type Page } from '@playwright/test'
import { readFileSync } from 'node:fs'

// The server features end to end: the real server (SMS to the console, a fake time-stamp authority and a fake Anthropic API
// behind it) and the production build whose help talks to it. See playwright.config.ts.
const { door } = JSON.parse(readFileSync('tenants/tiho.json', 'utf8')) as { door: string }
const SERVER = 'http://localhost:8887'
const PASSWORD = 'e2e-only-password-1'
const num = () => '+38761' + String(Math.floor(Math.random() * 1e7)).padStart(7, '0') // a number of its own per test: runs share one server
const startsWith = (s: string) => new RegExp('^' + s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))

async function openHelp(page: Page) {
  await page.goto('/')
  const box = page.getByRole('searchbox')
  await box.fill(door)
  await box.press('Enter')
  await expect(page.getByRole('heading', { name: 'Ovdje si na sigurnom.' })).toBeVisible()
}
const menu = async (page: Page) => { await openHelp(page); await page.getByRole('button', { name: 'Ne, ne trenutno' }).click() }
const topic = (page: Page, name: string) => page.getByRole('button', { name: startsWith(name) }).first().click()
/** A cover by its address, as a fresh visit: a hash-only change would keep the cover that is already showing. */
const visit = async (page: Page, hash: string) => { await page.goto(hash); await page.reload() }
const lastSms = async (page: Page, to: string) => (await (await page.request.get(`${SERVER}/api/test/last-sms?to=${encodeURIComponent(to)}`)).json()) as { line: string; text: string }

async function setupSos(page: Page, to: string) {
  await menu(page)
  await topic(page, 'Tihi SOS i provjera')
  await page.getByLabel('Ime osobe (samo za tebe)').fill('Sestra')
  await page.getByLabel('Broj telefona').fill(to)
  await page.getByRole('textbox', { name: /^Poruka/ }).fill('Trebam pomoć, dođi.')
  await page.getByRole('button', { name: 'Sačuvaj' }).click()
  await expect(page.getByText('Sačuvano na ovom uređaju.')).toBeVisible()
}

test.describe('silent SOS', () => {
  test.use({ permissions: ['geolocation'], geolocation: { latitude: 43.8563, longitude: 18.4131, accuracy: 20 } })

  test('the contact is set up and a test message is sent', async ({ page }) => {
    const to = num()
    await setupSos(page, to)
    await page.getByRole('button', { name: 'Pošalji probnu poruku' }).click()
    await expect(page.getByText('Probna poruka je poslana.')).toBeVisible()
    await expect.poll(async () => (await lastSms(page, to)).text).toBe('Trebam pomoć, dođi.') // a test carries no location
    expect((await lastSms(page, to)).line).toBe(`sms to ${to.slice(0, 5)}…${to.slice(-2)}`)
  })

  test('a bad number is refused before anything is saved', async ({ page }) => {
    await menu(page)
    await topic(page, 'Tihi SOS i provjera')
    await page.getByLabel('Broj telefona').fill('061 234 567')
    await page.getByRole('button', { name: 'Sačuvaj' }).click()
    await expect(page.getByText(/Upiši broj s pozivnim brojem/)).toBeVisible()
    await expect(page.getByRole('button', { name: 'Pošalji probnu poruku' })).toBeDisabled()
  })

  test('ordering Pizza Mama on the pizzeria sends the message, with the location, without opening the help', async ({ page }) => {
    const to = num()
    await setupSos(page, to)
    await page.getByRole('button', { name: /Izlaz/ }).click()
    await visit(page, '/jelo/pizza-mama/') // a full page load: the cover, as an outsider would see it
    await page.getByRole('button', { name: 'Dodaj u korpu' }).click()
    await page.getByRole('link', { name: /^Korpa/ }).click()
    await page.getByRole('button', { name: 'Naruči', exact: true }).click()
    await expect(page.getByText('Narudžba je primljena. Dostava za 30-45 min.')).toBeVisible()
    await expect.poll(async () => (await lastSms(page, to)).text).toBe('Trebam pomoć, dođi.\nhttps://maps.google.com/?q=43.8563,18.4131 ±20 m')
    await expect(page.getByRole('heading', { name: 'Ovdje si na sigurnom.' })).toHaveCount(0)
  })

  test('the boutique voucher and the tea recipe send it too', async ({ page }) => {
    const to = num()
    await setupSos(page, to)
    await page.getByRole('button', { name: /Izlaz/ }).click()
    await visit(page, '/proizvod/poklon-bon/')
    await page.getByRole('button', { name: 'Dodaj u korpu', exact: true }).click() // the page's own button; the products under it have their names in theirs
    await page.getByRole('link', { name: /^Korpa/ }).click()
    await page.getByRole('button', { name: 'Naruči', exact: true }).click()
    await expect(page.getByText('Narudžba je primljena.')).toBeVisible()
    await expect.poll(async () => (await lastSms(page, to)).text).toContain('Trebam pomoć, dođi.')

    await visit(page, '/recept/caj-od-kamilice/')
    await expect(page.getByRole('heading', { name: 'Čaj od kamilice' })).toBeVisible()
    await page.getByRole('button', { name: 'Pošalji recept prijateljici' }).click()
    await expect(page.getByText('Recept je poslan.')).toBeVisible()
  })

  test('without a saved contact an order is an ordinary closed shop, and the share button just fails', async ({ page }) => {
    await visit(page, '/jelo/pizza-mama/')
    await page.getByRole('button', { name: 'Dodaj u korpu' }).click()
    await page.getByRole('link', { name: /^Korpa/ }).click()
    await page.getByRole('button', { name: 'Naruči', exact: true }).click()
    await expect(page.getByText(/privremeno isključene/)).toBeVisible()
    await visit(page, '/recept/caj-od-kamilice/')
    await page.getByRole('button', { name: 'Pošalji recept prijateljici' }).click()
    await expect(page.getByText('Slanje nije uspjelo.')).toBeVisible()
  })

  test('another pizza does not send anything', async ({ page }) => {
    const to = num()
    await setupSos(page, to)
    await page.getByRole('button', { name: /Izlaz/ }).click()
    await visit(page, '/jelo/margherita/')
    await page.getByRole('button', { name: 'Dodaj u korpu' }).click()
    await page.getByRole('link', { name: /^Korpa/ }).click()
    await page.getByRole('button', { name: 'Naruči', exact: true }).click()
    await expect(page.getByText(/privremeno isključene/)).toBeVisible()
    expect((await lastSms(page, to)).text).toBe('')
  })

  test('the check-in is started and then cancelled with OK', async ({ page }) => {
    const to = num()
    await setupSos(page, to)
    await page.getByRole('button', { name: 'Pokreni provjeru' }).click()
    await expect(page.getByText(/Provjera je pokrenuta/)).toBeVisible()
    await page.getByRole('button', { name: 'Sve je u redu, otkaži' }).click()
    await expect(page.getByText('Otkazano. Ništa nije poslano.')).toBeVisible()
    expect((await lastSms(page, to)).text).toBe('')
  })
})

test('the check-in survives leaving the help: coming back shows it running', async ({ page }) => {
  await setupSos(page, num())
  await page.getByRole('button', { name: 'Pokreni provjeru' }).click()
  await expect(page.getByText(/Provjera je pokrenuta/)).toBeVisible()
  await page.getByRole('button', { name: /Izlaz/ }).click()
  await menu(page)
  await topic(page, 'Tihi SOS i provjera')
  await expect(page.getByText(/Provjera je pokrenuta/)).toBeVisible()
  await page.getByRole('button', { name: 'Sve je u redu, otkaži' }).click() // leave nothing running
})

// ---- the admin pages ----
async function adminLogin(page: Page, email: string, password = PASSWORD) {
  await page.goto(`${SERVER}/admin/`)
  await page.getByLabel('E-mail').fill(email)
  await page.getByLabel('Password').fill(password)
  await page.getByRole('button', { name: 'Sign in' }).click()
}

test('admin: a wrong password is refused, a right one signs in, and sign-out works', async ({ page }) => {
  await adminLogin(page, 'ngo@e2e.test', 'not the password')
  await expect(page.getByText('Wrong e-mail or password.')).toBeVisible()
  await adminLogin(page, 'ngo@e2e.test')
  await expect(page.getByRole('button', { name: 'Numbers' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Audit log' })).toHaveCount(0) // admins only
  await page.getByRole('button', { name: 'Sign out' }).click()
  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible()
})

test('admin: a line added in /admin shows in the help\'s contacts, is edited, marked checked, and deleted', async ({ page, context }) => {
  const n = String(Math.floor(Math.random() * 1e6)).padStart(6, '0')
  const phone = `033 ${n.slice(0, 3)} ${n.slice(3)}`
  const name = `Probna linija ${n}`
  await adminLogin(page, 'ngo@e2e.test')
  await page.getByRole('button', { name: 'Add a number' }).click()
  await page.getByLabel('Number', { exact: true }).fill(phone)
  await page.getByLabel('Name (Bosnian)').fill(name)
  await page.getByLabel('Checked on').fill('2020-01-01')
  await page.getByRole('button', { name: 'Save', exact: true }).click()
  const row = page.getByRole('row', { name: new RegExp(name) })
  await expect(row).toBeVisible()
  await expect(row.getByRole('cell', { name: '2020-01-01' })).toHaveClass('old') // overdue for a re-check

  const help = await context.newPage()
  await menu(help)
  await topic(help, 'Svi brojevi')
  await expect(help.getByText(name)).toBeVisible()
  await expect(help.locator(`a[href="tel:${phone.replace(/ /g, '')}"]`)).toBeVisible()
  await expect(help.locator('a[href="tel:122"]').first()).toBeVisible() // the bundled numbers are still there
  await help.close()

  await row.getByRole('button', { name: 'Checked today' }).click()
  await expect(row.getByRole('cell', { name: new Date().toISOString().slice(0, 10) })).toBeVisible()
  await row.getByRole('button', { name: 'Edit' }).click()
  await page.getByLabel('Name (Bosnian)').fill(name + ' B')
  await page.getByRole('button', { name: 'Save', exact: true }).click()
  await expect(page.getByRole('row', { name: new RegExp(name + ' B') })).toBeVisible()
  page.on('dialog', (d) => d.accept())
  await page.getByRole('row', { name: new RegExp(name + ' B') }).getByRole('button', { name: 'Delete' }).click()
  await expect(page.getByText(name)).toHaveCount(0)
})

test('admin: only an admin sees the audit log', async ({ page }) => {
  await adminLogin(page, 'admin@e2e.test')
  await page.getByRole('button', { name: 'Audit log' }).click()
  await expect(page.getByRole('cell', { name: 'login' }).first()).toBeVisible()
})

// ---- chat: two browsers. The counselor takes the newest waiting chat, so this runs in one project only. ----
test('a person and a counselor talk end to end, and the server never holds the words', async ({ browser, browserName }, info) => {
  test.skip(info.project.name !== 'chromium', 'one project: the counselor picks the newest waiting chat')
  void browserName
  const person: BrowserContext = await browser.newContext(), counselor: BrowserContext = await browser.newContext()
  const p = await person.newPage(), c = await counselor.newPage()
  await menu(p)
  await topic(p, 'Razgovor sa savjetnicom')
  await p.getByRole('button', { name: 'Započni razgovor' }).click()
  await expect(p.getByText('Čekamo savjetnicu.')).toBeVisible()

  await adminLogin(c, 'ngo@e2e.test')
  await c.getByRole('button', { name: 'Chats' }).click()
  await c.getByRole('button', { name: 'Take this chat' }).last().click()
  await expect(c.getByText(/Safety code:/)).toBeVisible()
  await expect(p.getByText(/Sigurnosni kod/)).toBeVisible({ timeout: 15_000 })
  const code = (await p.locator('code').first().textContent())!.trim()
  expect(code).toMatch(/^\d{5}( \d{5}){4}$/)
  await expect(c.locator('code').first()).toHaveText(code) // both sides show the same code

  await p.getByLabel('Napiši poruku').fill('Trebam razgovor, tajna-riječ-123')
  await p.getByRole('button', { name: 'Pošalji', exact: true }).click()
  await expect(c.getByText('Trebam razgovor, tajna-riječ-123')).toBeVisible({ timeout: 15_000 })
  await c.getByLabel('Message').fill('Tu sam, čujem te.')
  await c.getByRole('button', { name: 'Send' }).click()
  await expect(p.getByText('Tu sam, čujem te.')).toBeVisible({ timeout: 15_000 })

  // The server holds only ciphertext: nothing it returns contains the words.
  const ids = await c.evaluate(async () => (await (await fetch('/api/admin/chats')).json()).mine.map((m: { id: string }) => m.id))
  const raw = await c.evaluate(async (id) => await (await fetch(`/api/admin/chats/${id}/messages`)).text(), ids.at(-1))
  expect(raw).not.toContain('tajna')
  expect(raw).not.toContain('čujem')

  // Leaving the help shows nothing; coming back resumes the same conversation from the device settings.
  await p.getByRole('button', { name: /Izlaz/ }).click()
  await menu(p)
  await topic(p, 'Razgovor sa savjetnicom')
  await expect(p.getByText('Tu sam, čujem te.')).toBeVisible({ timeout: 15_000 })
  await expect(p.getByText('Trebam razgovor, tajna-riječ-123')).toBeVisible()

  p.on('dialog', (d) => d.accept())
  await p.getByRole('button', { name: 'Obriši razgovor' }).click()
  await expect(p.getByRole('button', { name: 'Započni razgovor' })).toBeVisible()
  await person.close(); await counselor.close()
})

// ---- diary: time-stamp and cloud backup ----
async function newDiary(page: Page, pin: string) {
  page.on('dialog', (d) => d.accept())
  await menu(page)
  await topic(page, 'Dnevnik')
  await page.getByLabel('PIN (najmanje 6 znakova)').fill(pin)
  await page.getByLabel('Ponovi PIN').fill(pin)
  await page.getByRole('button', { name: 'Napravi dnevnik' }).click()
  await expect(page.getByRole('heading', { name: startsWith('Dnevnik ·') })).toBeVisible()
}
async function addEntry(page: Page, text: string) {
  await page.getByRole('button', { name: 'Novi zapis' }).click()
  await page.getByLabel('Šta se desilo').fill(text)
  await page.getByRole('button', { name: 'Spremi' }).click()
  await expect(page.getByText(text)).toBeVisible()
}

test('a new diary entry gets a time-stamp, shown in the list and in the statement', async ({ page }) => {
  await newDiary(page, '123456')
  await addEntry(page, 'Zapis za žig.')
  await expect(page.getByText(/Vremenski žig: FreeTSA, /)).toBeVisible()
  await page.getByRole('button', { name: startsWith('Izjava') }).click()
  await expect(page.getByText(/Vremenski žig: FreeTSA, /)).toBeVisible()
  await expect(page.locator('code').first()).toHaveText(/^[0-9a-f]{64}$/) // the stamped hash, for anyone who wants to verify it
})

test('cloud backup: three shares, and any two bring the diary back on a clean device', async ({ page, browser }) => {
  await newDiary(page, '123456')
  await addEntry(page, 'Zapis koji mora preživjeti.')
  await page.getByRole('button', { name: startsWith('Sigurnost dnevnika') }).click()
  await page.getByRole('button', { name: 'Napravi kopiju i dijelove' }).click()
  await expect(page.locator('code[data-share]')).toHaveCount(3)
  const shares = await page.locator('code[data-share]').allTextContents()
  expect(shares).toHaveLength(3)
  for (const s of shares) expect(s).toMatch(/^K1-[A-Za-z0-9_-]{22}-[123]-[A-Z2-7]+$/)

  const clean = await browser.newContext()
  const q = await clean.newPage()
  q.on('dialog', (d) => d.accept())
  await menu(q)
  await topic(q, 'Dnevnik')
  await q.getByText('Vrati iz kopije na serveru').click()
  await q.getByLabel('Dva dijela').fill(shares[0])
  await q.getByRole('button', { name: 'Vrati dnevnik' }).click()
  await expect(q.getByText('Dijelovi nisu ispravni ili ne pripadaju istoj kopiji.')).toBeVisible() // one share is not enough
  await q.getByLabel('Dva dijela').fill(`${shares[2]}\n${shares[0]}`)
  await q.getByRole('button', { name: 'Vrati dnevnik' }).click()
  await expect(q.getByText('Dnevnik je vraćen. Otključaj ga svojim PIN-om.')).toBeVisible()
  await q.getByLabel('PIN', { exact: true }).fill('123456')
  await q.getByRole('button', { name: 'Otključaj' }).click()
  await expect(q.getByText('Zapis koji mora preživjeti.')).toBeVisible()
  await clean.close()
})

// ---- the AI helper: one project, because it switches the server's key ----
test('opening the help sends no request to the server', async ({ page }) => {
  const calls: string[] = []
  page.on('request', (r) => { if (r.url().startsWith(SERVER)) calls.push(r.url()) })
  await menu(page) // the door, the help's home, the menu
  expect(calls).toEqual([]) // only a screen the person opens may talk to the server
})

test('Pitaj says when it cannot answer (503), and answers once the server has a key', async ({ page }, info) => {
  test.skip(info.project.name !== 'chromium', 'one project: it switches the key on the shared server')
  await page.request.post(`${SERVER}/api/test/ask-key`, { data: { on: false } })
  expect((await page.request.post(`${SERVER}/api/ask`, { data: { q: 'zdravo', lang: 'bs' } })).status()).toBe(503)
  await menu(page)
  await topic(page, 'Pitaj')
  await page.getByRole('button', { name: 'Šta je zaštitna mjera?' }).click()
  await page.getByRole('button', { name: 'Pitaj', exact: true }).click()
  await expect(page.getByRole('alert')).toBeVisible()
  await page.getByRole('button', { name: /Izlaz/ }).click()

  await page.request.post(`${SERVER}/api/test/ask-key`, { data: { on: true } })
  await menu(page)
  await topic(page, 'Pitaj')
  await page.getByRole('button', { name: 'Šta je zaštitna mjera?' }).click()
  await page.getByRole('button', { name: 'Pitaj', exact: true }).click()
  await expect(page.getByText('Odgovor na: Šta je zaštitna mjera?')).toBeVisible()
  await expect(page.getByText(/Ovo nije pravni savjet/)).toBeVisible()
  await page.request.post(`${SERVER}/api/test/ask-key`, { data: { on: false } })
})

test('the server screens do not add anything to the browser history', async ({ page }) => {
  await menu(page)
  const length = await page.evaluate(() => history.length)
  for (const name of ['Tihi SOS i provjera', 'Razgovor sa savjetnicom']) {
    await topic(page, name)
    await page.getByRole('button', { name: 'Nazad' }).click()
  }
  expect(await page.evaluate(() => history.length)).toBe(length)
  expect(new URL(page.url()).hash).toBe('')
})
