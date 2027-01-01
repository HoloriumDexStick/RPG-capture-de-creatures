import { MB, ruban, R, E, or, not, and, N, Shape } from '../../world/builder'; import { strates, devale, sylve, souple, P } from './outils';
/** Côte de Nacre : deux étages de falaises, la crique du naufrage à l'ouest, Port-Nacre et ses pontons à l'est, le cap du phare, puis le récif.
 *  - de la Plaine, la route se sépare : sentier des dunes (ouest) ou descente directe vers le port (est) ; deux talus ramènent en bas ;
 *  - les pontons forment une boucle ; au bout, l'arène d'Oriane ;
 *  - trois îles et le récif ne s'atteignent qu'en marchant sur l'eau. */
export const lagune = () => {
  const b = new MB('lagune', 'Côte de Nacre', 'lagune', 108, 100, { ground: 'sable', side: 'f_gres', music: 'lagune', sub: 'La mer y garde ce qu’on lui confie', seed: 523, amb: 'mer' });
  const haut: Shape = (x, z) => z < 17 + Math.sin(x * .17) * 2.4, moyen: Shape = (x, z) => z < 35 + Math.sin(x * .13 + 2) * 2.2 - (x < 34 ? 6 : 0), cap = E(96, 50, 7, 6, .16);
  b.level(moyen, 2).level(haut, 3).level(cap, 2);
  b.paint(moyen, 'herbe').paint(and(moyen, N(.34, .1)), 'savane').paint(and(moyen, N(.16, .16, 9)), 'sable').paint(E(96, 50, 6, 5, .16), 'savane');
  const ile1 = E(22, 74, 6, 4.4, .2), ile2 = E(50, 77, 5, 3.4, .2), ile3 = E(93, 76, 6, 4, .2), terre = or(ile1, ile2, ile3, E(96, 50, 9, 8, .16));
  const mer: Shape = (x, z) => (z > 55 + Math.sin(x * .16) * 2.6 - Math.max(0, 9 - Math.abs(x - 22) * .9) * 1.1) && !terre(x, z), passe = or(E(60, 45, 5, 2.6, .2), E(10, 50, 3, 1.8, .2), E(79, 43, 2.6, 1.6, .2));
  b.lake(or(mer, passe), 'sable', 'sable'); b.each(terre, i => { if (!b.m.water[i]) b.m.height[i] ||= 1; });
  // routes
  b.path([[48, 0], [48, 8], [36, 11], [25, 11], [20, 18], [20, 26], [27, 31], [32, 36]], 3).path([[48, 8], [58, 10], [68, 12], [72, 18], [72, 30]], 3).path([[20, 24], [11, 25], [9, 31], [13, 38]], 2).path([[32, 31], [44, 29], [56, 28], [72, 30]], 2).path([[32, 36], [38, 43], [50, 48], [62, 50], [72, 48]], 3, 'sable').path([[13, 38], [20, 41], [32, 42]], 2, 'sable').path([[72, 30], [72, 48]], 3).path([[72, 30], [84, 30], [88, 37], [87, 44], [87, 51], [92, 51], [96, 52]], 2).path([[72, 49], [82, 50], [89, 50]], 2, 'sable').path([[87, 36], [91, 32.4], [96, 33.4], [101, 30], [108, 30.4]], 3);
  const va = (p: P[], w = 2) => b.path(souple(p), w); va([[68, 12], [76, 9], [82, 11], [88, 7]]); va([[40, 29], [38, 26]]); va([[101, 30], [102, 27]]); va([[45, 8], [44, 6]]);
  b.stairs(19, 18, 'n', 3).stairs(71, 18, 'n', 3).stairs(9, 30, 'n', 2).stairs(31, 33, 'n', 3).stairs(71, 37, 'n', 3).stairs(87, 37, 'n', 2).stairs(90, 50, 'e', 2);
  b.saut(98, 55, 2);
  // Port-Nacre
  b.paint(and(E(73, 29, 13, 5.6, .1), (x, z) => b.m.height[b.i(x, z)] === 2), 'paves').each(E(73, 29, 13, 5.6, .1), i => { if (!b.m.ramp[i] && b.m.height[i] === 2) b.m.path[i] = 1; });
  b.gite(61, 22, 'auberge_port').boutique(76, 21, 'criee').house({ x: 84, z: 23, w: 5, d: 4, h: 2.2, wall: 'chaux', roof: 't_rouge', style: 'pignon', door: 2 }, 'maison_nino', 4.5, 7.6);
  b.beacon('lagune', 72, 30).props('lanterne', [[66, 27], [81, 26]]).props('oriflamme', [[69, 32], [75, 32]]).props('torche', [[50, 6], [18, 22]]).props('borne', [[46, 12], [60, 14]]).props('casier', [[64, 32], [69, 45], [82, 28]]).prop('filet', 67.4, 45.4).prop('filet', 78.6, 45.4).prop('etal', 81, 32.4).prop('etal', 69.3, 26.3).prop('banc', 76.6, 25.5).prop('puits', 67.4, 31.1).prop('tonneau', 83.4, 28.4).prop('caisse', 84.5, 29.1);
  b.deco([['carillon', 64, 31], ['carillon', 81, 31], ['charrette', 62, 30], ['cairn', 48, 8], ['cairn', 20, 20], ['cairn', 34, 36], ['nichoir', 56, 12]]);
  // pontons : une boucle, puis l'arène
  b.bridge(71, 50, 3, 12).bridge(60, 60, 25, 3).bridge(60, 63, 3, 8).bridge(82, 63, 3, 8).bridge(60, 71, 25, 3).bridge(68, 66, 9, 5).bridge(71, 63, 3, 3); b.props('flotteurs', [[71, 56], [60, 60], [84, 60], [60, 73], [84, 73], [68, 66], [76, 66]]);
  // plage
  b.prop('barque', 66, 52.4).prop('barque', 77.6, 53.2).prop('barque', 24.4, 46.2, { s: 1.3 }).props('caisse', [[27, 45], [28, 43]]).prop('tonneau', 21.4, 44.6).prop('colonne_brisee', 17, 43.4).props('parasol', [[45, 51], [53, 52], [57, 54], [41, 55]]).prop('tente', 41, 40).prop('brasero', 43.6, 41.4).prop('phare', 97.5, 48.4);
  b.antre(30, 41, 'maree', 32.5, 39.2).antre(20, 38, 'galeries_fond', 54.5, 55.4); b.path([[13, 34], [17, 39.4], [21, 39.4], [26, 42], [30, 42]], 2, 'sable').sign(17, 40, 'GALERIES DE BRAISE\nElles remontent jusqu’à Fournaise. Un feu barre le passage.');
  b.border([['palmier', 5], ['pin', 1], ['rocher', 1]], 3); b.recifs(6);
  const ports = or(E(73, 29, 15, 9, 0), R(58, 48, 30, 28)), eau: Shape = (x, z) => !!b.m.water[b.i(x, z)] && !b.m.solid[b.i(x, z)];
  b.zone(1, 'plage', and(or(E(31, 8.6, 5, 2, .3), E(64, 9.6, 4, 2, .3), E(15, 24, 3, 2.4, .3), E(46, 27, 5, 2.4, .3), E(88, 57, 5, 2.4, .2), E(50, 41, 7, 3, .3), E(14, 42, 5, 3, .3), E(100, 34, 4, 7, .3)), not(ports)), ['herbe_seche', 'herbe']).zone(2, 'recif', and(eau, not(R(58, 48, 30, 28)))).zone(1, 'plage', and(eau, R(8, 44, 28, 14))).zone(2, 'recif', and(or(ile1, ile3), not(eau)), ['herbe_seche']);
  // un éboulement ferme l'escalier des dunes : on y va par le port, et on le dégage d'en bas
  b.porte('la_v', 'e_la_l', 'gravats', [[19, 14], [20, 14], [21, 14]]).each(R(15, 14, 12, 1), (i, x) => { if (x < 19 || x > 21) { b.m.solid[i] = 1; b.m.path[i] = 0; b.prop(x % 3 === 1 ? 'rocher' : 'rocher2', x + .5 + [.1, -.15, .05, .18][x % 4], 14.5 + [.12, -.2, .22, -.05, .1][x % 5], { s: [1.15, .85, 1.3, .95, 1.05][x % 5], rot: x * 67 }); if (x % 2) b.prop('fougere', x + .1, 15.05, { r: 0, s: .7 }); } }).enigme('levier', 'la_l', 23, 21, { txt: 'Un étai retient l’éboulis de l’escalier. Il n’attendait que toi.' });
  // les hauteurs sont boisées ; le port, la plage, le cap et les îles restent à découvert
  sylve(b, or(and(not(moyen), not(E(51, 39, 5, 3.4, .3))), ports, E(97, 33, 7, 3), E(88, 7, 2.4, 2), E(102, 27, 2, 2)), [['palmier', 4], ['pin', 3]], [['buisson', 4], ['ajonc', 2], ['fougere', 3]]);
  b.scatter([['palmier', 5]], .035, not(moyen), { gap: 1, sep: 2 }).scatter([['coquillage', 5], ['corail', 1]], .07, not(moyen), { on: ['sable'], gap: 1 }).scatter([['rocher2', 4], ['buisson_sec', 2], ['rocher_gres', 1]], .022, undefined, { gap: 1 }).scatter([['fleurs', 4], ['fleurs_b', 4], ['herbe', 4]], .08, moyen, { on: ['herbe', 'savane'] }).scatter([['algues', 3], ['corail', 1]], .03, eau, { water: true });
  b.sign(51, 5, 'Côte de Nacre. À l’est : Port-Nacre. À l’ouest : sentier des dunes, éboulé. Pour la crique du naufrage, passer par le port.').sign(77, 47, 'Pontons de Port-Nacre. La Gardienne Oriane tient salle comble au bout. Attention, ça tangue.').sign(95, 30, 'Est : Route de la Corniche, puis Belle-Anse.\nRegarder ses pieds.').sign(33, 44, 'Grotte des Marées. Fermée à marée haute.\nQuelqu’un a rayé « haute » et écrit « tout le temps ».').sign(93, 53, 'Phare du Cap. Allumé sans interruption depuis cent douze ans.');
  b.warp(46, 0, 5, .8, 'salines', 29.5, 45.4, 'n').warp(107.2, 28, .8, 5, 'corniche', 2.4, 16.5, 'e');
  b.npc({ id: 'oriane_quai', look: 'g_onde', x: 75, z: 30, dir: 'o', talk: 'oriane', show: 'q:maree<3' }).npc({ id: 'oriane', look: 'g_onde', x: 72, z: 68, dir: 'n', talk: 'oriane', show: 'q:maree>=3' }).npc({ id: 'pecheur_quai', look: 'pecheur', x: 69, z: 47, dir: 's', talk: 'pecheur_quai' }).npc({ id: 'gardien_phare', look: 'ancien:4', x: 95, z: 51, dir: 's', talk: 'gardien_phare' }).npc({ id: 'coffre_vole', look: 'marchand:3', x: 78, z: 34, dir: 'o', talk: 'coffre_vole' });
  ([[46, 45, 'q:coffre==1 & !pc1'], [15, 40, 'q:coffre==1 & pc1 & !pc2'], [99, 53, 'q:coffre==1 & pc2']] as [number, number, string][]).forEach(([x, z, show], i) => b.npc({ id: 'pince' + i, look: '', creature: 'Pincoffre', x, z, talk: 'pince', show }));
  b.npc({ id: 'la1', look: 'enfant_b:2', x: 52, z: 47, dir: 's', trainer: 'la1', sight: 4 }).npc({ id: 'la2', look: 'pecheur:3', x: 71, z: 55, dir: 'e', trainer: 'la2', sight: 3 }).npc({ id: 'la3', look: 'montagnard:3', x: 56, z: 12, dir: 'n', trainer: 'la3', sight: 7 }).npc({ id: 'la4', look: 'villageoise:4', x: 62, z: 66, dir: 'o', trainer: 'la4', sight: 3 }).npc({ id: 'la5', look: 'garde:3', x: 82, z: 66, dir: 'e', trainer: 'la5', sight: 3 }).npc({ id: 'la6', look: 'fauconniere:3', x: 90, z: 41, dir: 'o', trainer: 'la6', sight: 4 }).npc({ id: 'la7', look: 'pecheur:4', x: 50, z: 78, dir: 'n', trainer: 'la7', sight: 3 });
  b.npc({ id: 'nael3', look: 'rival', x: 36, z: 43, dir: 'o', trainer: 'sa3', sight: 6, show: 'q:maree>=3 & !t_sa3' });
  b.chest('la1', 8, 41, 'loupe', 1).chest('la2', 101, 48, 'monocle', 1).chest('la3', 88, 7, 'elixir', 1).chest('la4', 38, 26, 'grelot', 1).chest('la5', 22, 73, 'coeur_givre', 1).chest('la6', 94, 77, 'eclat_sagesse', 2).chest('la7', 53, 76, 'perle', 1).chest('lah1', 44, 7, 'poussiere', 2, true).chest('lah2', 102, 27, 'perle', 1, true).chest('lah3', 26, 47, 'nectar', 3, true);
  b.trigger(45, 5, 7, 3, 'arrivee_lagune', { cond: 'q:maree==0' });
  // au sud, le récif laisse un passage vers la mer d'orage ; tant que le Cadran ne s'est pas ouvert, la houle ramène
  b.each((x, z) => z > 90 && Math.abs(x - 28.5 - Math.sin(z * .6) * 1.2) < 3.4, i => { b.m.solid[i] = 0; b.m.zone[i] = 0; }); b.m.props = b.m.props.filter(p => !(p.z > 90 && Math.abs(p.x - 29 - Math.sin(p.z * .6) * 1.2) < 4)); b.warp(25, 99.2, 7, .8, 'piliers', 72, 2.2, 's', { cond: 'gc_soir', msg: 'La houle se lève d’un coup et te repousse, sans méchanceté. Au loin, la foudre tombe toujours au même endroit.' });
  return b.spawn(48, 3).pli([[54, 32, 84, 50, -26], [30, 36, 30, 30, 45]], [62, 57, 82, 75]).done();
};
/** Grotte des Marées : bassins immobiles, deux galeries qui montent en terrasses, la conque vide tout en haut ; le bassin de l'est garde son îlot pour qui sait voguer. */
export const maree = () => {
  const b = new MB('maree', 'Grotte des Marées', 'grotte', 52, 42, { ground: 'grotte', side: 'f_grotte', music: 'grotte', sub: 'L’eau y a oublié de redescendre', seed: 541, base: 4, dark: .62, indoor: true, amb: 'grotte' });
  const salle = or(E(22, 8, 9, 5.4, .16), R(18, 11, 9, 3)), balcon = E(22, 17, 6.6, 4.2, 0), ilot = E(45.6, 28, 1.7, 1.5, 0), lac = and(or(E(14.6, 32.6, 3, 1.6, .2), E(45.4, 28.2, 4.6, 4.4, .06), E(7.4, 14, 2, 2.4, .2)), not(ilot)), bas = or(R(29, 36, 7, 6), ruban([[32, 39, 6], [30, 34, 8], [23, 31, 8], [15, 31, 8], [9, 26, 7]]), R(6, 23, 6, 5), R(18, 17, 10, 13), ruban([[32, 37, 6], [39, 34, 7], [44, 29, 11], [44, 21, 7], [39, 17, 7]]), R(36, 13, 5, 5)), guet = or(E(38, 9.6, 5.4, 3.8, .16), R(36, 9, 5, 4));
  // un éperon de roche serre la galerie devant la vanne
  const epi = or(R(12, 8, 1, 2), R(12, 12, 3, 2));
  const sol = strates(b, [[bas, 1], [or(R(6, 12, 5, 11), E(8, 14, 5, 5, .2), R(8, 9, 7, 4), guet, balcon), 3], [salle, 5]].map(([s, h]) => [and(s as Shape, not(epi)), h] as [Shape, number]));
  b.lake(and(lac, sol), 'galets', 'pierre'); b.path([[32, 40], [31, 34], [23, 31], [15, 30], [9, 26], [9, 15], [12, 10], [22, 9]], 2, 'pierre').path([[31, 36], [39, 34], [41, 30], [43, 21], [38, 17], [38, 10]], 2, 'pierre'); b.stairs(8, 23, 'n', 2).stairs(37, 13, 'n', 2).stairs(13, 10, 'e', 2); devale(b, 21, 12, 3); devale(b, 19, 20);
  b.props('torche', [[29, 38], [35, 38], [7, 21], [40, 13], [18, 5], [26, 5]]).props('corail', [[11, 30], [26, 28], [47, 23], [11, 18], [26, 15]]).props('coquillage', [[18, 34], [26, 33], [41, 25], [9, 19], [20, 11]]).prop('conque', 22.5, 6);
  b.gisement('', [[41, 37, 1], [8, 11, .9], [29, 32, .9]]);
  b.zone(1, 'abysse', and(sol, not(or(salle, lac, balcon, R(29, 34, 7, 8), ilot)))); b.scatter([['stalagmite', 4], ['rocher2', 3]], .07, and(sol, not(salle)), { gap: 1, sep: 1 }).scatter([['champi_bleu', 1], ['petits_champi', 3]], .05, and(sol, not(salle)), { gap: 1 });
  b.porte('mr_v1', 'e_mr_l1 & e_mr_l2', 'vanne', [[12, 10], [12, 11]]).enigme('levier', 'mr_l1', 4, 12, { txt: 'Une vieille vanne de cuivre. Une chaîne file vers l’est, une autre vers la salle haute.' }).enigme('levier', 'mr_l2', 40, 8, { txt: 'La sœur jumelle de la vanne de l’ouest, qui t’a ouvert ce passage. La salle haute ne s’ouvre que si les deux sont levées.' });
  b.porte('mr_v2', 'e_mr_l1', 'vanne', [[43, 21], [44, 21]]).each(and(sol, R(38, 21, 13, 1)), (i, x) => { if (x < 43 || x > 44) { b.m.solid[i] = 1; b.m.height[i] = 3; b.m.ground[i] = b.void(); } }); // la vanne de l'ouest ouvre la galerie de l'est
  b.warp(29, 41.2, 7, .8, 'lagune', 30.5, 42.6, 's');
  b.npc({ id: 'et7', look: 'eteigneur', x: 6, z: 18, dir: 'e', trainer: 'et7', sight: 5, show: '!t_et7' }).npc({ id: 'et8', look: 'eteigneur', x: 41, z: 19, dir: 'e', trainer: 'et8', sight: 5, show: '!t_et8' }).npc({ id: 'et9', look: 'eteigneur', x: 22, z: 9, dir: 's', trainer: 'et9', talk: 'perle_maree', show: '!t_et9' });
  b.chest('ma1', 45, 27, 'astrale', 1).chest('ma3', 26, 16, 'perle', 2).chest('ma2', 4, 16, 'braisette', 2).chest('mah1', 27, 6, 'poussiere', 3, true);
  b.trigger(20, 7, 5, 2, 'perle_maree', { cond: 't_et9 & q:maree<3' });
  b.each(R(12, 11, 5, 3), i => { if (b.m.ground[i] === b.m.void) b.m.height[i] = Math.min(b.m.height[i], 3); }); /* la roche s'abaisse devant l'escalier : on voit qui monte */
  return b.spawn(32, 38).pli([], [14, 2, 31, 21], [36, 18, 51, 24]).done();
};
