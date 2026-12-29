import { MB, R, E, or, not, and, N, Shape } from '../../world/builder'; import { strates, niche, devale, sylve, souple, P } from './outils';
/** Crêtes d'Ardoise : quatre étages de falaises, le village de Hautécaille et la route du col. */
export const cretes = () => {
  const b = new MB('cretes', 'Crêtes d’Ardoise', 'montagne', 92, 74, { ground: 'savane', side: 'f_roche', music: 'montagne', sub: 'Le vent y range les nuages', seed: 401, amb: 'vent' });
  const l2: Shape = (x, z) => z < 52 + Math.sin(x * .22) * 3, l3: Shape = (x, z) => z < 29 + Math.sin(x * .19 + 1) * 3, l4: Shape = (x, z) => z < 12 + Math.sin(x * .3) * 2.4, lac = E(72, 43, 9, 5, .3), lac2 = E(12, 60, 6, 4, .3);
  b.level(l2, 3).level(l3, 5).level(l4, 7).level(E(52, 60, 9, 5, .25), 2).level(E(80, 58, 7, 6, .25), 2); b.paint(N(.36), 'herbe').paint(N(.27, .16, 9), 'pierre').paint(E(40, 6, 34, 6, .3), 'pierre').paint(E(74, 20, 16, 8, .3), 'pierre').lake(lac, 'galets', 'pierre').lake(lac2, 'galets', 'pierre');
  b.path([[23, 73], [23, 62], [26, 54], [26, 42]], 3).path([[26, 42], [46, 41], [58, 38], [60, 30], [60, 22]], 3).path([[60, 22], [76, 21], [91, 20]], 3).path([[60, 22], [40, 21], [21, 22]], 2).path([[44, 21], [44, 10], [40, 6]], 2).path([[26, 42], [12, 44]], 2).path([[26, 56], [44, 60], [52, 60]], 2).path([[58, 38], [66, 50], [67, 53]], 2);
  const va = (p: P[], w = 2) => b.path(souple(p), w); // les sentiers qui s'écartent : sommet, lacs, corniches
  va([[21, 22], [13, 25], [8, 25]]); va([[40, 6], [34, 10], [27, 9.6], [22, 6]]); va([[44, 10], [51, 11.4], [58, 8], [66, 4]]); va([[74, 56], [81, 58], [85, 61.4]]); va([[24, 65], [36, 67.6], [50, 67], [60, 65], [66, 60], [73, 56]]); devale(b, 66, 52); va([[86, 20], [86, 24]]); va([[60, 37], [66, 36.6], [80, 37], [86, 40]]); va([[12, 44], [6, 47]]); va([[23, 63], [18, 63]]); va([[58, 38], [63, 45]]); va([[52, 60], [52, 58]]);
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
  b.zone(1, 'crete', and(or(E(38, 45, 5, 2.4, .3), E(53, 43, 4, 2.6, .35), E(10, 27, 4.4, 2.6, .35), E(38, 24.6, 5, 2.4, .3), E(72, 25, 7, 2.4, .35), E(36, 62.4, 5, 2.6, .3), E(70, 56, 4, 2.4, .3), E(52, 60, 5, 2.6, .3), E(85, 39, 3, 3, .3), E(13, 47.4, 5, 2.4, .3)), not(or(lac, lac2))), ['herbe_seche', 'herbe']).zone(2, 'mare', or(lac, lac2)).zone(3, 'sommet', and(or(E(40, 6, 5, 3, .3), E(20, 7, 5, 2.6, .3), E(64, 6, 5, 2.6, .3))), ['herbe_seche']);
  // la cascade du petit lac : une vire que seul le gel ouvre
  const vire = and(E(11.6, 51, 5.6, 3), (_x, z) => z > 49 && z < 53); b.cascade('cr_c', 11, 55, vire).lake(and(E(12, 50.6, 1.8, 1.4), (_x, z) => z > 49 && z < 52), 'galets', 'pierre'); b.each(R(4, 48, 15, 2), i => { b.m.solid[i] = 1; b.m.zone[i] = 0; b.m.path[i] = 0; });
  sylve(b, or(vire, R(5, 41, 42, 4), E(26, 42, 9, 6), R(31, 38, 14, 5), E(20.5, 21, 6, 2), E(72, 44, 10.6, 6.4), E(12, 60, 7.2, 5), R(63, 22, 19, 16), E(81, 58, 3, 2.4), E(36, 43, 3, 2)), [['pin', 5], ['automne', 3], ['rocher', 4]], [['rocher2', 4], ['buisson_sec', 4], ['fougere', 2]]);
  b.scatter([['rocher2', 4], ['buisson_sec', 3]], .02, undefined, { gap: 1 }).scatter([['herbe_seche', 6], ['fleurs_b', 2], ['fleurs', 1]], .1, undefined, { on: ['savane', 'herbe'] });
  b.beacon('cretes', 26, 42).sign(29, 50, 'HAUTÉCAILLE, village des mineurs.').sign(56, 40, 'Nord : mines à l’ouest, col d’Aubegivre à l’est.\nLe feu du col ne s’éteint plus. Passage interdit.').sign(70, 26, 'Trois pentes, un seul trésor.\nOn descend, on ne remonte pas.').sign(46, 19, 'Sommet : danger. Nimbes puissants.');
  b.block('cr_n', 'rocher_fele', [[42, 16], [43, 16], [44, 16], [45, 16]]).block('cr_e', 'feu', [[82, 19], [82, 20], [82, 21]]); b.mass(or(R(39, 12, 3, 5), R(46, 12, 3, 5)), [['rocher', 1]]); b.mass(or(R(82, 12, 1, 7), R(82, 22, 1, 9)), [['rocher', 1]]);
  b.warp(21, 73.2, 6, .8, 'grotte', 47.5, 2, 's').warp(91.2, 17, .8, 6, 'neige', 2.6, 40.5, 'e');
  b.npc({ id: 'anc_roche', look: 'ancienne:2', x: 22, z: 41, talk: 'anc_roche', move: 'flane' }).npc({ id: 'mineuse', look: 'mineur', x: 22, z: 23, dir: 's', talk: 'mineuse' }).npc({ id: 'gosse', look: 'enfant_a:2', x: 36, z: 43, talk: 'gosse' }).npc({ id: 'forgeronne', look: 'forgeronne', x: 33, z: 40, talk: 'forgeronne' }).npc({ id: 'pecheur2', look: 'pecheur:2', x: 64, z: 46, dir: 'e', talk: 'pecheur2' });
  b.npc({ id: 'cr1', look: 'montagnard', x: 26, z: 59, dir: 'o', trainer: 'cr1', sight: 4 }).npc({ id: 'cr2', look: 'enfant_b:3', x: 49, z: 42, dir: 'n', trainer: 'cr2', sight: 7 }).npc({ id: 'cr3', look: 'montagnard:2', x: 62, z: 26, dir: 'o', trainer: 'cr3', sight: 4 }).npc({ id: 'cr4', look: 'mineur_h:2', x: 34, z: 23, dir: 'n', trainer: 'cr4', sight: 3, move: 'guet' }).npc({ id: 'cr5', look: 'fauconniere', x: 73, z: 23, dir: 'n', trainer: 'cr5', sight: 4 }).npc({ id: 'cr6', look: 'ancien:3', x: 38, z: 8, dir: 'e', trainer: 'cr6', sight: 4 });
  b.npc({ id: 'cerf_volant', look: '', creature: 'Cervolant', x: 53, z: 60, talk: 'cerf_volant', show: 'q:cerfvolant==1' });
  b.chest('cr1', 52, 58, 'foulard', 1).chest('cr2', 8, 24, 'elixir', 1).chest('cr3', 84, 60, 'astrale', 1).chest('cr4', 22, 5, 'plume_or', 1).chest('cr5', 66, 3, 'prisme_pur', 1).chest('crg1', 74, 31, 'medaille', 1).chest('cr6', 86, 24, 'sangle_vit', 1).chest('cr7', 7, 51, 'double_anneau', 1).chest('crh1', 86, 40, 'perle', 1, true).chest('crh2', 5, 47, 'poussiere', 2, true);
  b.trigger(20, 60, 8, 4, 'arrivee_cretes', { cond: 'q:cadran==6' });
  b.trigger(19, 20.6, 4, 2, 'noctar1', { cond: 'i:sceau_roche & !noctar1' });
  return b.spawn(23, 65).done();
};
/**
 * Mines de Hautécaille : deux étages. La galerie de l'ouest monte jusqu'à une grille ; celle de l'est descend au fond, d'où l'on remonte devant la salle de Bastan.
 * Le levier du fond lève la grille : le retour est court.
 */
