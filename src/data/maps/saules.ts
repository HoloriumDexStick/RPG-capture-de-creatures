import { MB, R, E, or, not, and, ruban } from '../../world/builder'; import { P, souple, etage, sylve, bord, pied, clairiere, combler, devale } from './outils';
/**
 * Route des Saules, entre la Plaine des Rosées et Saulnoy : un ruisseau paresseux se replie trois fois sur lui-même, et la route avec lui.
 *  - chaque repli se franchit à deux endroits : un pont, ou une passerelle qui zigzague dans les nénuphars ; celle du deuxième repli est rompue, et se répare depuis le sud ;
 *  - à l'ouest, un sentier fait le tour par la source et mène à l'orée du Bois des Songes ;
 *  - au sud, une colline à deux étages domine tout le vallon et se dévale en deux bonds ;
 *  - une île au milieu du deuxième repli se voit de partout, et ne s'atteint qu'en voguant.
 */
export const saules = () => {
  const b = new MB('saules', 'Route des Saules', 'plaine', 72, 76, { ground: 'herbe', side: 'f_terre', music: 'plaine', sub: 'Le ruisseau n’est pas pressé', seed: 611, amb: 'oiseaux' });
  const nord = etage(23, 4.4, 13, 4), butte = etage(36, 59, 18, 6.6), cime = etage(38, 57.2, 9, 3.4), dos = etage(60, 50.5, 7.4, 4.4);
  b.level(nord, 3).level(butte, 3).level(cime, 5).level(dos, 3);
  const cours: [number, number, number][] = [[7, -2, 3], [8, 9, 3], [15, 15, 3.2], [28, 14, 3.4], [42, 13.4, 3.4], [56, 11.6, 3.4], [65.4, 16, 3.6], [61, 23.4, 3.4], [48, 24.4, 3.6], [36, 26.6, 6.4], [24, 25, 3.6], [13.6, 29.4, 3.4], [13, 38, 3.4], [24, 42.6, 3.4], [38, 41.4, 3.4], [50, 43.6, 3.4], [58, 57.4, 4], [55, 66, 4.4], [57, 76, 4.4]];
  const etang = E(36, 26.8, 7.6, 4.6, .12), ile = E(36.4, 26.6, 2.6, 1.9, .05), eau = and(or(ruban(cours), etang), not(ile));
  b.lake(and(etang, not(ile)), 'galets', 'terre').river(cours); b.each(ile, i => { b.m.water[i] = 0; b.m.height[i] = 1; }).paint(ile, 'herbe');
  const va = (p: P[], w = 2) => b.path(souple(p), w);
  // de la Plaine au premier repli
  va([[64.5, 0], [63, 4], [57, 6.4], [50, 5], [44, 7.6], [38, 7]], 3); va([[50, 5], [49, 9], [48.5, 18]]); va([[38, 7], [37, 10], [36.5, 18]]);
  va([[38, 7], [31, 10.4], [25, 11.4], [17, 11.2], [11, 8]]); va([[25, 7], [24, 4.4], [30, 4]]);
  // entre le premier et le deuxième repli
  va([[48.5, 18], [43, 19.6], [36.5, 18.6], [30, 20], [23, 18.4], [16, 20.6], [8, 21], [5.4, 28], [7, 36], [4.6, 43], [9, 49], [14, 51]], 3); va([[48.5, 18], [55, 19], [57, 17]]);
  va([[23, 18.4], [22.5, 24], [23.5, 33]]); va([[43, 19.6], [45, 22]]);
  // entre le deuxième et le troisième : la rive de Saulnoy
  va([[23.5, 33], [29, 35.5], [36, 33.6], [43, 36], [50, 33], [57, 35.6], [63, 33.4], [71, 35]], 3); va([[43, 36], [42, 33], [44.5, 30]]); va([[57, 35.6], [59, 40], [56, 43.6]]); va([[23.5, 33], [19, 36]]); va([[62, 34], [66, 28], [68, 25]]);
  // au sud : la colline
  va([[14, 51], [20, 49], [28, 49.4], [32, 47.6], [33, 45], [33, 36]]); va([[28, 49.4], [40, 49], [46, 48.4], [48, 52]]); va([[14, 51], [12, 57], [16, 60]]); va([[19, 60], [25, 62], [32, 61.4]]); va([[35, 59], [38, 57], [43, 57]]);
  // l'orée du bois
  va([[0, 40], [5, 40.6]], 3);
  b.pont(35, 9, 'ns').pont(22, 21, 'ns').pont(32, 38, 'ns');
  b.bridge(48, 9, 2, 3).bridge(48, 11, 4, 2).bridge(50, 11, 2, 5); b.path([[51, 16], [49.5, 18]], 2);
  b.bridge(44, 21, 2, 3).bridge(44, 23, 5, 2).bridge(48, 25, 1, 3); b.path([[48, 28], [48, 31]], 3); va([[48, 30], [45, 30]]); b.enigme('trou', 'sl_t', 48, 26, { txt: 'Le tronc se cale entre les deux bouts. La passerelle tient de nouveau !' }).enigme('bloc', 'sl_b', 48, 30, { aspect: 'tronc' });
  b.bridge(55, 43, 2, 4); b.path([[56, 44], [57, 47]], 2); va([[57, 48], [61, 50.6]]);
  b.stairs(24, 9, 'n', 2).stairs(18, 59, 'e', 2).stairs(33, 60, 'n', 2).stairs(48, 52, 'o', 2).stairs(56, 46, 's', 2);
  devale(b, 25, 64); devale(b, 44, 64); devale(b, 62, 53); va([[15, 61], [15, 68], [21, 71], [34, 71], [45, 71], [51, 69]]); va([[60, 68.6], [64, 65], [64, 61]]); b.pont(52, 67, 'eo');
  clairiere(b, or(E(64, 62, 3.4, 3), E(68, 24, 2.4, 2), E(26, 5, 5, 2), E(14, 62, 3, 2), ile, E(62, 50, 3.4, 2.2)));
  b.zone(1, 'saules', and(or(E(56, 8.6, 5, 1.8, .3), E(43, 5, 4, 1.8, .2), E(29, 17, 4, 1.8, .3), E(12, 18, 4, 2.4, .3), E(8, 32, 2.4, 4, .3), E(51, 30, 5, 2.4, .3), E(38, 36.6, 4, 2, .3), E(63, 38, 4, 3, .3), E(28, 34, 2.6, 2, .2), E(20, 46.4, 5, 2, .3), E(41, 46.4, 5, 1.8, .3), E(9, 53, 3, 3, .3), E(27, 58, 4, 2, .3)), not(eau)), ['herbe', 'herbe2']).zone(2, 'mare2', eau);
  b.border([['saule', 5], ['chene', 3], ['bouleau', 2]], 3); sylve(b, or(E(64, 62, 3.4, 3), E(68, 24, 2.4, 2), E(26, 5, 5, 2), E(14, 62, 3, 2), ile, E(62, 50, 3.4, 2.2), E(6, 46, 2, 2), E(66, 36, 3, 2.4), E(38, 57, 6, 2.4)), [['saule', 5], ['chene', 2], ['bouleau', 2]], [['buisson', 4], ['fougere', 4], ['buisson_baies', 1]]);
  b.props('lampion', [[60, 3], [40, 9], [25, 31], [59, 32], [10, 47]]).props('flotteurs', [[53, 13], [50, 26], [31, 25]]).props('borne', [[18, 21], [46, 38], [30, 47], [16, 57]]).props('souche_lampe', [[4, 37], [36, 55], [67, 31]]).prop('barque', 41, 23.4).prop('ancien', 24.4, 3.6, { s: .8 });
  b.deco([['banc', 27, 20], ['banc', 50, 35], ['tente', 66, 37], ['brasero', 64, 36], ['buches', 68, 34], ['cairn', 6, 24], ['cairn', 12, 59], ['cairn', 30, 63], ['nichoir', 47, 7], ['nichoir', 20, 34], ['carillon', 41, 55], ['charrette', 55, 5], ['panier', 34, 34]]);
  b.scatter([['roseaux', 1]], .42, bord(eau), { on: ['herbe', 'terre'] }).scatter([['rocher2', 4], ['rocher', 1]], .1, bord(eau), { edge: true, gap: 1 }).scatter([['nenuphar', 1]], .16, eau, { water: true }).scatter([['rocher2', 2], ['buisson', 3], ['fougere', 4]], .34, pied(b), { edge: true });
  b.scatter([['fleurs_b', 6], ['fleurs', 3], ['herbe2', 3]], .19, undefined, { on: ['herbe'] }).scatter([['buisson', 3], ['buisson_baies', 2], ['souche', 1]], .022, undefined, { gap: 1, on: ['herbe'] });
  b.sign(59, 8, 'ROUTE DES SAULES\nNord : Plaine des Rosées. Est : Saulnoy.\nSuivre le ruisseau. Ou le traverser. Il ne dira rien.').sign(3, 37, 'Ouest : Bois des Songes.\nNe pas s’y asseoir. Ne pas bâiller.').sign(66, 32, 'Est : Saulnoy, le pays du sel.').sign(15, 58, 'Sud : la colline. En haut, un banc de pierres et tout le vallon.');
  b.warp(62, 0, 5, .8, 'plaine', 40.5, 63.4, 'n').warp(71.2, 33, .8, 5, 'saulnoy', 2.4, 33.5, 'e').warp(0, 38, .8, 5, 'bois_songes', 61.4, 30.5, 'o');
  b.npc({ id: 'pecheur_sl', look: 'pecheur:2', x: 40, z: 21, dir: 's', talk: 'pecheur_saules' }).npc({ id: 'marcheuse_sl', look: 'nomade:2', x: 7, z: 39, dir: 'o', talk: 'marcheuse_saules' }).npc({ id: 'campeur_sl', look: 'mere:2', x: 65, z: 38, dir: 'n', talk: 'campeuse_saules' });
  b.npc({ id: 'sl1', look: 'enfant_a:3', x: 57, z: 9, dir: 'n', trainer: 'sl1', sight: 6 }).npc({ id: 'sl2', look: 'fermier:3', x: 17, z: 18, dir: 's', trainer: 'sl2', sight: 3 }).npc({ id: 'sl3', look: 'villageoise:4', x: 47, z: 32, dir: 's', trainer: 'sl3', sight: 3 }).npc({ id: 'sl4', look: 'garde:2', x: 24, z: 51, dir: 'n', trainer: 'sl4', sight: 3 }).npc({ id: 'sl5', look: 'fauconniere:2', x: 44, z: 56, dir: 'o', trainer: 'sl5', sight: 4 });
  b.block('sl_b', 'brume', [[53, 17], [53, 18], [53, 19], [53, 20]]).chest('sl7', 57, 17, 'coquille', 1).block('sl_f', 'feu', [[24, 11], [25, 11]]).chest('sl1', 27, 3, 'sangle_mag', 1).chest('sl2', 36, 26, 'eclat_sagesse', 2).chest('sl3', 68, 24, 'infusion', 3).chest('sl4', 64, 62, 'miel', 2).chest('sl5', 12, 62, 'heures', 2).chest('sl6', 61, 50, 'nectar', 3).chest('slh1', 6, 46, 'perle', 1, true).chest('slh2', 57, 21, 'poussiere', 2, true).chest('slh3', 34, 63, 'plume_or', 1, true);
  combler(b, 64, 3, [['saule', 3], ['chene', 2]]);
  return b.spawn(64, 3).done();
};
