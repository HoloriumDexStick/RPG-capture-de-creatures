import { MB, R, E, or, not, and, ruban, Shape } from '../../world/builder'; import { P, souple, sylve, pied, clairiere, combler } from './outils';
/**
 * Route des Ruches, de la Plaine à Rosépine : un coteau de quatre terrasses, rayé par une rigole.
 *  - par le bas, on traverse les hautes herbes, puis l'on monte de terrasse en terrasse en zigzag ;
 *  - par l'ouest, le Rond du Vieux Chêne rejoint les Vergers, et un escalier donne sur la troisième terrasse… que la rigole coupe ;
 *  - un tronc attend de l'autre côté de l'eau : une fois poussé, il fait un gué, et le retour ne prend plus qu'une minute.
 */
export const ruchers = () => {
  const b = new MB('ruchers', 'Route des Ruches', 'plaine', 68, 64, { ground: 'herbe', side: 'f_terre', music: 'plaine', sub: 'Quatre terrasses et mille bourdonnements', seed: 347, amb: 'oiseaux' });
  const L = (z0: number, x0: number, k: number): Shape => (x, z) => x + Math.sin(z * .35 + k) * 1.2 > x0 && z < z0 + Math.sin(x * .19 + k) * 1.5 + Math.sin(x * .43) * .5, t2 = L(47, 25, 1), t3 = L(33, 27, 2), t4 = L(18, 33, 3), rond = E(16, 24, 5.6, 4.6, .06);
  b.level(and(t2, not(R(20, 23, 8, 4))), 2).level(t3, 3).level(t4, 4); const rigole = or(R(43, 23, 1, 7), ruban([[43.5, 6, 2.6], [44, 9, 2.4], [47.6, 14, 2.8], [45, 20, 2.6], [43.6, 24, 1.8]]), ruban([[43.6, 29, 1.8], [40.6, 34, 2.8], [43.4, 39, 2.6], [43.6, 43, 2.6], [46, 47.5, 2.8], [44, 52, 2.6], [44, 58, 3]]), E(43.5, 5.4, 2.6, 1.8, .1), E(44, 59, 6, 3.4, .14)); b.lake(rigole, 'galets');
  b.m.flow = new Float32Array(b.W * b.H * 2); b.each(R(43, 7, 1, 50), i => { b.m.flow![i * 2 + 1] = 1; });
  const va = (p: P[], w = 2) => b.path(souple(p), w);
  va([[14, 63], [15, 57], [22, 53], [30, 55.5], [38, 52], [42, 52.5]], 3); va([[44, 52.5], [52, 55], [58, 52], [59, 49]], 3); va([[59, 44], [54, 40.5], [47, 42]], 3); va([[40, 41.5], [34, 38], [30, 42], [28, 39], [30, 37]]); va([[59, 43], [63, 39], [61, 35]]);
  va([[61, 30.5], [55, 28], [50, 24], [45, 26.5]], 2); va([[42, 26], [37, 29], [33, 25.5], [30, 24.5]], 2); va([[56, 28], [59, 24], [57, 20]]); va([[57, 15], [51, 12.5], [47, 9], [52, 5], [52, 0]], 3); va([[40, 9], [37, 12.5], [39, 15]]);
  va([[23, 53], [15, 49], [9, 43], [13, 36], [9, 31], [15, 27]]); va([[15, 21], [9, 16], [13, 9], [11, 0]], 3); va([[20, 24.5], [27, 24.5]]);
  b.each(R(22, 26, 6, 4), i => { if (b.m.height[i] === 1) b.m.path[i] ||= 2; }); // aucun arbre devant l'escalier
  b.paint(rond, 'paves').each(rond, i => { b.m.path[i] = 1; });
  b.bridge(42, 52, 4, 2).bridge(42, 41, 4, 2).bridge(41, 8, 6, 2);
  b.stairs(58, 48, 'n', 3).stairs(60, 34, 'n', 2).stairs(29, 34, 'n', 2).stairs(56, 19, 'n', 2).stairs(27, 24, 'e', 2).saut(37, 18, 2).saut(33, 47, 2).saut(50, 33, 2);
  b.each(R(41, 25, 7, 3), i => { if (!b.m.water[i]) b.m.path[i] = 1; }); b.enigme('bloc', 'ru_tronc', 46, 26, { aspect: 'tronc' }).enigme('trou', 'ru_gue', 43, 26, { txt: 'Le tronc se cale en travers de la rigole. On peut passer !' });
  // rangs de ruches sur les hautes terrasses, champs au milieu
  const rang = (x0: number, x1: number, z: number, p = 3) => { for (let x = x0; x <= x1; x += p) if (b.free(x, z, 0) && !b.m.solid[b.i(x, z)]) b.prop('ruche', x + .5, z + .5, { s: .95 + (x % 3) * .05 }); };
  rang(46, 64, 22); rang(33, 41, 22); rang(47, 63, 9); rang(35, 41, 6); rang(49, 53, 31); rang(36, 41, 32); b.each(or(R(33, 21, 9, 3), R(45, 21, 20, 3), R(46, 8, 18, 3)), i => { b.m.path[i] ||= 2; });
  b.zone(1, 'verger', and(or(E(29, 59, 7, 3, .3), E(56, 58, 6, 3, .3), E(33, 50.5, 6, 2.4, .3), E(7, 53, 4, 6, .3), E(7, 37, 3.6, 4, .3), E(50, 45, 5, 1.8, .2)), not(rigole)), ['herbe', 'fleurs_r', 'herbe2']).zone(2, 'verger', and(or(E(50, 37, 5, 2.4, .3), E(35, 43.5, 4, 1.6, .3), E(19, 14, 4, 5, .3), E(20, 33, 4, 4, .3)), not(rigole)), ['herbe', 'herbe2']);
  clairiere(b, or(E(5, 24, 3, 2.6), R(5, 23, 7, 3), E(62, 14, 3, 2.6), R(46, 56, 7, 4)));
  b.border([['chene', 3], ['cerisier', 3], ['bouleau', 2]], 3); sylve(b, or(rond, E(16, 24, 7, 6), R(33, 20, 9, 9), R(46, 7, 18, 4), E(38, 12, 3.4, 4), E(62, 57, 2, 1.6), E(25, 38, 2, 1.6), E(21, 17, 2, 1.6), E(36, 40, 2, 1.4), E(52, 43, 2, 1.4)), [['cerisier', 4], ['chene', 3], ['bouleau', 2]], [['buisson', 3], ['buisson_baies', 2], ['fougere', 2], ['massif_roses', 1]]);
  b.mass(R(22, 0, 10, 17), [['cerisier', 3], ['chene', 4], ['bouleau', 2]]);
  b.prop('ancien', 16.5, 24.2).deco([['banc', 12, 27], ['banc', 21, 27], ['charrette', 50, 28], ['charrette', 36, 40], ['epouvantail', 52, 43], ['nichoir', 10, 20], ['nichoir', 62, 26], ['jardiniere', 20, 21], ['tonneau', 34, 28], ['caisse', 35, 27], ['carillon', 13, 20], ['massif_roses', 49, 6], ['massif_roses', 55, 7], ['massif_roses', 54, 14]]);
  b.props('lampion', [[18, 56], [56, 46], [31, 40], [59, 31], [48.8, 5]]).props('borne', [[7, 45], [59, 16]]).props('souche_lampe', [[10, 11], [48, 40]]);
  b.scatter([['rocher2', 3], ['buisson', 3], ['fougere', 3]], .32, pied(b), { edge: true }).scatter([['fleurs_r', 6], ['fleurs', 4], ['fleurs_b', 3], ['herbe2', 2]], .22, undefined, { on: ['herbe'] }).scatter([['buisson', 2], ['buisson_baies', 2], ['massif_roses', 2]], .025, undefined, { gap: 1, on: ['herbe'] }).scatter([['nenuphar', 1]], .2, E(44, 59, 5, 2.6), { water: true });
  b.sign(17, 60, 'ROUTE DES RUCHES\nSud : Plaine des Rosées. Nord : Rosépine, tout en haut.').sign(19, 28, 'ROND DU VIEUX CHÊNE\nNord : Vergers. Est : les terrasses. Sud : la Plaine.').sign(39, 28, 'Rigole. Passage coupé.\nLe tronc est… de l’autre côté.').sign(55, 6, 'Nord : Rosépine. Marcher doucement : elles dorment.');
  b.warp(11.6, 63, 5, 1, 'plaine', 60.5, 2.4, 's').warp(9, 0, 5, .9, 'verger', 29.5, 55.6, 'n').warp(49.6, 0, 5, .9, 'rosepine', 36, 59.4, 'n');
  b.npc({ id: 'ru0', look: 'apicultrice:2', x: 53, z: 26, dir: 's', talk: 'gardeur_ruches' }).npc({ id: 'ru1', look: 'fermier:2', x: 41, z: 51, dir: 's', trainer: 'ru1', sight: 4 }).npc({ id: 'ru2', look: 'enfant_a:3', x: 63, z: 41, dir: 'o', trainer: 'ru2', sight: 4 }).npc({ id: 'ru3', look: 'villageoise:2', x: 28, z: 42, dir: 'e', trainer: 'ru3', sight: 4 }).npc({ id: 'ru4', look: 'garde:3', x: 60, z: 25, dir: 'o', trainer: 'ru4', sight: 4 });
  b.block('ru_r', 'rocher_fele', [[43, 8], [43, 9]]).chest('ru1', 38, 14, 'monocle', 1).chest('ru2', 36, 24, 'infusion', 1).chest('ru3', 50, 58, 'verre', 3).chest('ru4', 63, 14, 'miel', 2).chest('ru5', 4, 24, 'argent', 2).chest('ruh1', 62, 57, 'baie', 4, true).chest('ruh2', 25, 38, 'poussiere', 1, true).chest('ruh3', 21, 17, 'nectar', 1, true);
  combler(b, 14, 60, [['cerisier', 3], ['chene', 2]]);
  return b.spawn(14, 60).pli([[42, 32, 42, 44, 62], [14, 34, 16, 26, -30]]).done();
};
