// La Serre oubliée, au bout du quatrième chemin : le parc, la grande serre, le jardin du fond.
import { MB, R, E, or, not, and, ruban, Shape } from '../../world/builder'; import { P, souple, bord, pied, sylve, clairiere, barre } from './outils'; import { verdure } from '../../world/enigmes'; import { noise2 } from '../../core/rng';
/** allée aux largeurs inégales */
const allee = (p: [number, number, number][]): Shape => { const q = souple(p.map(([x, z]): P => [x, z])); return ruban(q.map(([x, z]): [number, number, number] => { let w = 0, s = 0; for (const [a, c, v] of p) { const k = 1 / (1 + Math.hypot(a - x, c - z) ** 3); w += k * v; s += k; } return [x, z, w / s]; })); };
/** le tour d'un bâtiment de verre : une courbe fermée. `dans` = les cases du dedans ; `murs` pose les pans, un tous les deux pas : hauts au nord et sur les côtés, au ras du soubassement au sud, pour ne jamais cacher le héros */
const verriere = (pts: P[]) => {
  const n = pts.length, g = (i: number) => pts[(i + n) % n], C: P[] = []; for (let i = 0; i < n; i++) for (let t = 0; t < 16; t++) { const w = t / 16, [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)], f = (j: 0 | 1) => .5 * (2 * b[j] + (c[j] - a[j]) * w + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * w * w + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * w * w * w); C.push([f(0), f(1)]); }
  const inte = (x: number, z: number) => { let o = false; for (let i = 0, j = C.length - 1; i < C.length; j = i++) { const [a, b] = C[i], [c, d] = C[j]; if (b > z !== d > z && x < (c - a) * (z - b) / (d - b) + a) o = !o; } return o; }, dans: Shape = (x, z) => [[.5, .5], [.02, .5], [.98, .5], [.5, 0], [.5, .98]].every(([a, c]) => inte(x + a, z + c));
  return { dans, murs: (b: MB, sauf: Shape) => { let tot = 0; const D = C.map((p, i) => { const q = C[(i + 1) % C.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]); tot += l; return l; }), k = Math.round(tot / 1.98), pas = tot / k; let i = 0, reste = 0; for (let u = 0; u < k; u++) { const s = (u + .5) * pas; while (reste + D[i] < s) reste += D[i++]; const p = C[i], q = C[(i + 1) % C.length], t = (s - reste) / D[i], x = p[0] + (q[0] - p[0]) * t, z = p[1] + (q[1] - p[1]) * t; let nx = q[1] - p[1], nz = p[0] - q[0]; const l = Math.hypot(nx, nz); nx /= l; nz /= l; if (inte(x + nx * .3, z + nz * .3)) { nx = -nx; nz = -nz; } if (sauf(Math.floor(x), Math.floor(z))) continue; let h = 0; for (const e of [.8, 1.6]) for (const c of [-1.4, 0, 1.4]) { const a = Math.floor(x - nx * e - nz * c), d = Math.floor(z - nz * e + nx * c); if (b.in(a, d) && dans(a, d)) h = Math.max(h, b.m.height[b.i(a, d)]); } b.prop(nz < .12 ? 'vitrage' : 'vitrage_bas', x, z, { r: 0, rot: Math.atan2(-nx, -nz) * 57.2958, flip: false, y: h }); } return b; } };
};
/** le parc, dehors, derrière les vitres : de grands arbres au nord et sur les côtés, des buissons au sud pour laisser voir */
const parc = (b: MB, dans: Shape, sud: number) => b.each(not(dans), (_i, x, z) => { const pres = [-2, -1, 0, 1, 2].some(j => [-2, -1, 0, 1, 2].some(i => b.in(x + i, z + j) && dans(x + i, z + j))); if (pres || noise2(x * 1.9, z * 1.9, 41) < (z > sud ? .68 : .56)) return; b.prop(z > sud ? b.r.chance(.7) ? 'buisson' : 'buisson_baies' : b.r.chance(.6) ? 'chene2' : 'chene', x + .5 + b.r.next() * .5, z + .5, { r: .3, s: .95 + b.r.next() * .3 }); });
/** de grands nénuphars sur l'eau, bien espacés, jamais là où une liane peut passer pour les fleurs */
const nenuphars = (b: MB, libre: Shape, n = .3) => {
  const C: P[] = [], L: [number, number, number][] = b.m.props.filter(p => p.id === 'bonde').map(p => [p.x, p.z, 2]); b.each(libre, (_i, x, z) => { if (![-1, 0, 1].some(i => [-1, 0, 1].some(j => !libre(x + i, z + j)))) C.push([x, z]); });
  for (const [x, z] of C.map(c => [b.r.next(), c] as const).sort((a, c) => a[0] - c[0]).map(c => c[1])) { const X = x + .3 + b.r.next() * .4, Z = z + .3 + b.r.next() * .4, e = b.r.chance(n) ? 1.75 : 3.4; if (L.some(([a, c, f]) => Math.hypot(a - X, c - Z) < Math.max(e, f))) continue; L.push([X, Z, e > 2 ? 2.4 : 1.6]); b.prop(b.r.chance(.3) ? 'victoria_fleur' : 'victoria', X, Z, { r: 0, s: .72 + b.r.next() * .5, rot: Math.floor(b.r.next() * 360), y: b.m.height[b.i(x, z)] - .14 }); }
  return b;
};
/**
 * La grande serre : une jungle sous verre, à moitié noyée. On n'y nage pas : les nénuphars géants ont des épines.
 *  - les grandes lianes poussent vers le jour, de six cases, et font des ponts. Une manivelle choisit le côté ouvert de la verrière, pour toutes à la fois ;
 *  - par l'est, deux ponts du même côté se suivent, puis il faut rapprocher un bac de la rive ; par l'ouest, un bac à mettre dans l'axe d'un îlot ;
 *  - les deux chemins se retrouvent sous la terrasse, où tombe l'eau de la citerne ; la porte du jardin est au bout ;
 *  - de la terrasse, une grille ramène d'un coup à l'entrée.
 */
