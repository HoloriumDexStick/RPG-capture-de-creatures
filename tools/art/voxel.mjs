// Sculpture -> volume : maillage voxel au pas du pixel des personnages (1/64 u), couleurs de rampe, normales lisses, occlusion cuite.
// Clarté propre d'une couleur (em) : 0 mate, 1 lampe, 2 cristal (il luit du dedans, et les lumières voisines ne le blanchissent pas).
// Seules les faces que la caméra peut voir (dessus, devant, côtés) sont conservées.
import zlib from 'node:zlib'; import { sd, local } from './sculpt.mjs'; import { ramp } from './color.mjs';
const { min, max, abs, ceil, floor, hypot, round, sqrt } = Math;
export function voxelize(S, o = {}) {
  const res = o.res ?? 64, P = S.p, u = 1 / res, lo = [1e9, 0, 1e9], hi = [-1e9, 0, -1e9];
  for (const q of P) { const r = q.br + .02; for (const i of [0, 2]) { lo[i] = min(lo[i], q.c[i] - r); hi[i] = max(hi[i], q.c[i] + r); } hi[1] = max(hi[1], q.c[1] + r); }
  const O = lo.map(v => floor(v * res) - 1), n = hi.map((v, i) => ceil(v * res) + 1 - O[i]); O[1] = 0; n[1] = ceil(hi[1] * res) + 1;
  const [nx, ny, nz] = n, V = new Uint8Array(nx * ny * nz), at = (x, y, z) => x < 0 || y < 0 || z < 0 || x >= nx || y >= ny || z >= nz ? 0 : V[(y * nz + z) * nx + x];
  let best; const D = (C, X, Y, Z) => { let d = 1e9, bd = 1e9; for (const q of C) { const e = sd(q, X, Y, Z); if (e < bd) { bd = e; best = q; } const k = q.k; if (d - e > k) d = e; else if (e - d < k) { const g = 1 - abs(d - e) / k; d = min(d, e) - g * g * k * .25; } } return d; };
  const B = 8, hd = B * u * .87, blk = new Map();
  for (let by = 0; by < ny; by += B) for (let bz = 0; bz < nz; bz += B) for (let bx = 0; bx < nx; bx += B) {
    const X = (O[0] + bx + B / 2) * u, Y = (by + B / 2) * u, Z = (O[2] + bz + B / 2) * u, C = P.filter(q => hypot(q.c[0] - X, q.c[1] - Y, q.c[2] - Z) < q.br + hd + .22); if (!C.length) continue; blk.set(((by / B) * 512 + bz / B) * 512 + bx / B, C);
    for (let y = by; y < min(ny, by + B); y++) for (let z = bz; z < min(nz, bz + B); z++) for (let x = bx; x < min(nx, bx + B); x++) if (D(C, (O[0] + x + .5) * u, (y + .5) * u, (O[2] + z + .5) * u) < 0) V[(y * nz + z) * nx + x] = 1;
  }
  const pal = [], pi = new Map(), info = new Map();
  const shade = (x, y, z) => {
    const id = (y * nz + z) * nx + x; let r = info.get(id); if (r) return r;
    const C = blk.get(((y >> 3) * 512 + (z >> 3)) * 512 + (x >> 3)), X = (O[0] + x + .5) * u, Y = (y + .5) * u, Z = (O[2] + z + .5) * u, e = u * .6; let gx = D(C, X + e, Y, Z) - D(C, X - e, Y, Z), gy = D(C, X, Y + e, Z) - D(C, X, Y - e, Z), gz = D(C, X, Y, Z + e) - D(C, X, Y, Z - e); const l = hypot(gx, gy, gz) || 1; gx /= l; gy /= l; gz /= l;
    const d0 = D(C, X, Y, Z), q = best; let ao = 0; for (const s of [.05, .1, .18]) { const px = X + gx * s, py = Y + gy * s, pz = Z + gz * s; ao += max(0, s - min(D(C, px, py, pz) - d0, py + .02)) / s; } ao = max(.42, 1 - ao * .27);
    const h = u * 1.6, lap = (D(C, X + h, Y, Z) + D(C, X - h, Y, Z) + D(C, X, Y + h, Z) + D(C, X, Y - h, Z) + D(C, X, Y, Z + h) + D(C, X, Y, Z - h) - 6 * d0) / h; best = q;
    let c = q.col, em = q.em, tn = 4; if (q.pat) { const r2 = q.pat(local(q, X, Y, Z), [gx, gy, gz]); if (r2) { if (typeof r2 === 'string') c = r2; else { c = r2.c ?? c; if (r2.em) em = r2.em === 2 ? 2 : 1; tn += r2.d ?? 0; } } }
    if (!em) { if (lap > (o.edge ?? 1.05) && gy > .1 && q.ln) tn++; else if (lap < -.7) tn--; } else tn = max(4, tn); tn = max(0, min(6, tn));
    /* petite végétation : lumière douce, presque toute venue du ciel, sinon des volumes si fins paraissent noirs */ if (o.doux) { tn = max(4, tn); ao = max(.72, ao); gx *= .45; gz *= .45; gy = gy * .4 + .8; } const R = ramp(c)[tn], key = (R[0] << 16 | R[1] << 8 | R[2]) * 3 + em; let k = pi.get(key); if (k === undefined) { k = pal.length; pi.set(key, k); pal.push([...R, em === 2 ? 192 : em ? 255 : 0]); }
    const s = abs(gx) + abs(gy) + abs(gz); let a = gx / s, b = gz / s; if (gy < 0) [a, b] = [(1 - abs(b)) * (a < 0 ? -1 : 1), (1 - abs(a)) * (b < 0 ? -1 : 1)]; const fa = o.facettes ?? 30, Q = v => round(round((v * .5 + .5) * fa) * 30 / fa);
    r = { k, a: Q(a), b: Q(b), ao: fa < 30 ? min(15, round(ao * 5) * 3) : round(ao * 15) }; r.key = ((k * 32 + r.a) * 32 + r.b) * 16 + r.ao; info.set(id, r); return r;
  };
  const out = [];
  // f : 0 dessus, 1 devant, 2 droite, 3 gauche, 4 dos (objets que l'on peut tourner : option dos). (i,j) parcourent la face, k la normale.
  const F = [[ny, nx, nz, (i, j, k) => [i, k, j], [0, 1, 0]], [nz, nx, ny, (i, j, k) => [i, j, k], [0, 0, 1]], [nx, nz, ny, (i, j, k) => [k, j, i], [1, 0, 0]], [nx, nz, ny, (i, j, k) => [k, j, i], [-1, 0, 0]], [nz, nx, ny, (i, j, k) => [i, j, k], [0, 0, -1]]];
  F.forEach(([K, A, Bn, map, N], f) => { if (f === 4 && !o.dos) return; const g = new Array(A * Bn); for (let k = 0; k < K; k++) { let any = 0; for (let j = 0; j < Bn; j++) for (let i = 0; i < A; i++) { const [x, y, z] = map(i, j, k); const q = at(x, y, z) && !at(x + N[0], y + N[1], z + N[2]) ? shade(x, y, z) : null; g[j * A + i] = q; if (q) any = 1; } if (!any) continue;
    for (let j = 0; j < Bn; j++) for (let i = 0; i < A; i++) { const q = g[j * A + i]; if (!q) continue; let w = 1; while (i + w < A && w < 63 && g[j * A + i + w]?.key === q.key) w++; let h = 1; grow: while (j + h < Bn && h < 63) { for (let t = 0; t < w; t++) if (g[(j + h) * A + i + t]?.key !== q.key) break grow; h++; } for (let b = 0; b < h; b++) for (let a = 0; a < w; a++) g[(j + b) * A + i + a] = null; const [x, y, z] = map(i, j, k); out.push([f, x, y, z, w, h, q.k, q.a, q.b, q.ao]); } } });
  if (pal.length > 1023) throw new Error('trop de couleurs : ' + pal.length); if (max(...n) > 1020) throw new Error('trop grand');
  const N = out.length, b = Buffer.alloc(N * 12); out.forEach((q, i) => { b[i] = q[0]; b[N + i] = q[1] & 255; b[2 * N + i] = q[2] & 255; b[3 * N + i] = q[3] & 255; b[4 * N + i] = q[1] >> 8 | (q[2] >> 8) << 2 | (q[3] >> 8) << 4; b[5 * N + i] = q[4]; b[6 * N + i] = q[5]; b[7 * N + i] = q[6] & 255; b[8 * N + i] = q[6] >> 8; b[9 * N + i] = q[7]; b[10 * N + i] = q[8]; b[11 * N + i] = q[9]; });
  return { n: N, r: res, o: O, p: Buffer.from(pal.flat()).toString('base64'), d: zlib.deflateSync(b, { level: 9 }).toString('base64') };
}
