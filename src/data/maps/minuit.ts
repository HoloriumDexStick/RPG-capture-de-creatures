import { MB, R, E, or, and, Shape } from '../../world/builder'; import { G } from '../../core/assets'; import { noise2 } from '../../core/rng'; import type { MapData, Building } from '../../world/types';
import { fige, P } from './outils'; import { rosepine } from './rosepine'; import { saulnoy } from './saulnoy'; import { ambrelune } from './desert'; import { grandmidi } from './grandmidi'; import { clairval } from './clairval';
/**
 * Un souvenir : un morceau d'une vraie carte du jeu, retourné comme dans un miroir, et vidé de ses habitants. Il flotte en (X, Z) ; `forme` donne ses bords, en cases du souvenir.
 * Rien n'est redessiné : si le village change un jour, son souvenir change avec lui.
 */
function souvenir(b: MB, src: MapData, [x0, z0, w, h]: [number, number, number, number], X: number, Z: number, haut: number, forme: Shape, plante = 'buisson') {
  const m = b.m, sol = src.height[(z0 + (h >> 1)) * src.w + x0 + (w >> 1)], dans = (x: number, z: number) => x >= X && z >= Z && x < X + w && z < Z + h && forme(x, z), mx = (x: number) => X + w - (x - x0);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const x = X + i, z = Z + j; if (!dans(x, z)) continue; const a = b.i(x, z), k = (z0 + j) * src.w + x0 + w - 1 - i, r = src.ramp[k];
    m.height[a] = haut + src.height[k] - sol; m.ground[a] = src.water[k] ? G('bassin') : src.ground[k]; m.side[a] = src.side[k]; m.water[a] = src.water[k]; m.ramp[a] = r === 2 ? 4 : r === 4 ? 2 : r; m.solid[a] = src.solid[k]; m.path[a] = src.path[k] || 2; m.zone[a] = 0;
  }
  for (const q of src.buildings) { const x = mx(q.x + q.w); const zz = q.z - z0 + Z; /* entière, avec une case devant la porte, ou pas du tout */ if (!Array.from({ length: q.w * (q.d + 1) }, (_, n) => dans(x + n % q.w, zz + Math.floor(n / q.w))).every(Boolean)) { b.each(R(x, q.z - z0 + Z, q.w, q.d), (i, x, z) => { if (dans(x, z)) m.solid[i] = 0; }); continue; } m.buildings.push({ ...q, ...(q.sign === 'gite' && { sign: undefined }) /* personne n'y dort plus */, x, z: q.z - z0 + Z, door: q.w - 1 - (q.door ?? Math.floor(q.w / 2)) } as Building); }
  for (const p of src.props) { const x = mx(p.x), z = p.z - z0 + Z; if (p.tag === 'crete' || /^(bloc|cloture_[es])$/.test(p.id) /* refaits par le jeu */ || p.show || !dans(Math.floor(x), Math.floor(z)) || /^(veilleuse|ronces|rocher_fele|panneau|poteau|enseigne|nappe_brume|brasero|tourbillon)/.test(p.id)) continue; if (/^(banc|jardiniere|epouvantail|statue|etal|lanterne|lampion|tonneau|caisse|charrette|meule)/.test(p.id) && [[1.05, 0], [-1.05, 0], [0, .8], [0, -.8]].some(([a, c]) => { const X1 = Math.floor(x + a), Z1 = Math.floor(z + c), k = b.i(X1, Z1); return !dans(X1, Z1) || m.ramp[k] || m.height[k] !== m.height[b.i(Math.floor(x), Math.floor(z))]; })) continue; b.prop(p.id, x, z, { ...p, x, z, flip: !p.flip, ...(p.rot === undefined ? {} : { rot: -p.rot }) }); }
  /* une case fermée dont l'objet n'a pas suivi (un panneau, une ronce) : un buisson du pays, pas une plante des cimes */
  const bati = (x: number, z: number) => m.buildings.some(q => x >= q.x && x < q.x + q.w && z >= q.z && z < q.z + q.d); b.each(dans, (i, x, z) => { if (m.solid[i] && !m.water[i] && !bati(x, z) && !m.props.some(p => (p.r ?? 0) > .15 && Math.hypot(p.x - x - .5, p.z - z - .5) < .85)) b.prop(plante, x + .5, z + .5, { r: .36 }); });
}
/** la mer de nuages d'où dépassent les souvenirs, et un sol de vieilles dalles pour les chemins */
function abime(b: MB, chemins: Shape, haut: number) { const M = b.m; b.each(() => true, i => { M.solid[i] = 1; M.height[i] = 1; M.ground[i] = G('nuee'); }); b.each(chemins, i => { M.solid[i] = 0; M.height[i] = haut; M.ground[i] = G('dalle_ciel'); M.path[i] = 1; }); }
/** bord rongé d'un souvenir : un ovale aux bords de brume */
const ronge = (x0: number, z0: number, w: number, d: number, s: number): Shape => (x, z) => { const i = x - x0 + 40, j = z - z0 + 40, u = Math.min(x - x0, x0 + w - 1 - x, z - z0, z0 + d - 1 - z), c = Math.hypot(Math.max(0, 5 - Math.min(x - x0, x0 + w - 1 - x)), Math.max(0, 5 - Math.min(z - z0, z0 + d - 1 - z))); return u >= 0 && u > (noise2(i * .17 + s, j * .17, s + 2) - .42) * 9 + (noise2(i * .6, j * .6, s) - .5) * 1.6 && Math.max(0, c - 2.2) < 2.6 + (noise2(i * .34, j * .34, s) - .5) * 4.4; };
/** ruban de dalles qui suit des points, large de `l` cases, aux bords ébréchés */
const ruban = (L: P[], l: number, s: number): Shape => (x, z) => L.some((p, n) => { const q = L[n + 1]; if (!q) return false; const dx = q[0] - p[0], dz = q[1] - p[1], t = Math.max(0, Math.min(1, ((x - p[0]) * dx + (z - p[1]) * dz) / (dx * dx + dz * dz))); return Math.hypot(x - p[0] - dx * t, z - p[1] - dz * t) < l / 2 + (noise2(x * .5, z * .5, s) - .5) * .9; });
/**
 * Le Labyrinthe des Jours passés : quatre places du continent, vides, à l'envers, posées sur la nuit. Entre elles, des rubans de dalles et des ponts de lune.
 *  - dans chaque place, son ombre répond à nos pas : un pas, un pas. On se sert des murs pour la décaler, et on la mène sur une dalle de lune ; alors le pont suivant s'allume ;
 *  - Rosépine apprend la règle ; ensuite, à gauche Saulnoy, à droite Ambrelune : un seul des deux suffit, l'autre garde un trésor ; Grand-Midi réunit tout.
 */