export const mines = () => {
  const b = new MB('mines', 'Mines de Hautécaille', 'grotte', 60, 58, { ground: 'grotte', side: 'f_grotte', music: 'grotte', sub: 'La montagne compte les coups', seed: 433, base: 4, dark: .8, indoor: true, amb: 'grotte' });
  const salle = R(19, 3, 22, 10), sol = strates(b, [[or(R(25, 44, 7, 14), E(28, 42, 9, 5, .25), R(10, 39, 14, 5), E(10, 38, 6, 7, .2), R(8, 29, 5, 7), R(34, 39, 14, 5), E(49, 39, 7, 6, .2), R(47, 35, 6, 3)), 1], [or(R(8, 24, 5, 6), E(12, 22, 8, 5, .2), R(18, 20, 14, 4), E(47, 22, 8, 5, .2), R(45, 19, 6, 4), R(30, 20, 12, 4), R(27, 15, 6, 6)), 3], [or(R(18, 2, 24, 12), R(27, 13, 6, 3)), 5]]);
  b.paint(salle, 'ruine').level(R(24, 3, 12, 5), 6);
  b.path([[28, 55], [28, 42], [10, 41], [10, 24], [12, 22], [30, 22]], 2, 'pierre').path([[28, 42], [49, 41], [49, 37]], 2, 'pierre').path([[48, 21], [46, 22], [30, 22], [30, 9]], 2, 'pierre'); b.stairs(9, 30, 'n', 2).stairs(29, 17, 'n', 2).stairs(29, 8, 'n', 2);
  b.porte('mi_grille', 'e_mi_levier', 'grille', [[21, 21], [21, 22]]).each(R(21, 18, 1, 7), (i, _x, z) => { if (z < 21 || z > 22) { b.m.solid[i] = 1; b.m.height[i] = 6; b.m.ground[i] = b.void(); } });
  niche(b, 49, 34, 'bas', 'mines_fond', 8.5, 7.4); niche(b, 48, 18, 'bas', 'mines_fond', 41.5, 7.4);
  b.props('lampe_mine', [[25, 47], [31, 41], [14, 42], [8, 33], [17, 20], [40, 41], [52, 38], [41, 20], [27, 19], [33, 14]]).props('caisse', [[31, 45], [32, 39], [6, 38], [7, 41], [53, 41], [54, 39], [44, 25]]).props('tonneau', [[24, 40], [5, 36], [54, 42], [19, 20]]).props('engrenage', [[21, 5], [38, 5], [15, 19], [52, 21]]).props('brasero', [[23, 9], [36, 9]]).props('colonne', [[20, 8], [39, 8], [20, 11], [39, 11]]).props('cristaux', [[14, 36], [44, 43], [16, 25], [42, 23]]).props('cristaux_r', [[55, 40], [6, 21]]).prop('statue', 30, 4.4, { s: 1.2 });
  b.zone(1, 'mines', and(sol, not(or(salle, R(25, 46, 7, 12)))));
  b.scatter([['stalagmite', 4], ['rocher', 2], ['rocher2', 4]], .08, and(sol, not(salle)), { gap: 1, sep: 1 }).scatter([['petits_champi', 3], ['sac', 1]], .04, and(sol, not(salle)), { gap: 1 });
  b.warp(25, 55.2, 7, .8, 'cretes', 20.5, 21.3, 's', { sound: 'porte' }).sign(33, 43, 'Galeries de Hautécaille. Ouest : grille, levier au fond. Est : descente au fond.');
  b.npc({ id: 'bastan', look: 'g_roche', x: 29.5, z: 5, talk: 'bastan' }).npc({ id: 'mi1', look: 'mineur:2', x: 21, z: 41, dir: 'o', trainer: 'mi1', sight: 4, move: 'ronde', ronde: [[13, 41]] }).npc({ id: 'mi2', look: 'mineur_h:3', x: 46, z: 40, dir: 'o', trainer: 'mi2', sight: 4, move: 'ronde', ronde: [[37, 40]] }).npc({ id: 'et5', look: 'eteigneur', x: 26, z: 20, dir: 's', trainer: 'et5', sight: 3, show: '!t_et5' }).npc({ id: 'et6', look: 'eteigneur', x: 38, z: 20, dir: 's', trainer: 'et6', sight: 3, show: '!t_et6' }).npc({ id: 'perdu', look: 'enfant_a:3', x: 6, z: 36, talk: 'perdu', show: 'q:mineur==1' });
  b.chest('mi1', 54, 37, 'marteau', 1).chest('mi2', 15, 23, 'sangle_def', 1).chest('mi3', 39, 6, 'coeur_givre', 1).chest('mih1', 12, 36, 'poussiere', 2, true);
  return b.spawn(28, 53).done();
};
/** Le fond de la mine : on descend en terrasses, on remonte de l'autre côté ; une pierre bouche la faille du haut, mais seulement depuis l'est. */
export const mines_fond = () => {
  const b = new MB('mines_fond', 'Fond de la mine', 'grotte', 52, 42, { ground: 'grotte', side: 'f_grotte', music: 'grotte', sub: 'Plus personne ne creuse ici', seed: 439, base: 4, dark: .84, indoor: true, amb: 'grotte' });
  const haut = or(E(9, 9, 6.4, 4.4, .2), R(6, 7, 6, 7), R(13, 8, 24, 4), E(41, 10, 7, 4.6, .2), R(39, 7, 6, 4)), milieu = or(E(10, 20, 7, 5, .2), R(7, 14, 6, 5), R(8, 20, 6, 5), E(41, 21, 7, 5, .2), R(39, 14, 6, 6), R(24, 17, 10, 4)), bas = or(E(25, 30, 14, 7, .2), R(9, 25, 6, 6), R(12, 27, 8, 5), R(38, 26, 6, 6), R(32, 28, 9, 5), E(42, 35, 6, 4, .1), E(8, 35, 5, 3.4, .1), R(8, 29, 5, 6));
  const sol = strates(b, [[bas, 1], [milieu, 3], [haut, 5]]);
  b.path([[8, 9], [9, 13], [10, 20], [11, 28], [25, 30], [40, 30], [41, 21], [41, 9]], 2, 'pierre').path([[14, 10], [40, 10]], 2, 'pierre');
  b.stairs(8, 14, 'n', 2).stairs(10, 25, 'n', 2).stairs(40, 26, 'n', 2).stairs(41, 15, 'n', 2);
  b.each(R(22, 7, 1, 6), i => { b.m.solid[i] = 1; b.m.height[i] = 2; b.m.ground[i] = b.void(); }); { const i = b.i(22, 10); b.m.solid[i] = 0; b.m.height[i] = 5; b.m.ground[i] = b.m.ground[b.i(23, 10)]; }
  b.enigme('trou', 'mf_t1', 22, 10, { txt: 'La pierre comble la faille. Le haut de la mine est de nouveau d’un seul tenant.' }).enigme('bloc', 'mf_b1', 27, 10, { aspect: 'pierre' }).enigme('levier', 'mi_levier', 25, 25);
  b.block('mf_o', 'rocher_fele', [[9, 32], [10, 32]]).each(R(5, 32, 11, 1), (i, x) => { if (x < 9 || x > 10) { b.m.solid[i] = 1; b.m.height[i] = 2; b.m.ground[i] = b.void(); } }).block('mf_f', 'feu', [[41, 32], [42, 32]]).each(R(36, 32, 13, 1), (i, x) => { if (x < 41 || x > 42) { b.m.solid[i] = 1; b.m.height[i] = 2; b.m.ground[i] = b.void(); } });
  niche(b, 8, 6, 'haut', 'mines', 49.5, 35.4); niche(b, 41, 6, 'haut', 'mines', 48.5, 19.4);
  b.props('lampe_mine', [[12, 11], [13, 21], [18, 29], [33, 29], [38, 20], [36, 11]]).props('caisse', [[5, 20], [20, 33], [31, 34], [46, 21]]).props('tonneau', [[6, 22], [19, 34], [47, 10]]).props('engrenage', [[28, 26], [45, 23]]).props('cristaux', [[14, 33], [36, 34], [4, 9], [47, 12]]).props('cristaux_r', [[5, 36], [46, 36], [30, 18]]);
  b.zone(1, 'mines', and(sol, not(R(5, 6, 8, 5)))).scatter([['stalagmite', 4], ['rocher', 2], ['rocher2', 4]], .09, sol, { gap: 1, sep: 1 }).scatter([['petits_champi', 3], ['sac', 1]], .05, sol, { gap: 1 });
  b.npc({ id: 'mi3', look: 'mineur_h:2', x: 21, z: 28, dir: 's', trainer: 'mi3', sight: 4 }).chest('mf1', 7, 36, 'plume_or', 2).chest('mf2', 43, 36, 'prisme_pur', 1).chest('mf3', 17, 9, 'eclat_sagesse', 2);
  return b.spawn(8, 9).done();
};
