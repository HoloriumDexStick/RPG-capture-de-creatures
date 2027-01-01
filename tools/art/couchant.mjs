// Les Piliers du Couchant : orgues de basalte, cuivre et foudre. À l'échelle d'un Veilleur (1,7 u).
import { sin, cos, abs, floor, max, min, PI, TAU } from './kit.mjs'; import { hash } from './sculpt.mjs';
const { hypot, atan2 } = Math, K = { k: 0 }, R = (i, j = 0) => hash(i * 7 + 23, j * 11 + 5, 31);
const BA = ['#1f1934', '#352c50', '#4c4268', '#655982', '#8a7ea8'], CU = ['#6a3424', '#9c5230', '#c87a42', '#eaa566', '#ffd9a0'], VG = ['#2f6a62', '#4e9a86'], BL = ['#5a3cb0', '#9a7cff', '#e8deff'];
/** basalte : des cassures droites, le haut des pans mangé de lumière */
const bas = (s = 1) => l => { const a = floor((atan2(l.Z, l.X) / TAU + 1) * 6), j = floor(l.Y * 2.2 + hash(a, s, 3) * 3), v = (l.Y * 2.2 + hash(a, s, 3) * 3) % 1, h = hash(a * 3 + j, s, 5); return v < .07 ? BA[0] : v < .14 ? BA[4] : h > .74 ? BA[3] : h < .22 ? BA[1] : null; };
/** fût à six pans, de y0 à y1, rayon r */
const fut = (b, x, z, y0, y1, r, s = 1, c = BA[2], tete = BA[3]) => { const H = (y1 - y0) / 2; for (const a of [0, 60, 120]) b.box([x, y0 + H, z], [r * .866, H, r * .5], c, { k: 0, r: .012, rot: [0, a + s * 13 % 20, 0], pat: l => l.Y > y1 - .035 ? hypot(l.X - x, l.Z - z) > r * .74 ? BA[4] : tete : bas(s)({ X: l.X - x, Y: l.Y, Z: l.Z - z }) }); };
/** bague de cuivre à six pans, vert-de-gris dans les creux */
const bague = (b, x, z, y, h, r, s = 1) => { for (const a of [0, 60, 120]) b.box([x, y, z], [r * .866, h, r * .5], CU[2], { k: 0, r: .01, rot: [0, a + s * 13 % 20, 0], pat: l => l.Y > y + h * .55 ? CU[4] : l.Y < y - h * .5 ? CU[0] : hash(floor(l.X * 11 + 60), floor(l.Z * 11 + 60), s) > .84 ? VG[1] : l.X > x + r * .4 ? CU[1] : null }); };
/** hauteurs des anneaux : reprises telles quelles par src/render/foudre.ts */
export const ANNEAUX = n => Array.from({ length: n }, (_, i) => +(1.02 + (i - (n - 1) / 2) * (n > 4 ? .26 : .32) + .46).toFixed(3));
/** pilier de foudre : n anneaux ; la source finit en pointe, l'autre en coupe */
const pilier = (n, coupe = 0) => b => {
  for (const [i, [x, z, h, r]] of [[.34, .1, .5, .2], [-.3, .22, .36, .21], [-.16, -.3, .6, .22], [.2, -.28, .42, .2], [.08, .36, .24, .2]].entries()) fut(b, x, z, 0, h, r, i + 2);
  fut(b, 0, 0, 0, 2.36, .25, 1); for (const y of ANNEAUX(n)) bague(b, 0, 0, y, .055, .31, 1); bague(b, 0, 0, 2.38, .05, .29, 1);
  if (coupe) { b.cyl([0, 2.5, 0], .12, .08, CU[1], { k: 0, r: .02 }); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; b.cap([cos(a) * .1, 2.56, sin(a) * .1], [cos(a) * .32, 2.78, sin(a) * .32], .075, .05, CU[i % 2 ? 2 : 3], K); } b.ell([0, 2.6, 0], [.18, .07, .18], BL[1], { k: 0, em: 1 }); }
  else { b.cap([0, 2.4, 0], [0, 3.02, 0], .085, .02, CU[3], K); b.ell([0, 2.56, 0], [.15, .13, .15], CU[2], K); b.ell([0, 2.56, .1], [.07, .06, .07], BL[2], { k: 0, em: 1 }); for (let i = 0; i < 3; i++) { const a = i / 3 * TAU + .5; b.tube([[cos(a) * .1, 2.5, sin(a) * .1], [cos(a) * .3, 2.62, sin(a) * .3], [cos(a) * .3, 2.86, sin(a) * .3]], [.04, .014], CU[2], K); } } };
