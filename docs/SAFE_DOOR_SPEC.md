# Safe Door: what every implementation must do

Safe Door puts Tiho's door inside a website that people already use every day (a news portal, a webshop, a municipal site).
The visitor types the secret word into the site's own search box; instead of a search, the help opens full screen. The
reference implementation is `sdk/safe-door.js`; a plugin for any other platform (WordPress, an app's web view) must keep the
same behaviour. Words: MUST and MUST NOT are meant literally.

## Parts

- **Partner site** (host): includes the script with two attributes: `data-hash` and `data-help`.
- **Cover** (the Tiho cover site at `data-help`): opens the help when it is loaded in a frame with `#door=<word>` in its address.

```html
<script src="https://partner.example/safe-door.js"
        data-hash="<sha256 hex of the normalised word>"
        data-help="https://<cover-domain>/"></script>
```

Compute the attribute with `node scripts/door-hash.ts <word>`.

## 1. Hashing

1. The **normalised word** is the typed text in Unicode NFC, trimmed, lower case. It is the same normalisation the cover's own
   door uses (`norm` in `src/door.ts`), so "Kamilica " and "kamilica" are one word.
2. `data-hash` is the SHA-256 of the UTF-8 bytes of the normalised word, as 64 lower-case hex digits.
3. Text longer than 64 characters MUST NOT be hashed (the word is short; never hash a pasted text).
4. **Weak words can be guessed.** The hash is in the partner's page source, so anyone can try a dictionary against it. A partner
   build SHOULD therefore use the salted form: add `data-salt="<any text>"` and `data-iter="200000"`, and the hash is
   PBKDF2-HMAC-SHA256(word, salt, iter, 32 bytes) in hex (`node scripts/door-hash.ts <word> <salt>`). A long random word is
   better still. Without WebCrypto (a page on plain http) the script MUST do nothing at all, and the site works as before.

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
4. The overlay holds one `iframe` whose `src` is `data-help` + `#door=` + `encodeURIComponent(word)`, with
   `referrerpolicy="no-referrer"`, `allow="microphone; camera"` (the diary's voice notes and photos) and a `sandbox` of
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
  only from its own frame).
- Closing removes the frame in the same frame of rendering, without animation, makes the page usable again and returns the focus.

## 5. Privacy

- Before a match the script makes **no network request**, stores **nothing** (no cookie, localStorage, IndexedDB) and
  logs nothing. After a match the only request is the frame's page load.
- The host page cannot read the help: the frame is another origin. The host MUST NOT frame the help with a same-origin URL.
- The host's own listeners on the search box (live suggestions, analytics, autosave) see each keystroke before this script
  can. A partner MUST switch such things off on that box, or the word leaks to the host's own scripts and servers.
- The cover MUST send no `X-Frame-Options`, and SHOULD send `Content-Security-Policy: frame-ancestors <partner origins>`, so
  only the partners can frame it.
- Include the script from the partner's own server, or with a Subresource Integrity attribute
  (`integrity="sha384-…" crossorigin="anonymous"`), never loose from a third-party CDN: whoever controls the script
  controls what the search box does.
- Browsers keep a frame's storage apart from the same site opened on its own. **A diary made inside a partner's frame
  is a different diary from the one on the cover site itself**, and a different one on each partner. The help is for
  numbers, safety plans and rights; a real diary should be started on the cover site.

## 6. The cover's part (`src/door.ts`)

- It reads `location.hash` for `#door=<word>` **once, when the page loads, and only inside a frame** (`window.top !== window`).
  On a page of its own the hash is just a hash and nothing opens.
- It removes the hash at once with `history.replaceState`, before anything is drawn, so the word is never in the address, a
  reload or the history of the frame. It keeps the cover hidden while it tries the word, so no recipe blog flashes by inside the
  overlay; a wrong word shows the ordinary cover.
- When the help closes inside a frame, the cover posts `bye` to its parent.

## 7. Checks

`e2e/partner.spec.ts` runs the reference implementation against these rules on all six browser projects: the word opens the
help (upper case, with spaces) with an emptied box and unchanged `history.length`; Izlaz, Esc on the page, and the help's Exit
and Esc each close it; other searches behave normally; a salted hash works; `#door=` is ignored outside a frame; a wrong word
in a frame shows the cover and leaves no hash. `e2e/door.spec.ts` checks that the cover's files contain no word.
