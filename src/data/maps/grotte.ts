import { MB, R, E, or, not, and } from '../../world/builder'; import { strates, niche, crevasse, devale } from './outils';
type Cr = [number, number, number][]; const eclats = (b: MB, L: Cr) => { for (const [x, z, s] of L) b.prop('cristaux', x + .5, z + .5, { s }); return b; };
/** Grotte de la Cascade : une petite grotte cachée derrière la chute de la Plaine ; une corniche fait le tour du lac, et le recoin de l'ouest attend le Poing de roche. */
export const cascade = () => {
  const b = new MB('cascade', 'Grotte de la Cascade', 'grotte', 34, 36, { ground: 'grotte', side: 'f_grotte', music: 'grotte', sub: 'Derrière l’eau, une autre lumière', seed: 219, base: 4, dark: .5, indoor: true, amb: 'grotte' });
  const lac = or(E(15, 16.5, 5, 3.6, .2), R(14, 10, 3, 5)), haut = or(E(26, 9, 5.4, 4.6, .2), R(20, 6, 5, 6), R(23, 11, 7, 4)), corniche = R(9, 5, 11, 5), ouest = or(E(6, 11, 4.4, 3.6, .15), R(4, 6, 5, 9));
  const sol = strates(b, [[or(R(12, 27, 7, 9), E(15, 25, 8, 4.6, .2), E(15, 18, 10, 7.6, .2), R(20, 15, 10, 7), R(25, 19, 5, 17), R(4, 14, 5, 7)), 1], [haut, 3], [ouest, 3], [corniche, 5]]);
  b.lake(and(lac, (x, z) => z > 9), 'galets', 'pierre').each(R(14, 5, 3, 5), i => { b.m.water[i] = 1; b.m.path[i] = 0; }).bridge(14, 6, 3, 2);
  b.path([[15, 34], [15, 26], [8, 22], [6, 18]], 2, 'pierre').path([[15, 26], [22, 21], [27, 21], [27, 34]], 2, 'pierre').path([[6, 12], [9, 7], [22, 7], [26, 9]], 2, 'pierre');
  b.stairs(5, 15, 'n', 2).stairs(8, 7, 'e', 2).stairs(20, 7, 'o', 2); devale(b, 26, 11);
  eclats(b, [[11, 25, 1], [20, 25, 1.2], [6, 20, .9], [21, 16, .8], [30, 8, 1.3], [12, 23, 1.1], [18, 6, .8]]).props('torche', [[12, 30], [25, 30], [10, 5]]);
  b.zone(1, 'cascade', and(sol, not(or(lac, R(12, 30, 7, 6), R(25, 28, 5, 8), R(13, 4, 5, 7))))).scatter([['stalagmite', 4], ['rocher2', 2]], .08, sol, { gap: 1, sep: 1 }).scatter([['petits_champi', 4], ['champi_bleu', 1]], .08, sol, { gap: 1 });
  b.warp(12, 35.2, 7, .8, 'plaine', 79.6, 20.2, 's').warp(25, 35.2, 5, .8, 'verger', 21.5, 8.2, 's');
  b.chest('cas5', 9, 25, 'infusion', 1); b.sign(17, 29, 'Quelqu’un a gravé : « L’eau cache, la lumière montre. À l’est, l’air sent la pomme. »').block('cas_o', 'rocher_fele', [[5, 18], [6, 18]]).each(R(3, 17, 7, 2), (i, x) => { if (x < 5 || x > 6) { b.m.solid[i] = 1; b.m.height[i] = 2; b.m.ground[i] = b.void(); } });
  b.chest('cas1', 4, 11, 'ruban', 1).chest('cas2', 30, 10, 'perle', 1, true).chest('cas3', 28, 7, 'plume_or', 1).chest('cas4', 18, 9, 'eclat_sagesse', 3);
  return b.spawn(15, 33).pli([[17, 16, 24, 22, 35]]).done();
};
/**
 * Grotte des Échos : trois étages reliés par des échelles.
 *  - le sol : la galerie du sud monte en terrasse, mais la grille du nord est baissée ;
 *  - les hautes galeries : une pierre à pousser dans une faille, puis on redescend de l'autre côté de la grille ;
 *  - les profondeurs : on y tombe par les crevasses ; une seule tombe sur la corniche au trésor.
 * Le levier du nord lève la grille : la première traversée est longue, les suivantes sont courtes.
 */
