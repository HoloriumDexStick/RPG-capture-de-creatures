import { MB, R, E, or, not, and } from '../../world/builder';
export const plaine = () => {
  const b = new MB('plaine', 'Plaine des Rosées', 'plaine', 84, 66, { ground: 'herbe', side: 'f_terre', music: 'plaine', sub: 'Où l’herbe garde l’aube', seed: 77, amb: 'oiseaux' });
  b.level(or(E(17, 12, 15, 10, .3), E(66, 14, 16, 11, .3)), 2).level(or(E(14, 9, 9, 6, .25), E(70, 10, 9, 6, .25)), 3).level(E(62, 46, 9, 7, .3), 2);
  const mare = or(E(20, 41, 9, 5.5, .35), E(27, 45, 5, 3.6, .35)), etang = E(70, 33, 5, 3.4, .35); b.lake(mare, 'galets', 'sable').lake(etang, 'galets', 'sable'); b.lake(or(and(R(26, 24, 39, 6), E(48, 27, 17, 3, .3)), R(29, 26, 14, 3), E(30, 28, 5, 3, .3)), 'galets', 'sable');
  b.path([[40, 0], [40, 12], [37, 22], [41, 34], [41, 48], [40, 65]], 3).path([[40, 14], [28, 17], [22, 21]], 2).path([[41, 34], [30, 35], [14, 32], [0, 32]], 3).path([[41, 36], [54, 38], [62, 37], [66, 28], [64, 24]], 2).path([[41, 50], [52, 54], [60, 55]], 2).path([[30, 35], [31, 50], [22, 53], [12, 50]], 2);
  b.bridge(37, 25, 4, 5); b.stairs(21, 20, 'n', 2).stairs(63, 24, 'n', 2).stairs(60, 53, 'n', 2).stairs(15, 14, 'n', 2).stairs(69, 15, 'n', 2);
  b.border([['chene', 4], ['chene2', 3], ['bouleau', 2]], 3);
  // herbes hautes : habitats
  b.zone(1, 'plaine', and(or(E(30, 9, 7, 6, .4), E(52, 16, 7, 7, .4), E(52, 44, 7, 5, .4), E(48, 60, 6, 3.6, .3), E(12, 23, 7, 4, .4), E(17, 58, 10, 4.5, .4), E(74, 48, 6, 9, .4), E(32, 41, 4, 4, .4), E(20, 9, 7, 5, .3), E(66, 11, 8, 5, .4)), not(or(mare, etang))), ['herbe', 'herbe2']);
  b.zone(2, 'mare', or(mare, etang));
  b.prop('menhir', 8.5, 40.6, { s: 1.15 }).prop('menhir', 10.6, 39.6, { s: 1.3 }).prop('menhir', 12.4, 41, { s: 1.05 }).prop('ancien', 70, 8.2).prop('tente', 27, 31.6).prop('brasero', 29.6, 32.6).prop('barque', 24.4, 49.6).prop('ossements', 77, 58);
  b.props('lanterne', [[37, 6], [43, 14], [43, 31], [38, 40], [44, 52], [27, 33], [10, 30]]).props('cerisier', [[44, 9], [34, 15], [47, 34], [36, 47], [58, 35]]).props('meule', [[47, 7], [49, 8]]).props('souche', [[25, 13], [57, 41]]);
  b.scatter([['chene', 3], ['bouleau', 3], ['chene2', 2]], .035, undefined, { gap: 1, sep: 2 }).scatter([['fleurs', 5], ['fleurs_b', 3], ['fleurs_r', 2], ['herbe2', 5]], .12, undefined, { on: ['herbe'] }).scatter([['buisson', 4], ['buisson_baies', 2], ['rocher2', 2], ['rocher', 1]], .02, undefined, { gap: 1, on: ['herbe'] }).scatter([['roseaux', 1]], .35, and(or(E(20, 41, 11, 7.4), E(27, 45, 7, 5.4), E(70, 33, 7, 5)), not(or(mare, etang)))).scatter([['nenuphar', 1]], .13, or(mare, etang), { water: true });
  b.beacon('plaine', 45, 36).sign(43, 4, 'Nord : Clairval. Sud : Côte de Nacre. Ouest : Désert d’Ambrelune.').sign(36, 33, 'Ouest : route du désert, coupée par un éboulement.\nEst : étang des Lotus.').sign(38, 58, 'Sud : Côte de Nacre. Route coupée par un éboulement.');
  b.block('pl_o', 'rocher_fele', [[4, 31], [4, 32], [4, 33], [4, 30]]).block('pl_s', 'rocher_fele', [[39, 61], [40, 61], [41, 61], [38, 61]]);
  b.warp(38, 0, 5, .8, 'clairval', 29.5, 47.6, 'n');
  b.npc({ id: 'pl1', look: 'enfant_a', x: 38, z: 17, dir: 'e', trainer: 'pl1', sight: 4 }).npc({ id: 'pl2', look: 'enfant_b', x: 23, z: 33, dir: 's', trainer: 'pl2', sight: 4 }).npc({ id: 'pl3', look: 'fermier', x: 55, z: 36, dir: 's', trainer: 'pl3', sight: 4 }).npc({ id: 'campeur', look: 'nomade', x: 28, z: 33, talk: 'campeur' }).npc({ id: 'panier_pt', look: 'enfant_a', x: 10, z: 43, talk: 'panier', show: 'jamais' });
  b.chest('pla1', 14, 7, 'argent', 2).chest('pla2', 71, 12, 'nectar', 2).chest('pla3', 63, 45, 'miel').chest('pla4', 9, 50, 'verre', 5).chest('plah1', 77, 56, 'perle', 1, true).chest('plah2', 48, 9, 'poussiere', 1, true).chest('plah3', 11, 38, 'eclat_sagesse', 1, true);
  b.trigger(8.4, 41.6, 4, 3, 'panier', { cond: 'q:panier==1' });
  return b.spawn(40, 3).done();
};
