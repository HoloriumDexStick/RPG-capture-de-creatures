// Encodeur PNG minimal (indexé si <=256 couleurs, sinon RGBA) + petite image RGBA.
import zlib from 'node:zlib';
const T = new Int32Array(256).map((_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n; });
const crc = b => { let c = -1; for (const x of b) c = T[(c ^ x) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
const chunk = (t, d) => { const o = Buffer.alloc(d.length + 12); o.writeUInt32BE(d.length, 0); o.write(t, 4, 'latin1'); d.copy(o, 8); o.writeUInt32BE(crc(o.subarray(4, d.length + 8)), d.length + 8); return o; };

export function encodePNG(w, h, rgba) {
  const px = new Uint32Array(rgba.buffer, rgba.byteOffset, w * h), map = new Map();
  let indexed = true;
  for (const p of px) if (!map.has(p)) { if (map.size >= 256) { indexed = false; break; } map.set(p, map.size); }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = indexed ? 3 : 6;
  const out = [Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr)];
  let raw;
  if (indexed) {
    const pl = Buffer.alloc(map.size * 3), tr = Buffer.alloc(map.size);
    for (const [c, i] of map) { pl[i * 3] = c & 255; pl[i * 3 + 1] = c >> 8 & 255; pl[i * 3 + 2] = c >> 16 & 255; tr[i] = c >>> 24; }
    out.push(chunk('PLTE', pl), chunk('tRNS', tr));
    raw = Buffer.alloc((w + 1) * h);
    for (let y = 0, o = 0; y < h; y++) { o++; for (let x = 0; x < w; x++) raw[o++] = map.get(px[y * w + x]); }
  } else {
    raw = Buffer.alloc((w * 4 + 1) * h);
    for (let y = 0; y < h; y++) Buffer.from(rgba.buffer, rgba.byteOffset + y * w * 4, w * 4).copy(raw, y * (w * 4 + 1) + 1);
  }
  out.push(chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0)));
  return Buffer.concat(out);
}

export class Img {
  constructor(w, h) { this.w = w; this.h = h; this.d = new Uint8Array(w * h * 4); }
  set(x, y, r, g, b, a = 255) {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const i = (y * this.w + x) * 4;
    this.d[i] = r; this.d[i + 1] = g; this.d[i + 2] = b; this.d[i + 3] = a;
  }
  blit(s, X, Y, k = 1) {
    for (let y = 0; y < s.h * k; y++) for (let x = 0; x < s.w * k; x++) {
      const i = ((y / k | 0) * s.w + (x / k | 0)) * 4;
      if (s.d[i + 3]) this.set(X + x, Y + y, s.d[i], s.d[i + 1], s.d[i + 2], s.d[i + 3]);
    }
  }
  fill(r, g, b) { for (let i = 0; i < this.d.length; i += 4) { this.d[i] = r; this.d[i + 1] = g; this.d[i + 2] = b; this.d[i + 3] = 255; } return this; }
  png() { return encodePNG(this.w, this.h, this.d); }
}
