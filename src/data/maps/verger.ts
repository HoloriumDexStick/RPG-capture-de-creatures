import { MB, R, E, or, not, and } from '../../world/builder';
export const verger = () => {
  const b = new MB('verger', 'Vergers de Rosépine', 'plaine', 78, 58, { ground: 'herbe', side: 'f_terre', music: 'plaine', sub: 'Pétales, miel et bourdons', seed: 131, amb: 'oiseaux' });
  b.level(E(40, 9, 27, 9, .2), 2).level(E(47, 6, 12, 5, .25), 3).level(E(62, 50, 11, 6, .2), 2); const et = E(18, 45, 7, 4.4, .35); b.lake(et, 'galets', 'sable');
  b.path([[0, 31], [9, 31], [15, 28], [24, 28], [31, 33], [37, 32], [42, 30], [48, 33], [54, 33], [60, 30], [67, 28], [77, 29]], 3).path([[42, 13], [52, 13], [61, 14]], 2).path([[61, 20], [67, 23], [70, 27]], 2).path([[29, 57], [29, 50], [30, 43]], 3).path([[27, 28], [27, 25]], 2).path([[42, 30], [42, 20], [41, 13]], 2).path([[42, 14], [38, 11], [34, 8], [36, 4], [35, 0]], 2).path([[42, 31], [44, 37], [40, 42], [46, 44], [56, 48]], 2).path([[11, 32], [13, 37], [22, 38], [30, 43], [40, 43]], 2);
  b.stairs(41, 18, 'n', 2).stairs(51, 47, 'e', 2).stairs(46, 11, 'n', 2);
  b.house({ x: 24, z: 20, w: 6, d: 4, h: 2.4, wall: 'colombage', roof: 't_chaume', door: 2.5, chimney: true }, 'ferme_ruchelle', 5.5, 7.6);
  b.border([['chene', 3], ['chene2', 3], ['cerisier', 2]], 3);
  b.antre(21, 7, 'cascade', 27.5, 33.2); b.saut(60, 16, 2);
  // labyrinthe de haies, planté par le grand-père de Ruchelle : un trésor au milieu, deux tours possibles
  ['####.##########', '#....#........#', '#.####.######.#', '#.#....#....#.#', '#.#.####.##.#.#', '#.#......#..#.#', '#.######.#.##.#', '#......#.#....#', '######.#.######', '#........######', '###############'].forEach((l, j) => [...l].forEach((c, i) => { const x = 59 + i, z = 33 + j, k = b.i(x, z); if (b.m.path[k] === 1) return; b.m.path[k] = 2; b.m.height[k] = 1; if (c === '.') b.m.path[k] = 1; else { b.m.solid[k] = 1; b.prop('haie', x + .5, z + .5, { r: .3 }); } }));
  // rangs de cerisiers
  for (const z of [24, 27]) for (const x of [34, 37]) if (b.free(x, z, 0)) b.prop('cerisier', x + .5, z + .5);
  for (let z = 35; z < 41; z += 3) for (let x = 31; x < 42; x += 3) if (b.free(x, z, 0)) b.prop('cerisier', x + .5, z + .5); for (let z = 20; z < 27; z += 3) for (let x = 48; x < 66; x += 3) if (b.free(x, z, 0)) b.prop('cerisier', x + .5, z + .5, { s: 1 + (x % 2) * .08 }); for (let z = 18; z < 27; z += 3) for (let x = 7; x < 20; x += 3) if (b.free(x, z, 0)) b.prop('cerisier', x + .5, z + .5);
  b.zone(1, 'verger', and(or(E(13, 22, 8, 5, .3), E(57, 23, 11, 5, .3), E(35, 38, 7, 4, .3), E(28, 50, 9, 4, .4), E(63, 50, 8, 4, .3), E(28, 9, 8, 5, .4), E(56, 9, 7, 5, .4)), not(et)), ['herbe', 'herbe2']).zone(2, 'mare', et);
  b.props('ruche', [[37, 7], [39, 6], [44, 9], [36, 10], [32, 17], [33, 19], [31, 20]]).prop('ruche', 47, 6.6, { s: 1.7, r: .8 }).prop('barque', 25, 46.4).prop('puits', 21, 28.2 - 2);
  b.props('lampion', [[30, 26], [45, 33], [57, 27]]).props('souche_lampe', [[9, 28], [40, 27]]).props('borne', [[72, 25]]).props('caisse', [[31, 23]]).props('tonneau', [[31, 14], [40, 25]]);
  b.deco([['charrette', 22, 30], ['charrette', 50, 28], ['nichoir', 12, 26], ['nichoir', 44, 27], ['nichoir', 63, 30], ['epouvantail', 30, 37], ['carillon', 22, 25], ['cairn', 52, 46], ['jardiniere', 31, 27]]);
  b.scatter([['fleurs_r', 5], ['fleurs', 3], ['fleurs_b', 1], ['herbe2', 4]], .2, undefined, { on: ['herbe'] }).scatter([['chene', 2], ['bouleau', 2], ['cerisier', 3]], .03, undefined, { gap: 1, sep: 2 }).scatter([['buisson', 3], ['buisson_baies', 3], ['souche', 1]], .02, undefined, { gap: 1, on: ['herbe'] }).scatter([['roseaux', 1]], .35, and(E(18, 45, 9, 6.2), not(et))).scatter([['nenuphar', 1]], .15, et, { water: true });
  b.prop('cadran_sol', 42.5, 30.5).sign(10, 33, 'Ouest : Clairval. Est : Rosépine.\nMiel de Ruchelle à la ferme !').sign(65, 31, 'LABYRINTHE DE HAIES. Entrée libre. Sortie… si vous la trouvez.').sign(32, 53, 'Sud : Route des Ruches, puis la Plaine des Rosées.').sign(67, 26, 'Est : Rosépine. Ouest : Clairval.\nNord, par la colline : le Bois aux Lucioles.');
  b.warp(27, 57.2, 5, .8, 'ruchers', 11.5, 2.4, 's').warp(0, 29, .8, 5, 'clairval', 55.6, 24.5, 'o').warp(77.2, 27, .8, 5, 'rosepine', 2.4, 33.5, 'e').warp(33, 0, 5, .9, 'lucioles', 31.1, 53.4, 'n');
  b.npc({ id: 'ruchelle', look: 'apicultrice', x: 30, z: 24, talk: 'apicultrice' }).npc({ id: 've1', look: 'enfant_b:4', x: 20, z: 31, dir: 'n', trainer: 've1', sight: 4 }).npc({ id: 've2', look: 'fermier:3', x: 51, z: 31, dir: 's', trainer: 've2', sight: 4 }).npc({ id: 'et1', look: 'eteigneur', x: 40, z: 9, dir: 's', trainer: 'et1', sight: 3, show: '!t_et1 & q:ruches>=1' }).npc({ id: 'et2', look: 'eteigneur', x: 46, z: 8, dir: 's', trainer: 'et2', sight: 3, show: '!t_et2 & q:ruches>=1' }).npc({ id: 've3', look: 'enfant_a:2', x: 56, z: 11, dir: 's', trainer: 've3', sight: 4 });
  b.block('ver_r', 'rocher_fele', [[50, 47], [50, 48]]).block('ver_n', 'ronces', [[46, 10], [47, 10]]).chest('ver1', 56, 5, 'miel', 2).chest('ver4', 64, 36, 'eclat_sagesse').chest('ver2', 65, 50, 'gourde', 1).chest('ver3', 24, 52, 'infusion', 2).chest('verh1', 48, 5, 'plume_or', 1).chest('verh2', 8, 47, 'baie', 5, true);
  return b.spawn(3, 30).done();
};
void R;