export const grotte = () => {
  const b = new MB('grotte', 'Grotte des Échos', 'grotte', 64, 60, { ground: 'grotte', side: 'f_grotte', music: 'grotte', sub: 'Ici, les pas reviennent toujours', seed: 307, base: 4, dark: .72, indoor: true, amb: 'grotte' });
  const lac = E(18, 26, 9, 5.4, .25), bas = or(R(29, 48, 7, 12), E(32, 45, 10, 6, .25), R(18, 41, 12, 5), E(15, 40, 9, 5.4, .2), R(6, 38, 6, 4), R(13, 30, 5, 10), E(18, 27, 13, 8, .2), E(49, 43, 9, 5.4, .25), R(40, 41, 6, 6), R(40, 35, 6, 8));
  const milieu = or(E(43, 24, 9, 7, .2), R(28, 21, 9, 6), R(40, 28, 6, 7), R(34, 18, 6, 4), R(45, 17, 4, 4)), haut = or(E(47, 10, 9, 5.6, .2), R(44, 0, 6, 9), E(29, 8, 8, 4.6, .2), R(35, 7, 8, 4), R(51, 7, 6, 4), R(45, 13, 4, 4)), secret = or(E(8, 13, 5, 3.4, .1), R(6, 10, 5, 4));
  const sol = strates(b, [[bas, 1], [milieu, 3], [secret, 3], [haut, 5]]);
  b.lake(and(lac, bas), 'galets', 'pierre'); b.each(E(14.5, 24, 2.2, 1.7, 0), i => { b.m.water[i] = 0; b.m.path[i] = 2; });
  b.path([[32, 58], [32, 46], [20, 43], [15, 40], [15, 33]], 2, 'pierre').path([[20, 43], [9, 40]], 2, 'pierre').path([[32, 46], [43, 44], [43, 34], [43, 24], [37, 20]], 2, 'pierre').path([[43, 24], [30, 23]], 2, 'pierre').path([[47, 14], [47, 1]], 2, 'pierre').path([[47, 10], [54, 9]], 2, 'pierre').path([[47, 9], [38, 9], [28, 8]], 2, 'pierre');
  b.stairs(42, 35, 'n', 2).stairs(28, 23, 'e', 2).stairs(46, 17, 'n', 2); b.porte('gr_grille', 'e_gr_levier', 'grille', [[46, 14], [47, 14]]); b.each(R(44, 13, 6, 2), (i, x) => { if (x < 46 || x > 47) { b.m.solid[i] = 1; b.m.height[i] = 7; b.m.ground[i] = b.void(); } }); b.enigme('levier', 'gr_levier', 49, 11);
  niche(b, 36, 17, 'haut', 'grotte_haut', 9.5, 33.4); niche(b, 54, 6, 'haut', 'grotte_haut', 40.5, 7.4); niche(b, 8, 37, 'bas', 'grotte_bas', 9.5, 9.4); niche(b, 8, 9, 'bas', 'grotte_bas', 43.5, 8.4);
  b.props('torche', [[30, 53], [44, 40], [49, 4]]).props('lampe_mine', [[35, 44], [45, 30], [45, 4]]);
  eclats(b, [[22, 39, 1], [10, 43, 1.2], [54, 45, 1.3], [54, 40, .9], [50, 21, 1], [49, 27, 1.1], [27, 33, .8], [7, 28, 1.3], [24, 7, 1.2], [5, 12, 1.1], [52, 12, 1]]).props('cristaux_r', [[30, 5], [51, 46]]);
  b.zone(1, 'grotte', and(sol, or(E(15, 40, 8, 5), E(49, 43, 9, 5), E(43, 24, 8, 6), E(29, 8, 7, 4), E(18, 27, 13, 8), E(32, 44, 9, 5)))).zone(2, 'mare', and(lac, bas));
  b.scatter([['stalagmite', 5], ['rocher', 1], ['rocher2', 3]], .1, sol, { gap: 1, sep: 1 }).scatter([['petits_champi', 4], ['champi_bleu', 1]], .06, sol, { gap: 1 });
  b.beacon('grotte', 32, 45).sign(34, 50, 'Grotte des Échos. Sud : Sylvombre. Nord : Crêtes d’Ardoise.\nGrille baissée : passer par les hautes galeries.');
  b.warp(29, 57.2, 7, .8, 'foret', 64.5, 2.2, 's').warp(44, 0, 6, .8, 'cretes', 24, 71.2, 'n');
  b.npc({ id: 'gr1', look: 'mineur_h', x: 44, z: 39, dir: 'o', trainer: 'gr1', sight: 4 }).npc({ id: 'gr2', look: 'enfant_a:2', x: 18, z: 41, dir: 'e', trainer: 'gr2', sight: 5 }).npc({ id: 'et4', look: 'eteigneur', x: 46, z: 7, dir: 's', trainer: 'et4', sight: 4 }).npc({ id: 'echo', look: 'ancien:2', x: 33, z: 25, dir: 'e', talk: 'echo' });
  b.chest('gr1', 14, 23, 'eclat_sagesse', 3).chest('gr2', 55, 42, 'abysse', 3).chest('gr3', 24, 9, 'montre', 1).chest('gr4', 11, 43, 'infusion', 2).chest('grh1', 10, 14, 'poussiere', 2, true).chest('gr5', 6, 14, 'plume_eleve', 1);
  return b.spawn(32, 55).pli([[32, 28, 34, 32, 50]], [8, 19, 20, 29]).done();
};
export const grotte_haut = () => {
  const b = new MB('grotte_haut', 'Hautes galeries', 'grotte', 54, 42, { ground: 'grotte', side: 'f_grotte', music: 'grotte', sub: 'Le vent passe entre les pierres', seed: 311, base: 4, dark: .6, indoor: true, amb: 'grotte' });
  const bas = or(E(11, 35, 8, 4.4, .2), R(7, 33, 6, 4), R(15, 33, 17, 5), E(39, 34, 9, 5, .2), R(36, 26, 6, 6)), milieu = or(E(40, 21, 8, 5, .2), R(28, 19, 8, 5), E(22, 20, 9, 5.4, .2), R(4, 18, 11, 5), E(6, 21, 4, 4, .1), R(36, 22, 6, 4), R(14, 13, 5, 6)), haut = or(E(15, 8, 8, 4.6, .2), R(20, 6, 14, 5), E(39, 9, 8, 4.4, .2), R(38, 6, 6, 4), R(14, 9, 5, 4));
  const sol = strates(b, [[bas, 1], [milieu, 3], [haut, 5]]); b.each(R(26, 13, 8, 4), i => { if (b.m.solid[i]) b.m.height[i] = Math.max(6, b.m.height[i]); });
  b.path([[9, 34], [12, 36], [30, 35], [39, 34], [39, 22], [23, 21], [16, 18]], 2, 'pierre').path([[17, 10], [17, 8], [36, 8], [41, 8]], 2, 'pierre').path([[16, 20], [6, 20]], 2, 'pierre');
  b.stairs(38, 27, 'n', 2).stairs(16, 15, 'n', 2);
  // une faille coupe la galerie du haut : la pierre ronde la comble
  b.each(R(29, 5, 1, 6), i => { b.m.solid[i] = 1; b.m.height[i] = 1; b.m.ground[i] = b.void(); }); { const i = b.i(29, 8); b.m.solid[i] = 0; b.m.height[i] = 5; b.m.ground[i] = b.m.ground[b.i(28, 8)]; }
  b.enigme('trou', 'gh_t1', 29, 8, { txt: 'La pierre se coince dans la faille. On peut passer.' }).enigme('bloc', 'gh_b1', 25, 8, { aspect: 'pierre' });
  crevasse(b, 21, 21, 'grotte_bas', 33.5, 29.5); crevasse(b, 26, 17, 'grotte_bas', 26.5, 12.5);
  b.block('gh_o', 'rocher_fele', [[12, 19], [12, 20]]).each(R(12, 17, 1, 8), (i, _x, z) => { if (z < 19 || z > 20) { b.m.solid[i] = 1; b.m.height[i] = 5; b.m.ground[i] = b.void(); } });
  niche(b, 9, 32, 'bas', 'grotte', 36.5, 18.4); niche(b, 40, 6, 'bas', 'grotte', 54.5, 7.4);
  eclats(b, [[5, 36, 1], [22, 35, .9], [46, 34, 1.2], [45, 20, 1.1], [9, 8, 1.2], [44, 11, .9], [4, 23, 1]]).props('cristaux_r', [[18, 23], [30, 22]]).props('lampe_mine', [[33, 34], [36, 20], [22, 7]]);
  b.zone(1, 'grotte', and(sol, or(E(11, 36, 7, 4), E(39, 35, 9, 4), E(40, 21, 8, 4), E(15, 8, 8, 4), E(39, 10, 8, 3)))).scatter([['stalagmite', 5], ['rocher2', 3]], .09, sol, { gap: 1, sep: 1 }).scatter([['petits_champi', 4], ['champi_bleu', 1]], .06, sol, { gap: 1 });
  b.sign(24, 24, 'Craie blanche sur la roche :\n« Deux trous, deux chutes. La plus petite des deux surprises est au nord-est. »').npc({ id: 'gr3', look: 'mineur', x: 32, z: 20, dir: 's', trainer: 'gr3', sight: 3 });
  b.chest('gh1', 46, 36, 'nectar', 2).chest('gh2', 9, 9, 'eveil', 1).chest('gh3', 5, 20, 'astrale', 1);
  return b.spawn(9, 34).pli([[20, 22, 24, 24, 50], [38, 20, 18, 20, -40]]).done();
};
export const grotte_bas = () => {
  const b = new MB('grotte_bas', 'Profondeurs des Échos', 'grotte', 52, 42, { ground: 'grotte', side: 'f_grotte', music: 'grotte', sub: 'Tout ce qui tombe finit ici', seed: 313, base: 4, dark: .78, indoor: true, amb: 'grotte' });
  const lac = or(E(16, 30, 8, 4.6, .2), R(7, 30, 4, 4)), bas = or(E(20, 26, 13, 8.6, .2), E(33, 29, 9, 6, .2), R(38, 22, 6, 8), R(22, 14, 11, 7), R(9, 18, 5, 6), R(6, 29, 6, 8), E(8, 36, 5, 3, .1)), ouest = or(E(9, 13, 6, 4, .2), R(7, 9, 6, 4), R(9, 14, 5, 4)), corniche = E(27, 12, 5, 3.4, .1), est = or(E(43, 13, 5.4, 6, .15), R(41, 8, 6, 5), R(38, 17, 6, 5));
  const sol = strates(b, [[bas, 1], [ouest, 3], [corniche, 3], [est, 3]]);
  b.lake(and(lac, bas, not(R(17, 25, 1, 1))), 'galets', 'pierre').path([[9, 10], [11, 14], [11, 21], [20, 24], [33, 29], [40, 25], [40, 12], [43, 9]], 2, 'pierre').path([[27, 11], [27, 14]], 2, 'pierre');
  b.stairs(11, 18, 'n', 2).stairs(39, 22, 'n', 2); devale(b, 26, 12);
  b.block('gb_o', 'rocher_fele', [[40, 17], [41, 17]]).each(R(37, 17, 9, 1), (i, x) => { if (x < 40 || x > 41) { b.m.solid[i] = 1; b.m.height[i] = 4; b.m.ground[i] = b.void(); } });
  niche(b, 9, 8, 'haut', 'grotte', 8.5, 38.4); niche(b, 43, 7, 'haut', 'grotte', 8.5, 10.4);
  eclats(b, [[5, 13, 1.2], [15, 22, 1], [28, 23, 1.3], [40, 32, 1.1], [30, 33, .9], [47, 15, 1.2], [6, 38, 1], [30, 12, .8]]).props('cristaux_r', [[23, 21], [37, 26], [11, 37]]).props('champi_bleu', [[25, 32], [19, 22], [35, 33], [45, 11]]);
  b.zone(1, 'profondeurs', and(sol, not(or(lac, ouest, corniche)))).zone(2, 'mare', and(lac, bas)).scatter([['stalagmite', 6], ['rocher2', 3]], .1, sol, { gap: 1, sep: 1 }).scatter([['petits_champi', 3], ['champi_bleu', 2]], .08, sol, { gap: 1 });
  b.npc({ id: 'gr4', look: 'archiviste', x: 25, z: 26, dir: 's', trainer: 'gr4', sight: 3 }).chest('gb1', 27, 10, 'coeur_givre', 1).chest('gb2', 8, 36, 'prisme_pur', 1).chest('gb3', 39, 30, 'gourde', 1).chest('gb4', 46, 12, 'argent', 3);
  return b.spawn(9, 11).pli([[26, 20, 28, 22, -45]], [1, 27, 15, 41]).done();
};
