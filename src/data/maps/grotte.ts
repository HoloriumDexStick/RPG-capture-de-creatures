import { MB, ruban, R, E, or, not, and } from '../../world/builder'; import { strates, niche, crevasse, devale } from './outils';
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
  b.chest('cas5', 9, 25, 'infusion', 1); b.sign(17, 29, 'Quelqu’un a gravé : « L’eau cache, la lumière montre. À l’est, l’air sent la pomme. »').block('cas_o', 'rocher_fele', [[5, 18], [6, 18]]).each(and(sol, R(3, 17, 7, 2)), (i, x) => { if (x < 5 || x > 6) { b.m.solid[i] = 1; b.m.height[i] = 2; b.m.ground[i] = b.void(); } });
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
  b.stairs(42, 35, 'n', 2).stairs(28, 23, 'e', 2).stairs(46, 17, 'n', 2); b.porte('gr_grille', 'e_gr_levier', 'grille', [[46, 14], [47, 14]]); b.each(and(sol, R(44, 13, 6, 2)), (i, x) => { if (x < 46 || x > 47) { b.m.solid[i] = 1; b.m.height[i] = 7; b.m.ground[i] = b.void(); } }); b.enigme('levier', 'gr_levier', 49, 11);
  niche(b, 36, 17, 'haut', 'grotte_haut', 9.5, 30.4); niche(b, 54, 6, 'haut', 'grotte_haut', 41.5, 7.4); niche(b, 8, 37, 'bas', 'grotte_bas', 9.5, 17.4); niche(b, 8, 9, 'bas', 'grotte_bas', 43.5, 7.4);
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
  // un seul lacet qui monte en travers : vers l'est, puis vers l'ouest, puis vers l'est
  const bas = or(ruban([[9, 33, 7], [17, 37, 6], [27, 35, 7], [36, 30, 7]]), R(7, 30, 5, 5), R(34, 26, 6, 5), R(37, 31, 8, 2), E(47, 32, 4.4, 3.2, .1)), milieu = or(ruban([[37, 24, 6], [42, 18.6, 9], [33, 17, 7], [24, 21, 8], [15, 26, 6], [9, 22, 7]]), R(34, 22, 6, 4), R(6, 17, 6, 6)), haut = or(ruban([[9, 13, 7], [15, 8.6, 6], [24, 7.6, 5], [32, 9, 5], [41, 10, 8]]), R(6, 12, 6, 5), R(39, 7, 6, 5));
  const sol = strates(b, [[bas, 1], [milieu, 3], [haut, 5]]);
  b.path([[9, 32], [17, 37], [27, 35], [36, 30], [36, 24], [41, 19], [33, 17], [24, 21], [15, 26], [9, 22], [8, 14], [15, 9], [24, 8], [32, 9], [41, 10]], 2, 'pierre');
  b.stairs(35, 26, 'n', 2).stairs(7, 17, 'n', 2);
  // une faille coupe la galerie du haut : la pierre ronde la comble
  b.each(R(29, 4, 1, 10), i => { b.m.solid[i] = 1; b.m.height[i] = 1; b.m.ground[i] = b.void(); }); { const i = b.i(29, 8); b.m.solid[i] = 0; b.m.height[i] = 5; b.m.ground[i] = b.m.ground[b.i(28, 8)]; }
  b.enigme('trou', 'gh_t1', 29, 8, { txt: 'La pierre se coince dans la faille. On peut passer.' }).enigme('bloc', 'gh_b1', 25, 8, { aspect: 'pierre' });
  crevasse(b, 23, 21, 'grotte_bas', 33.5, 29.5); crevasse(b, 33, 16, 'grotte_bas', 26.5, 12.5);
  b.block('gh_o', 'rocher_fele', [[42, 31], [42, 32]]).each(and(sol, R(42, 27, 1, 9)), (i, _x, z) => { if (z < 31 || z > 32) { b.m.solid[i] = 1; b.m.height[i] = 3; b.m.ground[i] = b.void(); } });
  niche(b, 9, 29, 'bas', 'grotte', 36.5, 18.4); niche(b, 41, 6, 'bas', 'grotte', 54.5, 7.4);
  eclats(b, [[13, 37, 1], [23, 37, .9], [49, 31, 1.2], [46, 20, 1.1], [7, 11, 1.2], [44, 12, .9], [6, 21, 1]]).props('cristaux_r', [[18, 24], [29, 19]]).props('lampe_mine', [[32, 34], [40, 23], [20, 6]]);
  b.zone(1, 'grotte', and(sol, or(ruban([[13, 36, 6], [29, 34, 7]]), E(41, 19, 6, 5), E(13, 25, 8, 4), E(11, 11, 6, 4), E(39, 11, 7, 4)))).scatter([['stalagmite', 5], ['rocher2', 3]], .09, sol, { gap: 1, sep: 1 }).scatter([['petits_champi', 4], ['champi_bleu', 1]], .06, sol, { gap: 1 });
  b.sign(39, 25, 'Craie blanche sur la roche :\n« Deux trous, deux chutes. La plus petite des deux surprises est à l’est. »').npc({ id: 'gr3', look: 'mineur', x: 28, z: 18, dir: 's', trainer: 'gr3', sight: 3 });
  b.chest('gh1', 45, 17, 'nectar', 2).chest('gh2', 11, 15, 'eveil', 1).chest('gh3', 48, 33, 'astrale', 1);
  return b.spawn(9, 32).pli([]).done();
};
export const grotte_bas = () => {
  const b = new MB('grotte_bas', 'Profondeurs des Échos', 'grotte', 52, 42, { ground: 'grotte', side: 'f_grotte', music: 'grotte', sub: 'Tout ce qui tombe finit ici', seed: 313, base: 4, dark: .78, indoor: true, amb: 'grotte' });
  // un croissant autour d'un lac : l'ouest descend, le sud tourne, l'est remonte
  const lac = or(ruban([[17, 26, 6], [23, 29, 8], [29, 26, 6]]), R(16, 22, 3, 4)), abri = E(15.6, 20.6, 3.2, 2.4, .08), bas = or(R(8, 24, 5, 5), ruban([[10, 28, 6], [15, 34, 7], [25, 36, 7], [34, 32, 9], [38, 25, 8], [32, 20, 7], [27, 19, 6]]), E(23, 27.6, 9.4, 6, .16), R(24, 14, 8, 6), R(39, 23, 5, 4), abri, R(16, 22, 3, 3)), ouest = or(E(9, 20.4, 4.6, 4.2, .12), R(7, 17, 6, 7)), corniche = or(E(27, 12, 6, 3.6, .14), R(25, 11, 5, 4)), est = or(ruban([[42, 20, 6], [45, 15, 6], [43, 10, 8]]), R(40, 19, 4, 4), R(41, 7, 6, 5));
  const sol = strates(b, [[bas, 1], [ouest, 3], [corniche, 3], [est, 3]]);
  b.lake(and(lac, bas), 'galets', 'pierre').path([[9, 19], [10, 28], [15, 34], [25, 36], [34, 32], [39, 25], [41, 21], [45, 15], [43, 9]], 2, 'pierre').path([[38, 25], [32, 20], [27, 19]], 2, 'pierre').path([[27, 11], [27, 14]], 2, 'pierre');
  b.stairs(9, 24, 'n', 2).stairs(40, 23, 'n', 2); devale(b, 26, 12);
  b.block('gb_o', 'rocher_fele', [[43, 17], [44, 17]]).each(and(sol, R(37, 17, 14, 1)), (i, x) => { if (x < 43 || x > 44) { b.m.solid[i] = 1; b.m.height[i] = 4; b.m.ground[i] = b.void(); } });
  niche(b, 9, 16, 'haut', 'grotte', 8.5, 38.4); niche(b, 43, 6, 'haut', 'grotte', 8.5, 10.4);
  eclats(b, [[6, 21, 1.2], [19, 37, 1], [36, 21, 1.3], [38, 32, 1.1], [30, 35, .9], [47, 13, 1.2], [14, 19, 1], [31, 12, .8]]).props('cristaux_r', [[33, 17], [41, 26], [12, 35]]).props('champi_bleu', [[32, 30], [35, 27], [22, 37], [46, 10]]);
  b.zone(1, 'profondeurs', and(sol, not(or(lac, abri, ouest, corniche)))).zone(2, 'mare', and(lac, bas)).scatter([['stalagmite', 6], ['rocher2', 3]], .1, sol, { gap: 1, sep: 1 }).scatter([['petits_champi', 3], ['champi_bleu', 2]], .08, sol, { gap: 1 });
  b.npc({ id: 'gr4', look: 'archiviste', x: 29, z: 34, dir: 's', trainer: 'gr4', sight: 3 }).chest('gb1', 24, 11, 'coeur_givre', 1).chest('gb2', 15, 19, 'prisme_pur', 1).chest('gb3', 38, 29, 'gourde', 1).chest('gb4', 46, 9, 'argent', 3);
  return b.spawn(9, 19).pli([]).done();
};