/** bloc de cuivre monté sur galets : on le pousse, et il mange les éclairs */
const cuivre = b => { for (const z of [-.3, .3]) for (const x of [-.3, .3]) b.cyl([x, .1, z], .1, .08, BA[1], { k: 0, r: .015, rot: [90, 0, 0], pat: l => hypot(l.X - x, l.Y - .1) < .045 ? CU[3] : null }); b.box([0, .26, 0], [.46, .09, .46], CU[1], { k: 0, r: .02, pat: l => l.Y > .32 ? CU[3] : abs(abs(l.X) - .36) < .04 || abs(abs(l.Z) - .36) < .04 ? CU[0] : hash(floor(l.X * 14 + 50), floor(l.Z * 14 + 50), 4) > .86 ? VG[1] : null });
  b.box([0, .66, 0], [.37, .32, .37], CU[2], { k: 0, r: .03, pat: l => { const u = abs(l.X) > abs(l.Z) ? l.Z : l.X, e = abs(u) > .31 || l.Y > .92 || l.Y < .39; if (l.Y > .965) return hypot(l.X, l.Z) < .15 ? CU[0] : abs(l.X) > .3 || abs(l.Z) > .3 ? CU[4] : CU[3]; if (e) return CU[3]; const z = abs(u - (abs(l.Y - .66) < .1 ? (l.Y - .66) * -1.6 : l.Y > .66 ? -.02 : .02) * 1) ; return z < .045 && abs(l.Y - .66) < .21 ? CU[4] : hash(floor(u * 12 + 40), floor(l.Y * 12), 6) > .8 ? VG[floor(l.Y * 9) % 2] : hash(floor(u * 7 + 40), floor(l.Y * 7), 7) > .72 ? CU[1] : null; } });
  b.cap([0, .98, 0], [0, 1.3, 0], .07, .02, CU[3], K); for (const x of [-1, 1]) for (const z of [-1, 1]) b.ell([x * .34, 1, z * .34], .055, CU[4], K); };
/** pierre sèche : une dalle ronde cerclée de cuivre, au ras du sol, où la foudre ne tombe jamais */
const seche = b => { b.cyl([0, .02, 0], .46, .02, CU[1], { k: 0, r: .006, pat: l => { const r = hypot(l.X, l.Z), a = (atan2(l.Z, l.X) / TAU + 1) * 12; return r > .4 ? (a % 1 < .12 ? CU[0] : CU[3]) : r > .36 ? CU[0] : r < .1 ? CU[4] : abs(((a / 2) % 1) - .5) < .14 && r < .3 ? CU[2] : hash(floor(l.X * 16 + 40), floor(l.Z * 16 + 40), 9) > .7 ? '#6e628c' : '#5c5078'; } }); };
/** orgues brisées, serrées l'une contre l'autre : elles poussent au pied des parois */
const orgues = (v, H) => b => { const L = Array.from({ length: 9 }, (_, i) => { const a = i * 2.4, d = i ? .2 + .135 * Math.sqrt(i * 2.2) : 0; return [cos(a) * d * 1.25, sin(a) * d * .8, max(.14, H * (1 - d * .9) * (.62 + .6 * R(i, v))), .19 + .05 * R(i, v + 4)]; }); L.forEach(([x, z, h, r], i) => fut(b, x, z, 0, h, r, i + v * 3)); };
/** grande orgue du sommet : sept fûts serrés, une bague de cuivre, une pointe qui ne sert plus */
const colonne = H => b => { for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + .3; fut(b, cos(a) * .36, sin(a) * .36, 0, H * (.5 + .42 * R(i, H * 10 | 0)), .22, i + 3); } fut(b, 0, 0, 0, H, .25, 1); bague(b, 0, 0, H * .93, .06, .31); b.cap([0, H, 0], [0, H + .42, 0], .07, .015, CU[2], K); };
export const COUCHANT = {
  pilier_1: b => pilier(1)(b), pilier_2: b => pilier(2)(b), pilier_3: b => pilier(3)(b), pilier_4: b => pilier(4)(b), pilier_5: b => pilier(5)(b),
  coupe_1: b => pilier(1, 1)(b), coupe_2: b => pilier(2, 1)(b), coupe_3: b => pilier(3, 1)(b), coupe_4: b => pilier(4, 1)(b), coupe_5: b => pilier(5, 1)(b),
  bloc_cuivre: b => cuivre(b), pierre_seche: b => seche(b),
  orgue_bas: b => orgues(1, .62)(b), orgue_bas2: b => orgues(2, .9)(b), orgue_haut: b => orgues(3, 1.9)(b),
  nuage_soir: b => { for (const [x, y, z, r] of [[0, 1.1, 0, .5], [-.62, 1.05, 0, .36], [.62, 1.08, 0, .38], [-.3, 1.42, -.05, .3], [.34, 1.4, -.05, .28], [-1.02, .96, .02, .22], [1.02, .98, .02, .22]]) b.ell([x, y, z], [r, r * .72, r * .7], '#5a3a78', { k: .03, pat: l => l.Y < y - r * .3 ? '#40285c' : l.Y > y + r * .45 ? '#8a5a90' : null }); },
  orgue_1: b => colonne(1.7)(b), orgue_2: b => colonne(2.4)(b), orgue_3: b => colonne(3.2)(b), orgue_4: b => colonne(4.1)(b),
};
