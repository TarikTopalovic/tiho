# Putting Tiho online (Cloudflare, free plan)

Three pieces, one command: `hosting/deploy.sh` (with `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` set).

| Piece | What it is | Who sees it |
| --- | --- | --- |
| `server/` | `server/index.ts` running in one Durable Object with its own SQLite database, stored in the EU. No address of its own. | nobody |
| `site/` | The cover (`dist/`). Its `/api/` goes to the server, so a network log shows only the cover's own address. The team's requests (`/api/admin`) are refused here. | visitors |
| `panel/` | The team's panel (`dist-admin/`), on a separate address that the cover never mentions. | the team |

## The first time

1. Make the two Pages projects: `npx wrangler pages project create prijava-tim --production-branch main` (and `tiho`).
2. `hosting/deploy.sh server`, then in `hosting/server` set three secrets with `npx wrangler secret put <NAME>`:
   - `PUBLIC_URL`: the panel's address, for example `https://prijava-tim.pages.dev` (the panel can change nothing unless this is exact).
   - `REPORTS_KEY`: at least 32 random characters (`openssl rand -base64 36`). Keep a copy: without it nobody can read the reports.
   - `FIRST_ADMIN`: `e-mail password`, one space between them. It makes the first account in an empty database; the panel makes the rest.
3. `hosting/deploy.sh panel site`.

The other variables are in `server/README.md`. `tenants/tiho.json` has `"api": "same"` (the site answers `/api/` itself) and
`"sms": false`: set it to `true` only with an SMS provider set on the server, and then run the alarm in `server/index.ts` every 30 seconds.

## Before anybody is told the word

- **Call every police number** in `src/tiho/police.json` once. They come from the units' own pages; nobody has dialled them yet.
- **Someone has to be on duty.** The person is told whether a panel is open at that moment ("Stigla je na ekran našeg tima") or not.
- Every member has their own account and a password only they know (panel, *Tim* and *Postavke*).
- The free plan allows 100 000 requests a day. One open panel uses about 35 000 in front and 9 000 in the background.