export const grande_serre = () => {
  const b = new MB('grande_serre', 'La grande serre', 'serre', 62, 62, { ground: 'terreau', side: 'f_serre', music: 'reve', sub: 'Tout y pousse vers le jour', seed: 1187, base: 2, amb: 'foret', verriere: true });
  const V = verriere([[14.6, 61], [14.4, 55.4], [8, 52.6], [3, 46.4], [3.2, 39], [6, 32.6], [5, 25], [6, 16], [12, 8.6], [21, 5], [31, 3.2], [43, 4.8], [52, 8.4], [57, 15], [56.4, 24], [58.4, 32], [58, 41], [54, 48.4], [46, 52], [37, 52.8], [28, 55.2], [21.8, 55.6], [21.4, 61]]), { dans } = V;
  const A = or(E(17, 48, 9, 6, .12), R(14, 50, 8, 12)), B = E(33.4, 47.4, 5, 3.6, .16), C = or(E(49.6, 42, 6, 6.6, .13), E(56, 46, 3.4, 2.8, .2), E(45, 45.6, 3, 2.2, .1)), D = or(E(14.6, 33.4, 7.6, 4.6, .13), E(19.6, 32.4, 3, 2.6, .1)), N = E(7.6, 41.2, 3, 2.2, .2), F = or(E(50, 26, 6.6, 5.4, .13), E(55, 29, 3.4, 3, .2)), GG = or(E(33.2, 22.4, 6.2, 5, .13), R(31, 12, 4, 8)), H = or(E(9.6, 23.6, 4, 3.6, .16), allee([[9.6, 25, 4], [10.4, 30, 4]])), I = E(29.6, 34.4, 4.4, 3.4, .16), J = E(41, 34.4, 3, 2.5, .16), K = E(21, 24, 3, 2.3, .16);
  const T = or(allee([[9, 15, 6], [14, 10.6, 8], [24, 9, 10], [33, 9, 8], [43, 9.6, 9]]), R(38, 5, 10, 8), E(51, 11.4, 4, 3, .2), and(dans, (x, z) => z < 8 || x > 50 && z < 13)), bas = or(A, B, C, D, N, F, GG, H, I, J, K), sol = or(bas, T), sas = R(41, 0, 4, 6);
  b.level(() => true, 2).level(T, 4); b.bassin(and(dans, not(sol)));
  const cuve = or(E(24.6, 9.6, 2.9, 2.4, .1), R(23, 10, 3, 4)); b.lake(and(cuve, dans), 'bassin');
  b.path([[18, 62], [18, 52]], 4, 'carreaux'); b.path([[33, 21], [33, 13]], 2, 'carreaux'); b.path(souple([[33, 11], [38, 10], [43, 9.4]]), 3, 'carreaux').path([[43, 10], [43, -1]], 2, 'carreaux'); b.path(souple([[33, 11], [28.4, 12]]), 2, 'carreaux').path(souple([[21, 9], [14, 11], [9, 16]]), 2, 'carreaux').path([[9, 21], [9, 24]], 2, 'carreaux');
  b.stairs(32, 14, 'n', 2).stairs(8, 18, 'n', 2);
  b.each(not(dans), (i, x, z) => { b.m.solid[i] = 1; b.m.path[i] = 0; b.m.water[i] = 0; b.m.height[i] = sas(x, z) ? 4 : 2; }).paint(not(or(dans, sas)), 'herbe');
  // les manivelles, et les pieds des grandes lianes
  const M = (n: number, x: number, z: number) => b.enigme('verriere', 'gs_m' + n, x, z, { dir: 's' }), L = (id: string, x: number, z: number) => b.enigme('liane', 'gs_' + id, x, z), bac = (id: string, x: number, z: number) => b.enigme('bloc', 'gs_b' + id, x, z, { aspect: 'bac' }).enigme('liane', 'gs_v' + id, x, z, { air: 'gs_b' + id });
  M(1, 19, 45); M(2, 47, 41); M(3, 17, 32); M(4, 51, 24); M(5, 20, 24);
  L('ab', 23, 47); L('ad', 15, 44); L('bc', 36, 46); L('cf', 49, 37); L('di', 19, 34); L('ij', 32, 34); L('dn', 9, 34); L('kg', 22, 23); L('gk', 29, 22); bac('f', 51, 26); bac('d', 13, 33);
  // la grille de l'ouest ne s'ouvre que d'en haut
  b.enigme('levier', 'gs_l', 8, 24, { txt: 'Un levier de fonte, sous la mousse. Il tient la grille d’en bas.' }).porte('gs_g', 'e_gs_l', 'grille', [[8, 28], [9, 28], [10, 28], [11, 28]]);
  b.warp(15, 61.2, 6, .8, 'serre', 41, 29, 's').warp(42, 4, 2, .8, 'jardin_songes', 20, 45.4, 'n');
  V.murs(b, (x, z) => z > 59 || x > 40 && x < 45 && z < 6);
  // le sas du jardin : un couloir de verre qui s'en va vers le nord
  for (const z of [1, 3]) b.prop('vitrage', 40.9, z, { r: 0, rot: 90, flip: false, y: 4 }).prop('vitrage', 45.1, z, { r: 0, rot: -90, flip: false, y: 4 });
  // la porte du jardin : deux pans, deux colonnes
  for (const x of [40.4, 45.6]) b.prop('colonne_fer', x, 5.2, { r: .3 }); for (const x of [15.4, 21.2]) b.prop('colonne_fer', x, 52.6, { r: .3 });
  b.npc({ id: 'gs1', look: 'villageoise:3', x: 33, z: 47, dir: 'o', trainer: 'gs1', sight: 5 }).npc({ id: 'gs2', look: 'sorciere:2', x: 32, z: 18, dir: 's', trainer: 'gs2', sight: 4 }).npc({ id: 'gs3', look: 'garde:2', x: 52, z: 42, dir: 'o', trainer: 'gs3', sight: 5, move: 'guet' }).npc({ id: 'botaniste', look: 'marchand:4', x: 21, z: 49, dir: 'o', talk: 'botaniste' });
  b.chest('gs1', 41, 34, 'elixir', 1).chest('gs2', 6, 41, 'or', 3).chest('gs3', 29, 35, 'heures', 4).chest('gs4', 54, 45, 'fruit_mag', 2).chest('gs5', 51, 10, 'nectar', 3).chest('gs6', 13, 9, 'argent', 5).chest('gsh1', 55, 30, 'poussiere', 2, true);
  b.sign(20, 53, 'GRANDE SERRE\nLes bassins sont profonds, et les nénuphars ont des épines.\nUne liane fait six pas. Pas un de plus.');
  // les grandes plantes : derrière, jamais devant un passage
  const haut: [string, number, number, number?][] = [['bananier', 11, 45], ['fougere_arbre', 14, 42.6], ['fougere_arbre', 21.6, 43.6], ['bananier', 24, 44.8], ['fougere_arbre', 31, 45], ['bananier', 45.8, 38.6], ['fougere_arbre', 53.4, 38.4], ['bananier', 55.6, 44.2], ['fougere_arbre', 10.4, 30.8], ['bananier', 14, 29.6], ['fougere_arbre', 28, 32.2], ['fougere_arbre', 41.2, 32.4], ['bananier', 46.4, 22.6], ['fougere_arbre', 53.6, 21.8], ['bananier', 29.6, 19.2], ['fougere_arbre', 36.8, 19], ['fougere_arbre', 5, 39.4], ['fougere_arbre', 7.4, 21.6], ['bananier', 16.4, 7.6], ['fougere_arbre', 20.4, 6.6], ['bananier', 29.6, 6.4], ['fougere_arbre', 34.6, 6], ['bananier', 48.6, 7], ['fougere_arbre', 53.6, 10.4], ['fougere_arbre', 10.6, 12]];
  for (const [id, x, z] of haut) b.prop(id, x + .5, z + .5, { s: .9 + b.r.next() * .3, r: id === 'bananier' ? .38 : .28 });
  const terre: Shape = (x, z) => { const i = b.i(x, z); return dans(x, z) && !b.m.solid[i] && !b.m.water[i] && !b.m.ramp[i] && !b.m.path[i]; }, rive = and(terre, bord(not(terre)));
  b.zone(1, 'songes', and(terre, or(E(13, 49, 4, 3, .3), E(51, 43, 3.4, 2.6, .3), E(33, 22, 3.6, 2, .3), E(16, 34, 3, 2, .3), E(50, 27, 3.6, 2, .3), E(40, 10, 5, 2, .3), E(17, 10, 4, 2, .3))), ['fougere', 'herbe', 'fougere', 'herbe2'], .7);
  b.scatter([['monstera', 5], ['heliconia', 4], ['orchidee', 3]], .34, rive, { sep: .9 }).scatter([['monstera', 3], ['orchidee', 3], ['orchidee_or', 2], ['heliconia', 2], ['fougere', 5], ['petits_champi', 1]], .16, terre);
  // dehors : le parc, derrière les vitres
  parc(b, or(dans, sas), 48);
  const m = b.done(), U = verdure(m), eau: Shape = (x, z) => { const i = b.i(x, z); return b.in(x, z) && !!m.water[i] && m.height[i] === 2 && !U[i]; }; b.prop('bonde', 45.5, 50.5, { r: 0 }); nenuphars(b, eau);
  b.light(20.5, 52, 2, 0xffd890, 5, 7).light(32.6, 16, 2, 0xa8f0d0, 5, 7).light(43, 7, 2, 0xffc8e8, 6, 7); return b.spawn(17, 57).m;
};
/**
 * La Serre oubliée, au bout du quatrième chemin : un parc rendu à lui-même, enroulé autour d'un palais de verre.
 *  - on arrive par le plateau, au nord-ouest : la verrière brille par-dessus les arbres, tout près, et le terrain en écarte ;
 *  - il faut descendre, traverser le bois et faire le tour jusqu'à la cour, au sud ;
 *  - un bassin à épines la sépare du perron. Un miroir à soleil : vers le nord, deux lianes mènent au palais ; vers l'est, une autre passe le canal. La règle de la serre se montre sans danger ;
 *  - l'eau sort du pied du perron, emplit le bassin, et s'en va par un canal jusqu'à l'étang de l'est ;
 *  - au retour, l'escalier de l'est monte au belvédère, d'où l'on saute droit sur le plateau de l'entrée.
 */
