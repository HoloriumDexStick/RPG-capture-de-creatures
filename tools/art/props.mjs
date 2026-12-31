// Plantes, cristaux et petites choses du sol (arbres : arbres.mjs ; rue : rue.mjs ; intérieurs : mobilier.mjs). u = largeur/hauteur en unités (32 px/unité).
import { sin, cos, abs, floor, PI, TAU, tuft, leaf, flame, rings, veins, spots, mix, grad } from './kit.mjs';
import { gangue, bouquet } from './gemmes.mjs';
import { hash } from './sculpt.mjs';
const R = (i, j = 0) => hash(i * 7 + 13, j * 11 + 5, 3), bark = (c, d = mix(c, '#20142a', .35)) => ({ pat: l => sin(l.Y * 26 + sin(l.X * 30) * 2 + sin(l.Z * 23)) > .72 ? d : null, k: .06, bump: [.012, 14] });
const grass = (cs, n, h, o = {}) => b => { for (let i = 0; i < n; i++) { const x = (i / (n - 1) - .5) * (o.l ?? .92) + (R(i, 2) - .5) * .08, z = (R(i, 5) - .5) * .4, H = h * (.6 + R(i, 9) * .55), dx = (R(i, 3) - .5) * .3; b.tube([[x, -.02, z], [x + dx * .3, H * .55, z], [x + dx, H, z + .05]], [.036, .008], cs[i % cs.length], { n: 5, k: 0, ln: 0, pat: l => l.t < .25 ? mix(cs[0], '#1c2a30', .25) : l.t > .8 ? o.tip : null }); if (o.ear && i % 2 === 0) b.ell([x + dx, H, z + .05], [.035, .11, .035], o.ear, { k: 0, fur: .3 }); } };
const { hypot, min, max } = Math;
/** un pied de champignon : bulbe, collerette, lamelles, chapeau bosselé dont le bord s'éclaircit ; `cap` du centre au bord */
const pied = (b, [x, z, h, r], i, o) => {
  const q = R(i, 21) - .5, dx = q * h * .3, dz = (R(i, 22) - .3) * h * .1, X = x + dx, Z = z + dz, w = r * (o.fin ? .17 : .26), rot = [(R(i, 23) - .35) * .22, 0, -q * .5], e = r * (o.fin ? .64 : .56), st = o.pied;
  b.tube([[x, -.05, z], [x + dx * .15, h * .4, z], [X, h, Z]], t => w * (1.35 - .55 * min(1, t * 2.2) + .12 * t), st, { k: .02, bump: [.008, 16], pat: l => l.t < .16 && sin(l.X * 40 + l.Z * 33) > -.3 ? '#7f9458' : sin(Math.atan2(l.Z - z, l.X - x) * 7 + l.Y * 3) > .82 ? { d: -1 } : null });
  if (!o.fin && r > .3) b.tor([x + dx * .6, h * .72, z + dz * .6], w * .95, w * .24, mix(st, '#fff6e4', .4), { k: .02, sq: .7 });
  // lamelles, puis chapeau
  b.ell([X, h, Z], [r * .93, r * .16, r * .88], o.lame, { k: 0, rot, em: o.em, pat: l => sin(Math.atan2(l.z, l.x) * 30) > .1 ? null : o.em ? { c: mix(o.lame, '#3a6a9a', .35), em: 1 } : { d: -1 } });
  const L = l => { const u = hypot(l.x, l.z), a = Math.atan2(l.z, l.x), n = sin(a * 5 + i * 2) * .05 + sin(a * 11 + i) * .03; return u + n; };
  b.ell([X, h + r * .12, Z], [r, e, r * .95], o.cap[1], { k: .02, rot, bump: [r * .02, 7 / r], pat: l => { const u = L(l), a = Math.atan2(l.z, l.x); if (l.y < -.12) return o.em && sin(a * 22) > .25 ? { c: mix(o.lame, '#2c4c80', .55), em: 1 } : o.lame; if (o.em && u > .95) return { c: o.lame, em: 1 }; if (u > .84) return o.cap[2]; if (u > .62 && sin(a * 17 + i * 3 + sin(a * 5) * 2) > .35) return o.cap[2]; if (u < .3 || u < .5 && sin(a * 9 + i) > .3) return o.cap[0]; return null; } });
  if (!o.fin) b.ell([X - q * r * .3, h + r * .4, Z], [r * .46, r * .34, r * .44], o.cap[0], { k: r * .28, rot });
  // écailles : restes du voile, de tailles inégales, jamais alignées
  for (let k = 0, n = r > .4 ? 13 : r > .24 ? 7 : 4; k < n; k++) { const a = k * 2.39996 + i * 1.7 + R(k, i) * .9, u = .2 + .66 * Math.sqrt((k + .6) / n) + (R(k, i + 5) - .5) * .12, y = Math.sqrt(max(0, 1 - u * u)) * e, s = r * (.05 + R(k, i + 8) * .075) * (1.15 - u * .4); if (sin(a) < -.75) continue; b.ell([X + cos(a) * u * r - sin(rot[2]) * y, h + r * .12 + y + sin(rot[2]) * cos(a) * u * r, Z + sin(a) * u * r * .95], [s * 1.25, s * .6, s], o.tache, { k: 0, em: o.em && k % 4 === 1 ? 1 : 0 }); }
};
const bouquetChampi = (L, o) => b => { L.forEach((q, i) => pied(b, q, i + (o.graine ?? 0), o)); for (let i = 0; i < 9; i++) { const g = i * 2.4, r = .16 + R(i, 31) * .34; b.ell([cos(g) * r, .02, sin(g) * r * .7], [.09 + R(i, 32) * .06, .05, .08], i % 3 ? o.mousse : mix(o.mousse, '#d8e09a', .3), { k: .02, bump: [.012, 26] }); } };
const cactus = (bras, fl) => b => { const c = '#58985e', cote = l => { const a = Math.atan2(l.Z - (l.cz ?? 0), l.X - (l.cx ?? 0)) * 6, v = sin(a); return v < -.78 ? '#3a7450' : v > .82 && sin(l.Y * 46) > .55 ? '#fbf4d8' : v > .5 ? { d: 1 } : null; }, o = { k: .035, pat: cote }; b.tube([[0, -.05, 0], [.02, .5, 0], [0, 1.1, 0], [.02, 1.58, 0]], t => .2 + .045 * sin(PI * t) - .03 * t, c, o);
  for (const [s, y, h, r] of bras) { b.tube([[s * .1, y, .02], [s * .34, y + .02, .04], [s * .46, y + .16, .05], [s * .47, y + h * .6, .05], [s * .45, y + h, .04]], t => r * (1 + .15 * sin(PI * t)), c, { k: .03, pat: l => { const v = sin((l.X - s * .46) * 48), w = sin(l.Y * 46); return v < -.8 ? '#3a7450' : v > .75 && w > .5 ? '#fbf4d8' : null; } }); if (fl) b.ell([s * .45, y + h + r * .9, .05], [.055, .05, .055], '#f4749c', { k: 0 }); }
  if (fl) { for (let i = 0; i < 7; i++) { const g = i / 7 * TAU; b.ell([.02 + cos(g) * .09, 1.8, sin(g) * .09], [.055, .06, .055], '#ee5f92', { k: .008, pat: l => l.y > .3 ? '#ffb4cc' : null }); } b.ell([.02, 1.82, 0], [.05, .04, .05], '#ffe07a', { k: 0 }); }
  for (let i = 0; i < 5; i++) { const g = i * 1.3; b.ell([cos(g) * .3, .02, sin(g) * .24], [.06 + R(i, 2) * .04, .045, .05], '#c8a074', { k: 0, bump: [.01, 20] }); } };
