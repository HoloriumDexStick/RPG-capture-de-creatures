import { MB, R, E, or, not, and } from '../../world/builder';
export const verger = () => {
  const b = new MB('verger', 'Vergers de Rosépine', 'plaine', 78, 58, { ground: 'herbe', side: 'f_terre', music: 'plaine', sub: 'Pétales, miel et bourdons', seed: 131, amb: 'oiseaux' });
  b.level(E(40, 9, 26, 9, .3), 2).level(E(47, 6, 12, 5, .25), 3).level(E(62, 46, 11, 8, .3), 2); const et = E(18, 45, 7, 4.4, .35); b.lake(et, 'galets', 'sable');
  b.path([[0, 31], [14, 31], [27, 27], [42, 30], [58, 29], [77, 29]], 3).path([[27, 27], [27, 20]], 2).path([[42, 30], [42, 20], [41, 13]], 2).path([[42, 31], [46, 43], [56, 48]], 2).path([[14, 32], [22, 38], [30, 43], [46, 43]], 2);
  b.stairs(41, 18, 'n', 2).stairs(53, 47, 'e', 2).stairs(46, 11, 'n', 2);
  b.house({ x: 24, z: 14, w: 6, d: 5, h: 2.4, wall: 'colombage', roof: 't_chaume', style: 'pignon', door: 2.5, chimney: true }, 'ferme_ruchelle', 5.5, 7.6);
  b.border([['chene', 3], ['chene2', 3], ['cerisier', 2]], 3);
  // rangs de cerisiers
  for (let z = 35; z < 41; z += 3) for (let x = 31; x < 42; x += 3) if (b.free(x, z, 0)) b.prop('cerisier', x + .5, z + .5); for (let z = 20; z < 27; z += 3) for (let x = 48; x < 66; x += 3) if (b.free(x, z, 0)) b.prop('cerisier', x + .5, z + .5, { s: 1 + (x % 2) * .08 }); for (let z = 18; z < 27; z += 3) for (let x = 7; x < 20; x += 3) if (b.free(x, z, 0)) b.prop('cerisier', x + .5, z + .5);
  b.zone(1, 'verger', and(or(E(13, 22, 8, 5, .3), E(57, 23, 11, 5, .3), E(35, 38, 7, 4, .3), E(64, 37, 8, 4, .4), E(28, 50, 9, 4, .4), E(63, 46, 8, 5, .3), E(28, 9, 8, 5, .4), E(56, 9, 7, 5, .4)), not(et)), ['herbe', 'herbe2']).zone(2, 'mare', et);
  b.props('ruche', [[37, 7], [39, 6], [44, 9], [36, 10], [32, 17], [33, 19], [31, 20]]).prop('ruche', 47, 6.6, { s: 1.7, r: .8 }).prop('barque', 25, 46.4).prop('puits', 21, 28.2 - 2).prop('etal', 33.5, 24.4);
  b.props('lanterne', [[9, 29], [24, 24], [36, 27], [45, 33], [57, 27], [69, 27]]).props('caisse', [[36, 24], [30, 22]]).props('tonneau', [[31, 14], [37, 25]]);
  b.scatter([['fleurs_r', 5], ['fleurs', 3], ['fleurs_b', 1], ['herbe2', 4]], .2, undefined, { on: ['herbe'] }).scatter([['chene', 2], ['bouleau', 2], ['cerisier', 3]], .03, undefined, { gap: 1, sep: 2 }).scatter([['buisson', 3], ['buisson_baies', 3], ['souche', 1]], .02, undefined, { gap: 1, on: ['herbe'] }).scatter([['roseaux', 1]], .35, and(E(18, 45, 9, 6.2), not(et))).scatter([['nenuphar', 1]], .15, et, { water: true });
  b.beacon('verger', 42, 30).sign(10, 33, 'Ouest : Clairval. Est : Sylvombre.\nMiel de Ruchelle à la ferme !').sign(70, 32, 'Sylvombre. Ne quittez pas le sentier.');
  b.warp(0, 29, .8, 5, 'clairval', 55.6, 24.5, 'o').warp(77.2, 27, .8, 5, 'foret', 2.4, 42.5, 'e');
  b.npc({ id: 'ruchelle', look: 'apicultrice', x: 30, z: 24, talk: 'apicultrice' }).npc({ id: 've1', look: 'enfant_b:4', x: 20, z: 31, dir: 'n', trainer: 've1', sight: 4 }).npc({ id: 've2', look: 'fermier:3', x: 51, z: 31, dir: 'n', trainer: 've2', sight: 4 }).npc({ id: 'et1', look: 'eteigneur', x: 40, z: 9, dir: 's', trainer: 'et1', sight: 3, show: '!t_et1 & q:ruches>=1' }).npc({ id: 'et2', look: 'eteigneur', x: 46, z: 8, dir: 's', trainer: 'et2', sight: 3, show: '!t_et2 & q:ruches>=1' }).npc({ id: 'garde', look: 'garde', x: 72, z: 27, dir: 's', talk: 'garde_foret' });
  b.chest('ver1', 56, 5, 'miel', 2).chest('ver2', 65, 45, 'heures', 2).chest('ver3', 24, 52, 'infusion', 2).chest('verh1', 48, 5, 'plume_or', 1, true).chest('verh2', 8, 47, 'baie', 5, true);
  b.trigger(73, 27, 1, 5, 'barrage_foret', { cond: 'q:cadran<4' });
  return b.spawn(3, 30).done();
};
void R;
