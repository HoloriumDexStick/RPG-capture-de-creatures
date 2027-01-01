import { MB, R, E, or, not, and } from '../../world/builder';
const TREES: [string, number][] = [['chene', 4], ['chene2', 3], ['bouleau', 2], ['buisson', 1]];
export const clairval = () => {
  const b = new MB('clairval', 'Clairval', 'plaine', 58, 50, { ground: 'herbe', side: 'f_terre', music: 'village', sub: 'Le village des Veilleurs', seed: 21, amb: 'oiseaux' });
  // colline du nord : l'Observatoire
  b.level(E(29, 10, 19, 9, .22), 2).level(E(31, 7, 10, 5.6, .15), 3).level(R(34, 1, 10, 7), 3);
  b.lake(E(13, 33, 6.5, 4.6, .3), 'galets', 'sable').lake(R(0, 31, 9, 3));
  b.path([[29, 49], [29, 30], [29, 22]], 3).path([[29, 25], [43, 25], [57, 25]], 3).path([[29, 24], [18, 24], [14, 21]], 2).path([[29, 31], [40, 34], [45, 34]], 2).path([[29, 22], [29, 17]], 3).path([[29, 17], [31, 14], [31, 9]], 2).path([[22, 24], [22, 29], [20, 32], [20, 39], [14, 42], [8, 43], [7, 49]], 2).path([[47, 24], [50, 18], [49, 11], [44, 10]], 2).path([[27, 34], [27, 40], [20, 41]], 2).path([[45, 34], [53, 34], [53, 25]], 2);
  b.paint(E(29, 26, 6.4, 5, .12), 'paves').each(E(29, 26, 6.4, 5, .12), i => { b.m.path[i] = 1; });
  b.path([[14, 21], [10, 15], [9.6, 8], [8, 0]], 2);
  b.stairs(48, 9, 'o', 2).stairs(28, 19, 'n', 3).stairs(30, 13, 'n', 2);
  b.house({ x: 27, z: 5, w: 8, d: 4, h: 3.6, wall: 'pierre', roof: 't_violet', door: 3.5, doorK: 1 }, 'observatoire', 7.5, 9.6);
  b.house({ x: 17, z: 18, w: 5, d: 4, h: 2.3, wall: 'colombage', roof: 't_rouge', door: 2, chimney: true }, 'maison', 6.5, 8.6);
  b.boutique(35, 17, 'echoppe').gite(42, 17, 'gite_clairval').path([[45, 21], [45, 24]], 2);
  b.house({ x: 42, z: 29, w: 5, d: 4, h: 2.2, wall: 'chaux', roof: 't_chaume', door: 2, chimney: true }, 'chaumiere', 4.5, 7.6);
  b.house({ x: 10, z: 24, w: 4, d: 4, h: 2.2, wall: 'planches', roof: 't_vert', style: 'pignon', door: 1.5, doorK: 1 }, 'moulin', 4.5, 7.6);
  b.paint(R(41, 37, 9, 6), 'labour'); for (let z = 37; z < 43; z++) for (let x = 41; x < 50; x++) if ((z - 37) % 3 !== 2) b.prop('ble', x + .5, z + .5, { s: 1.05 }); b.fence(40, 36, 50, 36).fence(40, 43, 50, 43).fence(50, 37, 50, 42).fence(40, 37, 40, 38).fence(40, 41, 40, 42).each(R(39, 36, 13, 8), i => { b.m.path[i] ||= 2; });
  b.prop('puits', 24.3, 26.9).prop('etal', 32.9, 24.2).prop('banc', 33.4, 27.2).prop('banc', 42.8, 33.45).prop('meule', 38, 38.6).prop('meule', 38.2, 41).prop('epouvantail', 45.5, 39.9).prop('charrette', 49.5, 30.5);
  b.props('lanterne', [[26, 21], [32, 21], [25, 35]]).props('lampion', [[25, 30], [33, 30]]).props('souche_lampe', [[42, 23], [51, 23]]).props('borne', [[31, 38], [21, 22]]);
  b.deco([['jardiniere', 23, 24], ['jardiniere', 35, 24], ['carillon', 36, 36], ['nichoir', 18, 28], ['jardiniere', 30, 38]]);
  b.props('tonneau', [[33.6, 20], [15, 27]]).props('caisse', [[36, 22]]).props('sac', [[40, 39]]).props('jarre', [[23, 19], [22, 20]]).prop('barque', 16.6, 36.4).prop('statue', 24.6, 13.5);
  b.props('cerisier', [[23, 31], [36, 31], [20, 14], [35, 13], [47, 26]]).prop('fleurs_r', 17.5, 22.5).prop('fleurs', 21.4, 22.6).prop('fleurs_b', 36.5, 21.6).prop('fleurs_r', 39.6, 21.6);
  // l'anneau du ciel : sept creux, sept Sceaux ; derrière lui, le Grand Cadran
  b.paint(E(38.5, 5, 3.6, 2.6, .1), 'paves').prop('anneau_ciel', 38.5, 3.4, { show: '!anneau_ouvert', r: .5 }).prop('anneau_ciel_on', 38.5, 3.4, { show: 'anneau_ouvert', r: .5 }); ['seve', 'roche', 'onde', 'sable', 'braise', 'brume', 'givre'].forEach((s, i) => b.prop('serti_' + i, 38.5, 3.4, { show: 'i:sceau_' + s, r: 0 }));
  b.trigger(37, 4, 3, 2, 'anneau', { cond: '!anneau_ouvert' }).warp(37, 4, 3, .7, 'cadran', 46.5, 95.4, 'n', { cond: 'anneau_ouvert' });
  b.npc({ id: 'noctar_cl', look: 'noctar', x: 42, z: 6, dir: 'e', talk: 'noctar_cl', show: 'fin' }).npc({ id: 'nael_cl', look: 'rival', x: 34, z: 27, dir: 's', talk: 'nael_cl', show: 'fin' }).npc({ id: 'minute', look: '', x: 35.2, z: 27.9, dir: 'o', creature: 'Plumiau', show: 'fin' });
  b.beacon('clairval', 29, 26);
  b.border(TREES, 3).saut(39, 11, 2).scatter([['chene', 3], ['bouleau', 2], ['chene2', 2]], .05, or(R(0, 34, 58, 16), R(0, 0, 18, 24), R(42, 0, 16, 22)), { gap: 1, sep: 2 });
  b.scatter([['fleurs', 4], ['fleurs_b', 2], ['fleurs_r', 1], ['herbe2', 5]], .13, undefined, { on: ['herbe'] }).scatter([['buisson', 3], ['buisson_baies', 1], ['rocher2', 1]], .018, undefined, { on: ['herbe'], gap: 1 }).scatter([['roseaux', 3]], .3, and(E(13, 33, 8.5, 6.4), not(E(13, 33, 5, 3))), { water: false }).scatter([['nenuphar', 1]], .14, E(13, 33, 5, 3.4), { water: true });
  b.sign(32, 34, 'CLAIRVAL — « Ici, l’heure est toujours belle. »\nSud : Route du Vieux Gué, puis la Plaine des Rosées.').sign(48, 22, 'Est : Vergers de Rosépine. Prenez un Nimbe avec vous !');
  b.sign(10, 41, 'Sentier des hautes herbes : un autre chemin vers la Route du Vieux Gué.').warp(4.6, 49, 4.4, 1, 'gue', 8, 2.4, 's').sign(12, 18, 'Nord : le Gouffre.\nOn regarde. On ne se penche pas.').warp(6, 0, 5.4, .8, 'gouffre', 43.5, 97.4, 'n').warp(27, 49, 5, 1, 'gue', 36, 2.4, 's').warp(57, 23, 1, 4, 'verger', 2.2, 30.5, 'e');
  b.npc({ id: 'ancien', look: 'ancien', x: 27, z: 22, talk: 'ancien' }).npc({ id: 'gamin', look: 'enfant_a', x: 32, z: 30, move: 'flane', talk: 'gamin' }).npc({ id: 'fermier', look: 'fermier', x: 39, z: 36, dir: 'e', talk: 'fermier' }).npc({ id: 'pecheur', look: 'pecheur', x: 19, z: 32, dir: 'o', talk: 'pecheur' }).npc({ id: 'fillette', look: 'enfant_b', x: 44, z: 34, talk: 'fillette' }).npc({ id: 'cherche', look: 'villageoise', x: 20, z: 27, talk: 'cherche', move: 'flane' });
  b.block('clv_r', 'ronces', [[40, 40]]).chest('clv1', 35, 4, 'argent', 2).chest('clv2', 9, 41, 'nectar', 1, false).chest('clvh', 47, 40, 'sangle_pv', 1);
  b.trigger(26, 44, 7, 1, 'sortie_sans_nimbe', { cond: '!starter' }).trigger(4, 45, 6, 1, 'sortie_sans_nimbe', { cond: '!starter' }).trigger(5, 5, 8, 1, 'sortie_sans_nimbe', { cond: '!starter' }).trigger(52, 22, 1, 6, 'sortie_sans_nimbe', { cond: '!starter' });
  return b.spawn(19, 23).pli([[30, 24, 32, 28, 35]]).done();
};
