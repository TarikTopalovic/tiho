# Tiho's server

An optional service, on its own domain, that the help (inside the encrypted bundle) talks to, and that NGOs use at `/admin/`.
It is never linked from the cover. Run it with `node server/index.ts` (Node 24 runs TypeScript directly; it uses the built-in
`node:sqlite`, no dependencies). The help knows its address from `tenants/tiho.json` "api" or the `TIHO_API` environment variable
at build time (`TIHO_API=https://api.example.org npm run build`); with no address the help hides every screen that needs a server.

To put it online: `hosting/README.md`.

The first account is made on the command line; an admin makes the rest in the panel (*Tim*). There is no sign-up:

```
printf '%s\n' "$PASSWORD" | node server/cli.ts create-user ana@ngo.example ngo "Name of the organisation"   # or: admin
```

The password is read from stdin and needs at least 12 characters. `admin` is the team: it reads the reports, manages
accounts and all numbers, and reads the audit log. `ngo` accounts answer chats and manage only their own organisation's numbers. Build the admin pages with `npm run build:admin` (output `dist-admin/`,
served under `/admin/`; `ADMIN_DIR` changes the folder).

## Environment

| Variable | Default | What |
| --- | --- | --- |
| `PORT` | 8787 | Port to listen on. |
| `DB_PATH` | `server/data/tiho.db` | SQLite file (the folder is created). |
| `ALLOWED_ORIGINS` | `http://localhost:5173,http://localhost:4173` | Comma-separated origins of the cover (CORS). |
| `PUBLIC_URL` | `http://localhost:8787` | This server's own address. Admin writes need an `Origin` header equal to it (CSRF); the session cookie is `Secure` unless it is localhost. |
| `TRUST_PROXY` | unset | `1` behind a reverse proxy that sets `X-Forwarded-For` (the last value is used). Without it the socket address is used, because the header is forgeable. All rate limits key on the address. |
| `SMS_PROVIDER` | `console` | `infobip`, `twilio` or `console` (prints `sms to +3876…45` and sends nothing; refused unless `PUBLIC_URL` is localhost). |
| `INFOBIP_BASE_URL`, `INFOBIP_API_KEY`, `INFOBIP_SENDER` | | Infobip: `POST {base}/sms/3/messages`, `Authorization: App {key}`. |
| `TWILIO_ACCOUNT_SID`, `TWILIO_API_KEY`, `TWILIO_API_SECRET`, `TWILIO_FROM`, `TWILIO_BASE_URL` | base `https://api.twilio.com` | Twilio Messages API with HTTP Basic `key:secret`; `TWILIO_FROM` may be an alphanumeric sender for +387. |
| `SOS_DAILY_CAP` | 200 | Texts per day for SOS and check-ins together (spam and cost guard). 3 SOS per hour per address on top. |
| `ANTHROPIC_API_KEY` | unset | Switches the AI helper on. Unset: `/api/ask` answers 503 and the help hides the screen. |
| `ANTHROPIC_MODEL` | `claude-sonnet-5-5` | Must be a Claude 4.6+ or 5 model (the request sends `output_config.effort`). |
| `ANTHROPIC_BASE_URL` | `https://api.anthropic.com` | For a proxy or a test double. |
| `ASK_DAILY_CAP` | 500 | AI answers per day. 10 per hour per address on top. |
| `TSA_URL` | `https://freetsa.org/tsr` | RFC 3161 time-stamp authority. `TSA_NAME` (default `FreeTSA`) is the name shown in the statement. |
| `REPORTS_KEY` | unset | Seals the reports in the database (at least 32 random characters). Required unless `PUBLIC_URL` is localhost: without it `/api/signup` answers 503. Losing it means losing the reports. |
| `REPORTS_DAILY_CAP`, `REPORTS_TTL_DAYS` | 500, 90 | Reports per day (6 per hour per address on top); days after its last change that a finished report is deleted. |
| `VAULT_TTL_DAYS` | 180 | Cloud backups not updated for this long are deleted. |
| `ADMIN_DIR` | `dist-admin` | Where the built admin pages are. |
| `TEST_MODE`, `LIMIT_SCALE` | unset | **Tests only** (the end-to-end run). `TEST_MODE=1` enables `/api/test/*` (last console text, switching the AI key); `LIMIT_SCALE` multiplies every rate limit. Never set them on a real server. |

## What each feature stores, and for how long

| Feature | Stored on the server | Deleted |
| --- | --- | --- |
| Report `POST /api/signup` (the form that looks like a newsletter) | What the person wrote, their contact, address and position, up to 3 photos, and the team's notes, all sealed with AES-256-GCM. In the clear: when, how urgent, its status, who took it. | `REPORTS_TTL_DAYS` after it is finished, or when the team deletes it. An open report stays until someone closes it. |
| Silent SOS `POST /api/sos` | Nothing. The text goes to the SMS provider and is forgotten. | Never stored. |
| Check-in `/api/checkins` | The recipient's number, the text, the due time, SHA-256 of the cancel token, and an HMAC of the address (random secret that lives only in memory) to count 5 active per address. | When sent (a failed send is retried at the next 30 s run), when cancelled, or after 7 days (plus an hour for retries). |
| Admin accounts, sessions | E-mail, name, organisation, role, scrypt hash with a salt per user; the SHA-256 of each session id. | Sessions after 12 h. Accounts stay until removed in the database. |
| Audit log | Who signed in, opened or changed a report, or changed a number, what, when. A chat claim records only that someone helped, not which chat. | After 365 days. |
| Phone numbers (`lines`) | The organisation's numbers, names and notes per language, and when each was checked. Public via `GET /api/directory`. | When an NGO deletes them. |
| Counselor chat | Both public keys, SHA-256 of the person's token, and only ciphertext of the messages. Keys are made in the browsers; the server cannot read anything. | 24 h after the last message, or at once when either side deletes the chat. |
| AI helper | Nothing. The question and answer are never logged or stored; the model is told to use only the help's texts. | Never stored. (The model provider processes the question: see its terms.) |
| Cloud backup `/api/vault/:id` | One opaque encrypted blob (max 50 MB) and the SHA-256 of its write token. The key exists only as three share texts on the person's side. | After `VAULT_TTL_DAYS` without an update, or when the person deletes it. |
| Time-stamps | Nothing. Only the SHA-256 of an entry goes to the authority. | Never stored. |

Errors are logged by name only, never with request content.

## Accounts a real deploy needs

- **An SMS provider**: Infobip or Twilio, with a sender allowed for BiH (+387) and the neighbouring countries. Without one, use `console` and the help's SMS fallback still works from the phone.
- **An Anthropic API key** for the AI helper (optional; the screen stays hidden without it).
- **A time-stamp authority**: FreeTSA works without an account (best effort, no guarantee of service); a paid or institutional TSA is better for evidence.
- **A host with HTTPS** and a domain for the server (the session cookie and WebCrypto need it), and one account per NGO created with the command above.

## Checks

`npx vitest run` (the server tests start the server on a free port with an in-memory database and use local fake providers). The
one network test stamps a hash at FreeTSA and has OpenSSL read the reply; verifying the signature with `openssl ts -verify` needs
OpenSSL 1.1+ (macOS's LibreSSL cannot read FreeTSA's ESSCertIDv2), so it is skipped there.