export const jours = () => {
  const b = new MB('jours', 'Le Labyrinthe des Jours passés', 'cimes', 112, 122, { ground: 'nuee', side: 'f_cadran', music: 'minuit', sub: 'Tout est là, sauf les gens', seed: 1847, amb: 'vent' }), M = b.m; M.heure = 0; M.eteint = true; const F = (q: Shape) => fige(b, q);
  const ros = F(or(ronge(38, 76, 34, 27, 3), E(61, 82, 5, 4.6, .15))), sau = F(ronge(4, 52, 27, 24, 5)), amb = F(ronge(68, 36, 42, 21, 7)), gra = F(or(ronge(34, 14, 29, 26, 11), E(53, 18.5, 10, 5.2, .1)));
  const seuil_ = F(or(E(56, 113, 7, 5, .24), ruban([[57, 112], [55, 101]], 4.6, 21))), versS = F(or(ruban([[32.5, 82], [28, 80], [23, 78], [20, 75]], 4.4, 23), E(27, 81, 4, 3.4, .2))), versA = F(or(ruban([[77, 82], [83, 79], [90, 73], [92, 67], [87, 62], [84, 55]], 4.4, 25), E(83, 78, 4.4, 3.6, .2)));
  const sG = F(ruban([[12, 46], [10, 40], [15, 34], [24, 32], [32, 29]], 4.4, 27)), aG = F(ruban([[90, 30.5], [88, 25], [80, 21], [72, 24], [64, 28]], 4.4, 29)), fin = F(or(ruban([[41, 8.5], [45, 5.5], [51, 4.5], [52.5, 0]], 4.6, 31), E(49, 5, 5, 3.2, .2)));
  /* les seuils : le chemin mord un peu sur le souvenir, même là où son bord s'est effrité */ const seuils = F(or(ruban([[55, 102], [55, 97]], 4.4, 51), ruban([[38, 82], [42, 82]], 4, 52), ruban([[71, 82], [66, 82]], 4, 53), ruban([[20, 76], [20, 71]], 4.2, 54), ruban([[12, 52], [12, 55]], 4, 55), ruban([[84, 57], [85, 51]], 4.2, 56), ruban([[90, 36], [90, 40]], 4, 57), ruban([[33, 29], [38, 28]], 4.2, 58), ruban([[63, 28], [58, 28]], 4.2, 59), ruban([[41, 14], [41, 18]], 4, 60)));
  abime(b, or(seuil_, versS, versA, sG, aG, fin, seuils), 4);
  souvenir(b, rosepine(), [8, 15, 34, 27], 38, 76, 4, ros); souvenir(b, saulnoy(), [20, 17, 27, 24], 4, 52, 4, sau); souvenir(b, ambrelune(), [16, 29, 42, 21], 68, 36, 4, amb, 'buisson_sec'); souvenir(b, grandmidi(), [37, 30, 29, 26], 34, 14, 4, gra);
  /* les îlots de côté : des ronces à l'ouest, des rochers fêlés à l'est, un trésor derrière */
  const iO = F(or(ruban([[25, 81], [17, 83.5], [10, 87]], 3.4, 41), E(8, 88, 4.2, 3.4, .2))), iE = F(or(ruban([[86, 78], [94, 80.5], [101, 84]], 3.4, 43), E(103, 85, 4.4, 3.4, .2))); b.each(or(iO, iE), i => { if (M.ground[i] !== G('nuee')) return; M.solid[i] = 0; M.height[i] = 4; M.ground[i] = G('dalle_ciel'); M.path[i] = 1; });
  // les ponts de lune : trois cases de vide, et une lumière qui ne s'allume que lorsque l'ombre a foulé ses dalles
  const vide: Shape = (x, z) => x >= 35 && x <= 37 && z > 74 && z < 92 || x >= 72 && x <= 74 && z > 74 && z < 92 || x > 2 && x < 22 && z >= 49 && z <= 51 || x > 84 && x < 97 && z >= 33 && z <= 35 || x > 34 && x < 48 && z >= 11 && z <= 13; b.each(vide, i => { M.solid[i] = 1; M.height[i] = 1; M.ground[i] = G('nuee'); M.path[i] = 0; });
  b.travee('jp_po', 'e_om_ros', 35, 81, 3, 3, 4, 'lumiere').travee('jp_pe', 'e_om_ros', 72, 81, 4, 3, 4, 'lumiere').travee('jp_ps', 'e_om_sau', 11, 48, 3, 4, 4, 'lumiere').travee('jp_pa', 'e_om_amb', 89, 33, 3, 3, 4, 'lumiere').travee('jp_pg', 'e_om_gra', 40, 11, 3, 3, 4, 'lumiere');
  const ombre = (id: string, x: number, z: number, aspect: string, salle: [number, number, number, number], vers: P, ...lunes: P[]) => { b.enigme('ombre', id, x, z, { aspect, salle, vers, lunes }); for (const [a, c] of lunes) M.path[b.i(a, c)] = 2; };
  ombre('om_ros', 62, 92, 'miroir', [38, 76, 71, 102], [55, 100], [46, 93]);
  ombre('om_sau', 17, 56, 'miroir', [4, 52, 30, 75], [20, 74], [27, 61]);
  ombre('om_amb', 90, 41, 'contraire', [68, 36, 109, 56], [86, 55], [78, 43]);
  ombre('om_gra', 53, 24, 'contraire', [34, 14, 62, 39], [34, 28], [42, 17], [57, 37]);
  // les dalles du chemin ont leurs bornes, et un peu de lune entre elles
  for (const [x, z, n] of [[53, 111, 1], [60, 109, 2], [57, 103, 1], [31, 79, 2], [18, 77, 1], [79, 79, 1], [93, 72, 2], [89, 60, 1], [8, 41, 1], [17, 31, 2], [26, 33, 1], [91, 27, 2], [83, 19, 1], [74, 25, 2], [47, 3, 1], [53, 6, 2]] as [number, number, 1 | 2][]) b.prop(n === 1 ? 'borne_lune' : 'borne_lune2', x + .5, z + .5, { rot: 0 }).light(x + .5, z + 1, 1.1, 0x7a9cff, 6, 5);
  b.block('jo_ronces', 'ronces', [[17, 82], [17, 83], [17, 84], [17, 85]]).block('jo_roc', 'rocher_fele', [[94, 79], [94, 80], [94, 81], [94, 82]]);
  b.chest('jo1', 8, 88, 'eclat_sagesse', 5).chest('jo2', 103, 85, 'prisme_pur', 1).chest('jo3', 25, 56, 'elixir_royal', 2).chest('jo4', 104, 40, 'or', 5).chest('jo5', 52, 114, 'infusion', 3).chest('joh1', 9, 37, 'poussiere', 4, true).chest('joh2', 92, 64, 'nectar', 3, true);
  b.npc({ id: 'vertigine_bas', look: 'montagnard:3', x: 58, z: 111, dir: 's', talk: 'vertigine_bas' });
  /* deux carrés d'herbe sur les dalles : les derniers Nimbes sauvages. Plus loin, il n'y a plus personne */ const pre = F(and(or(E(27.5, 79.5, 3.6, 3, .2), E(83, 77.5, 3.8, 3.2, .2)), (x, z) => M.ground[b.i(x, z)] === G('dalle_ciel'))); b.each(pre, i => { M.ground[i] = G('reve'); M.path[i] = 0; }).zone(1, 'minuit', pre, ['herbe_reve']);
  b.trigger(50, 112, 13, 2, 'arrivee_jours', { cond: '!vu_jours' }).trigger(46, 2, 9, 3, 'porte_clairval', { cond: '!vu_jours2' });
  b.warp(54, 117.4, 5, .8, 'seuil', 21.5, 7.6, 's').warp(50, 0, 5, .8, 'clairval_minuit', 25.5, 45, 'n').spawn(56, 114);
  return b.done();
};
/** Clairval à minuit : la place du village, retournée, et lui près du puits. Une seule fenêtre est allumée. */
export const clairval_minuit = () => {
  const b = new MB('clairval_minuit', 'Clairval, à minuit', 'cimes', 46, 48, { ground: 'nuee', side: 'f_cadran', music: 'rien', sub: '', seed: 1861, amb: 'vent' }), M = b.m; M.heure = 0; M.eteint = true;
  const pl = fige(b, or(ronge(3, 6, 40, 32, 13), E(37, 17, 6, 5.6, .2))), route = fige(b, ruban([[25.5, 36], [24.8, 41], [25.5, 47]], 5, 33)); abime(b, route, 4);
  souvenir(b, clairval(), [13, 9, 40, 32], 3, 6, 4, pl);
  for (const q of M.buildings) q.lampe = q.x === 34 && q.z === 15;
  b.npc({ id: 'minuitaure', look: '', creature: 'Minuitaure', size: 2, x: 27, z: 20, dir: 's', talk: 'minuitaure', show: 'mi_leve & !minui_pris' });
  b.trigger(22, 33, 8, 2, 'eveil_minuitaure', { cond: '!mi_leve' }).trigger(35, 19, 3, 1, 'fenetre_minuit', {});
  b.light(27.5, 20, 3.4, 0x6f8cff, 9, 8);
  b.warp(22.5, 46.4, 6, .8, 'jours', 52.5, 3.2, 's'); b.spawn(25, 44);
  return b.done();
};