export const serre = () => {
  const b = new MB('serre', 'La Serre oubliée', 'foret', 74, 68, { ground: 'foret', side: 'f_terre', music: 'foret', sub: 'Il y avait bien un quatrième chemin', seed: 1193, amb: 'foret' }), va = (p: P[], w = 2, g = 'terre') => b.path(souple(p), w, g);
  const nord = or(allee([[17, -2, 13], [16, 7, 14], [24, 13, 10], [12, 19, 14], [10, 27, 10]]), E(24, 13, 8, 5, .16), E(30, 18, 6, 3.4, .14)), perron = E(41.5, 24, 14.4, 7.4, .07), est = or(allee([[60, 15, 8], [68, 20, 12], [64, 30, 9], [70, 38, 13], [64, 44, 7]]), E(62, 18, 8, 5, .16)), palier = E(28.4, 13, 5, 4.4, .12), belv = or(allee([[33.6, 13.4, 7], [39, 11.4, 8], [45.6, 14, 9], [52, 12.4, 6.6], [57, 14, 7], [61, 17, 7]]), E(38, 8, 7, 5, .16)), sudo = or(E(4, 62, 9, 8, .16), E(30, 68, 10, 5, .2));
  b.level(or(nord, est, sudo), 3).level(perron, 3).level(palier, 4).level(belv, 5);
  const pond = E(41.5, 40.4, 11, 5.4, .06), ile = E(41.5, 40.2, 3, 1.9, .1), ru = ruban([[51, 42, 3], [55.6, 46, 3], [54.6, 52, 3], [59, 57.6, 4]]), etang = E(62.6, 60, 6, 4, .18);
  b.level(or(pond, ile, ru, etang), 1).bassin(and(pond, not(ile))).bassin(and(or(ru, etang), not(pond)));
  va([[17, 0], [15, 6], [19, 11], [17, 17], [10, 21], [11, 28]], 3); va([[19, 11], [24, 13]]); va([[11, 31], [13, 36], [9, 42], [12, 50], [20, 54], [28, 51], [35, 52], [41, 50]], 3); va([[41, 50], [48, 53], [58, 51], [61, 47], [62, 44]]); va([[65, 44], [69, 39], [66, 31], [67, 24], [63, 19]]); va([[62, 15], [56, 12.4], [49, 14.2], [43, 12], [37, 14], [33, 13]]);
  va([[41.5, 50], [41.5, 47]], 4, 'carreaux'); va([[36, 33.6], [47, 33.6]], 2, 'carreaux'); va([[41.5, 33], [41.5, 29]], 3, 'carreaux'); va([[30, 28.8], [41.5, 30.4], [53, 28.8]], 2, 'carreaux'); va([[28, 51], [25, 48], [24, 45]]);
  b.stairs(10, 29, 'n', 3).stairs(40, 32, 'n', 3).stairs(63, 43, 'e', 2).stairs(62, 19, 'n', 2);
  // le palais : trois corps, la façade au ras de l'allée ; la maison du jardinier, dans le bois
  b.each(R(31, 21, 21, 7), i => { b.m.solid[i] = 1; b.m.path[i] = 0; }); b.prop('palais_nef', 41.5, 24.95, { r: 0, flip: false }).prop('palais_aile', 34.35, 25.35, { r: 0, flip: false }).prop('palais_aile', 48.65, 25.35, { r: 0, flip: true });
  b.house({ x: 21, z: 41, w: 6, d: 4, h: 2.4, wall: 'colombage', roof: 't_vert', door: 3, chimney: true }, 'maison_jardinier', 5.5, 7.6);
  for (const h of [5, 4]) { let x = 36; while (b.m.height[b.i(x - 1, 12)] >= h) x--; b.saut(x, 12, 2, 'o'); }
  // les lianes de la cour
  b.enigme('verriere', 'se_m', 38, 48, { dir: 's', aspect: 'heliostat' }).enigme('liane', 'se_a', 42, 47).enigme('liane', 'se_b', 41, 39);
  const cour = or(E(41.5, 48, 6, 2.6, .1), E(41.5, 33.6, 7, 1.4, .1)), pre = or(E(10, 22, 5, 3, .2), E(20, 13, 5, 3, .2), E(66, 34, 4, 6, .2), E(46, 11, 9, 2.6, .2), E(33, 11, 4, 3, .2)), sud = or(E(37, 55, 5, 2, .2), E(13, 49, 4, 3, .2), E(30, 52, 5, 2, .2), E(57, 50, 3, 2.6, .2)), coin = or(E(38, 4.6, 3, 1.8, .2), E(52, 58, 4, 2.4, .2), E(4, 33, 3, 2.4, .2));
  va([[38, 13], [37, 9], [38, 5]], 1); va([[12, 35], [4, 33]], 1); va([[50, 52], [51, 58]], 1); clairiere(b, coin);
  b.zone(1, 'parc', or(pre, sud), ['herbe', 'fougere', 'herbe2']);
  b.border([['chene2', 3], ['chene', 3]], 2);
  sylve(b, or(cour, pre, sud, coin, pond, ru, etang, ile, E(41.5, 30, 15, 2.4), E(24, 46, 6, 3), E(39, 54, 8, 3.4, .2), E(44, 17.6, 12, 2.2, .2)), [['chene2', 5], ['chene', 5], ['bouleau', 1], ['fougere_arbre', 1]], [['buisson', 3], ['fougere', 3], ['monstera', 3], ['heliconia', 1]]);
  // le barrage du belvédère : un perchoir, vu depuis le chemin
  for (const [id, kind, s] of [['se_r', 'ronces', R(30, 8, 16, 1)], ['se_f', 'rocher_fele', R(8, 29, 1, 10)]] as [string, 'ronces' | 'rocher_fele', Shape][]) { const L: P[] = []; b.each(s, (i, x, z) => { if (!b.m.solid[i] && !b.m.water[i]) L.push([x, z]); }); b.block(id, kind, L); }
  b.chest('se1', 40, 5, 'breloque_songe', 1).chest('se2', 3, 32, 'sangle_mag', 1).chest('se3', 51, 58, 'or', 2).chest('se4', 60, 15, 'arome_mag', 2).chest('seh1', 69, 41, 'poussiere', 2, true);
  b.npc({ id: 'se1', look: 'fauconniere:2', x: 20, z: 52, dir: 'o', trainer: 'se1', sight: 5 }).npc({ id: 'se2', look: 'fermier:3', x: 67, z: 29, dir: 's', trainer: 'se2', sight: 4 }).npc({ id: 'promeneuse_se', look: 'ancienne:2', x: 45, z: 49, dir: 'n', talk: 'promeneuse_se' });
  b.beacon('serre', 31, 51).sign(16, 10, 'LA SERRE OUBLIÉE\nOuverte tous les jours. Demander le jardinier.\n(Quelqu’un a ajouté, à la craie : lequel ?)').sign(37, 50, 'LE MIROIR DE LA COUR\nLes grandes lianes poussent vers la lumière.\nSix pas, et pas un de plus.');
  b.deco([['banc', 46, 33], ['banc', 36, 33], ['jardiniere', 35, 30], ['jardiniere', 48, 30], ['fontaine', 0, 0]].filter(d => d[0] !== 'fontaine') as [string, number, number][]);
  b.scatter([['fleurs', 3], ['fleurs_b', 2], ['orchidee', 2], ['herbe2', 4]], .16, not(or(pond, ru, etang))).scatter([['monstera', 3], ['heliconia', 2], ['fougere', 4]], .35, pied(b), { edge: true }).scatter([['roseaux', 1]], .35, bord(or(ru, etang)));
  b.trigger(12, 4, 8, 2, 'arrivee_serre', { cond: '!vu_serre' }).trigger(37, 49, 9, 2, 'cour_serre', { cond: '!vu_cour_se' });
  b.warp(12, 0, 10, .8, 'carrefour', 29, 63, 'n').warp(41, 28.2, 1, .8, 'grande_serre', 17.5, 59.4, 'n');
  b.pli([[13, 40, 13, 16, 40], [18, 14, 17, 11, -24], [66, 32, 9, 15, -34], [58, 54, 13, 9, 30]], [27, 18, 29, 32]);
  // le canal n'a pas de pont : une liane, tournée vers l'est, ouvre le tour du belvédère
  b.enigme('liane', 'se_c', 52, 52);
  const m = b.m, libre: Shape = (x, z) => pond(x, z) && b.in(x, z) && !!m.water[b.i(x, z)] && !(x > 38 && x < 45); nenuphars(b, libre, .5); return b.spawn(17, 3).done();
};
/**
 * Le Jardin des Songes : la rotonde du fond. Rien à y résoudre. Au milieu, une horloge de fleurs, qui n'a jamais perdu l'heure ; et quelqu'un dort au bout de l'allée.
 * Tout s'aligne : la porte, l'allée, l'horloge, le dormeur, la grande baie du nord.
 */
