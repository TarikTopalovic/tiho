# One build per NGO

Tiho is not one website but a recipe: an NGO gets its **own build** with its own secret word, its own server and its
own country, on its own domain. Nothing is shared at run time, so a word that leaks at one NGO opens nothing at the others.

## What an NGO needs

| What | Where | Notes |
| --- | --- | --- |
| Secret word | `tenants/<id>.json` → `door` | One token of 4–40 characters, no spaces. Capitals and surrounding spaces don't matter. Pick a word that is natural in the cover's search box and not guessable (not "pomoc", not the NGO's name). |
| Country | `country` | `bih`, `srb`, `hrv` or `cg`: the country the contact list starts in. |
| Server | `api` | Address of the NGO's Tiho server, or `""` for a build without one (the help then hides what needs a server). `TIHO_API` overrides it for one build. |
| Covers | `src/covers/*.ts` | The disguises. Add or remove sites in `src/covers/index.ts`; use the products and the language of the NGO's region. |
| Phone numbers | `src/tiho/directory.ts` | Once, for all languages. Add the NGO's own lines and re-check every number before the launch (`docs/SOURCES.md`). |
| Partner sites | `partners` | Origins of the websites that may frame the cover and open the help with their Safe Door script (`docs/SAFE_DOOR_SPEC.md`), e.g. `https://partner.example`. Also list them in the host's `frame-ancestors` header (`vercel.json`). |
| Domain | the web host | An ordinary, boring name that fits a cover (a recipe or shop name). Never "tiho", never the NGO's name. Serve `dist/` over HTTPS (WebCrypto needs it). |

## Making the build

```
cp tenants/tiho.json tenants/<id>.json   # edit door, country, api
TENANT=<id> npm run build                # cover in dist/, sealed help inside it
TENANT=<id> OUT=dist-<id> npm run build  # or into another folder, to keep several builds side by side
```

`TENANT` defaults to `tiho`. `OUT` defaults to `dist`; the help app is built to `<OUT>-tiho` first and then encrypted
into the cover with a key derived from the word (`scripts/seal.ts`). Only `<OUT>` goes to the web host.

`TENANT=<id> npm run dev` runs the cover with that NGO's word, and `TENANT=<id> npm run e2e` tests that build.

## Before it goes live

1. Open the built cover, type the word: the help opens. Type the default word of another tenant: it is only a search.
2. `e2e/door.spec.ts` checks that neither the word nor any help text is in the cover's files. Run it with the tenant's `TENANT`.
3. Give the word to the NGO's staff in person or by phone, never in writing in a channel that stays (a mail, a group chat).
4. Keep the word out of this repository if the NGO's word is secret: tenant files of real NGOs belong in the NGO's own private
   fork or are passed in at build time (copy the file in just before the build and delete it afterwards).

`tenants/example-ngo.json` is a test tenant (word "lipa", country Serbia). `e2e/tenant.spec.ts` builds it and proves it opens
with its own word and not with "kamilica".
