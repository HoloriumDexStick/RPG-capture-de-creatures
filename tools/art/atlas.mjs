// Décodage PNG (nos propres fichiers) + rangement en étagères des décors.
import fs from 'node:fs'; import zlib from 'node:zlib'; import { Img } from './png.mjs';
export function decodePNG(b) { let p = 8, w, h, ct, pl, tr; const id = []; while (p < b.length) { const l = b.readUInt32BE(p), t = b.toString('latin1', p + 4, p + 8), d = b.subarray(p + 8, p + 8 + l); if (t === 'IHDR') { w = d.readUInt32BE(0); h = d.readUInt32BE(4); ct = d[9]; } else if (t === 'PLTE') pl = d; else if (t === 'tRNS') tr = d; else if (t === 'IDAT') id.push(d); p += l + 12; } const r = zlib.inflateSync(Buffer.concat(id)), im = new Img(w, h), bp = ct === 3 ? 1 : 4, st = w * bp + 1;
  // lignes filtrées (les outils Python en écrivent) : on rétablit les octets d'origine
  for (let y = 0; y < h; y++) { const f = r[y * st]; if (f) for (let i = 1; i < st; i++) { const q = y * st + i, a = i > bp ? r[q - bp] : 0, b = y ? r[q - st] : 0, c = y && i > bp ? r[q - st - bp] : 0, P = a + b - c, pa = Math.abs(P - a), pb = Math.abs(P - b), pc = Math.abs(P - c); r[q] += f === 1 ? a : f === 2 ? b : f === 3 ? (a + b) >> 1 : pa <= pb && pa <= pc ? a : pb <= pc ? b : c; } }
  let o = 0; for (let y = 0; y < h; y++) { o++; for (let x = 0; x < w; x++) { if (ct === 3) { const i = r[o++]; im.set(x, y, pl[i * 3], pl[i * 3 + 1], pl[i * 3 + 2], tr?.[i] ?? 255); } else { im.set(x, y, r[o], r[o + 1], r[o + 2], r[o + 3]); o += 4; } } } return im; }
export function decodeProps(dir, P) {
  const L = Object.keys(P).map(n => ({ n, i: decodePNG(fs.readFileSync(new URL(n + '.png', dir))) })).sort((a, b) => b.i.h - a.i.h), W = 1024; let x = 1, y = 1, rh = 0; const meta = {};
  for (const e of L) { if (x + e.i.w + 1 > W) { x = 1; y += rh + 2; rh = 0; } e.x = x; e.y = y; x += e.i.w + 2; rh = Math.max(rh, e.i.h); meta[e.n] = [e.x, e.y, e.i.w, e.i.h, Math.min(14, P[e.n].w * 5)]; }
  const H = 2 ** Math.ceil(Math.log2(y + rh + 1)), img = new Img(W, H); for (const e of L) img.blit(e.i, e.x, e.y); meta._ = [W, H]; return { img, meta };
}
