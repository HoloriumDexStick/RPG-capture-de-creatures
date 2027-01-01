import { MB, R, E, or, not, and, ruban, Shape } from '../../world/builder'; import { P, souple, bord, pied, combler, devale, sylve } from './outils'; import { G } from '../../core/assets';
type Trait = [number, number, number][];
/** ruban souple dont la largeur change en chemin */
export const L = (p: Trait) => { const q = souple(p.map(([x, z]): P => [x, z])); return ruban(q.map(([x, z]): [number, number, number] => { let w = 0, s = 0; for (const [a, c, v] of p) { const k = 1 / (1 + Math.hypot(a - x, c - z) ** 3); w += k * v; s += k; } return [x, z, w / s]; })); };
/** épaissit une forme de n cases */
const large = (b: MB, s: Shape, n: number): Shape => { const V = new Uint8Array(b.W * b.H); b.each(s, (_i, x, z) => { for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) if (i * i + j * j <= n * n + 1 && b.in(x + i, z + j)) V[b.i(x + i, z + j)] = 1; }); return (x, z) => b.in(x, z) && V[b.i(x, z)] > 0; };
/**
 * Cimes au-dessus d'une mer de nuages : `vires` = les replats où l'on marche, chacun à son niveau (le dernier l'emporte) ; `combes` = les creux [forme, niveau du troupeau, niveau du fond], fermés tout autour par la roche.
 * Tout le reste est la mer blanche, où rien ne marche.
 */
export function cimes(b: MB, vires: [Shape, number][], combes: [Shape, number, number][]): Shape {
  b.level(() => true, 0).paint(() => true, 'nuee').each(() => true, i => { b.m.solid[i] = 1; }); const H = (x: number, z: number) => b.m.height[b.i(x, z)];
  // le socle déborde un peu des replats, pour que les semis de roche tiennent au bord
  for (const [s, h] of vires) b.each(large(b, s, 1), (i, x, z) => { if (H(x, z) < h && !vires.some(([t, k]) => k < h && t(x, z))) { b.m.height[i] = h; b.m.ground[i] = G('eboulis'); } }).each(s, i => { b.m.height[i] = h; b.m.solid[i] = 0; b.m.ground[i] = G('alpage'); });
  const levre = new Set<number>(); for (const [s, h] of combes) b.each(and(large(b, s, 2), not(s)), (i, x, z) => { if (H(x, z) < h) { levre.add(i); b.m.height[i] = h; if (b.m.ground[i] === G('nuee')) b.m.ground[i] = G('eboulis'); b.m.solid[i] = 1; } });
  for (const [s, , f] of combes) b.each(s, i => { b.m.height[i] = f; b.m.solid[i] = 0; b.m.path[i] = 2; b.m.ground[i] = G('eboulis'); });
  return (x, z) => levre.has(b.i(x, z)) && b.m.path[b.i(x, z)] === 0;
}
const CRETE: [string, number][] = [['arolle', 3], ['rocher', 4], ['genevrier', 5]], BAS: [string, number][] = [['genevrier', 5], ['rocher2', 4], ['etoile_neige', 1]];
/**
 * Route des Nuages, de Hautécaille à Nid-du-Vent : une crête en arc au-dessus d'une mer de nuages, coupée de combes.
 *  - un seul troupeau de nuages pour toutes les combes : le cor d'une combe l'y appelle, et l'on marche sur son dos ; la combe qu'il quitte redevient un creux, où l'on descend ;
 *  - la première combe montre la règle. La deuxième demande un creux vide, pour aller sonner de l'autre côté. La troisième a son cor sur un îlot, au milieu du troupeau ;
 *  - au bout, une vire redescend par le nord-ouest jusqu'au départ : le raccourci, à sens unique.
 */
