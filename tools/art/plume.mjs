// Plume : dessin au pixel par tracés. Repère d'écran (y vers le bas), un entier = un pixel.
// Un tracé est une liste de points [x, y] ; [x, y, 1] marque un angle vif (pointe de mèche, coin de col), sinon la courbe passe en douceur.
import { writeFileSync } from 'node:fs';
import { encodePNG as encode } from './png.mjs';
export const hx = c => typeof c === 'number' ? c : parseInt(c.slice(1), 16);
export function trace(P, ferme) {
  const n = P.length, Q = [], at = i => ferme ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))];
  for (let i = 0; i < (ferme ? n : n - 1); i++) { const b = at(i), c = at(i + 1), a = b[2] ? b : at(i - 1), d = c[2] ? c : at(i + 2), l = Math.hypot(c[0] - b[0], c[1] - b[1]), N = Math.max(2, Math.ceil(l * 2));
    const g = (p, q, r) => { const e = Math.hypot(r[0] - p[0], r[1] - p[1]) || 1, k = l / e; return [(r[0] - p[0]) * k * .9, (r[1] - p[1]) * k * .9]; }, u = b[2] ? [c[0] - b[0], c[1] - b[1]] : g(a, b, c), v = c[2] ? [c[0] - b[0], c[1] - b[1]] : g(b, c, d);
    for (let s = 0; s < N; s++) { const t = s / N, h1 = 2 * t ** 3 - 3 * t * t + 1, h2 = t ** 3 - 2 * t * t + t, h3 = 3 * t * t - 2 * t ** 3, h4 = t ** 3 - t * t; Q.push([0, 1].map(k => h1 * b[k] + h2 * u[k] + h3 * c[k] + h4 * v[k])); } }
  if (!ferme) Q.push(P[n - 1]); return Q;
}
export class Plume {
  constructor(w, h) { this.w = w; this.h = h; this.p = new Int32Array(w * h).fill(-1); this.dx = 0; this.dy = 0; }
  k(x, y) { x = Math.round(x + this.dx); y = Math.round(y + this.dy); return x < 0 || y < 0 || x >= this.w || y >= this.h ? -1 : y * this.w + x; }
  vide() { return new Uint8Array(this.w * this.h); }
  /** intérieur d'un tracé fermé */
  aire(P, o = {}) { const Q = o.brut ? P : trace(P, 1), m = this.vide(), X = this.dx, Y = this.dy; for (let j = 0; j < this.h; j++) { const y = j - Y + .001, C = []; for (let i = 0, z = Q.length - 1; i < Q.length; z = i++) { const [a, b] = Q[i], [c, d] = Q[z]; if (b > y !== d > y) C.push((c - a) * (y - b) / (d - b) + a); } C.sort((a, b) => a - b); for (let q = 0; q + 1 < C.length; q += 2) for (let i = Math.max(0, Math.ceil(C[q] + X - .001)); i <= Math.min(this.w - 1, Math.floor(C[q + 1] + X + .001)); i++) m[j * this.w + i] = 1; } return m; }
  et(a, b) { return a.map((v, i) => v & b[i]); } ou(a, b) { return a.map((v, i) => v | b[i]); } sans(a, b) { return a.map((v, i) => v && !b[i] ? 1 : 0); }
  decale(m, x, y) { const q = this.vide(); for (let j = 0; j < this.h; j++) for (let i = 0; i < this.w; i++) { const a = i - x, b = j - y; if (a >= 0 && b >= 0 && a < this.w && b < this.h) q[j * this.w + i] = m[b * this.w + a]; } return q; }
  plein(m, c) { c = hx(c); for (let i = 0; i < m.length; i++) if (m[i]) this.p[i] = c; return m; }
  /** aplat, avec option « dans » (masque) */
  forme(P, c, dans) { let m = this.aire(P); if (dans) m = this.et(m, dans); return this.plein(m, c); }
  /** contour intérieur d'un masque ; clair : couleur du trait du côté de la lumière (haut gauche par défaut) */
  bord(m, c, o = {}) { const W = this.w, H = this.h, g = (i, j) => i < 0 || j < 0 || i >= W || j >= H ? 1 : m[j * W + i], [lx, ly] = o.lum ?? [-1, -1]; c = hx(c); const cl = o.clair != null ? hx(o.clair) : c; for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { if (!m[j * W + i] || o.dans && !o.dans[j * W + i]) continue; let x = 0, y = 0; if (!g(i - 1, j)) x--; if (!g(i + 1, j)) x++; if (!g(i, j - 1)) y--; if (!g(i, j + 1)) y++; if (x || y || !g(i - 1, j) || !g(i, j - 1)) this.p[j * W + i] = x * lx + y * ly > 0 ? cl : c; } return m; }
  /** trait d'un pixel, sans escalier double ; fin : fraction du bout qui s'éclaircit vers la couleur fin2 */
  trait(P, c, o = {}) { const Q = trace(P, o.ferme), L = []; for (const [x, y] of Q) { const a = Math.round(x), b = Math.round(y), z = L.at(-1); if (!z || z[0] !== a || z[1] !== b) L.push([a, b]); } for (let i = 1; i < L.length - 1; i++) { const a = L[i - 1], b = L[i + 1], q = L[i]; if ((a[0] === q[0] || a[1] === q[1]) && (b[0] === q[0] || b[1] === q[1]) && a[0] !== b[0] && a[1] !== b[1]) L.splice(i, 1); } const n = L.length; L.forEach(([x, y], i) => { const f = o.bout && (i / n > 1 - (o.fin ?? .3) || o.deux && i / n < (o.fin ?? .3)); this.px(x, y, f ? o.bout : c, o.dans); }); }
  px(x, y, c, dans) { const k = this.k(x, y); if (k >= 0 && (!dans || dans[k])) this.p[k] = hx(c); }
  /** pixels posés : lignes de texte et table lettre → couleur */
  pose(x, y, L, T, dans) { L.forEach((l, j) => [...l].forEach((c, i) => T[c] != null && this.px(x + i, y + j, T[c], dans))); }
  masque() { return Uint8Array.from(this.p, v => v >= 0 ? 1 : 0); }
  /** copie dans une planche */
  dans(im, X, Y) { for (let k = 0; k < this.p.length; k++) if (this.p[k] >= 0) { const c = this.p[k], a = ((Y + (k / this.w | 0)) * im.w + X + k % this.w) * 4; im.d.set([c >> 16, c >> 8 & 255, c & 255, 255], a); } }
  image(z = 1, fond) { const w = this.w * z, h = this.h * z, d = new Uint8Array(w * h * 4), f = fond != null ? hx(fond) : -1; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let c = this.p[(j / z | 0) * this.w + (i / z | 0)]; if (c < 0) c = f; if (c >= 0) d.set([c >> 16, c >> 8 & 255, c & 255, 255], (j * w + i) * 4); } return { w, h, d }; }
  png(f, z = 1, fond) { const i = this.image(z, fond); writeFileSync(f, encode(i.w, i.h, i.d)); }
}
