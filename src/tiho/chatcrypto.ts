// The chat's cryptography: each side makes an ECDH P-256 key pair and sends only the public half through the server; both
// then derive the same AES-GCM-256 key (ECDH, then HKDF-SHA-256 with the chat id as salt). The server relays ciphertext it
// cannot read. Shared by the help (the person) and the admin pages (the counselor).
const te = new TextEncoder()
export const b64u = (b: ArrayBuffer | Uint8Array) => {
  let s = ''
  for (const x of new Uint8Array(b instanceof Uint8Array ? b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) : b)) s += String.fromCharCode(x)
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}
export const unb64u = (s: string) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))

/** A new key pair: the public key as base64url (65 bytes, uncompressed point) and the private key as a JWK to keep. */
export async function newPair() {
  const k = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits'])
  return { pub: b64u(await crypto.subtle.exportKey('raw', k.publicKey)), priv: await crypto.subtle.exportKey('jwk', k.privateKey) }
}

export type Side = 'v' | 'c' // v: the person, c: the counselor

/** Two AES-GCM-256 keys from the ECDH secret, one per direction (HKDF-SHA-256, the chat id as salt, a label as info), so
 *  a message can never be turned around and passed back to its sender as if it came from the other side. */
export async function sessionKeys(priv: JsonWebKey, theirPub: string, chatId: string) {
  const mine = await crypto.subtle.importKey('jwk', priv, { name: 'ECDH', namedCurve: 'P-256' }, false, ['deriveBits'])
  const theirs = await crypto.subtle.importKey('raw', unb64u(theirPub) as Uint8Array<ArrayBuffer>, { name: 'ECDH', namedCurve: 'P-256' }, false, [])
  const secret = await crypto.subtle.deriveBits({ name: 'ECDH', public: theirs }, mine, 256)
  const hkdf = await crypto.subtle.importKey('raw', secret, 'HKDF', false, ['deriveKey'])
  const derive = (info: string) => crypto.subtle.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: te.encode(chatId), info: te.encode(info) }, hkdf, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt'])
  return { vc: await derive('tiho chat v->c'), cv: await derive('tiho chat c->v') }
}

/** One side of a conversation. Every message is sealed with additional data "<side>:<number>", the number being that
 *  side's count of messages so far, and is opened only with the number this side expects next. So a message that is
 *  replayed, moved to another place, relabelled or sent back to its sender does not open, and is not shown. */
export class Channel {
  me: Side
  private out: CryptoKey // the key for what this side writes
  private in: CryptoKey //  the key for what the other side writes
  private sentCount = 0 //  messages this side has written (this session or seen coming back from the server)
  private seen = { v: 0, c: 0 } // messages accepted so far, per writer
  constructor(me: Side, keys: { vc: CryptoKey; cv: CryptoKey }) {
    this.me = me
    this.out = me === 'v' ? keys.vc : keys.cv
    this.in = me === 'v' ? keys.cv : keys.vc
  }
  private ad = (side: Side, n: number) => te.encode(`${side}:${n}`)

  /** Seals a new message of this side. Call only after the history has been read (see open), so the number is right. */
  async seal(text: string) {
    const iv = crypto.getRandomValues(new Uint8Array(12))
    const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: this.ad(this.me, this.sentCount) }, this.out, te.encode(text))
    this.sentCount++
    return { iv: b64u(iv), data: b64u(data) }
  }

  /** A sealed message the server never took gives its number back, or every later message would fail to open. */
  unsent() { if (this.sentCount > this.seen[this.me]) this.sentCount-- } // unless it was already seen coming back

  /** The text of the next message from `from`, or null when it is not exactly the one expected (wrong key, wrong place,
   *  replayed, altered). A null does not move the count, so the expected message can still arrive afterwards. */
  async open(from: Side, iv: string, data: string): Promise<string | null> {
    const n = this.seen[from]
    try {
      const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64u(iv) as Uint8Array<ArrayBuffer>, additionalData: this.ad(from, n) }, from === this.me ? this.out : this.in, unb64u(data) as Uint8Array<ArrayBuffer>)
      this.seen[from]++
      if (from === this.me) this.sentCount = Math.max(this.sentCount, this.seen[from])
      return new TextDecoder().decode(plain)
    } catch { return null }
  }
}

/** A code both sides can compare (by phone, if they can) to be sure the server passed on the right keys: 25 digits (about
 *  83 bits) from SHA-256 over the person's public key, then the counselor's, in that order on both sides. */
export async function safetyCode(personPub: string, counselorPub: string) {
  const both = new Uint8Array([...te.encode('tiho safety v1'), ...unb64u(personPub), ...unb64u(counselorPub)])
  const h = new Uint8Array(await crypto.subtle.digest('SHA-256', both))
  const n = h.slice(0, 11).reduce((a, x) => (a << 8n) | BigInt(x), 0n) % 10n ** 25n
  return String(n).padStart(25, '0').replace(/(\d{5})(?=\d)/g, '$1 ')
}
