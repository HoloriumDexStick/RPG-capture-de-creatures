// Boîte à outils anatomique partagée par les créatures.
import { mix } from './color.mjs';
export { mix };
export const { sin, cos, PI, max, min, abs, hypot, floor } = Math;
export const TAU = PI * 2;
/** pose d'animation : idle (t), marche (walk+t), attaque (atk) */
export const pose = (o = {}) => { const t = o.t ?? 0; return { t, s: sin(t * TAU), c: cos(t * TAU), s2: sin(t * TAU * 2), walk: 0, atk: 0, blink: 0, w: p => sin((t + p) * TAU), ...o }; };
/** patte articulée ; ph = phase de marche 0..1 */
export function leg(b, a, hip, foot, r, col, o = {}) {
  const ph = (o.ph ?? 0) + a.t, st = (o.step ?? .16) * a.walk, z = sin(ph * TAU) * st, y = max(0, cos(ph * TAU)) * st * .7;
  const f = [foot[0], foot[1] + y, foot[2] + z], kn = o.knee ?? .06, k = [(hip[0] + f[0]) / 2, (hip[1] + f[1]) / 2, (hip[2] + f[2]) / 2 + kn], [r0, r1, r2] = Array.isArray(r) ? r : [r, r * .85, r * .8];
  b.cap(hip, k, r0, r1, col, { k: .05, ...o, pat: undefined }); b.cap(k, f, r1, r2, o.sock ?? col, { k: .03, ...o, t0: .5 });
  if (o.paw) b.ell([f[0], f[1] - r2 * .1, f[2] + r2 * .35], [r2 * 1.25 * (o.pawS ?? 1), r2 * .85, r2 * 1.5 * (o.pawS ?? 1)], o.paw, { k: .02, ...o, pat: undefined });
  if (o.claw) for (const i of [-1, 0, 1]) b.cap([f[0] + i * r2 * .8, f[1] - r2 * .4, f[2] + r2 * 1.5], [f[0] + i * r2 * .9, f[1] - r2 * .75, f[2] + r2 * 2.2], r2 * .3, .005, o.claw, { k: 0 });
  return f;
}
// ---- motifs
export const belly = (c, thr = -.25, soft = .15) => (l, n) => l.y + l.z * -.35 + sin(l.x * 9) * soft * .3 < thr ? c : null;
export const front = (c, thr = .45) => l => l.z - abs(l.x) * .3 - l.y * .35 > thr ? c : null;
export const stripes = (c, f = 5, w = .3, ax = 'z', bend = .4) => l => { const v = l[ax] * f + abs(l.x) * bend * f * .3; return v - floor(v) < w && l.y > -.45 ? c : null; };
export const rings = (c, n = 4, w = .4, off = 0) => l => { const v = l.t * n + off; return v - floor(v) < w ? c : null; };
export const tip = (c, th = .7) => l => l.t > th ? c : null;
export const spots = (c, f = 3, r = .33) => l => { const u = l.X * f + 31.3, v = l.Y * f + 17.1 + floor(u) * .5, w = l.Z * f + 11.7, a = u - floor(u) - .5, d = v - floor(v) - .5, e = w - floor(w) - .5; return a * a + d * d + e * e * .4 < r * r ? c : null; };
export const veins = (c, f = 3, w = .13, em = 1) => l => { const v = abs(sin(l.X * f * 2.1 + sin(l.Y * f * 1.7) * 1.4) + sin(l.Y * f * 1.9 + sin(l.Z * f * 1.6) * 1.5)) ; return v < w * 2 ? { c, em } : null; };
export const edge = (c, w = .03) => l => l.e < w ? c : null;
export const mixp = (...f) => (l, n) => { for (const g of f) { const r = g(l, n); if (r) return r; } return null; };
export const grad = (c, ax = 'y', at = 0, dither = .12) => l => l[ax] + sin(l.X * 40) * sin(l.Y * 37 + l.Z * 31) * dither > at ? c : null;
/** touffe de feuillage / fourrure */
export function tuft(b, c, r, n, col, o = {}) { for (let i = 0; i < n; i++) { const g = i * 2.4, y = 1 - 2 * (i + .5) / n, q = Math.sqrt(1 - y * y); b.ell([c[0] + cos(g) * q * r * .6, c[1] + y * r * .6 * (o.sy ?? 1), c[2] + sin(g) * q * r * .6], r * (o.sz ?? .55) * (1 - .18 * (i % 3)), o.cols ? o.cols[i % o.cols.length] : col, { bump: [r * .08, 9 / r], fur: .16, k: r * .12, ...o }); } }
/** feuille/plume/pétale : losange souple de a vers b */
export function leaf(b, p, q, w, side, col, o = {}) { const d = [0, 1, 2].map(i => q[i] - p[i]), m = f => [0, 1, 2].map(i => p[i] + d[i] * f), e = (f, s) => m(f).map((v, i) => v + side[i] * w * s); b.fin([p, e(.25, .75), e(.55, 1), e(.8, .6), q, e(.8, -.6), e(.55, -1), e(.25, -.75)], o.th ?? .012, col, o); }
/** flamme ondulante */
export function flame(b, a, p, h, r, cols, o = {}) { const f = o.ph ?? 0; cols.forEach((c, i) => { const s = 1 - i * .3, w = .22 * h * s * a.w(f + i * .15), u = o.lean ?? [0, 0, 0]; b.tube([[p[0], p[1], p[2] + i * r * .55], [p[0] + w * .3 + u[0] * .5, p[1] + h * .4 * s, p[2] + i * r * .55 + u[2] * .5], [p[0] + w + u[0], p[1] + h * s * (1 + .08 * a.w(f + .3)), p[2] + i * r * .4 + u[2]]], t => r * s * (t < .3 ? .75 + t : 1.05 * (1 - (t - .3) / .72) ** .8 + .01), c, { em: 1, k: .02, n: 7, ln: 0 }); }); }
/** crête de cristaux */
export function crystal(b, p, d, r, col, o = {}) { const l = hypot(...d), u = d.map(v => v / l), e = p.map((v, i) => v + d[i] * .72); b.cap(p, e, r, r * .85, col, { k: 0, gl: .12, ...o }); b.cap(e, p.map((v, i) => v + d[i]), r * .85, .004, o.tip ?? col, { k: 0, gl: .12, ...o }); }