const WD = '#8a5a3a';
const box = (c, h, col, o) => b => b.box(c, h, col, o);
/** écorce : mêmes sillons que les arbres vivants */
const ecorce = (c, o = {}) => ({ k: .05, bump: [.016, 11], pat: l => { const v = sin(l.Y * 13 + sin(l.X * 23 + l.Z * 19) * 2.2); return v > .55 ? (o.braise && v > .9 ? o.braise : { d: -1 }) : v < -.8 ? { d: 1 } : o.mousse && l.Y < .3 && sin(l.X * 17 + l.Z * 9) > .1 ? o.mousse : null; } });
/** branche nue qui se divise : chaque fourche est plus fine et plus tordue ; le bout peut rougeoyer */
const ramure = (b, p, g, pente, l, r, n, c, m, s, bout) => { const q = [p[0] + cos(g) * l * cos(pente), p[1] + sin(pente) * l, p[2] + sin(g) * l * cos(pente) * .6], mi = [(p[0] + q[0]) / 2 + (R(s, 1) - .5) * l * .3, (p[1] + q[1]) / 2 - l * .08, (p[2] + q[2]) / 2 + (R(s, 2) - .5) * l * .2]; b.tube([p, mi, q], [r, r * .52], n || !bout ? c : bout, m); if (n) for (let i = 0; i < 2; i++) ramure(b, q, g + (i ? .75 : -.65) + (R(s, i + 3) - .5) * .5, pente + (i ? .35 : -.18), l * (.62 + R(s, i + 5) * .16), r * .5, n - 1, c, m, s * 2 + i + 1, bout); };
/** arbre mort : pied évasé sur ses racines, fût tordu, cime brisée, charpente nue */
const sec = (c, coeur, o = {}) => B => B.at([0, 0, 0], null, b => {
  const m = ecorce(c, o); b.tube([[0, -.05, 0], [.12, .55, .02], [-.08, 1.15, 0], [.06, 1.75, 0]], t => .23 * (1.1 - t * .5) + (t < .14 ? .1 * (1 - t * 7) : 0), c, m);
  for (let i = 0; i < 6; i++) { const g = i / 6 * TAU + R(i, 40) * .6, l = .42 + R(i, 41) * .2; b.tube([[cos(g) * .12, .26, sin(g) * .12], [cos(g) * l * .62, .1, sin(g) * l * .62], [cos(g) * l, -.05, sin(g) * l]], [.115, .035], c, m); }
  // cime cassée net : éclats dressés, bois clair à cœur
  for (let i = 0; i < 6; i++) { const g = i / 6 * TAU + .3, h = .16 + R(i, 7) * .26; b.cap([.06 + cos(g) * .075, 1.66, sin(g) * .075], [.07 + cos(g) * .095, 1.76 + h, sin(g) * .095], .045, .012, i % 2 ? c : coeur, { k: .015 }); }
  b.ell([.06, 1.78, .01], [.09, .05, .08], coeur, { k: .01 });
  ramure(b, [.1, .98, .04], .1, .62, .72, .115, 2, c, m, 3, o.bout); ramure(b, [-.06, 1.3, .03], 2.85, .7, .66, .1, 2, c, m, 5, o.bout); ramure(b, [.02, 1.55, -.05], -1.1, 1.05, .5, .075, 1, c, m, 9, o.bout); ramure(b, [.06, .62, .1], 2.5, .3, .3, .06, 0, c, m, 4, o.bout);
  // creux du pic
  b.ell([.07, .82, .2], [.075, .115, .06], '#2a1a26', { k: .015 }); b.tor([.07, .82, .205], .085, .02, coeur, { k: .02, sq: 1, rot: [82, 0, 0] });
  if (o.apres) o.apres(b);
}, 1.28);
const etagere = (b, L, c) => L.forEach(([x, y, z, r]) => { b.ell([x, y, z], [r, r * .28, r * .8], c, { k: 0, pat: l => l.y < -.1 ? '#f4e2c0' : null }); });
export const PROPS = {
  mort: { w: 2, h: 3, draw: sec('#7c6a62', '#d8bc94', { mousse: '#7f9a54', apres: b => { etagere(b, [[-.2, .5, .12, .11], [-.24, .66, .08, .085], [-.17, .78, .1, .06]], '#d08a4c'); tuft(b, [-.3, .02, .26], .12, 6, '#8aa055'); tuft(b, [.34, .02, .24], .1, 5, '#a8a858'); } }) },
  charbon: { w: 2, h: 3, draw: sec('#463a42', '#ff9a3a', { braise: '#ff7a2a', bout: '#c8502c', apres: b => { b.ell([.07, .82, .23], [.05, .08, .04], '#ffb84a', { k: 0, em: 1 }); } }) },
  cactus: { w: 2, h: 2, draw: cactus([[1, .55, .62, .1], [-1, .78, .5, .12]], 1) },
  cactus2: { w: 2, h: 2, draw: cactus([[1, .72, .4, .1]], 0) },
  champignon: { w: 2, h: 2, draw: bouquetChampi([[.08, -.08, 1.12, .56], [-.42, .16, .66, .34], [.46, .24, .4, .23]], { cap: ['#8a4434', '#b4644a', '#dc9c70'], pied: '#e6d6ba', lame: '#ecd6ae', tache: '#f0e0c2', mousse: '#6f8c4c' }) },
  champi_bleu: { w: 2, h: 2, draw: bouquetChampi([[.06, -.1, 1.34, .36], [-.32, .1, .92, .27], [.36, .14, .7, .22], [-.08, .3, .42, .15], [-.5, .3, .3, .11]], { fin: 1, em: 1, graine: 4, cap: ['#34467e', '#44699c', '#64a0bc'], pied: '#aab4d0', lame: '#7ad4d0', tache: '#a4e8e6', mousse: '#58807a' }) },
  buisson_sec: { w: 1, h: 1, draw: b => { const m = { k: .01, pat: l => sin(l.Y * 40 + l.X * 23) > .7 ? { d: -1 } : null }; for (let i = 0; i < 7; i++) { const g = i / 7 * TAU + R(i) * .5; ramure(b, [cos(g) * .05, 0, sin(g) * .05], g, .75 + R(i, 2) * .4, .3 + R(i, 4) * .1, .034, 2, i % 2 ? '#a8845a' : '#8a6848', m, i + 2, '#c8a470'); } for (let i = 0; i < 10; i++) { const g = i * 2.4; b.ell([cos(g) * (.18 + R(i, 6) * .2), .3 + R(i, 7) * .24, sin(g) * .2], [.035, .02, .03], i % 3 ? '#c89a4c' : '#b0683c', { k: 0 }); } } },
  ronces: { w: 1, h: 1.2, draw: b => { for (let i = 0; i < 9; i++) { const x = (i / 8 - .5) * .8, d = (R(i) - .5) * .9; b.tube([[x, 0, (R(i, 2) - .5) * .4], [x + d * .5, .5, .15], [x + d, .85, 0], [x + d * 1.2, .35, .1]], [.06, .03], i % 2 ? '#6a4a6a' : '#54406a', { k: 0, pat: l => sin(l.t * 40) > .8 ? '#e8b0d0' : null }); } for (const [x, y] of [[-.2, .6], [.22, .75], [.05, .35]]) b.ell([x, y, .3], [.09, .09, .05], '#e85a9a', { k: 0 }); } },
  herbe: { soft: 1, w: .6, h: .75, draw: grass(['#4f9a4c', '#6fb853', '#8ccc5c'], 6, .46, { l: .36 }) },
  herbe2: { soft: 1, w: .6, h: .75, draw: grass(['#5aa650', '#7cc056', '#9ad862'], 6, .38, { l: .36 }) },
  herbe_seche: { soft: 1, w: .6, h: .75, draw: grass(['#c0a050', '#dcc068', '#a88a48'], 6, .45, { l: .36 }) },
  herbe_marais: { soft: 1, w: .6, h: .9, draw: grass(['#5a7a4a', '#7a9450', '#46664a'], 6, .5, { l: .36, ear: '#7a5038' }) },
  herbe_neige: { soft: 1, w: .6, h: .75, draw: grass(['#7aa8b8', '#a8d0dc', '#5f8ca8'], 6, .4, { l: .36, tip: '#ffffff' }) },
  herbe_cendre: { soft: 1, w: .6, h: .75, draw: grass(['#5a4a54', '#74606a', '#473a48'], 6, .42, { l: .36, tip: '#ff8a3a' }) },
  herbe_reve: { soft: 1, w: .6, h: .75, draw: grass(['#7a6ad0', '#9a8af0', '#5f58b8'], 6, .44, { l: .36, tip: '#ffe0ff' }) },
  ble: { soft: 1, w: .6, h: 1, draw: grass(['#d8a840', '#ecc458', '#c08f38'], 6, .62, { l: .36, ear: '#f0cc60' }) },
  stalagmite: { w: 1, h: 1.6, draw: b => { for (const [x, z, h, r] of [[0, 0, 1.3, .24], [.28, .1, .7, .16], [-.26, .08, .85, .17]]) b.cap([x, 0, z], [x, h, z], r, .02, '#7a7490', { bump: [.03, 9], k: .05, pat: l => sin(l.Y * 22 + sin(l.X * 9)) > .75 ? '#5a5478' : null }); } },
  cristaux: { w: 1.2, h: 1.4, draw: b => { gangue(b, .34, .24, .1, 'azur', { nb: 9 }); bouquet(b, [[.02, -.06, 1.16, .15, -3, -5], [-.17, 0, .74, .115, 2, 17], [.2, .02, .56, .1, 4, -25], [-.04, .16, .4, .09, 18, 6], [-.28, .1, .32, .07, 12, 42]], 'azur', { n: 3 }); } },
  cristaux_r: { w: 1.2, h: 1.4, draw: b => { gangue(b, .34, .24, .1, 'rose', { nb: 9 }); bouquet(b, [[-.05, -.05, 1.02, .145, -2, 6], [.17, -.02, .8, .115, 0, -14], [-.22, .06, .46, .095, 8, 32], [.12, .16, .36, .085, 20, -12]], 'rose', { n: 9 }); } },
  corail: { w: 1.2, h: 1.2, draw: b => { b.ell([0, .05, 0], [.26, .1, .2], '#b0a2a8', { k: .03, bump: [.02, 14] }); for (let i = 0; i < 6; i++) { const g = i / 6 * TAU + .3; ramure(b, [cos(g) * .1, .06, sin(g) * .07], g, 1 + R(i, 3) * .25, .34 + R(i, 1) * .12, .095, 2, i % 2 ? '#f0787c' : '#ff9a84', { k: .025, pat: l => sin(l.X * 52) * sin(l.Y * 49) * sin(l.Z * 53) > .5 ? '#ffd8c8' : null }, i + 3, '#ffeadc'); } } },
  nenuphar: { w: 1, h: .5, draw: b => { for (const [x, z, r] of [[-.1, 0, .3], [.26, .16, .17], [.2, -.2, .15]]) b.ell([x, .03, z], [r, .045, r], '#6cbc5c', { k: 0, pat: l => abs(l.x - l.z * .4) < .06 && l.z > 0 ? '#2f6a5a' : null }); for (let i = 0; i < 7; i++) { const g = i / 7 * TAU; leaf(b, [-.1, .05, 0], [-.1 + cos(g) * .16, .17, sin(g) * .16], .05, [-sin(g), 0, cos(g)], '#fbc0dc'); } b.ell([-.1, .09, 0], .04, '#ffe070', { k: 0 }); } },
  ossements: { w: 2, h: 1.4, draw: b => { const c = '#eee0c4'; for (let i = 0; i < 5; i++) b.sym(s => b.tube([[0, .1 + .75 - i * .1, -.3 + i * .1], [s * (.55 - i * .05), .7 - i * .08, -.2 + i * .12], [s * (.6 - i * .06), 0, -.1 + i * .14]], [.05, .03], c, { k: .01 })); b.cap([0, .9, -.4], [0, .3, .4], .07, .05, c, { bump: [.02, 20] }); } },
  souche: { w: 1, h: .8, draw: b => { const c = '#7a5440', m = ecorce(c, { mousse: '#7a9a4a' }); b.cyl([0, .2, 0], .28, .24, c, { ...m, r: .03, top: .9 }); for (let i = 0; i < 6; i++) { const g = i / 6 * TAU + .4, l = .42 + R(i, 3) * .14; b.tube([[cos(g) * .2, .2, sin(g) * .2], [cos(g) * l * .8, .07, sin(g) * l * .8], [cos(g) * l, -.04, sin(g) * l]], [.09, .03], c, m); }
    // coupe : aubier clair, cernes, fente, et la languette laissée par la chute
    b.cyl([0, .435, 0], .245, .018, '#dcb482', { k: 0, pat: l => { const d = Math.hypot(l.X + .02, l.Z), a = Math.atan2(l.Z, l.X); return d > .222 ? '#8a5e42' : abs(a - .9) < .07 && d > .04 ? '#7a4c34' : sin(d * 118 + sin(a * 3) * .9) > .5 ? '#b98a5a' : d < .035 ? '#a87448' : null; } }); for (let i = 0; i < 4; i++) b.cap([-.16 + i * .035, .43, -.17], [-.17 + i * .04, .52 + R(i, 8) * .14, -.18], .024, .008, i % 2 ? '#dcb482' : '#b98a5a', { k: 0 });
    etagere(b, [[.24, .26, .16, .09], [.27, .17, .13, .065]], '#c8683c'); tuft(b, [-.3, .02, .2], .12, 6, '#6db257'); tuft(b, [.2, .02, .34], .09, 5, '#8bcb63'); } },
  marmite: { w: 1.2, h: 1.2, draw: b => { b.ell([0, .36, 0], [.36, .34, .34], '#4a4458', { k: 0 }); b.tor([0, .62, 0], .3, .05, '#6a6478', { k: 0 }); b.cyl([0, .62, 0], .27, .02, '#9ad06a', { k: 0, em: 1 }); b.ell([.1, .67, .05], .06, '#c8f08a', { k: 0, em: 1 }); } },
  ruche: { w: 1.3, h: 1.5, draw: b => { b.box([0, .14, 0], [.4, .05, .36], WD, { k: 0 }); for (const x of [-.3, .3]) b.cap([x, 0, 0], [x, .12, 0], .05, .05, WD, { k: 0 }); for (let i = 0; i < 6; i++) b.tor([0, .27 + i * .135, 0], [.3, .33, .32, .27, .19, .08][i], .085, i % 2 ? '#e8b850' : '#d09a3a', { k: .02 }); b.ell([0, .36, .38], [.09, .07, .05], '#3a2230', { k: 0 }); } },
  panier: { w: .8, h: .8, draw: b => { b.cyl([0, .2, 0], .24, .17, '#c8965a', { top: 1.15, k: 0, pat: l => (floor(l.Y * 16) + floor(Math.atan2(l.z, l.x) * 4)) % 2 ? '#a0703e' : null }); b.tube([[-.24, .36, 0], [-.18, .62, 0], [.18, .62, 0], [.24, .36, 0]], [.03, .03], '#a0703e', { k: 0 }); b.ell([0, .37, 0], [.21, .08, .19], '#e8c080', { k: 0 }); b.box([.1, .4, .1], [.12, .02, .12], '#e85a5a', { k: 0, rot: [10, 20, 8] }); } },
};
for (const p of Object.values(PROPS)) p.draw ??= box;
