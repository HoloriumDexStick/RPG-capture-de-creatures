// Nuages vus d'en haut, peints une fois pour toutes : des cumulus en chou-fleur, posés du fond vers l'avant, éclairés d'en haut à gauche, ombre lavande dans les creux.
// Chaque point de l'image est l'endroit où le regard de la caméra (39°) traverse la nappe : à l'écran, le dessin retrouve ses vraies rondeurs.
import { Img } from './png.mjs';
const PENTE = 1 / Math.tan(39 * Math.PI / 180), graine = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
/** du creux au sommet : bleu lavande, lilas, perle, crème */
const TONS = [[101, 116, 176], [124, 141, 197], [151, 168, 215], [180, 194, 229], [207, 217, 240], [229, 234, 247], [246, 245, 250], [255, 252, 243]];
/** un nuage : un corps, des bourgeons sur le dessus, des bourgeons sur les bourgeons. Rien de régulier. */
function nuage(r, x, y, z, R, B, id, prof = 0, c = null) {
  const ap = prof ? 1 : .62 + r() * .16; c ??= { x, y, z, R, ap }; B.push({ x, y, z, r: R, ap, c, id, prof }); if (prof > 1 || R < .2) return;
  const n = prof === 0 ? 15 + (r() * 7 | 0) : 7 + (r() * 3 | 0), a0 = r() * 6.3; for (let i = 0; i < n; i++) { const a = a0 + i * 2.4 + r() * .7, h = Math.pow((i + .6) / n, .8), e = Math.sqrt(1 - h * h * .92), q = R * (.3 + r() * r() * .34) * (prof ? 1 : 1.08 - h * .2), d = R * (prof ? .74 + r() * .1 : .8 + r() * .12); nuage(r, x + Math.cos(a) * e * d * (prof ? 1 : 1.12), y + h * d * ap, z + Math.sin(a) * e * d, q, B, id, prof + 1, prof ? c : { x: (x + Math.cos(a) * e * d) * .5 + x * .5, y: y + h * d * ap * .5, z: (z + Math.sin(a) * e * d) * .5 + z * .5, R: R * .72, ap: 1 }); }
}
/** peint des boules dans une image L × H pixels (px pixels par pas) ; boucle : l'image se répète */
export function peindre(B, L, H, px, { boucle = false, debout = false, fond = null, bas = 0 } = {}) {
  const Zb = new Float32Array(L * H).fill(-1e9), N = new Float32Array(L * H * 3), Y = new Float32Array(L * H).fill(-9), ID = new Int32Array(L * H).fill(-1), C39 = Math.cos(39 * Math.PI / 180), S39 = Math.sin(39 * Math.PI / 180);
  for (const b of B) { const X = b.x, Z = debout ? 0 : b.z - b.y * PENTE, ra = b.r, rz = debout ? b.r : b.r / S39 * 1.02, cz = debout ? H / px - (b.y * C39 - b.z * S39) : Z;
    for (let v = Math.ceil((cz - rz) * px - .5); v <= (cz + rz) * px; v++) for (let u = Math.ceil((X - ra) * px - .5); u <= (X + ra) * px; u++) { let U = u, V = v; if (boucle) { U = (u % L + L) % L; V = (v % H + H) % H; } else if (u < 0 || v < 0 || u >= L || v >= H) continue;
      const dx = (u + .5) / px - X, t = debout ? (cz - (v + .5) / px) : (cz - (v + .5) / px) * S39, q = ra * ra - dx * dx - t * t; if (q <= 0) continue; const s = Math.sqrt(q); /* vers l'œil */ const w = debout ? b.y * S39 + b.z * C39 + s : b.y * S39 + b.z * C39 + s - (v + .5) / px * C39, k = V * L + U, nx = dx / ra, nh = (t * C39 + s * S39) / ra, nz = (-t * S39 + s * C39) / ra; if (w <= Zb[k]) continue;
      const c = b.c, px3 = X + dx, py = b.y + nh * ra, pz = b.z + nz * ra, gx = (px3 - c.x) / c.R, gy = (py - c.y) / c.R / c.ap, gz = (pz - c.z) / c.R, g = Math.hypot(gx, gy, gz) || 1, m = .5; let n0 = nx * (1 - m) + gx / g * m, n1 = nh * (1 - m) + gy / g * m, n2 = nz * (1 - m) + gz / g * m; const l = Math.hypot(n0, n1, n2); Zb[k] = w; N[k * 3] = n0 / l; N[k * 3 + 1] = n1 / l; N[k * 3 + 2] = n2 / l; Y[k] = py; ID[k] = b.id; } }
  const A = new Float32Array(N), im = new Img(L, H), at = (u, v) => boucle ? ((v % H + H) % H) * L + (u % L + L) % L : u < 0 || v < 0 || u >= L || v >= H ? -1 : v * L + u, lx = -.5, ly = .76, lz = .41;
  for (let v = 0; v < H; v++) for (let u = 0; u < L; u++) { const k = v * L + u; if (Zb[k] < -1e8) continue; let a = 0, b = 0, c = 0; for (let j = -3; j < 4; j++) for (let i = -3; i < 4; i++) { const q = at(u + i, v + j); if (q < 0 || Math.abs(Zb[q] - Zb[k]) > .16) continue; a += A[q * 3]; b += A[q * 3 + 1]; c += A[q * 3 + 2]; } const l = Math.hypot(a, b, c) || 1; N[k * 3] = a / l; N[k * 3 + 1] = b / l; N[k * 3 + 2] = c / l; }
  for (let v = 0; v < H; v++) for (let u = 0; u < L; u++) { const k = v * L + u; if (Zb[k] < -1e8) { if (fond) im.set(u, v, ...fond, 255); continue; }
    /* ombre de contact : ce qui est plus près de l'œil tout autour assombrit */ let o = 0, n = 0; for (const [R, p] of [[3, 1], [8, 1.2], [18, 1.3], [34, 1]]) for (let a = 0; a < 8; a++) { const q = at(u + Math.round(Math.cos(a * .785 + R) * R), v + Math.round(Math.sin(a * .785 + R) * R * 1.3)); n += p; if (q < 0 || Zb[q] < -1e8) continue; o += p * Math.max(0, Math.min(1, (Y[q] - Y[k]) / (.1 + R / px * .9) - .3)); }
    const l = N[k * 3] * lx + N[k * 3 + 1] * ly + N[k * 3 + 2] * lz, h = Math.max(0, Math.min(1, (Y[k] - bas + .5) / 2.1)); const gr = Math.sin(u * 12.9898 + v * 78.233) * 43758.5453, g = gr - Math.floor(gr) - .5, lh = Math.max(-.35, l); let e = .06 + .6 * lh * Math.abs(lh) + .2 * lh + .3 * h - 1.05 * o / n + g * .035;
    const t = TONS[Math.max(0, Math.min(7, Math.round(e * 7.6)))]; im.set(u, v, ...t, 255); }
  return { im, Y, ID };
}
const T = 24, PX = 32;
/** tapis qui se répète tous les 24 pas */
export function mer(sem = 7) {
  const r = graine(sem), B = [], P = []; let id = 0; const loin = (x, z, R) => P.every(p => { let dx = Math.abs(p[0] - x), dz = Math.abs(p[1] - z); dx = Math.min(dx, T - dx); dz = Math.min(dz, T - dz); return Math.hypot(dx, dz) > (p[2] + R) * .74; });
  for (const [n, a, b] of [[5, 2.1, 2.9], [40, 1.3, 1.9], [400, .7, 1.1]]) for (let i = 0; i < n * 6; i++) { const R = a + r() * (b - a), x = r() * T, z = r() * T; if (loin(x, z, R)) { P.push([x, z, R]); nuage(r, x, R * .12 - .45 - (2.2 - Math.min(2.2, R)) * .1, z, R, B, id++); } }
  for (let i = 0; i < 500; i++) { const R = .9 + r() * .7; B.push({ x: r() * T, y: -1.35 + r() * .5, z: r() * T, r: R, ap: 1, c: { x: 0, y: -60, z: 0, R: 60, ap: 1 }, id: -2, prof: 3 }); }
  return peindre(B, T * PX, T * PX, PX, { boucle: true, fond: TONS[0] });
}
/** un nuage debout, vu de la caméra : rond jusqu'en bas, il se pose sur la nappe */
function banc(im, X0, Y0, L, H, sem, R, n) { const r = graine(sem), B = []; for (let i = 0; i < n; i++) { const q = R * (n > 1 ? [1.12, .62, .86, .5][(i + sem) % 4] + r() * .12 : 1); nuage(r, L / PX / 2 + (n > 1 ? (i / (n - 1) - .5) * (L / PX - R * 3.3) : 0), q * 1.14 + .2, r() * .3, q, B, i); } const b = peindre(B, L, H, PX, { debout: true, bas: R * .9 }).im; for (let y = 0; y < H; y++) for (let x = 0; x < L; x++) { const k = (y * L + x) * 4; if (b.d[k + 3]) im.set(X0 + x, Y0 + y, b.d[k], b.d[k + 1], b.d[k + 2], 255); } }
/** la planche du jeu : le tapis (768 × 768), puis les nuages debout : deux petits, deux moyens, deux longs */
export const DEBOUT = [[0, 768, 64, 64, .55, 1], [64, 768, 64, 64, .48, 1], [128, 768, 112, 96, .95, 1], [240, 768, 112, 96, .85, 1], [352, 768, 192, 96, .85, 3], [544, 768, 224, 96, .8, 4]];
export function planche() { const im = new Img(T * PX, T * PX + 96), m = mer().im; im.blit(m, 0, 0); DEBOUT.forEach(([x, y, l, h, R, n], i) => banc(im, x, y, l, h, 11 + i * 5, R, n)); return im; }
