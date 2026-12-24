# Tiho

A hidden help website for people suffering domestic violence in Bosnia and Herzegovina.
CS412 Web Application Development project (Tarik, Eman, Hanan). TypeScript + React + Vite, with a small server (`server/`) that runs on Cloudflare (`hosting/`).

## How it works
- **Cover:** to anyone looking, it is an ordinary site. Each visit shows a different one: a recipe blog with full recipes, a pizzeria with a menu, sizes and a cart, a shoe-and-accessories boutique with product pages, sizes, sale prices and a cart, a weather site (live 7-day forecasts for ten cities from Open-Meteo, no key needed), a word-search puzzle site (puzzles generated from a seed, played by tapping the first and last letter) or a football fan blog. Every link works and every page has its own address (`#/recept/zeljanica`), tab title and Back button. Reloading a deep link keeps the same site. Checkout shows a normal "online orders temporarily off" notice.
- **Secret door:** type `kamilica` into the cover's search box and press Enter. The help opens. The URL, tab title and icon stay the cover's, and nothing goes into the browser history.
- **Report:** with a server, the first thing behind the door is a page that looks like the site's own newsletter or "10% off" sign-up. What is typed there (what happened, address, location, contact, up to 3 photos) goes to the team's panel, which names the nearest police unit and its direct number. "Već imaš nalog?" opens the rest of the help.
- **Help:** tap-to-call emergency and SOS lines (122, 124, 1265, 1264, SOS Red Line Sarajevo), safe houses, free legal aid, a safety-plan checklist (not saved anywhere) and basic rights. Available in Bosnian, English and Arabic (RTL).
- **Encrypted diary:** notes and photos kept as evidence. They are encrypted in the browser with AES-256-GCM, using a key derived from the user's PIN (PBKDF2-SHA256, 600k iterations), and stored only in IndexedDB on the device. A wrong PIN cannot decrypt anything, and a forgotten PIN cannot be recovered. Photos keep their original bytes (EXIF date) as evidence. "Report (PDF)" prints all entries for a lawyer or the police. The diary shows entries by day, week or month, and exports all of it, or one period, as a ZIP with a folder per period, or hands it to the e-mail app for the chosen police unit.
- **Hide everything:** the red Exit button or the Esc key go back to a fresh cover and lock the diary. So do switching to another app or tab, and 5 minutes of inactivity.

## Server (optional)
A small Node server (`server/`, see `server/README.md`) adds, only when the help is built with its address (`tenants/tiho.json` "api" or `TIHO_API`): the reports and the team's panel (`/admin/`), a silent SOS and check-in timer that texts a trusted person (also triggered from the cover: order "Pizza Mama", "Poklon bon 20 KM", or share the chamomile-tea recipe), end-to-end encrypted chat with counselors, an AI helper, NGO-maintained phone numbers (`/admin/`), time-stamps for diary entries and a cloud backup of the diary whose key is split 2-of-3. Without a server every one of these screens is hidden and nothing else changes.

## Run
```
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/, host anywhere (HTTPS needed for WebCrypto)
```

## Notes
- Every cover has its own typeface and layout. The fonts are files in `public/fonts` (SIL Open Font License), so nothing is loaded from another site.
- The help contacts were checked on the organisations' own pages on 9 Nov 2026 (`src/i18n.ts`). Re-check them before any public launch.
- The team panel's two photographs of Sarajevo (`admin/img/`, cropped): [by day](https://commons.wikimedia.org/wiki/File:Sarajevo,_Bosnia_%26_Herzegovina_(14507271375).jpg) by Alen Djuderija, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/); [by night](https://commons.wikimedia.org/wiki/File:Sarajevo_from_Bijela_Tabija_%E2%80%93_night_1.jpg) by Julian Nyča, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Its fonts, Hanken Grotesk and Playfair Display, are under the SIL Open Font License (`admin/fonts/OFL.txt`).
- Cover photos come from Wikimedia Commons (CC licences). Authors and licences are in `src/credits.json` and shown in each cover's footer. The weather and puzzle covers have no photos at all: their pictures are SVG drawn in `src/covers/Icons.tsx`.
- The weather cover is the only cover that calls a third party (`api.open-meteo.com`, free, CC BY 4.0, no key). Without a network it says "Prognoza trenutno nije dostupna" and the rest of the cover still works.
- The secret word is one fixed word, meant to be passed on by NGOs (`src/covers.ts`).
