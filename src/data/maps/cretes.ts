import { MB, R, E, or, not, and, N, Shape } from '../../world/builder';
/** Crêtes d'Ardoise : quatre étages de falaises, le village de Hautécaille et la route du col. */
export const cretes = () => {
  const b = new MB('cretes', 'Crêtes d’Ardoise', 'montagne', 92, 74, { ground: 'savane', side: 'f_roche', music: 'montagne', sub: 'Le vent y range les nuages', seed: 401, amb: 'vent' });
  const l2: Shape = (x, z) => z < 52 + Math.sin(x * .22) * 3, l3: Shape = (x, z) => z < 29 + Math.sin(x * .19 + 1) * 3, l4: Shape = (x, z) => z < 12 + Math.sin(x * .3) * 2.4, lac = E(72, 43, 9, 5, .3), lac2 = E(12, 60, 6, 4, .3);
  b.level(l2, 3).level(l3, 5).level(l4, 7).level(E(52, 60, 9, 5, .25), 2).level(E(80, 58, 7, 6, .25), 2); b.paint(N(.36), 'herbe').paint(N(.27, .16, 9), 'pierre').paint(E(40, 6, 34, 6, .3), 'pierre').paint(E(74, 20, 16, 8, .3), 'pierre').lake(lac, 'galets', 'pierre').lake(lac2, 'galets', 'pierre');
  b.path([[23, 73], [23, 62], [26, 54], [26, 42]], 3).path([[26, 42], [46, 41], [58, 38], [60, 30], [60, 22]], 3).path([[60, 22], [76, 21], [91, 20]], 3).path([[60, 22], [40, 21], [21, 22]], 2).path([[44, 21], [44, 10], [40, 6]], 2).path([[26, 42], [12, 44]], 2).path([[26, 56], [44, 60], [52, 60]], 2).path([[58, 38], [66, 50], [78, 56]], 2);
  b.stairs(25, 54, 'n', 3).stairs(59, 31, 'n', 3).stairs(43, 13, 'n', 2).stairs(44, 60, 'e', 2).stairs(73, 55, 'e', 2);
  // les trois pentes : du plateau, une seule mène à la terrasse au coffre ; les autres ramènent simplement en bas
  b.level(R(63, 22, 19, 7), 5).level(R(63, 29, 19, 9), 3).level(R(65, 29, 4, 4), 4).level(R(71, 29, 4, 4), 4).level(R(77, 29, 4, 4), 4).each(R(63, 29, 19, 8), i => { b.m.path[i] ||= 2; }).saut(66, 28, 2).saut(72, 28, 2).saut(78, 28, 2).saut(65, 32, 2).saut(71, 32, 2).saut(79, 32, 2);
  // Hautécaille
  b.gite(13, 35, 'auberge'); b.house({ x: 33, z: 34, w: 5, d: 4, h: 2.3, wall: 'pierre', roof: 't_ardoise', style: 'pignon', door: 2 }, 'forge', 5.5, 7.6); b.boutique(39, 34, 'comptoir_mines'); b.house({ x: 6, z: 38, w: 4, d: 4, h: 2.2, wall: 'planches', roof: 't_ardoise', style: 'pignon', door: 1.5 }, 'refuge', 4.5, 7.6);
  b.path([[16, 39], [18, 42], [26, 42]], 2).path([[35, 38], [35, 41]], 2).path([[42, 38], [42, 41]], 2).path([[7, 42], [8, 44], [12, 44]], 2);
  b.paint(E(26, 42, 6.4, 4.6, .12), 'paves').each(E(26, 42, 6.4, 4.6, .12), i => { b.m.path[i] = 1; });
  b.house({ x: 17, z: 16, w: 7, d: 4, h: 3, wall: 'basalte', roof: 't_ardoise', door: 3, doorK: 1 }, 'mines', 28.5, 53.2);
  b.prop('statue', 26.5, 38.4).props('lanterne', [[21, 40], [31, 39]]).props('oriflamme', [[21, 45], [32, 45]]).props('borne', [[47, 39], [57, 36], [57, 20], [74, 18]]).props('torche', [[28, 57], [16, 21], [26, 21]]).props('caisse', [[25, 20], [26, 19], [15, 20], [46, 38]]).props('tonneau', [[14, 40], [27, 20], [31, 36]]).prop('engrenage', 30.4, 19.6).prop('engrenage', 13.4, 20.8, { s: .8 }).prop('etal', 31, 43.8).prop('banc', 22.4, 44.6).prop('brasero', 32.4, 39.8).prop('puits', 20, 43.4).prop('barque', 65.6, 47.6).prop('tente', 80, 57).prop('brasero', 82.4, 58.4).props('ossements', [[88, 27], [51, 5]]);
  b.deco([['cairn', 47, 36], ['cairn', 55, 34], ['cairn', 60, 22], ['cairn', 72, 20], ['cairn', 36, 50], ['charrette', 34, 42], ['jardiniere', 23, 39], ['carillon', 19, 42], ['cairn', 30, 24]]);
  b.border([['pin', 5], ['rocher', 2], ['automne', 2]], 3);
  const bord = or(R(28, 0, 4, 9), R(50, 0, 3, 10)); b.mass(bord, [['rocher', 1]]);
  b.zone(1, 'crete', and(or(E(38, 48, 7, 4, .3), E(52, 46, 7, 5, .35), E(10, 28, 7, 5, .35), E(38, 26, 8, 4, .3), E(74, 28, 9, 4, .35), E(36, 64, 7, 5, .3), E(66, 62, 8, 5, .3), E(52, 60, 6, 3.4, .3), E(82, 46, 5, 5, .3), E(14, 51, 8, 4, .3)), not(or(lac, lac2))), ['herbe_seche', 'herbe']).zone(2, 'mare', or(lac, lac2)).zone(3, 'sommet', and(or(E(40, 6, 11, 5, .3), E(14, 7, 10, 4, .3), E(66, 6, 12, 4, .3), E(78, 14, 6, 4, .3))), ['herbe_seche']);
  b.scatter([['pin', 5], ['automne', 4], ['mort', 1]], .06, undefined, { gap: 1, sep: 2 }).scatter([['rocher', 2], ['rocher2', 4], ['buisson_sec', 3], ['menhir', .4]], .035, undefined, { gap: 1 }).scatter([['herbe_seche', 6], ['fleurs_b', 2], ['fleurs', 1]], .1, undefined, { on: ['savane', 'herbe'] });
  b.beacon('cretes', 26, 42).sign(29, 50, 'HAUTÉCAILLE, village des mineurs.').sign(56, 40, 'Nord : mines à l’ouest, col d’Aubegivre à l’est.\nLe feu du col ne s’éteint plus. Passage interdit.').sign(70, 26, 'Trois pentes, un seul trésor.\nOn descend, on ne remonte pas.').sign(46, 19, 'Sommet : danger. Nimbes puissants.');
  b.block('cr_n', 'rocher_fele', [[42, 16], [43, 16], [44, 16], [45, 16]]).block('cr_e', 'feu', [[82, 19], [82, 20], [82, 21]]); b.mass(or(R(39, 12, 3, 5), R(46, 12, 3, 5)), [['rocher', 1]]); b.mass(or(R(82, 12, 1, 7), R(82, 22, 1, 9)), [['rocher', 1]]);
  b.warp(21, 73.2, 6, .8, 'grotte', 47.5, 2, 's').warp(91.2, 17, .8, 6, 'neige', 2.6, 40.5, 'e');
  b.npc({ id: 'anc_roche', look: 'ancienne:2', x: 22, z: 41, talk: 'anc_roche', move: 'flane' }).npc({ id: 'mineuse', look: 'mineur', x: 22, z: 23, dir: 's', talk: 'mineuse' }).npc({ id: 'gosse', look: 'enfant_a:2', x: 36, z: 43, talk: 'gosse' }).npc({ id: 'forgeronne', look: 'forgeronne', x: 33, z: 40, talk: 'forgeronne' }).npc({ id: 'pecheur2', look: 'pecheur:2', x: 64, z: 46, dir: 'e', talk: 'pecheur2' });
  b.npc({ id: 'cr1', look: 'montagnard', x: 26, z: 59, dir: 'o', trainer: 'cr1', sight: 4 }).npc({ id: 'cr2', look: 'enfant_b:3', x: 50, z: 42, dir: 'n', trainer: 'cr2', sight: 3 }).npc({ id: 'cr3', look: 'montagnard:2', x: 62, z: 26, dir: 'o', trainer: 'cr3', sight: 4 }).npc({ id: 'cr4', look: 'mineur_h:2', x: 34, z: 23, dir: 'n', trainer: 'cr4', sight: 3 }).npc({ id: 'cr5', look: 'fauconniere', x: 73, z: 23, dir: 'n', trainer: 'cr5', sight: 4 }).npc({ id: 'cr6', look: 'ancien:3', x: 38, z: 8, dir: 'e', trainer: 'cr6', sight: 4 });
  b.npc({ id: 'cerf_volant', look: '', creature: 'Cervolant', x: 53, z: 60, talk: 'cerf_volant', show: 'q:cerfvolant==1' });
  b.chest('cr1', 52, 58, 'foulard', 1).chest('cr2', 8, 24, 'elixir', 1).chest('cr3', 84, 60, 'astrale', 1).chest('cr4', 22, 5, 'plume_or', 1).chest('cr5', 66, 3, 'prisme_pur', 1).chest('crg1', 74, 31, 'medaille', 1).chest('crh1', 86, 40, 'perle', 1, true).chest('crh2', 5, 47, 'poussiere', 2, true);
  b.trigger(20, 60, 8, 4, 'arrivee_cretes', { cond: 'q:cadran==6' });
  b.trigger(19, 20.6, 4, 2, 'noctar1', { cond: 'i:sceau_roche & !noctar1' });
  return b.spawn(23, 65).done();
};
/** Mines de Hautécaille : galeries étayées, wagonnets immobiles, la salle de Bastan. */
export const mines = () => {
  const b = new MB('mines', 'Mines de Hautécaille', 'grotte', 60, 58, { ground: 'grotte', side: 'f_grotte', music: 'grotte', sub: 'La montagne compte les coups', seed: 433, base: 4, dark: .8, indoor: true, amb: 'grotte' });
  const sol = or(R(25, 44, 7, 14), E(28, 42, 9, 5, .25), R(10, 39, 14, 5), E(10, 38, 6, 7, .25), R(8, 24, 5, 12), E(12, 22, 8, 5, .25), R(18, 19, 14, 4), R(34, 39, 14, 5), E(49, 38, 7, 7, .25), R(47, 22, 5, 12), E(47, 21, 8, 5, .25), R(30, 19, 12, 4), R(27, 12, 6, 9), R(18, 2, 24, 12)), salle = R(19, 3, 22, 10);
  b.each(not(sol), i => { b.m.solid[i] = 1; b.m.height[i] = 4; b.m.ground[i] = b.void(); }).level(sol, 1); b.paint(salle, 'ruine').level(R(24, 3, 12, 5), 2);
  b.path([[28, 55], [28, 42], [10, 41], [10, 24], [12, 21], [30, 21]], 2, 'pierre').path([[28, 42], [49, 41], [49, 24], [46, 21], [30, 21], [30, 9]], 2, 'pierre'); b.stairs(29, 8, 'n', 2);
  b.props('lampe_mine', [[25, 47], [31, 41], [14, 42], [7, 30], [17, 19], [40, 41], [51, 30], [41, 19], [27, 14], [33, 14]]).props('caisse', [[31, 45], [32, 39], [6, 38], [7, 41], [53, 41], [52, 36], [44, 24]]).props('tonneau', [[24, 40], [5, 36], [54, 39], [19, 20]]).props('engrenage', [[21, 5], [38, 5], [15, 19], [52, 20]]).props('brasero', [[23, 9], [36, 9]]).props('colonne', [[20, 8], [39, 8], [20, 11], [39, 11]]).props('cristaux', [[4, 33], [44, 35], [16, 25], [42, 17]]).props('cristaux_r', [[55, 34], [6, 19]]).prop('statue', 30, 4.4, { s: 1.2 });
  b.zone(1, 'mines', and(sol, not(or(salle, R(25, 46, 7, 12)))));
  b.scatter([['stalagmite', 4], ['rocher', 2], ['rocher2', 4]], .08, and(sol, not(salle)), { gap: 1, sep: 1 }).scatter([['petits_champi', 3], ['sac', 1]], .04, and(sol, not(salle)), { gap: 1 });
  b.warp(25, 55.2, 7, .8, 'cretes', 20.5, 21.3, 's', { sound: 'porte' });
  b.npc({ id: 'bastan', look: 'g_roche', x: 29, z: 5, talk: 'bastan' }).npc({ id: 'mi1', look: 'mineur:2', x: 20, z: 40, dir: 's', trainer: 'mi1', sight: 3 }).npc({ id: 'mi2', look: 'mineur_h:3', x: 48, z: 32, dir: 's', trainer: 'mi2', sight: 4 }).npc({ id: 'et5', look: 'eteigneur', x: 22, z: 19, dir: 's', trainer: 'et5', sight: 3, show: '!t_et5' }).npc({ id: 'et6', look: 'eteigneur', x: 38, z: 19, dir: 's', trainer: 'et6', sight: 3, show: '!t_et6' }).npc({ id: 'perdu', look: 'enfant_a:3', x: 6, z: 35, talk: 'perdu', show: 'q:mineur==1' });
  b.chest('mi1', 53, 34, 'marteau', 1).chest('mi2', 15, 23, 'sangle_def', 1).chest('mi3', 39, 6, 'coeur_givre', 1).chest('mih1', 12, 34, 'poussiere', 2, true);
  return b.spawn(28, 53).done();
};
