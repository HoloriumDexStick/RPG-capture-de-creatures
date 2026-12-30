import { MB, R, E, or, not, and, ruban } from '../../world/builder'; import { P, souple, etage, sylve, bord, pied, clairiere, combler, devale } from './outils';
/**
 * Route de la Gorge, entre Grand-Midi et Sylvombre : une rivière descend trois marches de forêt et coupe le pays en deux.
 *  - en bas, le vieux pont est rompu : on voit la suite à dix pas, et l'on ne passe pas ;
 *  - alors on monte, de marche en marche, on franchit la gorge tout en haut, au-dessus des chutes, et l'on redescend de l'autre côté ;
 *  - sur la deuxième marche, un rocher tient en équilibre juste au-dessus du trou : poussé, il répare le pont pour toujours ;
 *  - au sud, la rivière s'élargit en lac ; à l'ouest, le Manoir des Soupirs veille sur sa butte.
 */
export const gorge = () => {
  const b = new MB('gorge', 'Route de la Gorge', 'foret', 104, 84, { ground: 'herbe', side: 'f_roche', music: 'foret', sub: 'Par-dessus, puis par-dessous', seed: 503, amb: 'foret' });
  const m3 = or(etage(31, 24, 19, 17.4), etage(78, 24, 25, 17.4), R(48, 0, 9, 42)), m5 = or(etage(33.5, 10, 16, 10), etage(75, 10, 18, 10), R(47, 0, 10, 22)), butte = E(19, 68, 13, 8.4, .08);
  b.level(m3, 3).level(m5, 5).level(butte, 2);
  const haut: [number, number, number][] = [[54, -2, 3], [50.4, 6, 3.2], [52, 14, 3.4], [51.4, 23, 3.4]], mil: [number, number, number][] = [[51.4, 21, 3.6], [51.4, 30, 5], [51.4, 36, 4], [51.4, 43, 3.6]], bas: [number, number, number][] = [[51.4, 41, 3.8], [51.5, 47, 4], [50, 54, 4], [54, 61, 4.4], [51, 68, 6]];
  const lac = E(52, 73, 14, 6.6, .12), ilot = E(57, 74, 2.4, 1.8, .05), eau = and(or(ruban(haut), ruban(mil), ruban(bas), lac), not(ilot));
  b.lake(and(lac, not(ilot)), 'galets', 'sable').river(haut).river(mil).river(bas); b.each(ilot, i => { b.m.water[i] = 0; b.m.height[i] = 1; }).paint(ilot, 'herbe');
  const va = (p: P[], w = 2) => b.path(souple(p), w);
  // rive ouest : on monte
  va([[6, 0], [5, 7], [7.5, 14], [5, 21], [7.5, 28], [5, 35], [6, 42], [12, 49], [20, 51], [27, 47.5], [34, 50.5], [42, 47], [48, 46]], 3); va([[27, 47.5], [23, 45], [20, 42]]); va([[20, 38], [17, 34], [19, 29], [26, 32], [34, 30], [39, 34], [44, 31], [42, 26], [36, 24.6]]); va([[36, 19], [32, 14], [25, 15], [20, 10], [27, 6], [35, 8], [42, 12], [47, 14]]);
  va([[17, 34], [15, 29], [16, 24], [21, 24]]); va([[39, 34], [36, 38.6]]);
  // au-dessus des chutes, puis la rive est : on redescend
  va([[56, 14], [62, 10], [70, 12], [77, 7], [85, 10], [84, 15], [78, 17.4]]); va([[78, 21], [83, 25], [91, 24], [94, 30], [87, 34], [79, 31], [71, 34], [70, 38]]); va([[70, 42], [66, 46], [71, 51], [79, 48], [86, 52], [93, 49.5], [103, 53]], 3); va([[66, 46], [60, 45.4], [56, 45]]);
  va([[71, 34], [64, 31], [59, 34], [55, 39]]); va([[62, 10], [64, 15], [60, 18]]);
  // le sud : le lac, la butte du manoir
  va([[36, 70], [33.5, 71]]); va([[30, 71], [25, 72], [20.5, 71], [19.5, 68]]); va([[34, 50.5], [36, 57], [32, 63], [36, 70], [35, 76]]); va([[71, 51], [73, 58], [69, 64], [74, 70], [70, 76]]); va([[79, 48], [82, 56], [89, 61], [87, 69], [79, 72], [74, 70]]);
  b.pont(48, 13, 'eo').stairs(20, 41, 'n', 2).stairs(36, 23, 'n', 2).stairs(78, 19, 'n', 2).stairs(70, 41, 'n', 2).stairs(31, 70, 'o', 2);
  // le pont rompu, et le rocher qui le réparera
  b.each(R(53, 38, 3, 6), i => { b.m.height[i] = 3; b.m.water[i] = 0; b.m.path[i] = 1; }); b.each(R(53, 44, 1, 3), i => { b.m.water[i] = 1; b.m.height[i] = 1; b.m.solid[i] = 0; b.m.path[i] = 0; }); b.each(R(54, 44, 3, 3), i => { b.m.water[i] = 0; b.m.height[i] = 1; b.m.path[i] = 1; }); b.bridge(48, 44, 5, 1);
  b.enigme('bloc', 'go_roc', 53, 41, { aspect: 'pierre' }).enigme('trou', 'go_pont', 53, 44, { txt: 'Le rocher s’est calé juste au bout du vieux pont. La route d’en bas est ouverte.' });
  b.house({ x: 13, z: 62, w: 13, d: 5, h: 4, wall: 'pierre', roof: 't_violet', door: 6, doorK: 1, chimney: true }, 'manoir', 8.5, 11.6);
  devale(b, 25, 36); devale(b, 88, 36); devale(b, 42, 17); devale(b, 88, 14);
  b.zone(1, 'gorge', and(or(E(4, 45, 2.4, 3, .2), E(10, 24, 1.4, 5, .1), E(34, 45, 5, 1.8, .3), E(28, 54, 4, 4, .3), E(39, 62, 4, 5, .3), E(76, 54, 4, 3, .3), E(92, 55, 5, 3, .3), E(80, 64, 5, 4, .3), E(66, 58, 3, 4, .3)), not(eau)), ['fougere', 'herbe', 'fougere']);
  b.zone(2, 'gorge', and(or(E(27, 27, 5, 2.4, .3), E(26, 36, 3, 2, .2), E(44, 36, 3, 3, .3), E(86, 29, 5, 2.6, .3), E(64, 36, 4, 2, .3), E(27, 10.5, 4, 2, .3), E(40, 7, 4, 2, .3), E(72, 16, 4, 2, .3), E(80, 12, 4, 2, .2)), not(eau)), ['fougere', 'herbe2']).zone(3, 'mare', and(eau, R(0, 44, 104, 40)));
  // le courant : il emporte vers le lac ; trois rochers permettent de s'arrêter devant l'anse, à l'ouest
  const anse = and(E(47, 60.4, 3, 2.2), not((x, z) => x > 49 && z !== 60)); b.ecueils([[51, 55], [51, 59], [52, 61]]).enigme('courant', 'go_courant', 48, 45, { dir: 's', vers: [57, 65] }); b.each(anse, (i, _x, z) => { b.m.water[i] = 0; if (z === 60) b.m.path[i] = 1; });
  clairiere(b, or(anse, ilot, E(97, 66, 3, 2.6), R(88, 63, 9, 3), E(4, 57, 3, 2.6), R(4, 50, 5, 7), E(96, 12, 3.4, 2.6), R(85, 10, 10, 3)));
  b.border([['pin', 3], ['chene2', 3], ['chene', 3]], 3); sylve(b, or(R(9, 66, 21, 9), R(95, 11, 3, 16), E(94, 26, 3, 2), E(90, 58, 4, 2.4), E(37, 72, 3, 2), E(44, 47, 4, 2), E(36, 39, 2, 1.4), E(70, 76, 2.4, 1.6)), [['pin', 3], ['chene2', 3], ['chene', 3], ['bouleau', 1]], [['fougere', 5], ['buisson', 3], ['petits_champi', 1], ['buisson_baies', 1]]);
  b.props('mort', [[10, 70], [29, 69], [9, 63.6], [30, 63]]).props('lanterne', [[17, 68.4], [23, 68.4]]).props('menhir', [[26, 73], [11, 73]], { s: .8 }).prop('statue', 14, 71, { s: .9 });
  b.props('lampion', [[9, 9], [4, 30], [42, 49], [59, 47], [92, 47]]).props('borne', [[18, 44], [33, 26], [76, 23], [74, 52], [34, 60]]).props('torche', [[47, 12], [54, 12]]).props('souche_lampe', [[30, 33], [90, 27], [34, 66], [77, 68]]).prop('barque', 39.6, 72).props('saule', [[34, 69], [68, 72], [44, 66]]);
  b.deco([['cairn', 18, 27], ['cairn', 22, 13], ['cairn', 67, 9], ['cairn', 95, 27], ['tente', 88, 57], ['brasero', 90, 59], ['buches', 85, 57], ['banc', 45, 11], ['banc', 59, 20], ['nichoir', 37, 47], ['nichoir', 74, 48], ['carillon', 58, 12], ['charrette', 16, 54]]);
  b.scatter([['roseaux', 1]], .32, and(bord(eau), R(0, 46, 104, 38)), { on: ['herbe', 'sable'] }).scatter([['rocher2', 4], ['rocher', 2]], .2, bord(eau), { edge: true, gap: 1 }).scatter([['nenuphar', 1]], .12, and(lac, eau), { water: true }).scatter([['rocher2', 3], ['buisson', 2], ['fougere', 5]], .36, pied(b), { edge: true });
  b.scatter([['fougere', 5], ['petits_champi', 2], ['fleurs_b', 2], ['herbe2', 3]], .18, undefined, { on: ['herbe'] }).scatter([['souche', 2], ['buisson', 3], ['champignon', 2]], .025, undefined, { gap: 1, on: ['herbe'] });
  b.sign(8, 5, 'ROUTE DE LA GORGE\nNord : Grand-Midi. Est : Sylvombre, par le vieux pont.\n(Le vieux pont est rompu.)').sign(46, 48, 'PONT ROMPU. Passer par le haut.\nTrois marches à monter, trois à descendre.').sign(38, 69, 'Sud : Manoir des Soupirs. On ne visite pas. On est visité.').sign(56, 44, 'NE PAS POUSSER LE ROCHER.\n(Dessous, une autre main : « Si, si. »)').sign(98, 55, 'Est : Sylvombre. Nord : Grand-Midi, par la gorge.');
  b.warp(3.6, 0, 5, .8, 'grandmidi', 36.5, 73.4, 'n').warp(103.2, 51, .8, 5, 'foret', 2.4, 42.5, 'e');
  b.npc({ id: 'pontonnier', look: 'fermier:2', x: 44, z: 45, dir: 'e', talk: 'pontonnier' }).npc({ id: 'gardien_ma', look: 'ancien:4', x: 23, z: 70, talk: 'gardien_manoir' }).npc({ id: 'campeur_go', look: 'nomade', x: 91, z: 57, talk: 'campeur_gorge' });
  b.npc({ id: 'go1', look: 'bucheronne', x: 19, z: 48, dir: 's', trainer: 'go1', sight: 5 }).npc({ id: 'go2', look: 'enfant_a:4', x: 26, z: 30, dir: 's', trainer: 'go2', sight: 3 }).npc({ id: 'go3', look: 'montagnard:2', x: 31, z: 5, dir: 's', trainer: 'go3', sight: 4 }).npc({ id: 'go4', look: 'fauconniere:3', x: 69, z: 9, dir: 's', trainer: 'go4', sight: 5 }).npc({ id: 'go5', look: 'villageoise:2', x: 88, z: 31, dir: 's', trainer: 'go5', sight: 4, move: 'guet' }).npc({ id: 'go6', look: 'pecheur:2', x: 37, z: 67, dir: 'o', trainer: 'go6', sight: 3 }).npc({ id: 'go7', look: 'garde:3', x: 100, z: 50, dir: 's', trainer: 'go7', sight: 4 });
  b.chest('go1', 4, 58, 'eclat_sagesse', 1).chest('go2', 96, 12, 'argent', 4).chest('go3', 97, 66, 'racine', 1).chest('go4', 57, 74, 'prisme_pur', 1).chest('go5', 60, 19, 'verre', 5).chest('go6', 35, 77, 'infusion', 2).chest('go7', 36, 39, 'miel', 2).chest('go8', 70, 77, 'eveil', 1).chest('go9', 45, 60, 'pendule', 1).chest('goh1', 21, 24, 'poussiere', 2, true).chest('goh2', 82, 69, 'nectar', 2, true).chest('goh3', 26, 5, 'plume_or', 1, true);
  combler(b, 6, 3, [['pin', 3], ['chene2', 3]]);
  return b.spawn(6, 3).pli([[52, 36, 64, 52, 55], [78, 60, 24, 20, -50]]).done();
};
