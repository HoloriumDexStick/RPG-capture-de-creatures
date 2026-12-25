// Squelettes : cinématique inverse et membres par famille anatomique. Repère : z avant, y haut.
import { hypot, sin, cos, abs, max, min, PI, TAU } from './kit.mjs'; import { rotM } from './sculpt.mjs';
export const L3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), plus = (a, b) => a.map((v, i) => v + b[i]), moins = (a, b) => a.map((v, i) => v - b[i]), fois = (a, k) => a.map(v => v * k);
/** coude/genou entre a et b, longueurs l1 l2, plié vers `vers` */
export function ik(a, b, l1, l2, vers) { const d = moins(b, a), L = max(1e-4, hypot(...d)), D = min(L, (l1 + l2) * .999), u = fois(d, 1 / L), x = (l1 * l1 - l2 * l2 + D * D) / (2 * D), h = Math.sqrt(max(0, l1 * l1 - x * x)), k = vers.reduce((s, v, i) => s + v * u[i], 0), n = vers.map((v, i) => v - u[i] * k), nl = hypot(...n) || 1; return plus(plus(a, fois(u, x)), fois(n, h / nl)); }
/** doigts en éventail : p attache du pied au sol */
export function doigts(b, p, o) { const { n = 4, e = .032, l = .06, r = .02, col, gr, gc = '#3a2c34', cap = 0, an = .5, up = .5 } = o; for (let i = 0; i < n; i++) { const t = n > 1 ? i / (n - 1) * 2 - 1 : 0, g = t * an, long = l * (1 - abs(t) * .22), q = [p[0] + t * e * 1.0 + sin(g) * long * .35, max(r * .8, p[1] - r * up), p[2] + cos(g) * long]; b.cap([p[0] + t * e * .8, p[1] + r * .25, p[2]], q, r * 1.05, r, col, { k: r * .5, rel: null }); if (gr) b.cap(plus(q, [sin(g) * r * .5, r * .1, r * .6]), plus(q, [sin(g) * gr, -r * .35, r * .5 + gr]), r * .42, .003, gc, { k: 0, rel: null, gl: .1 }); } }
/** cycle de marche : renvoie [avance, levée] ; appui 60 % du temps */
export const foulee = (a, ph, pas, lev) => { if (!a.walk) return [0, 0]; const t = ((a.t + ph) % 1 + 1) % 1, ap = a.run ? .38 : .6; return t < ap ? [pas * (1 - 2 * t / ap) * a.walk, 0] : (u => [pas * (-1 + 2 * (u * u * (3 - 2 * u))) * a.walk, sin(u * PI) * lev * a.walk])((t - ap) / (1 - ap)); };
/**
 * Membre arrière ou avant d'un quadrupède.
 * h : attache haute (hanche/épaule) déjà transformée ; f : pied au sol ; os [cuisse, jambe, canon] ; type 'ar' | 'av'
 * r : rayons [haut, genou, jarret, canon, pied]
 */
