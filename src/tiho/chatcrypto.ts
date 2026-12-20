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

export async function sessionKey(priv: JsonWebKey, theirPub: string, chatId: string) {
  const mine = await crypto.subtle.importKey('jwk', priv, { name: 'ECDH', namedCurve: 'P-256' }, false, ['deriveBits'])
  const theirs = await crypto.subtle.importKey('raw', unb64u(theirPub) as Uint8Array<ArrayBuffer>, { name: 'ECDH', namedCurve: 'P-256' }, false, [])
  const secret = await crypto.subtle.deriveBits({ name: 'ECDH', public: theirs }, mine, 256)
  const hkdf = await crypto.subtle.importKey('raw', secret, 'HKDF', false, ['deriveKey'])
  return crypto.subtle.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: te.encode(chatId), info: te.encode('tiho chat v1') }, hkdf, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt'])
}

export async function encrypt(key: CryptoKey, text: string) {
  const iv = crypto.getRandomValues(new Uint8Array(12))
  return { iv: b64u(iv), data: b64u(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, te.encode(text))) }
}
export async function decrypt(key: CryptoKey, iv: string, data: string) {
  return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64u(iv) as Uint8Array<ArrayBuffer> }, key, unb64u(data) as Uint8Array<ArrayBuffer>))
}

/** A short code both sides can read to each other (by phone, if they can) to be sure the server passed on the right keys. */
export async function safetyCode(personPub: string, counselorPub: string) {
  const h = new Uint8Array(await crypto.subtle.digest('SHA-256', te.encode(personPub + '|' + counselorPub)))
  return [...h.slice(0, 3)].map((x) => x.toString(16).padStart(2, '0')).join('').replace(/(.{3})(.{3})/, '$1 $2').toUpperCase()
}
