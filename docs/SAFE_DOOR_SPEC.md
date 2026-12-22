# Safe Door: what every implementation must do

Safe Door puts Tiho's door inside a website that people already use every day (a news portal, a webshop, a municipal site).
The visitor types the secret word into the site's own search box; instead of a search, the help opens full screen. The
reference implementation is `sdk/safe-door.js`; a plugin for any other platform (WordPress, an app's web view) must keep the
same behaviour. Words: MUST and MUST NOT are meant literally.

## Parts

- **Partner site** (host): includes the script with its attributes `data-help`, `data-hash`, `data-salt` and `data-iter`.
- **Cover** (the Tiho cover site at `data-help`): opens the help when its **trusted parent frame** sends it the word (section 6).

```html
<script src="https://partner.example/safe-door.js" data-help="https://<cover-domain>/"
        data-hash="<hex>" data-salt="<text>" data-iter="200000"></script>
```

Compute the three values with `node scripts/door-hash.ts <word>` (it always draws a fresh random salt). The partner's origin
must also be in the cover's tenant file (`"partners": ["https://partner.example"]`) and in the cover host's
`frame-ancestors` header (section 5).

## 1. Hashing

1. The **normalised word** is the typed text in Unicode NFC, trimmed, lower case. It is the same normalisation the cover's own
   door uses (`norm` in `src/door.ts`), so "Kamilica " and "kamilica" are one word.
2. `data-hash` is **PBKDF2-HMAC-SHA256**(normalised word, `data-salt`, `data-iter`, 32 bytes) in lower-case hex, with a random
   salt per partner and **at least 200000 iterations**, the cost of the sealed help bundle itself (`ITER` in `scripts/seal.ts`). There is no
   unsalted mode: the hash sits in the partner's public page source, and a bare SHA-256 of a short word falls to a dictionary in
   seconds, which would make the encrypted help pointless.
3. An implementation MUST refuse to run when `data-salt` is missing or `data-iter` is below that minimum: it warns on the console
   and leaves every search to the site. It also MUST do nothing without WebCrypto (a page on plain http).
4. Text longer than 64 characters MUST NOT be hashed (the word is short; never hash a pasted text).

## 2. Detecting the word

- Listen in the **capture phase** at the document level, so the script sees a search before the site's own code does.
- A **search** is the `submit` of a form that contains an `input[type=search]`, or that has `role="search"`; and Enter in an
  `input[type=search]` that is in no form.
- A search with an empty box is left alone.
- Every other search MUST reach the site exactly as it would have without the script: the script holds it back until the
  hash is checked (a few milliseconds; with the salted form about a tenth of a second), then lets it go as a fresh `submit`
  (or Enter) event, so the site's own handlers run once, and a form nobody cancels is sent. It MUST NOT change the value, add
  anything to the history or send anything.

## 3. When the word matches

1. The search is cancelled: the site never sees it, and no search request is made.
2. The input is emptied and an `input` event is fired, so the site's own state forgets it too.
3. A full-screen overlay opens above everything (`position: fixed`, highest z-index, outside `<body>`) with
   `role="dialog"` and `aria-modal="true"`. The page behind is made `inert` and cannot be scrolled.
4. The overlay holds one `iframe` whose `src` is `data-help` and nothing else (the word is not in any address), with
   `referrerpolicy="no-referrer"`, `allow="microphone; camera; geolocation"` (the diary's voice notes and photos, the place in a report) and a `sandbox` of
   `allow-scripts allow-same-origin allow-forms allow-downloads allow-modals` (same-origin here means the cover's own origin,
   never the host's).
5. **No history.** The script MUST NOT call `pushState`, change `location` or the hash, or navigate the frame after it is
   created; the frame's `src` is set before it is attached, so its first load replaces `about:blank`. `history.length` is the
   same before, while and after.

## 4. Quick exit

- A large button (at least 56 px high, red, white text) labelled **Izlaz** is the first thing in the overlay (the label may
  be set with `data-exit`).
- **Esc** closes the overlay, wherever the focus is: on the host page (the script's own listener) or inside the help (the
  help's own Esc and its red Exit button, which tell the host by posting the text `bye` to the parent; the script accepts it
  only from its own frame and the cover's exact origin).
- Closing removes the frame in the same frame of rendering, without animation, makes the page usable again and returns the focus.

## 5. Privacy

- Before a match the script makes **no network request**, stores **nothing** (no cookie, localStorage, IndexedDB) and
  logs nothing. After a match the only request is the frame's page load.
- The host page cannot read the help: the frame is another origin. The host MUST NOT frame the help with a same-origin URL.
- The host's own listeners on the search box (live suggestions, analytics, autosave) see each keystroke before this script
  can. A partner MUST switch such things off on that box, or the word leaks to the host's own scripts and servers.
- **Who may frame the cover.** The cover host MUST send `Content-Security-Policy: frame-ancestors 'self' <partner origins>` with no
  `X-Frame-Options`, so only the partners can frame it. `vercel.json` carries this header for Vercel (a test checks that it
  lists exactly the tenant's `partners`); **any other host must send the same header**, since a `<meta>` CSP cannot carry
  `frame-ancestors`. The cover also checks the parent itself (section 6), so the header is the second lock, not the only one.
- Include the script from the partner's own server, or with a Subresource Integrity attribute
  (`integrity="sha384-…" crossorigin="anonymous"`), never loose from a third-party CDN: whoever controls the script
  controls what the search box does.
- Browsers keep a frame's storage apart from the same site opened on its own. **A diary made inside a partner's frame
  is a different diary from the one on the cover site itself**, and a different one on each partner. The help is for
  numbers, safety plans and rights; a real diary should be started on the cover site.

## 6. The cover's part (`src/door.ts`)

- A cover in a frame hides itself and says `hi` to its parent, once, with `postMessage` to each origin in the tenant's
  `partners` list (so the browser delivers it only to a parent with that exact origin). The script answers
  `{ door: <word> }` **to the cover's exact origin**, never `*`, and only to the frame it created.
- The cover takes a word only when **all** hold: it is in a frame; the message came from its parent window; `event.origin` is
  on the partner list; and, where the browser has `location.ancestorOrigins` (Chrome, Safari), the parent's origin is that same one.
  Anything else is ignored. The word never travels in an address, so there is no hash to read, copy or leave in a history.
- On a page of its own, in a frame of an unlisted site, or with no answer within 3 seconds, the cover simply shows itself:
  nothing opens, nothing is revealed. A wrong word also just shows the cover.
- When the help closes inside a frame, the cover posts `bye` only to the origin that sent the word.
- The partner list is in the cover's code (`__PARTNERS__`): origins are not secret, the word is not there.

## 7. Checks

`e2e/partner.spec.ts` runs the reference implementation against these rules on all six browser projects: the word opens the
help (upper case, with spaces) with an emptied box, an unchanged `history.length` and no word in the frame's address; Izlaz,
Esc on the page, and the help's Exit and Esc each close it; other searches behave normally; a weak setting (too few iterations,
no salt) makes the script refuse; the cover opens nothing for `#door=`, for a message on a page of its own, or for a site that
is not on the partner list. `tests/door-hash.node.test.ts` checks the hash cost and that `vercel.json` matches the partner
list. `e2e/door.spec.ts` checks that the cover's files contain no word.
