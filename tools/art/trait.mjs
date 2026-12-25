// Dessin au pixel, à taille réelle : aucune réduction, aucun dégradé. Une forme = un contour teinté, une ombre, un ton, une lumière.
// Repère : x vers la droite, y vers le haut, un entier = un pixel ; y = 0 est la rangée des semelles.
const hx = c => typeof c === 'number' ? [c >> 16, c >> 8 & 255, c & 255] : [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const nb = a => a.map(v => Math.max(0, Math.min(255, Math.round(v)))).reduce((s, v) => s * 256 + v, 0);
export const mel = (a, b, t) => { const A = hx(a), B = hx(b); return nb(A.map((v, i) => v + (B[i] - v) * t)); };
const memo = new Map();
/** rampe [contour, ombre, ton, lumière] : l'ombre glisse vers le violet, la lumière vers le jaune */
export function rampe(c) { if (Array.isArray(c)) return c; if (typeof c === 'number') c = '#' + c.toString(16).padStart(6, '0'); if (memo.has(c)) return memo.get(c); const [r, g, b] = hx(c), l = (r * .3 + g * .59 + b * .11) / 255, o = mel(nb([r * .74, g * .66, b * .76]), 0x3a2a6a, .1 + l * .1), t = mel(nb([r * .4, g * .33, b * .42]), 0x24143a, .3), k = mel(nb([r * 1.16 + 10, g * 1.15 + 8, b * 1.06 + 3]), 0xfff0c8, .1 + (1 - l) * .06), R = [t, o, nb([r, g, b]), k]; memo.set(c, R); return R; }
export class Dessin {
  constructor(w, h, sol = 8) { this.w = w; this.h = h; this.sol = sol; this.cx = w >> 1; this.p = new Int32Array(w * h).fill(-1); this.t = new Uint8Array(w * h); this.L = []; }
  /** réserve une couche : z croissant = plus près de nous */
  a(z, f) { this.L.push([z, this.L.length, f]); }
  rendre() { this.L.sort((a, b) => a[0] - b[0] || a[1] - b[1]).forEach(l => l[2]()); this.L = []; return this; }
  i(x, y) { const i = x + this.cx, j = this.h - 1 - this.sol - y; return i < 0 || j < 0 || i >= this.w || j >= this.h ? -1 : j * this.w + i; }
  vide() { return new Uint8Array(this.w * this.h); }
  masque(f, m = this.vide()) { for (let j = 0; j < this.h; j++) for (let i = 0; i < this.w; i++) if (f(i - this.cx, this.h - 1 - this.sol - j)) m[j * this.w + i] = 1; return m; }
  poly(P, m) { return this.masque((x, y) => { let d = 0; x += .001; y += .001; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [c, e] = P[j]; if (b > y !== e > y && x < (c - a) * (y - b) / (e - b) + a) d ^= 1; } return d; }, m); }
  /** courbe fermée passant par les points */
  courbe(P, m, n = 5) { const Q = [], N = P.length; for (let i = 0; i < N; i++) { const [a, b, c, d] = [-1, 0, 1, 2].map(k => P[(i + k + N) % N]); for (let s = 0; s < n; s++) { const t = s / n, f = k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3); Q.push([f(0), f(1)]); } } return this.poly(Q, m); }
  /** rangées [y, gauche, droite], interpolées puis arrondies */
  bande(R, m) { R = [...R].sort((a, b) => a[0] - b[0]); return this.masque((x, y) => { if (y < R[0][0] - .5 || y > R.at(-1)[0] + .5) return 0; let k = 0; while (k < R.length - 2 && y > R[k + 1][0]) k++; const [y0, a, b] = R[k], [y1, c, d] = R[Math.min(k + 1, R.length - 1)], t = Math.max(0, Math.min(1, (y - y0) / ((y1 - y0) || 1))); return x >= Math.round(a + (c - a) * t) && x <= Math.round(b + (d - b) * t); }, m); }
  /** membre : chaîne de segments effilés, r = demi-épaisseurs contour compris */
  membre(P, r, m = this.vide()) { for (let k = 0; k < P.length - 1; k++) { const [x0, y0] = P[k], [x1, y1] = P[k + 1], dx = x1 - x0, dy = y1 - y0, q = dx * dx + dy * dy || 1e-6; this.masque((x, y) => { const t = Math.max(0, Math.min(1, ((x - x0) * dx + (y - y0) * dy) / q)), R = r[k] + (r[k + 1] - r[k]) * t, a = x - x0 - dx * t, b = y - y0 - dy * t; return a * a + b * b <= R * R; }, m); } return m; }
  rond(x, y, rx, ry = rx, m) { return this.masque((a, b) => ((a - x) / rx) ** 2 + ((b - y) / ry) ** 2 <= 1, m); }
  et(m, f) { const q = this.vide(); for (let k = 0; k < q.length; k++) if (m[k] && f(k % this.w - this.cx, this.h - 1 - this.sol - (k / this.w | 0))) q[k] = 1; return q; }
  /** peint une forme. om : largeur d'ombre à droite, ob : ombre du bas, lu : liseré de lumière en haut à gauche, trait : 0 = sans contour ; motif(x, y, ton) → ton, couleur ou [rampe, ton] */
  forme(m, c, o = {}) { const R = rampe(c), W = this.w, om = o.om ?? 1, ob = o.ob ?? 0, lu = o.lu ?? 0, tr = o.trait ?? 1, H = this.h, g = (i, j) => i >= 0 && j >= 0 && i < W && j < H && m[j * W + i];
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const k = j * W + i; if (!m[k]) continue; const bord = !g(i - 1, j) || !g(i + 1, j) || !g(i, j - 1) || !g(i, j + 1); let t = 2;
      if (tr && bord) t = 0; else { for (let d = 1; d <= om + tr; d++) if (!g(i + d, j)) t = 1; for (let d = 1; d <= ob + tr && ob; d++) if (!g(i, j + d)) t = 1; if (t === 2 && lu) for (let d = 1; d <= lu + tr; d++) if (!g(i - d, j - d) && !g(i, j - d - 1)) t = 3; }
      let q = R[t], s = t; if (o.motif && t) { const v = o.motif(i - this.cx, H - 1 - this.sol - j, t); if (Array.isArray(v)) { q = rampe(v[0])[v[1]]; s = v[1]; } else if (typeof v === 'number' && v < 4 && v >= 0) { q = R[v]; s = v; } else if (v != null) q = typeof v === 'string' ? nb(hx(v)) : v; } this.p[k] = q; this.t[k] = s === 0 ? 1 : 0; } return m; }
  /** pixel posé à la main */
  px(x, y, c, m) { const k = this.i(Math.round(x), Math.round(y)); if (k < 0 || m && !m[k]) return; this.p[k] = typeof c === 'string' ? nb(hx(c)) : c; this.t[k] = 0; }
  /** dessin posé : lignes de texte, table lettre → couleur ; x, y = coin haut gauche */
  pose(x, y, L, T, o = {}) { L.forEach((l, j) => [...l].forEach((c, i) => { if (T[c] != null) this.px(o.miroir ? x + l.length - 1 - i : x + i, y - j, T[c], o.m); })); }
  ligne(x0, y0, x1, y1, c, m) { const n = Math.max(1, Math.round(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)))); for (let i = 0; i <= n; i++) this.px(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, c, m); }
  /** silhouette : contour extérieur assombri, et complété là où une forme sans trait touche le vide */
  finir(noir = 0x1c1228) { const q = this.p.slice(), W = this.w, H = this.h; for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const k = j * W + i, v = [[-1, 0], [1, 0], [0, -1], [0, 1]].map(([a, b]) => i + a < 0 || j + b < 0 || i + a >= W || j + b >= H ? -2 : (j + b) * W + i + a); if (this.p[k] < 0) { if (v.some(n => n >= 0 && this.p[n] >= 0 && !this.t[n])) q[k] = noir; } else if (this.t[k] && v.some(n => n < 0 || this.p[n] < 0)) q[k] = mel(this.p[k], noir, .55); } this.p = q; return this; }
  dans(im, X, Y) { for (let k = 0; k < this.p.length; k++) if (this.p[k] >= 0) { const c = this.p[k], a = ((Y + (k / this.w | 0)) * im.w + X + k % this.w) * 4; im.d[a] = c >> 16; im.d[a + 1] = c >> 8 & 255; im.d[a + 2] = c & 255; im.d[a + 3] = 255; } }
}
/** le même trait à plus haute définition (portraits) : mesures du sprite, k pixels par mesure */
export class Grand extends Dessin {
  constructor(w, h, k) { super(w, h, 0); this.k = k; this.ox = 0; this.oy = 0; }
  cadre(x, y) { this.ox = x; this.oy = y; }
  X(i) { return (i + .5 - this.w / 2) / this.k + this.ox; } Y(j) { return (this.h / 2 - j - .5) / this.k + this.oy; }
  I(x) { return (x - this.ox) * this.k + this.w / 2; } J(y) { return this.h / 2 - (y - this.oy) * this.k; }
  i(x, y) { const i = Math.floor(this.I(x)), j = Math.floor(this.J(y)); return i < 0 || j < 0 || i >= this.w || j >= this.h ? -1 : j * this.w + i; }
  masque(f, m = this.vide()) { for (let j = 0; j < this.h; j++) for (let i = 0; i < this.w; i++) if (f(this.X(i), this.Y(j))) m[j * this.w + i] = 1; return m; }
  et(m, f) { const q = this.vide(); for (let k = 0; k < q.length; k++) if (m[k] && f(this.X(k % this.w), this.Y(k / this.w | 0))) q[k] = 1; return q; }
  bande(R, m) { R = [...R].sort((a, b) => a[0] - b[0]); return this.masque((x, y) => { if (y < R[0][0] - .5 || y > R.at(-1)[0] + .5) return 0; let k = 0; while (k < R.length - 2 && y > R[k + 1][0]) k++; const [y0, a, b] = R[k], [y1, c, d] = R[Math.min(k + 1, R.length - 1)], t = Math.max(0, Math.min(1, (y - y0) / ((y1 - y0) || 1))); return x >= a + (c - a) * t - .5 && x <= b + (d - b) * t + .5; }, m); }
  forme(m, c, o = {}) { const k = this.k, g = o.motif, ox = this.cx, H = this.h; return super.forme(m, c, { ...o, om: Math.round((o.om ?? 1) * k * .55), ob: Math.round((o.ob ?? 0) * k * .5), lu: Math.round((o.lu ?? 0) * k * .5), motif: g ? (x, y, t) => { const i = x + ox, j = H - 1 - y; return g(Math.round(this.X(i)), Math.round(this.Y(j)), t); } : null }); }
  px(x, y, c, m) { const k = this.k, X = Math.round(this.I(Math.round(x) - .5)), Y = Math.round(this.J(Math.round(y) + .5)); for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) this.pt(X + i, Y + j, c, m); }
  pt(i, j, c, m) { i = Math.round(i); j = Math.round(j); if (i < 0 || j < 0 || i >= this.w || j >= this.h) return; const q = j * this.w + i; if (m && !m[q]) return; this.p[q] = typeof c === 'string' ? nb(hx(c)) : c; this.t[q] = 0; }
  ligne(x0, y0, x1, y1, c, m) { const e = this.k * .3, a = this.I(x0), b = this.J(y0), d = this.I(x1), f = this.J(y1), n = Math.max(1, Math.ceil(Math.hypot(d - a, f - b) * 2)); for (let i = 0; i <= n; i++) { const x = a + (d - a) * i / n, y = b + (f - b) * i / n; for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) if (u * u + v * v <= e * e) this.pt(x + u, y + v, c, m); } }
}
/** mèches d'un portrait : traits qui suivent la largeur de la forme, et un reflet en bandeau */
export function meches(d, m, c, n = 3) { const R = rampe(c), W = d.w, H = d.h; let y0 = H, y1 = 0; const E = []; for (let j = 0; j < H; j++) { let a = -1, b = -1; for (let i = 0; i < W; i++) if (m[j * W + i]) { if (a < 0) a = i; b = i; } E.push([a, b]); if (a >= 0) { y0 = Math.min(y0, j); y1 = j; } } const h = y1 - y0; if (h < 14) return;
  for (let j = y0 + 3; j < y1 - 2; j++) { const [a, b] = E[j], v = (j - y0) / h, l = b - a; if (l < 9) continue; const N = Math.max(1, Math.min(n + 2, Math.round(l / 11))); for (let q = 0; q < N; q++) { const u = (q + .5 + .18 * Math.sin(q * 2.4 + v * 2)) / N, x = Math.round(a + l * u), d0 = .12 + .2 * ((q * 7) % 3) / 2, d1 = .74 + .22 * ((q * 5) % 3) / 2; if (v > d0 && v < d1 && m[j * W + x]) d.pt(x, j, R[1], m); if (v > .1 && v < .3 + .08 * ((q * 3) % 2)) { const X = Math.round(a + l * (u + .42 / N)); if (X < b - 4 && X > a + 3 && m[j * W + X]) { d.pt(X, j, R[3], m); } } } } }
