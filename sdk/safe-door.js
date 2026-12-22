/*! Safe Door: a search box that can also open a page kept for those who know its word. Spec: docs/SAFE_DOOR_SPEC.md
 *
 *   <script src="https://partner.example/safe-door.js" data-help="https://<cover-domain>/"
 *           data-hash="<hex>" data-salt="<text>" data-iter="200000"></script>
 *
 * Make the three values with `node scripts/door-hash.ts <word>`. The hash is PBKDF2-SHA256 of the normalised word (NFC,
 * trimmed, lower case) with the salt and at least 200000 iterations, as costly to guess as the cover's own sealed help.
 * With a weaker or missing salt/iteration count the script refuses to run (a console warning; searches work as before).
 * Optional: data-exit="Izlaz" (label of the exit button). The partner's origin must be in the cover's tenant "partners".
 * No dependencies, no storage, no network except the iframe.
 */
(function () {
  var MIN_ITER = 200000 // = ITER in scripts/seal.ts: the sealed help bundle costs this much to guess too
  var me = document.currentScript
  if (!me || !window.crypto || !crypto.subtle) return // no WebCrypto (plain http): the door stays shut, the site works as before
  var hash = (me.getAttribute('data-hash') || '').toLowerCase()
  var help = me.getAttribute('data-help')
  var salt = me.getAttribute('data-salt')
  var iter = Number(me.getAttribute('data-iter'))
  if (!/^[0-9a-f]{64}$/.test(hash) || !help) return
  if (!salt || !(iter >= MIN_ITER)) { console.warn('safe-door: data-salt and data-iter >= ' + MIN_ITER + ' are required; not running'); return }
  var label = me.getAttribute('data-exit') || 'Izlaz'
  var enc = new TextEncoder()
  var replay = new WeakSet() // forms and keys we let through after checking them

  var norm = function (v) { return v.normalize('NFC').trim().toLowerCase() }
  var hex = function (b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2) }).join('') }

  /** Does this text equal the word? Resolves false for anything else, and for errors. */
  function matches(word) {
    if (!word || word.length > 64) return Promise.resolve(false) // the word is short: never hash a pasted essay
    return crypto.subtle.importKey('raw', enc.encode(word), 'PBKDF2', false, ['deriveBits']).then(function (k) {
      return crypto.subtle.deriveBits({ name: 'PBKDF2', salt: enc.encode(salt), iterations: iter, hash: 'SHA-256' }, k, 256)
    }).then(function (b) { return hex(b) === hash }, function () { return false })
  }

  // ---- the overlay ----
  var shut // closes the overlay that is open, if any
  function open(word) {
    if (shut) return
    var back = document.activeElement
    var url = new URL(help, location.href) // the word is not in the address: the cover asks for it (below)
    var box = document.createElement('div')
    box.setAttribute('role', 'dialog')
    box.setAttribute('aria-modal', 'true')
    box.style.cssText = 'position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;background:#fff'
    var out = document.createElement('button')
    out.type = 'button'
    out.textContent = label
    out.style.cssText = 'flex:none;min-height:56px;border:0;background:#b3261e;color:#fff;font:700 20px/1 system-ui,sans-serif;cursor:pointer'
    var frame = document.createElement('iframe')
    frame.setAttribute('referrerpolicy', 'no-referrer') // the cover must not learn which site the visitor came from
    frame.setAttribute('allow', 'microphone; camera; geolocation') // the diary's voice notes and photos, the place in a report
    frame.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-downloads allow-modals')
    frame.style.cssText = 'flex:1;width:100%;border:0'
    frame.src = url.href // set before it is attached: the frame's first load replaces about:blank and adds no history entry
    box.append(out, frame)
    var page = document.body, overflow = document.documentElement.style.overflow
    page.inert = true // nothing of the site behind can be tabbed to, read aloud or tapped
    document.documentElement.style.overflow = 'hidden'
    document.documentElement.append(box) // outside <body>, so inert does not cover it
    frame.addEventListener('load', function () { frame.contentWindow.focus() })
    out.focus()

    var onKey = function (e) { if (e.key === 'Escape') shut() }
    // The cover says hello once its page has loaded; the word goes back to exactly that origin, so a page that swapped
    // the frame's address for another site's gets nothing. The cover accepts it only from an origin on its partner list.
    // "bye" is the help's own Exit or Esc. Both words are neutral on purpose.
    var onMsg = function (e) {
      if (e.source !== frame.contentWindow || e.origin !== url.origin) return
      if (e.data === 'hi') frame.contentWindow.postMessage({ door: word }, url.origin)
      else if (e.data === 'bye') shut()
    }
    shut = function () {
      removeEventListener('keydown', onKey, true)
      removeEventListener('message', onMsg)
      box.remove() // the help is gone in this same frame
      page.inert = false
      document.documentElement.style.overflow = overflow
      shut = null
      if (back && back.focus) back.focus()
    }
    out.addEventListener('click', function () { shut() })
    addEventListener('keydown', onKey, true)
    addEventListener('message', onMsg)
  }

  /** The text box of a search form, or null when the form is no search form. */
  function boxOf(form) {
    return form.querySelector('input[type=search]') ||
      (form.getAttribute('role') === 'search' ? form.querySelector('input[type=text],input:not([type])') : null)
  }
  function clear(box) {
    box.value = ''
    box.dispatchEvent(new Event('input', { bubbles: true })) // the site's own state forgets it too
  }

  /** Lets a search we held back go on as if we had never been there: the site's own handlers get a fresh submit event,
   *  and if none of them cancels it the form is sent. (form.requestSubmit() is no use here: Chrome ignores it after an
   *  implicit submission that was cancelled.) The submit button's own name and value are not sent along. */
  function proceed(form, by) {
    replay.add(form)
    var again = typeof SubmitEvent === 'function' ? new SubmitEvent('submit', { bubbles: true, cancelable: true, submitter: by }) : new Event('submit', { bubbles: true, cancelable: true })
    var go
    try { go = form.dispatchEvent(again) } finally { replay.delete(form) }
    if (go) form.submit()
  }

  // Capture phase: we see a search before the site does. It is held back until we know it is not the word, then let
  // through again, so the site's own search handlers run exactly once and only for ordinary searches.
  document.addEventListener('submit', function (e) {
    var form = e.target
    if (replay.has(form)) return
    var box = boxOf(form)
    if (!box || !box.value.trim()) return
    e.preventDefault()
    e.stopImmediatePropagation()
    var word = norm(box.value), by = e.submitter
    matches(word).then(function (hit) {
      if (hit) { clear(box); open(word); return }
      proceed(form, by)
    })
  }, true)

  // A search box with no form around it: Enter is held back the same way and replayed.
  document.addEventListener('keydown', function (e) {
    var box = e.target
    if (e.key !== 'Enter' || !box || box.type !== 'search' || box.form || replay.has(e) || !box.value.trim()) return
    e.preventDefault()
    e.stopImmediatePropagation()
    var word = norm(box.value)
    matches(word).then(function (hit) {
      if (hit) { clear(box); open(word); return }
      var again = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })
      replay.add(again)
      box.dispatchEvent(again)
    })
  }, true)
})()
