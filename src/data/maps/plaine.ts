import { MB, R, E, or, not, and, ruban } from '../../world/builder';
/**
 * Plaine des Rosées. La géographie commande tout le reste :
 *  - la Rosée naît d'une source sur le plateau du Vieux Chêne (nord-est), tombe en deux sauts dans l'étang des Lotus,
 *    traverse la plaine vers l'ouest, puis descend au sud, vers la mer, en s'attardant dans la Mare aux menhirs ;
 *  - la route Clairval–Côte la franchit par le Grand Pont, la route du désert par le pont du Gué ;
 *  - du village au Grand Pont, deux routes contournent un bois : la boucle du pré à l'ouest, la crête de la cascade à l'est ;
 *  - au sud, le chemin se sépare encore autour d'un second bois ; un sentier discret longe le bord ouest jusqu'à Clairval,
 *    et la route du nord-est rejoint les Vergers. Les talus se dévalent : ils ramènent vite vers la Veilleuse ;
 *  - près du village : pré de fauche clos ; au bord de l'eau : saules et roseaux ; sur les hauteurs : bois clairs.
 */
export const plaine = () => {
  const b = new MB('plaine', 'Plaine des Rosées', 'plaine', 84, 66, { ground: 'herbe', side: 'f_terre', music: 'plaine', sub: 'Où l’herbe garde l’aube', seed: 77, amb: 'oiseaux' });
  b.level(or(E(17, 11, 14, 9, .22), E(67, 13, 15, 10, .2)), 2).level(or(E(14, 8, 8, 5, .18), E(71, 9, 9, 5.4, .18)), 3).level(E(62, 47, 9, 6.4, .22), 2).level(or(R(0, 0, 8, 26), R(77, 14, 7, 9)), 1);
  const etang = E(71.6, 29, 5.6, 4.2, .16), mare = or(E(20, 43, 7.4, 5, .22), E(24, 47, 4, 3.4, .2)), rive: [number, number, number][] = [[75.5, 6.4, 2.6], [75.6, 11, 3], [74.6, 16, 3.2], [74, 22, 3.4], [72, 28, 5], [66, 29.4, 3.8], [57, 28, 3.4], [48, 25.4, 3.6], [39, 26.6, 3.4], [31, 26, 3.6], [26, 29.5, 3.4], [25, 34, 3.4], [22.5, 40, 5], [22, 47, 5], [19.5, 53, 3.8], [21, 59, 4], [19, 66, 4.6]], eau = or(etang, mare, ruban(rive));
  b.level(E(75.5, 6.6, 5, 5, .1), 3); // la source est au milieu du plateau, pas sur son bord
  b.lake(etang, 'galets', 'sable').lake(mare, 'galets', 'sable').lake(E(75.5, 6, 2.4, 1.8, .1), 'galets').river(rive);
  b.path([[40, 0], [40, 7], [34, 10], [30, 14], [32, 19], [38, 21], [39.5, 24], [39.5, 35]], 3).path([[41, 8], [48, 13], [56, 14], [59, 19], [61.5, 23]], 2).path([[58, 16], [60, 12], [60.5, 8], [60.5, 0]], 2).path([[39, 36], [34, 41], [32, 47], [35, 53], [40, 58], [40, 65]], 3).path([[42, 37], [49, 40], [52, 46], [50, 53], [42, 58]], 2).path([[30, 15], [26, 18], [22, 20]], 2).path([[6, 0], [6, 12], [5, 20], [10, 25], [13, 32]], 2).path([[40, 34], [31, 33.5], [18, 33.5], [0, 32]], 3).path([[41, 36], [52, 37], [60, 35], [61.5, 31], [61.5, 23]], 2).path([[60, 35], [67, 36], [75, 37.5], [79, 37]], 2).path([[78, 37], [80, 32], [80, 24], [79.5, 21]], 2).path([[50, 53], [56, 55], [60, 55]], 2).path([[14, 33], [11, 40]], 2);
  b.pont(38, 23, 'ns').pont(22, 32, 'eo').pont(60, 25, 'ns'); b.stairs(21, 19, 'n', 2).stairs(61, 22, 'n', 2).stairs(60, 53, 'n', 2).stairs(15, 13, 'n', 2).stairs(68, 14, 'n', 2).stairs(53, 13, 'e', 2).stairs(60, 7, 's', 2);
  b.border([['chene', 4], ['chene2', 3], ['bouleau', 2]], 3);
  // deux bois au milieu des routes ; celui du nord cache une clairière, que l'on gagne par une trouée au sud-est
  const trouee = or(E(43.5, 16, 2.8, 2, .05), R(45, 17, 1, 5)); b.each(trouee, i => { b.m.path[i] ||= 2; }); b.mass(and(or(E(43.5, 16, 7, 5.4, .16), E(42, 47, 6, 7.4, .16)), not(trouee)), [['chene', 4], ['chene2', 3], ['bouleau', 2]]);
  // talus : des collines vers les chemins
  b.saut(11, 18, 2).saut(64, 21, 2); b.antre(79, 19, 'cascade', 15.5, 33.2);
  // herbes hautes : habitats des Nimbes
  b.zone(1, 'plaine', and(or(E(30, 8, 6, 5, .3), E(53, 19, 5, 4, .3), E(52, 45, 7, 4.4, .3), E(49, 60, 6, 3.4, .3), E(10, 24, 7, 4, .3), E(8, 57, 6, 5, .3), E(75, 47, 5.6, 8, .3), E(31, 43, 6, 5, .3), E(31, 56, 5, 5, .3), E(18, 8, 7, 4, .2), E(65, 10, 6, 4, .3)), not(eau)), ['herbe', 'herbe2']);
  b.zone(2, 'mare', eau);
  // pré de fauche du village, clos, avec ses meules
  b.fence(44, 3, 52, 3).fence(44, 11, 52, 11).fence(52, 4, 52, 10); b.props('meule', [[47, 5], [50, 6], [47, 8]]).prop('tonneau', 45.4, 4.4);
  // cercle de pierres levées sur la rive de la mare
  for (let i = 0; i < 6; i++) { const g = i / 6 * Math.PI * 2 + .5; b.prop('menhir', 10 + Math.cos(g) * 3, 43 + Math.sin(g) * 2.5, { s: .85 + (i % 3) * .15 }); }
  b.prop('ancien', 69, 6.6).prop('barque', 27.6, 46.4).prop('ossements', 77, 58);
  // bivouac du voyageur, à l'abri près du pont du Gué
  b.prop('tente', 31, 36.4).prop('brasero', 33.4, 37).prop('buches', 29, 36.2).prop('caisse', 32.9, 35.6, { s: .8 });
  b.props('lanterne', [[37, 6], [42, 30]]).props('borne', [[26, 10], [50, 12], [30, 44]]).props('souche_lampe', [[35, 22], [42, 54], [10, 30]]).props('torche', [[20, 31], [54, 47]]).props('lampion', [[74, 35]]).props('cerisier', [[52, 33], [27, 15], [56, 33], [29, 50], [64, 37]]).props('saule', [[30, 30], [28, 39], [51, 30], [16, 38], [26, 53], [66, 25]]).props('souche', [[25, 14], [57, 42]]).props('banc', [[43, 32.6], [69, 35]]);
  b.deco([['epouvantail', 49, 9], ['charrette', 45, 6], ['cairn', 14, 20], ['cairn', 66, 19], ['cairn', 12, 12], ['nichoir', 36, 32], ['nichoir', 56, 38], ['nichoir', 33, 60], ['carillon', 34, 34], ['cairn', 74, 40]]);
  // berges : rochers dans le courant, roseaux, nénuphars seulement en eau calme
  const pres = (s: any) => (x: number, z: number) => { for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) if (s(x + i, z + j)) return true; return false; };
  b.scatter([['roseaux', 1]], .42, and(pres(eau), not(eau)), { on: ['herbe', 'sable'] }).scatter([['rocher2', 4], ['rocher', 1]], .13, and(pres(eau), not(eau)), { edge: true, gap: 1 }).scatter([['nenuphar', 1]], .2, or(E(74, 30, 5.4, 3.4, 0), E(19, 43, 5.4, 3.6, 0)), { water: true });
  // chemins : l'herbe reprend sur les bords, quelques pierres repoussées par les pas
  const terre = (x: number, z: number) => x > 0 && z > 0 && x < 83 && z < 65 && b.m.path[b.i(x, z)] === 1, lisiere = (x: number, z: number) => !terre(x, z) && (terre(x + 1, z) || terre(x - 1, z) || terre(x, z + 1) || terre(x, z - 1)); b.scatter([['herbe', 5], ['herbe2', 3], ['fleurs', 1]], .34, lisiere, { on: ['herbe'], sc: [.5, .8] });
  // pied des falaises : éboulis et buissons
  const pied = (x: number, z: number) => { const h = b.m.height, i = b.i(x, z); return z > 0 && h[b.i(x, z - 1)] > h[i]; }; b.scatter([['rocher2', 4], ['buisson', 3], ['rocher', 1], ['fougere', 3]], .3, pied, { edge: true });
  b.scatter([['chene', 3], ['bouleau', 2], ['chene2', 2]], .03, not(R(43, 2, 11, 10)), { gap: 1, sep: 2 }).scatter([['fleurs', 5], ['fleurs_b', 3], ['fleurs_r', 2]], .06, (x, z) => ((x * 7 + z * 13) >> 4) % 3 !== 0, { on: ['herbe'] }).scatter([['buisson', 3], ['buisson_baies', 2]], .012, undefined, { gap: 1, on: ['herbe'] });
  // halte du Gué : un campement de voyageurs, sans soins ; les gîtes sont dans les villes
  b.path([[47, 32], [47, 36]], 2).deco([['tente', 46, 30], ['brasero', 47.4, 31.4], ['banc', 49.6, 30], ['caisse', 43.4, 30.6]]);
  b.beacon('plaine', 40, 35).sign(42, 6, 'Nord : Clairval. Sud : Route des Saules, puis Saulnoy et la Côte de Nacre. Ouest : Route des Dunes, puis Ambrelune.').sign(36, 36, 'Ouest : pont du Gué, puis Route des Dunes (éboulement).\nEst : étang des Lotus et cascade de la Rosée.').sign(43, 39, 'Deux chemins vers le sud : à l’ouest par les hautes herbes, à l’est par la colline.').sign(72, 39, 'Au nord, le long de l’étang : la cascade de la Rosée.').sign(57, 11, 'Nord : Vergers de Rosépine, par la colline.').sign(43, 57, 'Sud : Route des Saules. Des rochers fêlés barrent la route.');
  b.block('pl_o', 'rocher_fele', [[4, 31], [4, 32], [4, 33], [4, 30]]).block('pl_s', 'rocher_fele', [[39, 61], [40, 61], [41, 61], [38, 61]]);
  b.warp(38, 0, 5, .8, 'gue', 36.5, 43.4, 'n').warp(4, 0, 4.6, .8, 'gue', 6, 43.4, 'n').warp(0, 30, .8, 5, 'dunes', 89.4, 32, 'o').warp(58, 0, 5, .8, 'ruchers', 14, 61.4, 'n').warp(38, 65.2, 5, .8, 'saules', 64.5, 2.4, 's');
  b.npc({ id: 'pl1', look: 'enfant_a:3', x: 29, z: 12, dir: 'e', trainer: 'pl1', sight: 4 }).npc({ id: 'pl2', look: 'villageoise:3', x: 17, z: 31, dir: 's', trainer: 'pl2', sight: 4 }).npc({ id: 'pl3', look: 'fermier:2', x: 55, z: 35, dir: 's', trainer: 'pl3', sight: 4 }).npc({ id: 'pl4', look: 'pecheur:2', x: 65, z: 34, dir: 's', trainer: 'pl4', sight: 4 }).npc({ id: 'pl5', look: 'enfant_b:3', x: 4, z: 15, dir: 'e', trainer: 'pl5', sight: 4 }).npc({ id: 'pl6', look: 'villageoise:2', x: 54, z: 43, dir: 'o', trainer: 'pl6', sight: 4 }).npc({ id: 'campeur', look: 'nomade', x: 32, z: 37, talk: 'campeur', show: '!q:nadir>=3' }).npc({ id: 'panier_pt', look: 'enfant_a', x: 10, z: 43, talk: 'panier', show: 'jamais' });
  b.block('pl_b', 'rocher_fele', [[68, 14], [69, 14]]).block('pl_r', 'ronces', [[60, 53], [61, 53]]).chest('pla1', 14, 6, 'argent', 2).chest('pla2', 72, 11, 'griffe_ivoire', 1).chest('pla3', 63, 45, 'grelot_clair').chest('pla4', 7, 47, 'verre', 5).chest('pla5', 43, 15, 'plume_eleve', 1).chest('pla6', 47, 60, 'baie', 4).chest('plah1', 77, 56, 'perle', 1, true).chest('plah2', 48, 7, 'poussiere', 1, true).chest('plah3', 10, 38, 'eclat_sagesse', 1, true);
  b.trigger(8, 41, 4, 4, 'panier', { cond: 'q:panier==1' });
  return b.spawn(40, 3).done();
};
