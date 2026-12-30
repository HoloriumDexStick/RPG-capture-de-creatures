import { MB, R, E, or, not, and } from '../../world/builder'; import { sylve, haie, souple, P } from './outils';
/**
 * Vergers de Rosépine : un grand clos, dont le portail est fermé de l'autre côté.
 *  - le verger plein occupe le milieu : on ne le traverse pas, on le contourne par la colline aux ruches ;
 *  - la terrasse se quitte d'un bond, à l'est : un levier y ouvre le portail, et le retour devient tout droit ;
 *  - au sud, l'étang et ses recoins ; à l'est, le labyrinthe et un verger perché derrière un rocher.
 */
export const verger = () => {
  const b = new MB('verger', 'Vergers de Rosépine', 'plaine', 78, 58, { ground: 'herbe', side: 'f_terre', music: 'plaine', sub: 'Pétales, miel et bourdons', seed: 131, amb: 'oiseaux' });
  b.level(E(40, 9, 27, 9, .2), 2).level(E(47, 6, 12, 5, .25), 3).level(R(32, 3, 5, 5), 2).level(E(62, 50, 11, 6, .2), 2); const et = E(18, 45, 7, 4.4, .35); b.lake(et, 'galets', 'sable');
  const va = (p: P[], w = 2) => b.path(souple(p), w);
  va([[0, 31], [7, 32], [13, 29], [21, 28], [29, 29], [35, 32], [42, 31.4]], 3); b.path([[42, 32], [50, 32]], 3); va([[50, 32], [56, 30], [63, 31], [69, 28], [77, 29]], 3); // la grand-route, coupée par le portail
  va([[27, 28], [27, 25]]); va([[13, 29], [11, 25], [14, 22]]); va([[38, 31], [41, 26], [42, 20], [41, 13]]); va([[42, 14], [38, 11], [34, 8], [36, 4], [35, 0]]); va([[35, 9], [29, 11], [22, 9.6]]); // la colline
  va([[42, 14], [47, 15], [52, 12], [56, 13], [61, 14.4]]); va([[56, 13], [58, 9]]); va([[46, 10], [48, 8.4], [55, 6]]); va([[61, 15], [61, 19], [66, 21], [64, 25], [68, 28]]); va([[64, 25], [56, 24]]); va([[63, 31], [63, 33]], 1);
  va([[29, 57], [27, 51], [31, 45], [29, 41], [22, 38], [16, 38], [12, 35], [12, 31]]); va([[29, 41], [35, 40]]); va([[16, 38], [9, 40], [6, 44], [8, 47]]); va([[27, 51], [24, 52]]); // l'étang
  va([[53, 31], [50, 37], [52, 42], [48, 47], [55, 48]]);
  b.stairs(41, 18, 'n', 2).stairs(51, 47, 'e', 2).stairs(46, 11, 'n', 2);
  b.house({ x: 24, z: 20, w: 6, d: 4, h: 2.4, wall: 'colombage', roof: 't_chaume', door: 2.5, chimney: true }, 'ferme_ruchelle', 5.5, 7.6);
  b.border([['chene', 3], ['chene2', 3], ['cerisier', 2]], 3);
  b.antre(21, 7, 'cascade', 27.5, 33.2); b.saut(60, 16, 2);
  // labyrinthe de haies, planté par le grand-père de Ruchelle : un trésor au milieu, deux tours possibles
  ['####.##########', '#....#........#', '#.####.######.#', '#.#....#....#.#', '#.#.####.##.#.#', '#.#......#..#.#', '#.######.#.##.#', '#......#.#....#', '######.#.######', '#........######', '###############'].forEach((l, j) => [...l].forEach((c, i) => { const x = 59 + i, z = 33 + j, k = b.i(x, z); if (b.m.path[k] === 1) return; b.m.path[k] = 2; b.m.height[k] = 1; if (c === '.') b.m.path[k] = 1; else { b.m.solid[k] = 1; b.prop('haie', x + .5, z + .5, { r: .3 }); } }));
  b.zone(1, 'verger', and(or(E(14, 22, 5, 3, .3), E(56, 24, 5.4, 2.4, .3), E(36, 39.4, 4, 2, .3), E(24, 51, 3.4, 2.4, .3), E(63, 50, 6, 3, .3), E(28, 9.6, 5, 2.6, .3), E(58, 8, 3.4, 2.6, .3)), not(et)), ['herbe', 'herbe2']).zone(2, 'mare', et);
  haie(b, and(R(45, 26, 2, 14), not(R(45, 30, 2, 4)))); b.porte('ve_p', 'e_ve_l', 'grille', [[45, 30], [45, 31], [45, 32], [45, 33]]).enigme('levier', 've_l', 49, 30, { txt: 'Le verrou du grand portail. Il ne se manœuvre que de ce côté-ci.' });
  b.props('ruche', [[41, 8], [39, 6], [44, 9], [32, 17], [33, 19], [31, 20]]).prop('ruche', 47, 6.6, { s: 1.7, r: .8 }).prop('barque', 19.4, 43.4).prop('puits', 21, 28.2 - 2);
  b.props('lampion', [[30, 26], [57, 27]]).props('souche_lampe', [[9, 28], [40, 27]]).props('borne', [[72, 25]]).props('caisse', [[31, 23]]);
  sylve(b, or(R(21, 24, 13, 3), E(39.5, 8, 6, 3.4), R(58, 32, 17, 13), E(48, 5.6, 4, 1.8), E(65, 50, 3, 2)), [['cerisier', 6], ['chene', 2], ['chene2', 2]]);
  b.deco([['charrette', 22, 30], ['charrette', 52, 28], ['nichoir', 12, 26], ['nichoir', 44, 27], ['nichoir', 66, 32], ['epouvantail', 30, 37], ['carillon', 22, 25], ['cairn', 52, 46], ['jardiniere', 31, 27]]);
  b.scatter([['fleurs_r', 5], ['fleurs', 3], ['fleurs_b', 1], ['herbe2', 4]], .2, undefined, { on: ['herbe'] }).scatter([['roseaux', 1]], .35, and(E(18, 45, 9, 6.2), not(et))).scatter([['nenuphar', 1]], .15, et, { water: true });
  b.sign(10, 34, 'Ouest : Clairval. Est : Rosépine.\nMiel de Ruchelle à la ferme !').sign(43, 34, 'LE GRAND CLOS\nPortail fermé pendant la floraison. Passez par la colline aux ruches.\n(On l’ouvre de l’autre côté.)').sign(65, 31, 'LABYRINTHE DE HAIES. Entrée libre. Sortie… si vous la trouvez.').sign(29, 52, 'Sud : Route des Ruches, puis la Plaine des Rosées.').sign(67, 26, 'Est : Rosépine. Ouest : Clairval.\nNord, par la colline : le Bois aux Lucioles.');
  b.warp(27, 57.2, 5, .8, 'ruchers', 11.5, 2.4, 's').warp(0, 29, .8, 5, 'clairval', 55.6, 24.5, 'o').warp(77.2, 27, .8, 5, 'rosepine', 2.4, 33.5, 'e').warp(33, 0, 5, .9, 'lucioles', 31.1, 53.4, 'n');
  b.npc({ id: 'ruchelle', look: 'apicultrice', x: 30, z: 24, talk: 'apicultrice' }).npc({ id: 've1', look: 'enfant_b:4', x: 20, z: 31, dir: 'n', trainer: 've1', sight: 4 }).npc({ id: 've2', look: 'fermier:3', x: 51, z: 31, dir: 's', trainer: 've2', sight: 4 }).npc({ id: 'et1', look: 'eteigneur', x: 40, z: 9, dir: 's', trainer: 'et1', sight: 3, show: '!t_et1 & q:ruches>=1' }).npc({ id: 'et2', look: 'eteigneur', x: 46, z: 8, dir: 's', trainer: 'et2', sight: 3, show: '!t_et2 & q:ruches>=1' }).npc({ id: 've3', look: 'enfant_a:2', x: 53, z: 10, dir: 's', trainer: 've3', sight: 6 });
  b.block('ver_r', 'rocher_fele', [[50, 47], [50, 48]]).block('ver_n', 'ronces', [[46, 10], [47, 10]]).chest('ver1', 56, 5, 'miel', 2).chest('ver4', 64, 36, 'eclat_sagesse').chest('ver2', 65, 50, 'gourde', 1).chest('ver3', 24, 52, 'infusion', 2).chest('verh1', 48, 5, 'plume_or', 1).chest('verh2', 8, 47, 'baie', 5, true);
  return b.spawn(3, 30).pli([[30, 28, 40, 36, -45], [58, 14, 24, 20, 40]], [57, 24, 75, 44], [43, 24, 47, 41]).done();
};
void R;