export const jardin_songes = () => {
  const b = new MB('jardin_songes', 'Le Jardin des Songes', 'serre', 42, 48, { ground: 'terreau', side: 'f_serre', music: 'reve', sub: 'Ici, il est l’heure', seed: 1201, base: 2, amb: 'nuit', verriere: true });
  const cx = 21, cz = 20, tour: P[] = [[18, 47], [18, 38.4], [16, 35.4]]; for (let k = 1; k < 16; k++) { const a = (105 + k * 330 / 16 * 1) / 57.2958; tour.push([cx + Math.cos(a) * 17, cz + Math.sin(a) * 15.4]); } tour.push([26, 35.4], [24, 38.4], [24, 47]);
  const V = verriere(tour), { dans } = V, eau = and(E(21, 20, 13.4, 11.6, 0), not(E(21, 20, 10.4, 8.6, 0)));
  b.level(() => true, 2).bassin(and(dans, eau, not(R(19, 26, 4, 8)))); b.path([[21, 48], [21, 27]], 4, 'carreaux');
  // autour de l'horloge, une allée ronde ; devant, une autre, jusqu'au dormeur
  const rond = and(E(21, 20.5, 6.4, 5.8, 0), not(E(21, 20.5, 3.6, 3.6, 0))); b.paint(rond, 'carreaux').each(rond, i => { b.m.path[i] = 1; }); b.path([[21, 16], [21, 13]], 4, 'carreaux');
  b.each(not(dans), i => { b.m.solid[i] = 1; b.m.path[i] = 0; b.m.water[i] = 0; }).paint(not(dans), 'herbe').each(E(21, 20.5, 3.3, 3.3, 0), i => { b.m.solid[i] = 1; b.m.path[i] = 0; });
  b.warp(18, 47.2, 6, .8, 'grande_serre', 43, 6.4, 's'); V.murs(b, (_x, z) => z > 45); b.prop('horloge_flore', 21, 20.5, { r: 0, flip: false });
  const deux = (id: string, L: P[], o: any = {}) => { for (const [d, z] of L) for (const s of [-1, 1]) b.prop(id, 21 + s * d, z, { flip: s > 0, ...o }); };
  deux('colonne_fer', [[3.1, 44], [3.1, 38], [7.6, 13.2], [8.8, 20.5], [7.6, 27.6]], { r: .3 }); deux('glycine', [[14.6, 13.6], [8.8, 7.6]], { r: .5, s: .8 }); deux('fougere_arbre', [[15, 24.4], [12.4, 30.4], [4.4, 6.6]], { r: .28 }); deux('bananier', [[15.4, 19]], { r: .38 }); deux('champi_bleu', [[4.6, 33.8], [3.6, 7.4]], { s: .8 }); deux('orchidee', [[3.4, 41], [3.4, 36], [2.8, 12.6], [2.9, 15.2], [5.6, 15.4], [7.4, 17.4], [7.4, 23.6], [5.6, 25.8]], { r: 0 }); deux('monstera', [[6, 14.2], [8.6, 16.8], [8.6, 24.2], [6.4, 27.2], [13.8, 27.4], [9, 32.6], [11.6, 9.4]], { r: 0 }); deux('heliconia', [[4.6, 43], [4.4, 37.4], [14, 16.2], [15.2, 21.6]], { r: 0 }); deux('buisson_reve', [[6.4, 32.4], [11.6, 7.6]], { r: .36 });
  parc(b, dans, 32);
  b.zone(1, 'songes', and(dans, (x, z) => z < 33 && !b.m.solid[b.i(x, z)] && !b.m.water[b.i(x, z)]), ['herbe_reve', 'fougere', 'herbe_reve'], .5);
  b.npc({ id: 'nebulours', look: 'ancien', x: 20.5, z: 12, dir: 's', talk: 'nebulours', creature: 'Nébulours', size: 1.1, show: '!nebul_pris' } as any).trigger(18, 32, 6, 2, 'vue_horloge', { cond: '!vu_horloge' });
  b.light(21, 20.5, 2.2, 0xffe0a0, 8, 9).light(21, 12, 1.6, 0xc8a0ff, 6, 6).light(21, 40, 2, 0xa8f0d0, 4, 6);
  const m = b.done(); nenuphars(b, (x, z) => b.in(x, z) && !!m.water[b.i(x, z)], .5); return b.spawn(20, 45).m;
};