export function patte(b, h, f, os, r, col, o = {}) {
  const ar = o.type !== 'av', pl = o.plante ?? 0; // plante 0 : digitigrade, 1 : plantigrade
  const sol = f, inc = (ar ? 1 : -1) * (o.inc ?? (ar ? .34 : .06)), can = [0, os[2] * cos(inc) * (1 - pl * .85), -os[2] * sin(inc) * (1 + pl)], jar = plus(sol, [can[0], can[1] + (o.rf ?? r[4]) * .6, can[2]]), gen = ik(h, jar, os[0], os[1], ar ? [o.ecart ?? .12, .1, 1] : [o.ecart ?? .12, 0, -1]);
  const rel = o.rel === undefined ? b.rel : o.rel, bas = o.bas ?? null, ba = { k: .035, rel: bas };
  // masse musculaire : ellipsoïde aligné sur la cuisse
  b.cap(L3(h, gen, -.04), L3(h, gen, .62), r[0], r[0] * .82, col, { k: .07, rel, ...o.op }); b.cap(L3(h, gen, .5), gen, r[0] * .78, r[1], col, { k: .05, rel });
  b.cap(gen, L3(gen, jar, .45), r[1], r[1] * .95, col, { k: .045, rel, ...o.op }); b.cap(L3(gen, jar, .4), jar, r[1] * .92, r[2], o.sock2 ?? col, { k: .03, rel: bas });
  b.ell(jar, [r[2] * 1.12, r[2] * 1.15, r[2] * 1.25], o.sock ?? col, ba); b.cap(jar, plus(sol, [0, r[4] * .6, 0]), r[2] * .92, r[3], o.sock ?? col, { ...ba, k: .025 });
  if (o.sabot) { for (const s of [-1, 1]) b.cap(plus(sol, [s * r[4] * .5, r[4] * 1.15, 0]), plus(sol, [s * r[4] * .55, r[4] * .28, r[4] * .85]), r[4] * .62, r[4] * .5, o.sabot, { k: .004, rel: null, gl: .06 }); if (o.fanon) b.ell(plus(sol, [0, r[4] * 1.7, -r[4] * .25]), [r[4] * 1.15, r[4] * .8, r[4] * 1.1], o.fanon, { k: .015, rel }); }
  else if (o.doigts) { b.ell(plus(sol, [0, r[4] * .7, r[4] * .2]), [r[4] * 1.15, r[4] * .78, r[4] * 1.3], o.pied ?? o.sock ?? col, { k: .02, rel: null }); doigts(b, plus(sol, [0, r[4] * .5, r[4] * .9]), { e: r[4] * .95, l: r[4] * 1.15, r: r[4] * .48, col: o.pied ?? o.sock ?? col, ...o.doigts }); }
  return { gen, jar };
}
/** oreille creuse, orientée ; h hauteur, w demi-largeur ; pointe : 1 aiguë, 0 ronde */
export function oreille(q, at, rot, h, w, col, int, o = {}) { q.at(at, rot, e => { const p = o.pointe ?? 1, W = u => w * (p ? (1 - u) ** .75 * (1 + .25 * u) : Math.sqrt(max(0, 1 - (u * 1.02 - .12) ** 2 * 1.05))), g = []; for (let i = 0; i <= 6; i++) g.push([-W(i / 6), h * i / 6, (o.creux ?? .03) * (1 - i / 7)]); const d = []; for (let i = 6; i >= 0; i--) d.push([W(i / 6), h * i / 6, (o.creux ?? .03) * (1 - i / 7)]); e.fin([...g, ...d], o.th ?? .016, col, { k: .02 }); e.fin([...g.map(([x, y, z]) => [x * .62, h * .06 + y * .84, z + .022]), ...d.map(([x, y, z]) => [x * .62, h * .06 + y * .84, z + .022])], .006, int, { k: .002, ln: 0, pat: o.pat }); if (o.poils) for (const s of [-1, 1]) e.cap([s * w * .5, .01, .02], [s * w * .1, h * .45, .045], w * .22, .004, o.poils, { k: .01, rel: null }); }); }
/** mèches libres en bouquet : base p, direction d, n mèches, longueur l */
export function meches(q, p, d, n, l, r, col, o = {}) { const D = hypot(...d), u = fois(d, 1 / D), t = abs(u[1]) > .8 ? [1, 0, 0] : [0, 1, 0], s = [u[1] * t[2] - u[2] * t[1], u[2] * t[0] - u[0] * t[2], u[0] * t[1] - u[1] * t[0]], v = [s[1] * u[2] - s[2] * u[1], s[2] * u[0] - s[0] * u[2], s[0] * u[1] - s[1] * u[0]]; for (let i = 0; i < n; i++) { const g = i * 2.399, a = Math.sqrt((i + .5) / n) * (o.ouv ?? .7), k = l * (1 - .3 * ((i * 7) % 5) / 5), e = [0, 1, 2].map(j => u[j] + (s[j] * cos(g) + v[j] * sin(g)) * a), pb = [0, 1, 2].map(j => p[j] + (s[j] * cos(g) + v[j] * sin(g)) * a * r * 1.6), m = [0, 1, 2].map(j => pb[j] + e[j] * k * .55), f = [0, 1, 2].map(j => pb[j] + e[j] * k + (o.chute ?? [0, -.02, 0])[j]); q.cap(pb, m, r, r * .8, o.cols ? o.cols[i % o.cols.length] : col, { k: r * .5, rel: null, ln: i % 2 }); q.cap(m, f, r * .8, .003, o.cols ? o.cols[i % o.cols.length] : col, { k: r * .4, rel: null, ln: i % 2 }); } }
/** articulation : applique f dans un repère tourné autour de p */
export const joint = (b, p, rot, f) => b.at(p, rot, q => q.at(fois(p, -1), null, f));
export { rotM };
/** rangs d'écailles réelles posées sur une courbe : f(t) centre, R(t) rayon, n rangs, m écailles par rang, arc couvert (deg) */
export function cuirasse(b, f, R, n, m, o) { for (let i = 0; i < n; i++) { const t = i / (n - 1), p = f(t), q = f(min(1, t + .02)), p0 = f(max(0, t - .02)), d = [q[0] - p0[0], q[1] - p0[1], q[2] - p0[2]], r = R(t), arc = typeof o.arc === 'function' ? o.arc(t) : o.arc, k = i & 1, M = m - k, tang = Math.atan2(d[1], -d[2]) * 180 / PI, lac = Math.atan2(d[0], -d[2]) * 180 / PI, long = o.long * (o.ech ? o.ech(t) : 1), lar = r * arc / 57.3 / m * .62;
  b.at(p, [tang, -lac, 0], B => { for (let j = 0; j < M; j++) { const g = (j - (M - 1) / 2) * arc / m; B.at([0, 0, 0], [0, 0, g], s => s.ell([0, r * .97, -long * .25], [lar, .02 * (o.ep ?? 1), long * .78], o.col(i, j, t), { rot: [-(o.leve ?? 11), 0, 0], k: 0, rel: null, pat: l => l.z < -.8 || (abs(l.x) > .84 && l.y > 0) ? { c: o.bord ?? o.col(i, j, t), d: 1 } : abs(l.x) < .1 && l.y > 0 && l.z < .5 ? { c: o.col(i, j, t), d: -1 } : o.pat ? o.pat(l, i, j) : null })); } }); } }
