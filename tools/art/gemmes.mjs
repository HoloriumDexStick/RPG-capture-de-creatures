// Cristaux taillés : bouquets, blocs bruts et cristaux qui flottent. Une seule matière par bouquet, du cœur sombre à la pointe claire.
import { sin, cos, hypot, floor, max, min, PI, TAU } from './kit.mjs';
/** six valeurs, très saturées : la lumière d'un cristal est une couleur, jamais du blanc (seule la dernière, réservée aux arêtes, s'en approche) */
export const GEMMES = {
  rubis: ['#3c0826', '#84103e', '#d01c50', '#ff4a70', '#ff96a2', '#ffdcd6'],
  ambre: ['#4a1a10', '#96400c', '#dc7408', '#ffa41e', '#ffd05c', '#fff2bc'],
  emeraude: ['#04303a', '#046650', '#08a262', '#2edc7c', '#8effa8', '#deffe0'],
  azur: ['#08124e', '#0c2ea6', '#0e5cec', '#1e98ff', '#66d2ff', '#d8f8ff'],
  amethyste: ['#1e0a5a', '#3e1caa', '#6a34ee', '#9a62ff', '#cda0ff', '#f4e6ff'],
  rose: ['#3c0854', '#7a1298', '#c026d0', '#f054ea', '#ff9cf4', '#ffe4fc'],
  nuit: ['#0c0c52', '#2220a0', '#3c42ea', '#5e7cff', '#9cbeff', '#e2f0ff']
};
const HG = (a, b) => { const v = sin(a * 127.1 + b * 311.7) * 43758.5453; return v - floor(v); }, L = [-.55, .5, .67];
/** valeur propre de chaque facette : la lumière vient d'en haut à gauche, et aucune ne ressemble à sa voisine */
const tons = (pl, g) => pl.map(([x, y, z], i) => (x * L[0] + y * L[1] + z * L[2]) / hypot(x, y, z) + (HG(g, i + 50) - .5) * .35);
/** un cristal taillé : six pans inégaux, une pointe de travers où une facette domine, comme un vrai quartz.
 * p = pied, h = longueur, r = rayon, [x, z] = penchant en degrés ; o.feu > 0 : il chante, et rayonne comme une lampe ; o.n = graine ; o.double = deux pointes */
