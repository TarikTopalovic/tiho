# Tiho

A hidden help website for people suffering domestic violence in Bosnia and Herzegovina.
CS412 Web Application Development project (Tarik, Eman, Hanan). TypeScript + React + Vite, with a small server (`server/`) that runs on Cloudflare (`hosting/`).

The person who needs help may share a phone or computer with the person hurting them. So the site is an ordinary website until the secret word is typed, and it goes back to being one in a single tap.

| | | |
|---|---|---|
| ![Recipe cover](docs/screenshots/recipes.jpg) | ![Pizza cover](docs/screenshots/pizza.jpg) | ![Reading-list cover](docs/screenshots/reading.jpg) |
| ![Sports cover](docs/screenshots/sport.jpg) | ![Word-search cover](docs/screenshots/puzzle.jpg) | |

## At a glance
- **25 cover sites**, each with working pages and search, prerendered to static HTML.
- **Help in 6 languages**, including right-to-left, with tap-to-call numbers checked against published sources ([list](docs/SOURCES.md)).
- **Nothing to find:** in a production build the help ships encrypted (AES-256-GCM, key derived from the word with PBKDF2), so neither the word nor any help text is in the files the cover loads.
- **Evidence diary** encrypted on the device, with a decoy PIN and a delete PIN.
- **Tested:** unit and server tests (Vitest), end-to-end tests in Chromium, Firefox and WebKit (Playwright), lint and build, all run by CI on every push.
- **Honest limits:** the [threat model](docs/THREAT_MODEL.md) says what Tiho cannot protect against.

## How it works
- **Cover:** to anyone looking, it is an ordinary site. Each visit shows a different one of 25, each built like real sites of its kind: recipe sites (Domaća kuhinja, Nanina kuhinja, and Šta Skuhati, which suggests a meal from what is in the fridge), food delivery (Pizzeria Bašta, Pizzeria Ćošak), shops (LANA, ENA, a florist, a toy shop, home textiles), local businesses (a tailor, a hair salon, a cake shop), portals (a football blog, Arena 387 for sport, day trips, school reading lists), hobby blogs (knitting, household tips, a balcony garden) and tools (a weather site with live forecasts from Open-Meteo, a word search, sudoku, everyday calculators and a calendar). Every link works and every page has its own address (`/recept/zeljanica/`), tab title and Back button. Reloading a deep link keeps the same site. Checkout shows a normal "online orders temporarily off" notice.
- **Secret door:** type `kamilica` into the cover's search box and press Enter. The help opens. The URL, tab title and icon stay the cover's, and nothing goes into the browser history.
- **Report:** with a server, the first thing behind the door is a page that looks like the site's own newsletter or "10% off" sign-up. What is typed there (what happened, address, location, contact, up to 3 photos) goes to the team's panel, which names the nearest police unit and its direct number. "Već imaš nalog?" opens the rest of the help.
- **Help:** tap-to-call emergency and SOS lines (122, 124, 1265, 1264, SOS Red Line Sarajevo), safe houses, free legal aid, a safety-plan checklist (not saved anywhere) and basic rights. Available in Bosnian, English, Arabic, Dari/Persian and Urdu (right to left) and Romani.
- **Encrypted diary:** notes and photos kept as evidence. They are encrypted in the browser with AES-256-GCM, using a key derived from the user's PIN (PBKDF2-SHA256, 600k iterations), and stored only in IndexedDB on the device. A wrong PIN cannot decrypt anything, and a forgotten PIN cannot be recovered. Photos keep their original bytes (EXIF date) as evidence. "Report (PDF)" prints all entries for a lawyer or the police. The diary shows entries by day, week or month, and exports all of it, or one period, as a ZIP with a folder per period, or hands it to the e-mail app for the chosen police unit.
- **Hide everything:** the red Exit button or the Esc key go back to a fresh cover and lock the diary. So do switching to another app or tab, and 5 minutes of inactivity.

## Project layout
| Folder | What is in it |
|---|---|
| `src/covers/` | The cover sites: data, views, styles and photo credits |
| `src/tiho/` | The help: contacts, diary, report, chat, SOS, translations |
| `src/door.ts` | The secret door between the two |
| `server/`, `admin/` | Optional API and the team's panel |
| `partner/`, `sdk/` | Safe Door: opening the help inside a partner's website ([spec](docs/SAFE_DOOR_SPEC.md)) |
| `tests/`, `e2e/` | Unit, server and browser tests |

## Server (optional)
A small Node server (`server/`, see `server/README.md`) adds, only when the help is built with its address (`tenants/tiho.json` "api" or `TIHO_API`): the reports and the team's panel (`/admin/`), a silent SOS and check-in timer that texts a trusted person (also triggered from the cover: order "Pizza Mama", "Poklon bon 20 KM", or share the chamomile-tea recipe; the texting needs `"sms": true` in the tenant file), end-to-end encrypted chat with counselors, an AI helper, NGO-maintained phone numbers (`/admin/`), time-stamps for diary entries and a cloud backup of the diary whose key is split 2-of-3. Without a server every one of these screens is hidden and nothing else changes.

## Run
Needs Node 24 or newer.
```
npm install
npm run dev      # http://localhost:5173
npm run server   # second terminal: the server, which the default build expects ("api": "same" in tenants/tiho.json; set "" for a static-only site)
npm run build    # site in dist/ (HTTPS needed for WebCrypto)
npm test         # unit tests
npm run e2e      # end-to-end tests
npm run lint
```

## Notes
- Covers differ in layout and style. Web fonts are files in `public/fonts` (SIL Open Font License, `public/fonts/OFL.txt`), the rest are system fonts, so no font is loaded from another site.
- The help contacts were checked on the organisations' own pages on 20 Dec 2026 (`docs/SOURCES.md`). Re-check them before any public launch.
- The team panel's two photographs of Sarajevo (`admin/img/`, cropped): [by day](https://commons.wikimedia.org/wiki/File:Sarajevo,_Bosnia_%26_Herzegovina_(14507271375).jpg) by Alen Djuderija, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/); [by night](https://commons.wikimedia.org/wiki/File:Sarajevo_from_Bijela_Tabija_%E2%80%93_night_1.jpg) by Julian Nyča, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Its fonts, Hanken Grotesk and Playfair Display, are under the SIL Open Font License (`admin/fonts/OFL.txt`).
- Cover photos come from Wikimedia Commons (CC, CC0 or public domain); some are cropped, blurred or retouched. Authors and licences are in `src/credits.json` and in one `src/covers/credits-<cover>.json` per cover, listed on each cover's photos page. A page without a photo draws an SVG picture instead (`src/covers/Icons.tsx`).
- The weather cover is the only cover that calls a third party (`api.open-meteo.com` and `air-quality-api.open-meteo.com`, free, CC BY 4.0, no key). Without a network it says "Prognoza trenutno nije dostupna" and the rest of the cover still works.
- The secret word is one fixed word, meant to be passed on by NGOs (`tenants/tiho.json`; a build can set its own with `TIHO_DOOR`).
