// Le Labyrinthe des Jours passés : dalles de lune et bornes. À l'échelle d'un Veilleur (1,7 u).
import { sin, cos, floor, TAU } from './kit.mjs'; import { hash } from './sculpt.mjs';
const { hypot, atan2 } = Math, K = { k: 0 };
const PI_ = ['#23264a', '#3a3f6c', '#555c90', '#7a83b4', '#a9b2d8'], AR = ['#5d6690', '#8f9ac4', '#c3cdec', '#eef3ff'], LU = '#dfeaff';
/** croissant de lune : dans le grand rond, hors du petit */
const croissant = (x, z, r) => hypot(x, z) < r && hypot(x - r * .42, z + r * .1) > r * .78;
/** le même croissant, en lumière : des perles de plus en plus grosses vers son milieu */
const lune = (b, x, z, r, met, g) => { for (let i = 0; i <= 12; i++) { const a = TAU * (.25 + .5 * i / 12) , k = g * (.35 + sin(i / 12 * TAU / 2)); b.ell(met([x + cos(a) * r, z + sin(a) * r]), [k, g * .5, k], LU, { k: 0, em: 1 }); } };
/** dalle de lune : une pierre ronde cerclée d'argent, douze encoches, un croissant au milieu ; allumée, le croissant brille */
const dalle = on => b => { b.cyl([0, .022, 0], .47, .022, PI_[2], { k: 0, r: .006, pat: l => { const r = hypot(l.X, l.Z), a = (atan2(l.Z, l.X) / TAU + 1) * 12 + .5; if (croissant(l.X, l.Z, .25)) return on ? { c: LU, em: 1 } : AR[2]; if (r > .42) return on ? { c: '#8fb0ff', em: 1 } : AR[2]; if (r > .385) return PI_[0]; if (r > .31 && a % 1 < .16) return on ? AR[3] : AR[1]; return hash(floor(l.X * 15 + 40), floor(l.Z * 15 + 40), 9) > .68 ? PI_[3] : hash(floor(l.X * 9 + 40), floor(l.Z * 9 + 40), 4) < .2 ? PI_[1] : on ? '#4a62b8' : null; } }); if (on) { lune(b, 0, 0, .19, t => [t[0], .05, t[1]], .035); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; b.ell([cos(a) * .435, .045, sin(a) * .435], [.03, .012, .03], AR[3], { k: 0, em: 1 }); } } };
/** borne du labyrinthe : une pierre levée, de travers, un croissant d'argent taillé dans sa face */
const borne = (b, p = 0) => { const pat = l => { const y = l.Y; if (l.Z > .1 && croissant(l.X, .86 - y, .13)) return LU; return y > 1.1 ? PI_[4] : hash(floor(l.X * 12 + 40), floor(y * 9), 3 + p) > .76 ? PI_[3] : hash(floor(l.X * 8 + 30), floor(y * 6 + l.Z * 5), 8 + p) < .2 ? PI_[1] : y < .14 ? PI_[0] : null; };
  b.box([0, .08, 0], [.3, .08, .22], PI_[1], { k: 0, r: .03 }); b.box([0, .64, 0], [.21, .54, .13], PI_[2], { k: 0, r: .05, rot: [0, 0, p ? -4 : 3], pat }); lune(b, 0, 0, .1, t => [t[0] + .02, .86 - t[1], .135], .026); b.cap([-.24, .05, .14], [-.18, .2, .12], .07, .04, PI_[3], K); b.cap([.25, .04, .12], [.2, .14, .1], .06, .04, PI_[1], K); };
/** une case de pont de lune : un carreau de lumière froide, cerclé d'argent, un croissant au milieu */
const pont = b => { b.box([0, .02, 0], [.5, .03, .5], '#3c55b4', { k: 0, r: .002, em: 1, pat: l => { const x = Math.abs(l.X), z = Math.abs(l.Z), e = Math.max(x, z); return { c: e > .465 ? '#8ea8f0' : e > .42 ? '#2c3f94' : croissant(l.X, l.Z, .2) ? '#a9c0ff' : hash(floor(l.X * 12 + 30), floor(l.Z * 12 + 30), 6) > .72 ? '#4a66c8' : '#3c55b4', em: 1 }; } }); };
export const MINUIT = { porte_lune: b => pont(b), dalle_lune: b => dalle(0)(b), dalle_lune_on: b => dalle(1)(b), borne_lune: b => borne(b), borne_lune2: b => borne(b, 1) };