export const nuages = () => {
  const b = new MB('nuages', 'Route des Nuages', 'cimes', 112, 88, { ground: 'alpage', side: 'f_cime', music: 'montagne', sub: 'On ne marche pas dessous, on marche dessus', seed: 1181, amb: 'vent' });
  // les replats, du départ (3) à la crête (7) ; la grève des nuages, tout en bas (1)
  const lobe = L([[24, 70, 5], [27, 76, 3.6], [34, 80, 8]]), l1 = or(L([[-3, 70, 7], [6, 69, 9], [15, 64, 15], [26, 63, 14], [35, 58, 9]]), E(13, 57, 6, 5, .3)), palier = E(50.6, 59, 3.4, 5, .16), l2 = or(L([[53, 62, 9], [59, 60, 12], [66, 56, 10]]), E(61, 66, 7, 5, .25), E(55, 54, 4, 3.6, .2)), greve = or(L([[83, 71, 7], [91, 67, 10], [96, 60, 8]]), E(91, 74, 6, 4, .3)), l3 = or(L([[52, 28, 8], [61, 23, 11], [72, 22, 12], [82, 26, 9]]), E(62, 17, 6, 4, .3)), eperon = L([[68, 18, 4], [73, 12, 3.6], [80, 9, 8]]), sor = or(L([[101, 21, 10], [106, 17, 8], [115, 16, 7]]), E(103, 28, 4.6, 5, .3)), nid = E(38, 41, 5.6, 4.4, .25);
  const vire = or(L([[50, 28, 6], [42, 24, 6], [33, 25, 6], [25, 31, 6], [19, 39, 6.4], [13.4, 46, 7], [13, 50, 7]]), E(27, 25, 4, 3.4, .2));
  // les combes : [creux, niveau du troupeau, niveau du fond]
  const A = or(E(42.5, 58, 7, 6, .22), E(41, 64, 4, 4, .2)), C = or(L([[64, 74, 7], [72, 76.6, 9], [77, 73, 6.6]]), E(70, 72, 5, 4, .2)), B = or(L([[67, 47, 10], [75, 42, 16], [84, 38, 11]]), E(70, 40, 7, 5, .2)), F = or(E(49.5, 46.6, 6, 5.4, .22), E(46, 43, 4, 3.4, .2)), D = or(E(92, 27, 7, 6.4, .2), E(90, 32, 5, 4, .2)), ilot = or(E(76.6, 41.4, 3.6, 2.6, .2), E(79, 40, 2.4, 1.9, .2)), quai = E(71, 31.6, 6.4, 3.4, .2);
  const levre = cimes(b, [[greve, 1], [l1, 3], [lobe, 3], [palier, 3], [vire, 5], [quai, 5], [l2, 5], [nid, 5], [l3, 7], [eperon, 7], [sor, 7]], [[A, 3, 1], [C, 5, 3], [B, 5, 3], [F, 5, 3], [D, 7, 5]]);
  b.level(ilot, 5).paint(ilot, 'alpage').lake(E(19.6, 64.6, 3.8, 2.6, .2), 'galets', 'eboulis');
  const va = (p: P[], w = 2) => b.path(souple(p), w, 'sente_cime');
  va([[-1, 70], [6, 69], [11, 62], [14, 57], [22, 58], [30, 57], [34, 58]], 3); va([[8, 68], [16, 69.6], [23, 69], [28, 63], [31, 59]]); va([[24, 70], [27, 76], [33, 80]]);
  va([[50, 58], [55, 62], [60, 61], [65, 56], [66, 53]], 3); va([[58, 61], [62, 66], [63, 69]]); va([[57, 60], [54.6, 55], [53.6, 52]]); va([[82, 71], [88, 70], [93, 65], [96, 59]]); va([[88, 70], [91, 74]]);
  va([[70, 33], [70, 28], [66, 23], [74, 21], [82, 26]], 3); va([[66, 23], [58, 24], [51, 28]]); va([[62, 23], [62, 17]]); va([[69, 21], [73, 12], [80, 9]]); va([[50, 28], [42, 24], [33, 25], [25, 31], [19, 39], [13, 46], [13, 50]]); va([[100, 24], [104, 18], [113, 16]], 3); va([[103, 21], [103, 29]]); va([[41, 42], [37, 41]]);
  const M = b.m, h = (x: number, z: number) => M.height[b.i(x, z)];
  b.level(R(77, 71, 7, 2), 3).each(R(77, 71, 7, 2), i => { M.solid[i] = 0; M.ground[i] = G('eboulis'); M.path[i] = 1; });
  b.stairs(53, 60, 'e', 2).stairs(69, 29, 'n', 3).stairs(49, 27, 'e', 2).stairs(84, 71, 'o', 2).stairs(36, 59, 'o', 2).stairs(63, 70, 'n', 2).stairs(54, 51, 's', 2).stairs(70, 35, 'n', 2).stairs(76, 44, 'n', 2).stairs(86, 26, 'o', 2); devale(b, 12, 50);
  // au pied de chaque paroi tournée vers nous, un gradin : sans lui, le héros disparaîtrait derrière la roche
  for (const [s, h0, f] of [[A, 3, 1], [B, 5, 3], [C, 5, 3], [D, 7, 5], [F, 5, 3]] as [Shape, number, number][]) { const Q: number[] = []; b.each(s, (i, x, z) => { if (M.height[i] !== f || M.ramp[i] || h(x, z + 1) < h0 || M.ramp[b.i(x, z + 1)]) return; for (let k = -1; k < 2; k++) for (let j = -1; j < 2; j++) if (M.ramp[b.i(x + k, z + j)]) return; Q.push(i); }); for (const i of Q) M.height[i] = f + 1; }
  // un seul troupeau ; chaque cor a son jumeau de l'autre côté
  const air = 'rn', cor = (id: string, x: number, z: number, si?: string, txt?: string) => b.enigme('corne', id, x, z, { air, ...(si && { si }), ...(txt && { txt }) });
  b.combe('rn_ca', 'rn_a', 42, 58, 3).combe('rn_cb', 'rn_b', 70, 45, 5).combe('rn_cc', ['rn_a', 'rn_b', 'rn_d', 'rn_f'], 70, 75, 5).combe('rn_cd', 'rn_d', 92, 28, 7).combe('rn_cf', 'rn_f', 49, 46, 5);
  cor('rn_a', 33, 55, undefined, 'Le troupeau s’est couché dans la combe. Son dos est au ras du chemin.'); cor('rn_a2', 52, 57, 'rn_a'); cor('rn_b', 97, 57, undefined, 'Très loin, derrière la crête, la Grande Combe se remplit.'); cor('rn_b2', 74, 31, 'rn_b'); cor('rn_d', 78, 40, undefined, 'Le troupeau se lève et s’en va. L’îlot reste seul au milieu du creux.'); cor('rn_d2', 100, 19, 'rn_d'); cor('rn_f', 57, 54); cor('rn_f2', 36, 39, 'rn_f');
  const sur = (k: number, f: Shape): Shape => (x, z) => f(x, z) && h(x, z) === k && !M.water[b.i(x, z)], etang = E(19.6, 64.6, 3.8, 2.6, .2);
  // les herbes hautes des alpages, et les Nimbes de la mare
  const pre = or(sur(3, or(E(19, 60.4, 5, 2, .25), E(28, 60, 3, 2.4, .25), E(11, 65, 2.6, 2.6, .2), E(33, 79, 4, 2, .2))), sur(5, or(E(57, 65, 4, 3, .25), E(62, 57.4, 3, 2.4, .25), E(29.6, 26, 3, 2, .2), E(17, 43, 2, 3, .2))), sur(7, or(E(58, 21.4, 4, 2, .2), E(76, 23.6, 4, 2, .2), E(105, 21, 3, 2, .2))), sur(1, or(E(92, 70, 3.4, 2.6, .2), E(94, 63, 2.4, 2.4, .2))));
  b.zone(1, 'nuages', pre, ['herbe', 'herbe2']).zone(2, 'mare_cimes', etang);
  const coins = or(sur(3, or(E(13, 56.6, 4, 3, .2), E(8, 71, 3, 2, .1), E(24, 65, 2.4, 2, .1))), sur(5, or(ilot, quai, E(37, 41, 3, 2.4, .1), E(27, 25, 3, 2.4, .1), R(32, 36, 7, 5))), sur(7, or(E(62, 17, 4, 2.4, .1), E(80, 9, 2.6, 2, .1), E(103, 30, 3, 2.4, .1), E(100, 21, 3, 3, .1))), sur(1, E(96, 59, 3, 3, .1)));
  sylve(b, or(coins, palier, etang), CRETE, BAS);
  b.each(R(80, 63, 9, 13), (i, x, z) => { if (h(x, z) !== 5 || C(x, z)) return; M.ground[i] = G('eboulis'); M.path[i] = 0; M.zone[i] = 0; M.solid[i] = 1; });
  b.each(levre, i => { M.solid[i] = 0; if (M.path[i] || M.ramp[i]) return; M.solid[i] = 1; if (b.r.chance(.62)) { const x = i % b.W, z = Math.floor(i / b.W); b.prop(b.r.weighted([{ id: 'genevrier', w: 4 }, { id: 'rocher2', w: 5 }, { id: 'etoile_neige', w: 2 }]).id, x + .5 + (b.r.next() - .5) * .4, z + .5 + (b.r.next() - .5) * .4, { s: .75 + b.r.next() * .4 }); } });
  // deux culs-de-sac scellés : la combe basse du sud, et l'éperon du nord
  for (const [id, kind, f] of [['rn_t', 'tempete', and(lobe, (_x, z) => z === 74)], ['rn_r', 'rocher_fele', and(eperon, (_x, z) => z === 14)]] as [string, 'tempete' | 'rocher_fele', Shape][]) { const Q: P[] = []; b.each(f, (i, x, z) => { if (!M.solid[i] && !M.ramp[i]) Q.push([x, z]); }); b.block(id, kind, Q); }
  b.props('cairn', [[4, 67], [55, 58], [72, 24], [104, 15], [22, 36]]).props('moulinet', [[31, 55], [99, 25], [53, 25]]).props('tas_laine', [[29, 55]]).props('lampion', [[9, 61], [59, 58], [68, 30]]);
  b.deco([['banc', 25, 55], ['tente', 99, 57], ['brasero', 92, 73]]);
  b.scatter([['etoile_neige', 5], ['fleurs_b', 2], ['fleurs', 1], ['herbe2', 5]], .13, undefined, { on: ['alpage'], gap: 0 }).scatter([['rocher2', 4], ['genevrier', 3], ['etoile_neige', 2]], .22, pied(b), { edge: true, on: ['alpage', 'eboulis'] }).scatter([['rocher2', 3], ['etoile_neige', 3]], .035, or(A, B, C, F, D), { on: ['eboulis'], gap: -1 }).scatter([['roseaux', 1]], .2, bord(etang), { on: ['eboulis', 'alpage'] });
  b.sign(5, 72, 'ROUTE DES NUAGES\nOuest : Crêtes d’Ardoise.\nEst : Nid-du-Vent, quand le troupeau le veut bien.').sign(31, 63, 'UN COR, UNE COMBE\nSonnez : le troupeau vient s’y coucher.\nIl n’y a qu’un troupeau.').sign(63, 54, 'LA GRANDE COMBE\nSon cor est resté en bas, sur la grève.\nOn y passe par le creux du sud, quand il est vide.').sign(73, 34, 'Le cor de la Combe Haute est sur l’îlot.\nOn y va par le dos du troupeau, on en revient par le fond.').sign(53, 30, 'LA VIRE\nElle redescend à l’entrée de la route.\nÀ la fin, il faut sauter.').sign(108, 19, 'Est : Nid-du-Vent.\nOuest : Crêtes d’Ardoise, par trois combes.');
  b.warp(0, 67, .8, 6, 'cretes', 89.4, 7.5, 'o').warp(111.2, 13, .8, 6, 'nid', 2.6, 34.5, 'e');
  b.npc({ id: 'bergere_rn', look: 'villageoise:3', x: 27, z: 56, dir: 's', talk: 'bergere_rn' }).npc({ id: 'dormeur_rn', look: 'ancien:2', x: 93, z: 74, dir: 's', talk: 'dormeur_rn' });
  b.npc({ id: 'rn1', look: 'montagnard:3', x: 17, z: 57, dir: 's', trainer: 'rn1', sight: 5 }).npc({ id: 'rn2', look: 'enfant_b:2', x: 26, z: 68, dir: 'o', trainer: 'rn2', sight: 5 }).npc({ id: 'rn3', look: 'fauconniere:3', x: 58, z: 63, dir: 'n', trainer: 'rn3', sight: 5 }).npc({ id: 'rn4', look: 'nomade:4', x: 90, z: 67, dir: 's', trainer: 'rn4', sight: 5 }).npc({ id: 'rn5', look: 'garde:2', x: 66, z: 20, dir: 's', trainer: 'rn5', sight: 5, move: 'guet' }).npc({ id: 'rn6', look: 'montagnard:2', x: 104, z: 22, dir: 'n', trainer: 'rn6', sight: 5 });
  b.chest('rn1', 23, 74 - 9, 'baume', 3).chest('rn2', 34, 80, 'prisme_pur', 1).chest('rn3', 40, 65, 'eclat_sagesse', 2).chest('rn4', 72, 77, 'plume_or', 1).chest('rn5', 36, 42, 'elixir_royal', 1).chest('rn6', 84, 40, 'astrale', 1).chest('rn7', 80, 8, 'medaille', 1).chest('rn8', 26, 24, 'plume_hate', 1).chest('rn9', 91, 31, 'sangle_vit', 1).chest('rna', 103, 31, 'or', 2).chest('rnh1', 98, 60, 'perle', 1, true).chest('rnh2', 62, 15, 'poussiere', 3, true);
  b.trigger(8, 58, 6, 10, 'arrivee_nuages', { cond: '!vu_nuages' });
  for (const [n, x, z] of [[1, 47, 48], [2, 74, 75], [3, 80, 44]] as [number, number, number][]) b.prop('nuage_perdu', x + .5, z + .5, { show: `q:laine==1 & !np${n}` }).trigger(x - 1, z - 1, 3, 3, 'perdu' + n, { cond: `q:laine==1 & !np${n}` });
  // aucun grand arbre devant un cor, un coffre ou un panneau
  const vus: [number, number][] = [...(M.enigmes ?? []).filter(e => e.sorte === 'corne'), ...M.chests, ...M.signs].map(e => [e.x, e.z]); M.props = M.props.filter(p => !(M.enigmes ?? []).some(e => e.sorte === 'corne' && Math.hypot(p.x - e.x, p.z - e.z) < 1.1)); M.props = M.props.filter(p => p.id !== 'arolle' || !vus.some(([x, z]) => Math.abs(p.x - x) < 2.4 && p.z > z - .5 && p.z < z + 3.6));
  combler(b, 4, 70, CRETE, [52, 59], [60, 61], [90, 68], [70, 32], [66, 23], [104, 18], [13, 48], [37, 41], [77, 42], [72, 76], [48, 46], [92, 28], [70, 45], [42, 58]);
  return b.spawn(4, 70).done();
};