export function gemme(b, p, h, r, [ix, iz], mat, o = {}) {
  const g = o.n ?? p[0] * 31 + p[2] * 17 + h * 7, feu = o.feu ?? 0, V = GEMMES[mat], tour = HG(g, 1) * TAU, pl = [], c = h / 2, em = feu > 0 ? 1 : 2;
  for (let i = 0; i < 6; i++) { const a = tour + (i + (HG(g, i + 2) - .5) * .32) / 6 * TAU; pl.push([cos(a), o.double ? 0 : .035, sin(a), r * (.8 + HG(g, i + 9) * .26)]); }
  // la pointe : une grande facette tournée vers l'avant, les autres plus raides
  const av = floor(HG(g, 20) * 2); for (const s of o.double ? [1, -1] : [1]) for (let i = 0; i < 6; i++) { const a = tour + (i + .5 * (HG(g, i + 21) - .5)) / 6 * TAU, face = sin(a) > .5 && i % 2 === av, e = (face && s > 0 ? 50 : 60 + HG(g, i + 30) * 12) * PI / 180 + (o.double ? .1 : 0), n = [cos(a) * sin(e), cos(e) * s, sin(a) * sin(e)]; pl.push([...n, cos(e) * c + (face ? 0 : HG(g, i + 40) * r * .22)]); }
  if (!o.double) pl.push([0, -1, 0, c]); const ton = tons(pl, g);
  b.at(p, [ix, 0, iz], q => q.gem([0, c, 0], pl, h, hypot(c, r * 1.1) + .02, V[2], { k: 0, em, ln: 0, pat: l => {
    const t = l.t, w = t * h - l.x * (HG(g, l.f + 60) > .5 ? .8 : -.8) - h * (.34 + HG(g, l.f + 70) * .4), e = r * (.3 + HG(g, l.f + 80) * .35);
    // du pied sombre vers la pointe claire, en biais ; un seul reflet par facette, doublé d'un filet ; seules les arêtes éclairées brillent
    let v = (o.double ? 1.05 : .1) + (t + (l.f % 2 ? .55 : -.4) * l.x / h * (.6 + HG(g, l.f + 90))) * (o.double ? .9 : 2) + ton[l.f] * 1.8 + feu * 1.05; if (l.f > 5) v += .3; else if (l.f % 2 && ((w > 0 && w < e) || (w > e + .035 && w < e + .06))) v += .85; if (!o.double && t < .2) v -= (.2 - t) * 6;
    let k = max(0, min(feu > 0 ? 5 : 4, floor(v + .5))); if (l.e < .015 && t > .12 && ton[l.f] > .05) k = min(5, k + 1); return { c: V[k], em }; } }));
}
/** plans d'un rocher anguleux : n côtés qui montent en se resserrant, et un dessus de travers */
const roc = (g, n, r, h, raide = .25, pente = .75) => { const pl = []; for (let j = 0; j < n; j++) { const a = j / n * TAU + HG(g, j + 11) * .8; pl.push([cos(a), raide + HG(g, j + 21) * pente, sin(a), r * (.62 + HG(g, j + 31) * .4)]); } pl.push([HG(g, 41) * .5 - .25, 1, HG(g, 42) * .4, h], [0, -1, 0, .1]); return pl; };
/** gangue : des éclats de roche anguleux serrés au pied d'un bouquet, plus gros derrière ; quelques paillettes de la matière */
export function gangue(b, rx, rz, h, mat, o = {}) {
  const n = o.nb ?? 11, C = o.c ?? ['#4a4a78', '#3e3e68', '#565688']; for (let i = 0; i < n; i++) { const a = i / n * TAU + HG(i, 3) * .5, u = i % 3 ? .82 : .45, x = cos(a) * rx * u, z = sin(a) * rz * u, r = (.3 + HG(i, 5) * .22) * rx * (o.grain ?? 1), H = h * (.65 + HG(i, 7) * .7) * (z < 0 ? 1.25 : .85);
    b.gem([x, 0, z], roc(i, 7, r, H), H * 2, hypot(r * 1.5, H * 1.3) + .03, C[i % C.length], { k: 0, pat: l => HG(floor(l.X * 40), floor(l.Y * 40) + floor(l.Z * 40) * 9) > .965 ? { c: GEMMES[mat][3], em: 2 } : null }); }
}
/** bloc brut : la même matière avant d'être taillée ; de larges facettes, un cœur clair que l'on devine au travers, des bords profonds */
export function bloc(b, [x, y, z], r, h, mat, g) {
  const V = GEMMES[mat], pl = roc(g, 8, r, h, .06, .34); pl.push([-.55, .8, .75, h * .8 + r * .3], [.8, .7, .5, h * .74 + r * .34]); const ton = tons(pl, g);
  b.gem([x, y, z], pl, h * 2, hypot(r * 1.35, h * 1.15) + .04, V[2], { k: 0, em: 2, ln: 0, pat: l => {
    const cx = l.X - x, cy = l.Y - h * .42, coeur = 1 - min(1, hypot(cx / r, cy / (h * .75))), fil = l.X * .9 + l.Y * 1.3 + l.f * 1.7 + sin(l.Y * 6 + l.f) * .06, w = fil * 1.6 - floor(fil * 1.6);
    let v = .75 + coeur * 1.9 + ton[l.f] * 1.9; if (w < .1) v += .8; else if (w > .9) v -= .7; if (l.Y < .14) v -= (.14 - l.Y) * 9; let k = max(0, min(4, floor(v + .5))); if (l.e < .02 && ton[l.f] > .1 && l.Y > .1) k = min(5, k + 1); return { c: V[k], em: 2 }; } });
}
/** bouquet : liste de [x, z, longueur, rayon, penchant x, penchant z] dans une seule matière */
export const bouquet = (b, Q, mat, o = {}) => Q.forEach(([x, z, h, r, ix, iz], i) => gemme(b, [x, o.y ?? .02, z], h, r, [ix, iz], mat, { feu: o.feu, n: (o.n ?? 0) + i * 3.7 + 1 }));
