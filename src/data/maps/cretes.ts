import { MB, R, E, or, not, and, N, ruban, Shape } from '../../world/builder'; import { strates, niche, devale, sylve, souple, P } from './outils';
/** Crêtes d'Ardoise : quatre étages de falaises, le village de Hautécaille et la route du col. */
export const cretes = () => {
  const b = new MB('cretes', 'Crêtes d’Ardoise', 'montagne', 92, 74, { ground: 'savane', side: 'f_roche', music: 'montagne', sub: 'Le vent y range les nuages', seed: 401, amb: 'vent' });
  const l2: Shape = (x, z) => z < 52 + Math.sin(x * .22) * 3, l3: Shape = (x, z) => z < 29 + Math.sin(x * .19 + 1) * 3, l4: Shape = (x, z) => z < 12 + Math.sin(x * .3) * 2.4, lac = E(72, 43, 9, 5, .3), lac2 = E(12, 60, 6, 4, .3);
  b.level(l2, 3).level(l3, 5).level(l4, 7).level(E(52, 60, 9, 5, .25), 2).level(E(80, 58, 7, 6, .25), 2); b.paint(N(.36), 'herbe').paint(N(.27, .16, 9), 'pierre').paint(E(40, 6, 34, 6, .3), 'pierre').paint(E(74, 20, 16, 8, .3), 'pierre').lake(lac, 'galets', 'pierre').lake(lac2, 'galets', 'pierre');
  b.path([[23, 73], [23, 62], [26, 54], [26, 42]], 3).path([[26, 42], [46, 41], [58, 38], [60, 30], [60, 22]], 3).path([[60, 22], [76, 21], [91, 20]], 3).path([[60, 22], [40, 21], [21, 22]], 2).path([[44, 21], [44, 10], [40, 6]], 2).path([[26, 42], [12, 44]], 2).path([[26, 56], [44, 60], [52, 60]], 2).path([[58, 38], [66, 50], [67, 53]], 2);
  const va = (p: P[], w = 2) => b.path(souple(p), w); // les sentiers qui s'écartent : sommet, lacs, corniches
  va([[21, 22], [13, 25], [8, 25]]); va([[40, 6], [34, 10], [27, 9.6], [22, 6]]); va([[44, 10], [51, 11.4], [58, 8], [66, 4]]); va([[64, 5], [72, 6.4], [81, 8], [91, 7]]); va([[74, 56], [81, 58], [85, 61.4]]); va([[24, 65], [36, 67.6], [50, 67], [60, 65], [66, 60], [73, 56]]); devale(b, 66, 52); va([[86, 20], [86, 24]]); va([[60, 37], [66, 36.6], [80, 37], [86, 40]]); va([[12, 44], [6, 47]]); va([[23, 63], [18, 63]]); va([[58, 38], [63, 45]]); va([[52, 60], [52, 58]]);
  b.stairs(25, 54, 'n', 3).stairs(59, 31, 'n', 3).stairs(43, 13, 'n', 2).stairs(44, 60, 'e', 2).stairs(73, 55, 'e', 2);
  // les trois pentes : du plateau, une seule mène à la terrasse au coffre ; les autres ramènent simplement en bas
  b.level(R(63, 22, 19, 7), 5).level(R(63, 29, 19, 9), 3).level(R(69, 29, 8, 1), 5).level(R(65, 29, 4, 4), 4).level(R(71, 30, 4, 4), 4).level(R(77, 29, 4, 4), 4).each(R(63, 29, 19, 8), i => { b.m.path[i] ||= 2; }).saut(66, 28, 2).saut(72, 29, 2).saut(78, 28, 2).saut(65, 32, 2).saut(71, 33, 2).saut(79, 32, 2);
  // Hautécaille
  b.gite(13, 35, 'auberge'); b.house({ x: 33, z: 34, w: 5, d: 4, h: 2.3, wall: 'pierre', roof: 't_ardoise', style: 'pignon', door: 2 }, 'forge', 5.5, 7.6); b.boutique(39, 34, 'comptoir_mines'); b.house({ x: 6, z: 38, w: 4, d: 4, h: 2.2, wall: 'planches', roof: 't_ardoise', style: 'pignon', door: 1.5 }, 'refuge', 4.5, 7.6);
  b.path([[16, 39], [18, 42], [26, 42]], 2).path([[35, 38], [35, 41]], 2).path([[42, 38], [42, 41]], 2).path([[7, 42], [8, 44], [12, 44]], 2);
  b.paint(E(26, 42, 6.4, 4.6, .12), 'paves').each(E(26, 42, 6.4, 4.6, .12), i => { b.m.path[i] = 1; });
  b.house({ x: 17, z: 16, w: 7, d: 4, h: 3, wall: 'basalte', roof: 't_ardoise', door: 3, doorK: 1 }, 'mines', 28.5, 53.2);
  b.prop('statue', 26.5, 38.4).props('lanterne', [[21, 40], [31, 39]]).props('oriflamme', [[21, 45], [32, 45]]).props('borne', [[47, 39], [57, 36], [57, 20], [74, 18]]).props('torche', [[16, 21], [26, 21]]).props('caisse', [[25, 20], [26, 19], [15, 20], [46, 38]]).props('tonneau', [[14, 40], [27, 20], [31, 36]]).prop('engrenage', 13.4, 20.8, { s: .8 }).prop('etal', 31, 43.8).prop('banc', 24.4, 44.6).prop('brasero', 32.4, 39.8).prop('puits', 20, 43.4).prop('barque', 67.4, 47.6).prop('tente', 80, 57).prop('brasero', 82.4, 58.4).props('ossements', [[88, 27], [51, 5]]);
  b.deco([['cairn', 47, 36], ['cairn', 55, 34], ['cairn', 60, 22], ['cairn', 72, 20], ['cairn', 36, 50], ['charrette', 34, 42], ['jardiniere', 23, 39], ['carillon', 19, 42], ['cairn', 30, 24]]);
  b.border([['pin', 5], ['rocher', 2], ['automne', 2]], 3);
  const bord = or(R(28, 0, 4, 9), R(50, 0, 3, 10)); b.mass(bord, [['rocher', 1]]);
  b.zone(1, 'crete', and(or(E(38, 45, 5, 2.4, .3), E(53, 43, 4, 2.6, .35), E(10, 27, 4.4, 2.6, .35), E(38, 24.6, 5, 2.4, .3), E(72, 25, 7, 2.4, .35), E(36, 62.4, 5, 2.6, .3), E(70, 56, 4, 2.4, .3), E(52, 60, 5, 2.6, .3), E(85, 39, 3, 3, .3), E(13, 47.4, 5, 2.4, .3)), not(or(lac, lac2))), ['herbe_seche', 'herbe']).zone(2, 'mare2', or(lac, lac2)).zone(3, 'sommet', and(or(E(40, 6, 5, 3, .3), E(20, 7, 5, 2.6, .3), E(64, 6, 5, 2.6, .3))), ['herbe_seche']);
  // la cascade du petit lac : une vire que seul le gel ouvre
  const vire = and(E(11.6, 51, 5.6, 3), (_x, z) => z > 49 && z < 53); b.cascade('cr_c', 11, 55, vire, 'e'); b.each(R(4, 48, 15, 2), i => { b.m.solid[i] = 1; b.m.zone[i] = 0; b.m.path[i] = 0; });
  sylve(b, or(vire, R(5, 41, 42, 4), E(26, 42, 9, 6), R(31, 38, 14, 5), E(20.5, 21, 6, 2), E(72, 44, 10.6, 6.4), E(12, 60, 7.2, 5), R(63, 22, 19, 16), E(82, 59, 5.4, 3.6), E(36, 43, 3, 2)), [['pin', 5], ['automne', 3], ['rocher', 4]], [['rocher2', 4], ['buisson_sec', 4], ['fougere', 2]]);
  b.scatter([['rocher2', 4], ['buisson_sec', 3]], .02, undefined, { gap: 1 }).scatter([['herbe_seche', 6], ['fleurs_b', 2], ['fleurs', 1]], .1, undefined, { on: ['savane', 'herbe'] });
  b.beacon('cretes', 26, 42).sign(29, 50, 'HAUTÉCAILLE, village des mineurs.').sign(56, 40, 'Nord : mines à l’ouest, col d’Aubegivre à l’est.\nLe feu du col ne s’éteint plus. Passage interdit.').sign(70, 26, 'Trois pentes, un seul trésor.\nOn descend, on ne remonte pas.').sign(46, 19, 'Sommet : danger. Nimbes puissants.');
  b.m.props = b.m.props.filter(q => Math.hypot(q.x - 84, q.z - 60.5) > 2.6 || q.id === 'veilleuse');
  b.block('cr_n', 'rocher_fele', [[42, 16], [43, 16], [44, 16], [45, 16]]).block('cr_e', 'feu', [[82, 19], [82, 20], [82, 21]]);
  const col: P[] = []; b.each(R(77, 0, 1, 11), (i, x, z) => { if (!b.m.solid[i] && b.m.height[i] === 7) col.push([x, z]); }); b.block('cr_b', 'brume', col).sign(74, 9, 'Vers la Route des Nuages.\nLa brume ne s’ouvre qu’à qui sait la lever.'); b.mass(or(R(39, 12, 3, 5), R(46, 12, 3, 5)), [['rocher', 1]]); b.mass(or(R(82, 12, 1, 7), R(82, 22, 1, 9)), [['rocher', 1]]);
  b.warp(21, 73.2, 6, .8, 'grotte', 47.5, 2, 's').warp(91.2, 17, .8, 6, 'neige', 2.6, 40.5, 'e').warp(91.2, 4, .8, 6, 'nuages', 2.6, 70.5, 'e');
  b.npc({ id: 'anc_roche', look: 'ancienne:2', x: 22, z: 41, talk: 'anc_roche', move: 'flane' }).npc({ id: 'mineuse', look: 'mineur', x: 22, z: 23, dir: 's', talk: 'mineuse' }).npc({ id: 'gosse', look: 'enfant_a:2', x: 36, z: 43, talk: 'gosse' }).npc({ id: 'forgeronne', look: 'forgeronne', x: 33, z: 40, talk: 'forgeronne' }).npc({ id: 'pecheur2', look: 'pecheur:2', x: 64, z: 46, dir: 'e', talk: 'pecheur2' });
  b.npc({ id: 'cr1', look: 'montagnard', x: 26, z: 59, dir: 'o', trainer: 'cr1', sight: 4 }).npc({ id: 'cr2', look: 'enfant_b:3', x: 49, z: 42, dir: 'n', trainer: 'cr2', sight: 7 }).npc({ id: 'cr3', look: 'montagnard:2', x: 62, z: 26, dir: 'o', trainer: 'cr3', sight: 4 }).npc({ id: 'cr4', look: 'mineur_h:2', x: 34, z: 23, dir: 'n', trainer: 'cr4', sight: 3, move: 'guet' }).npc({ id: 'cr5', look: 'fauconniere', x: 73, z: 23, dir: 'n', trainer: 'cr5', sight: 4 }).npc({ id: 'cr6', look: 'ancien:3', x: 38, z: 8, dir: 'e', trainer: 'cr6', sight: 4 });
  b.npc({ id: 'cerf_volant', look: '', creature: 'Cervolant', x: 53, z: 60, talk: 'cerf_volant', show: 'q:cerfvolant==1' });
  b.chest('cr1', 52, 58, 'foulard', 1).chest('cr2', 8, 24, 'elixir', 1).chest('cr3', 84, 60, 'astrale', 1).chest('cr4', 22, 5, 'plume_or', 1).chest('cr5', 66, 3, 'prisme_pur', 1).chest('crg1', 74, 32, 'medaille', 1).chest('cr6', 86, 24, 'sangle_vit', 1).chest('cr7', 7, 51, 'double_anneau', 1).chest('crh1', 86, 40, 'perle', 1, true).chest('crh2', 5, 47, 'poussiere', 2, true);
  b.trigger(20, 60, 8, 4, 'arrivee_cretes', { cond: 'q:cadran==6' });
  b.trigger(19, 20.6, 4, 2, 'noctar1', { cond: 'i:sceau_roche & !noctar1' });
  return b.spawn(23, 65).pli([[26, 34, 40, 44, -45], [68, 34, 40, 44, 50]]).done();
};
/**
 * Mines de Hautécaille : deux étages. La galerie de l'ouest monte jusqu'à une grille ; celle de l'est descend au fond, d'où l'on remonte devant la salle de Bastan.
 * Le levier du fond lève la grille : le retour est court.
 */
