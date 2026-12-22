// A ZIP file without compression: photos and videos are compressed already, and every computer opens it.
const CRC = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? (n >>> 1) ^ 0xedb88320 : n >>> 1; return n >>> 0 })
export function crc32(u: Uint8Array) {
  let c = 0xffffffff
  for (let i = 0; i < u.length; i++) c = CRC[(c ^ u[i]) & 255] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}
export type ZipFile = { name: string; data: Uint8Array<ArrayBuffer>; at?: Date }

/** ponytail: up to 4 GB and 65 535 files (no ZIP64), built in memory; a diary is far below both. */
export function zip(files: ZipFile[]): Blob {
  const parts: Uint8Array<ArrayBuffer>[] = [], list: Uint8Array<ArrayBuffer>[] = []
  let at = 0
  const head = (size: number, fields: [pos: number, bytes: 2 | 4, value: number][], name = new Uint8Array(0)) => {
    const u = new Uint8Array(size + name.length), v = new DataView(u.buffer)
    for (const [p, b, x] of fields) if (b === 2) v.setUint16(p, x, true); else v.setUint32(p, x, true)
    u.set(name, size)
    return u
  }
  for (const f of files) {
    const name = new TextEncoder().encode(f.name), d = f.at ?? new Date(), crc = crc32(f.data), n = f.data.length
    const time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate()
    const local = head(30, [[0, 4, 0x04034b50], [4, 2, 20], [6, 2, 0x0800], [10, 2, time], [12, 2, date], [14, 4, crc], [18, 4, n], [22, 4, n], [26, 2, name.length]], name) // 0x0800: names are UTF-8
    list.push(head(46, [[0, 4, 0x02014b50], [4, 2, 20], [6, 2, 20], [8, 2, 0x0800], [12, 2, time], [14, 2, date], [16, 4, crc], [20, 4, n], [24, 4, n], [28, 2, name.length], [42, 4, at]], name))
    parts.push(local, f.data)
    at += local.length + n
  }
  const size = list.reduce((s, u) => s + u.length, 0)
  return new Blob([...parts, ...list, head(22, [[0, 4, 0x06054b50], [8, 2, files.length], [10, 2, files.length], [12, 4, size], [16, 4, at]])], { type: 'application/zip' })
}
