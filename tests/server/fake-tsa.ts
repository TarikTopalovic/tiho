// A stand-in time-stamp authority for tests: answers a TimeStampReq with a structurally complete TimeStampResp (status,
// SignedData wrapper, TSTInfo with our hash, nonce and a fixed time). It is not signed, so openssl would not accept it;
// the one test that needs a real signature talks to FreeTSA.
import { tlv } from '../../server/timestamp.ts'

const int = (...b: number[]) => tlv(0x02, Buffer.from(b))
const oid = (hex: string) => tlv(0x06, Buffer.from(hex, 'hex'))

export function fakeReply(req: Buffer, time = '20261220123456Z') {
  const at = req.indexOf(Buffer.from('0420', 'hex'))
  const hash = req.subarray(at + 2, at + 34)
  const nonce = req.subarray(req.length - 11, req.length - 3)
  const sha256 = tlv(0x30, oid('608648016503040201'), Buffer.from([5, 0]))
  const tst = tlv(0x30, int(1), oid('2a03'), tlv(0x30, sha256, tlv(0x04, hash)), int(7), tlv(0x18, Buffer.from(time)), tlv(0x02, nonce))
  const signed = tlv(0x30, int(3), tlv(0x31), tlv(0x30, oid('2a864886f70d0109100104'), tlv(0xa0, tlv(0x04, tst))))
  return tlv(0x30, tlv(0x30, int(0)), tlv(0x30, oid('2a864886f70d010702'), tlv(0xa0, signed)))
}