export const mines = () => {
  const b = new MB('mines', 'Mines de Hautécaille', 'grotte', 60, 58, { ground: 'grotte', side: 'f_grotte', music: 'grotte', sub: 'La montagne compte les coups', seed: 433, base: 4, dark: .8, indoor: true, amb: 'grotte' });
  const salle = R(19, 3, 22, 10), sol = strates(b, [[or(R(25, 47, 7, 11), ruban([[29, 47, 9], [21, 44, 7], [14, 38, 8], [10, 32, 6]]), R(8, 29, 5, 5), ruban([[30, 46, 7], [38, 48, 6], [47, 44, 9], [50, 38, 8]]), R(47, 35, 6, 4)), 1], [or(R(8, 24, 5, 6), ruban([[10, 26, 6], [13, 21, 9], [22, 23, 6], [30, 19, 7]]), ruban([[48, 21, 8], [46, 26, 8], [38, 24, 6], [31, 19, 6]]), R(45, 19, 6, 4), R(27, 15, 6, 6)), 3], [or(R(20, 2, 20, 12), R(18, 4, 24, 4), R(18, 10, 24, 3), R(27, 13, 6, 3)), 5]]);
  b.paint(salle, 'ruine').level(R(24, 3, 12, 5), 6);
  b.path([[28, 55], [28, 47], [21, 44], [14, 38], [10, 33], [10, 25], [13, 22], [22, 23], [30, 19]], 2, 'pierre').path([[29, 47], [38, 48], [47, 44], [50, 37]], 2, 'pierre').path([[48, 21], [46, 26], [38, 24], [30, 19], [30, 9]], 2, 'pierre'); b.stairs(9, 30, 'n', 2).stairs(29, 17, 'n', 2).stairs(29, 8, 'n', 2);
  b.porte('mi_grille', 'e_mi_levier', 'grille', [[21, 22], [21, 23]]).each(and(sol, R(21, 17, 1, 11)), (i, _x, z) => { if (z < 22 || z > 23) { b.m.solid[i] = 1; b.m.height[i] = 6; b.m.ground[i] = b.void(); } });
  niche(b, 49, 34, 'bas', 'mines_fond', 8.5, 11.4); niche(b, 48, 18, 'bas', 'mines_fond', 43.5, 7.4);
  b.props('lampe_mine', [[25, 49], [32, 44], [17, 44], [8, 34], [17, 20], [41, 45], [53, 39], [43, 22], [27, 17], [33, 14]]).props('caisse', [[31, 50], [25, 42], [11, 37], [12, 40], [51, 44], [53, 41], [44, 29]]).props('tonneau', [[26, 42], [11, 39], [16, 19]]).props('engrenage', [[21, 5], [38, 5], [12, 18], [50, 24]]).props('brasero', [[23, 9], [36, 9]]).props('colonne', [[20, 8], [39, 8], [20, 11], [39, 11]]).gisement('', [[17, 36, 1], [46, 45, .9], [16, 24, .9], [42, 27, .9]]).prop('statue', 30, 4.4, { s: 1.2 });
  b.zone(1, 'mines', and(sol, not(or(salle, R(25, 46, 7, 12)))));
  b.scatter([['stalagmite', 4], ['rocher', 2], ['rocher2', 4]], .08, and(sol, not(salle)), { gap: 1, sep: 1 }).scatter([['petits_champi', 3], ['sac', 1]], .04, and(sol, not(salle)), { gap: 1 });
  b.warp(25, 55.2, 7, .8, 'cretes', 20.5, 21.3, 's', { sound: 'porte' }).sign(32, 49, 'Galeries de Hautécaille. Ouest : grille, levier au fond. Est : descente au fond.');
  b.npc({ id: 'bastan', look: 'g_roche', x: 29.5, z: 5, talk: 'bastan' }).npc({ id: 'mi1', look: 'mineur:2', x: 23, z: 44, dir: 'o', trainer: 'mi1', sight: 4, move: 'ronde', ronde: [[18, 44], [18, 41]] }).npc({ id: 'mi2', look: 'mineur_h:3', x: 49, z: 44, dir: 'o', trainer: 'mi2', sight: 4, move: 'ronde', ronde: [[44, 44]] }).npc({ id: 'et5', look: 'eteigneur', x: 25, z: 21, dir: 's', trainer: 'et5', sight: 3, show: '!t_et5' }).npc({ id: 'et6', look: 'eteigneur', x: 38, z: 22, dir: 's', trainer: 'et6', sight: 3, show: '!t_et6' }).npc({ id: 'perdu', look: 'enfant_a:3', x: 8, z: 32, talk: 'perdu', show: 'q:mineur==1' });
  b.chest('mi1', 52, 38, 'marteau', 1).chest('mi2', 16, 22, 'sangle_def', 1).chest('mi3', 37, 7, 'coeur_givre', 1).chest('mih1', 17, 40, 'poussiere', 2, true);
  return b.spawn(28, 53).pli([[30, 40, 26, 18, 25]], [18, 2, 41, 20]).done();
};
/** Le fond de la mine : on descend en terrasses, on remonte de l'autre côté ; une pierre bouche la faille du haut, mais seulement depuis l'est. */
export const mines_fond = () => {
  const b = new MB('mines_fond', 'Fond de la mine', 'grotte', 52, 42, { ground: 'grotte', side: 'f_grotte', music: 'grotte', sub: 'Plus personne ne creuse ici', seed: 439, base: 4, dark: .84, indoor: true, amb: 'grotte' });
  // une seule grande spirale, de l'ouest vers le sud puis le nord-est ; la crête referme la boucle par le haut
  const haut = or(E(9, 14.6, 5.6, 4.4, .16), R(6, 11, 6, 8), ruban([[10, 15, 5], [17, 12.4, 5], [23, 8.8, 5], [31, 7.6, 5], [41, 9, 6]]), E(43, 10, 6.4, 4.6, .2), R(41, 7, 6, 7)), milieu = or(E(10, 23.4, 5.6, 3.8, .2), R(7, 18, 5, 6), R(10, 22, 7, 4), ruban([[41, 26, 5], [46, 21, 7], [44, 16, 6]]), ruban([[43, 21, 5], [36, 19.6, 6]])), bas = or(R(15, 22, 4, 5), ruban([[17, 24, 5], [21, 29, 8], [30, 34, 10], [39, 32, 7]]), R(38, 27, 6, 5), R(12, 31, 8, 2), E(8.6, 33, 5, 3.6, .1), R(24, 21, 2, 9), E(25.4, 18, 4.4, 3, .1));
  const sol = strates(b, [[bas, 1], [milieu, 3], [haut, 5]]);
  b.path([[9, 14], [9, 22], [14, 24], [18, 25], [22, 30], [31, 34], [39, 31], [41, 26], [45, 21], [44, 10]], 2, 'pierre').path([[10, 15], [17, 12.6], [23, 9], [30, 8.4], [42, 9]], 2, 'pierre');
  b.stairs(8, 18, 'n', 2).stairs(15, 23, 'o', 2).stairs(40, 28, 'n', 2).stairs(43, 14, 'n', 2);
  b.each(R(22, 4, 1, 11), i => { b.m.solid[i] = 1; b.m.height[i] = 2; b.m.ground[i] = b.void(); }); { const i = b.i(22, 9); b.m.solid[i] = 0; b.m.height[i] = 5; b.m.ground[i] = b.m.ground[b.i(23, 9)]; }
  b.enigme('trou', 'mf_t1', 22, 9, { txt: 'La pierre comble la faille. Le haut de la mine est de nouveau d’un seul tenant.' }).enigme('bloc', 'mf_b1', 26, 9, { aspect: 'pierre' }).enigme('levier', 'mi_levier', 33, 36);
  b.block('mf_o', 'rocher_fele', [[15, 31], [15, 32]]).each(and(sol, R(15, 28, 1, 8)), (i, _x, z) => { if (z < 31 || z > 32) { b.m.solid[i] = 1; b.m.height[i] = 3; b.m.ground[i] = b.void(); } }).block('mf_f', 'feu', [[24, 23], [25, 23]]);
  niche(b, 8, 10, 'haut', 'mines', 49.5, 35.4); niche(b, 43, 6, 'haut', 'mines', 48.5, 19.4);
  b.props('lampe_mine', [[12, 12], [13, 21], [20, 26], [36, 36], [43, 27], [36, 7]]).props('caisse', [[6, 22], [19, 32], [36, 29], [48, 23]]).props('tonneau', [[7, 24], [20, 33], [47, 8]]).props('engrenage', [[28, 30], [47, 18]]).gisement('', [[8, 32, 1.1], [28, 17, .9], [47, 12, 1]]);
  b.zone(1, 'mines', and(sol, not(R(5, 10, 8, 6)))).scatter([['stalagmite', 4], ['rocher', 2], ['rocher2', 4]], .09, sol, { gap: 1, sep: 1 }).scatter([['petits_champi', 3], ['sac', 1]], .05, sol, { gap: 1 });
  b.npc({ id: 'mi3', look: 'mineur_h:2', x: 25, z: 30, dir: 'o', trainer: 'mi3', sight: 4 }).chest('mf1', 6, 32, 'plume_or', 2).chest('mf2', 25, 16, 'prisme_pur', 1).chest('mf3', 19, 10, 'eclat_sagesse', 2);
  return b.spawn(8, 13).pli([]).done();
};
