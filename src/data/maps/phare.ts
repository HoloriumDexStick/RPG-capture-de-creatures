import { noise2 } from '../../core/rng'; import { MB, R, E, or, not, and, room } from '../../world/builder'; import { P, souple, etage, boiser, bord, pied, clairiere, combler, devale, alcove, escalier } from './outils';
/**
 * Île du Phare vieux : on y débarque en barque. Trois étages de roche, et au sommet une tour éteinte.
 *  - dehors : un œil de verre, un miroir, et la serrure de lumière de la tour ;
 *  - au pied de la tour : deux miroirs, et une caisse oubliée dans le rayon ;
 *  - dans la lanterne : cinq miroirs, dont un qui égare, et la grande lentille à réveiller.
 */
export const ile_phare = () => {
  const b = new MB('ile_phare', 'Île du Phare vieux', 'lagune', 58, 54, { ground: 'herbe', side: 'f_gres', music: 'lagune', sub: 'Il manque une étoile, au ras de l’eau', seed: 681, amb: 'mer' });
  const ile = E(29, 27, 24, 21.5, .06), terre = and(ile, R(3, 3, 52, 47)), h3 = etage(29, 21, 17, 12), h5 = etage(30, 14, 9, 5.4), mer = not(terre), crique = E(12, 40, 5, 3.4, .1); b.paint(and(terre, not(E(29, 25, 19, 16, .1))), 'sable'); b.level(h3, 3).level(h5, 5); b.lake(or(mer, crique), 'sable');
  const va = (p: P[], w = 2) => b.path(souple(p), w);
  va([[30, 45], [28, 41], [31, 36], [29, 33]], 3); va([[28, 41], [20, 40], [14, 34], [9, 28], [10, 20], [13, 15]]); va([[31, 36], [40, 38], [47, 32], [49, 24], [46, 17], [44, 14]]); va([[29, 30], [22, 28], [16, 24], [18, 19], [21, 18]]); va([[29, 30], [36, 28], [42, 23], [40, 19]]); va([[22, 28], [29, 24], [36, 28]]); va([[30, 21], [30, 17.6]]); va([[29, 24], [30, 21]]); va([[29, 16.6], [25, 16], [23, 14]]); va([[31, 16.6], [36, 15]]); va([[14, 34], [16, 32], [18, 31]]);
  b.stairs(29, 32, 'n', 2).stairs(30, 20, 'n', 2).stairs(12, 24, 'e', 2).stairs(46, 22, 'o', 2);
  clairiere(b, or(R(22, 14, 16, 4), E(30, 12.6, 3.4, 2.6), R(17, 25, 20, 3), E(45, 39.6, 2.6, 2), E(14, 14.6, 2.6, 2)));
  b.prop('phare_vieux', 30, 12.6, { show: '!q:phare>=4' }).prop('phare_vieux_on', 30, 12.6, { show: 'q:phare>=4' }); b.warp(29.6, 14.3, .8, .7, 'phare_bas', 7.5, 11.4, 'n', { sound: 'porte', cond: 'e_ph_c1', msg: 'Pas de poignée. À la place, une petite fleur de verre, éteinte. La serrure attend une lumière.' });
  // l'œil de verre, le miroir, la serrure
  b.enigme('rayon', 'ph_r1', 18, 26, { dir: 'e' }).enigme('miroir', 'ph_m1', 26, 26, { pli: 1 }).enigme('cible', 'ph_c1', 26, 22, { txt: 'La fleur de verre s’ouvre. Là-haut, au pied de la tour, un verrou claque.' });
  b.zone(1, 'ile_phare', and(or(E(20, 37, 4, 1.6, .2), E(8, 25, 2, 4, .2), E(40, 35, 4, 2, .2), E(50, 27, 2, 4, .2), E(35, 24, 3, 1.6, .2), E(18, 21.6, 1.8, 2, .2), E(38, 13, 1.6, 2, .1)), terre, not(crique)), ['herbe', 'herbe_seche']).zone(2, 'plage', or(mer, crique));
  boiser(b, [['pin', 4], ['ajonc', 5], ['rocher2', 1]], (x, z) => !terre(x, z) || crique(x, z) || bord(or(mer, crique))(x, z), { nord: 2, cote: 1, sud: 1 }); b.each((x, z) => mer(x, z) && !(x > 30 && z > 22 && z < 32) && Math.min(x, z, 57 - x, 53 - z) < 1.4 + noise2(x * .3, z * .3, 5) * 1.4, i => { b.m.solid[i] = 1; }).warp(57.2, 22, .8, 10, 'passe', 2.4, 51.5, 'e', { cond: 'q:phare>=4', msg: 'Le large. Sans le feu du phare pour se repérer, on tourne en rond et l’on revient ici.' }).recifs(3).props('flotteurs', [[55, 21], [55, 33]]);
  b.prop('barque', 33, 47.9, { s: 1.05 }).prop('ancre', 26, 44).prop('conque', 45, 40).props('cairn', [[13, 13.2], [37.4, 15], [22.6, 14.4]]).props('torche', [[27.6, 16.4], [32.6, 16.4], [27, 39]]).props('borne', [[33, 34], [16, 27], [43, 26]]).props('flotteurs', [[24, 49], [38, 48]]).deco([['casier', 33.6, 43], ['filet', 25, 42.4], ['tente', 41, 41], ['brasero', 38.8, 42.8], ['malles', 42.8, 42], ['banc', 35, 17]]);
  b.scatter([['rocher2', 3], ['ajonc', 5], ['rocher', 1]], .36, pied(b), { edge: true }).scatter([['coquillage', 1]], .12, undefined, { on: ['sable'], gap: 1 }).scatter([['fleurs', 5], ['fleurs_b', 3], ['herbe_seche', 4]], .2, undefined, { on: ['herbe'] }).scatter([['ajonc', 4], ['pin', 2]], .05, undefined, { gap: 1, on: ['herbe'] }).scatter([['rocher2', 1]], .08, bord(mer), { edge: true, gap: 1 });
  b.sign(33, 40, 'ÎLE DU PHARE VIEUX\nPremier feu de la côte. Dernier à s’éteindre.\n(Quelqu’un a rayé « dernier ».)').sign(23, 30, 'La tour n’a pas de clé. Elle a un œil, un miroir et une fleur.');
  b.npc({ id: 'passeuse_ile', look: 'marchande:5', x: 31, z: 44, dir: 'n', talk: 'passeuse_retour' }).npc({ id: 'ph1', look: 'pecheur:3', x: 19, z: 38, dir: 'e', trainer: 'ph1', sight: 3 }).npc({ id: 'ph2', look: 'garde:3', x: 48, z: 27, dir: 's', trainer: 'ph2', sight: 3 });
  b.chest('ph1', 14, 14, 'eclat_sagesse', 3).chest('ph2', 45, 39, 'argent', 6).chest('ph3', 37, 14, 'or', 2).chest('phh1', 23, 13, 'perle', 2, true).chest('phh2', 9, 31, 'nectar', 2, true);
  devale(b, 21, 28);
  combler(b, 30, 43, [['ajonc', 4], ['pin', 2]]);
  return b.spawn(30, 43).done();
};
const mur = (b: MB, id: string, x: number, y = 1.5) => b.prop(id, x, 3.04, { y: 1 + y, r: 0 });
export const phare_bas = () => {
  const b = room('phare_bas', 'La tour du phare', 14, 9, { exit: ['ile_phare', 30, 15.9], ex: 7, wall: 'f_mur', floor: 'ruine', music: 'ruines', sub: 'Une odeur de mèche froide', dark: .3, amb: 'mer' });
  b.enigme('rayon', 'ph_r2', 2, 9, { dir: 'e' }).enigme('bloc', 'ph_b1', 4, 9, { aspect: 'chariot' }).enigme('miroir', 'ph_m2', 9, 9, { pli: 1 }).enigme('miroir', 'ph_m3', 9, 6, { pli: 1 }).enigme('cible', 'ph_c2', 13, 6, { txt: 'La fleur s’illumine. Une grille remonte, au fond de la tour.' });
  alcove(b, 5, 'ph_p1', 'e_ph_c2', 'grille'); escalier(b, 5, 'haut', 'phare_haut', 2.5, 5.4); alcove(b, 11, 'ph_p2', 'e_ph_c2', 'grille').chest('pht1', 11, 3, 'veilleuse_poche', 1);
  b.prop('tonneau', 1.7, 4).prop('tonneau', 2.8, 3.8).prop('caisse', 1.7, 6.4).prop('engrenage', 13.6, 10.6).prop('torche', 7.4, 3.6).prop('torche', 13.8, 3.7).prop('ancre', 13.4, 8.4).prop('filet', 3, 11.4, { s: .8 }); mur(b, 'fenetre', 8.4, 1.4);
  return b.done();
};
export const phare_haut = () => {
  const b = room('phare_haut', 'La lanterne du phare', 16, 10, { exit: ['ile_phare', 30, 15.9], ex: 8, wall: 'f_mur', floor: 'plancher', music: 'ruines', sub: 'Toute la côte tient dans la vitre', dark: .34, amb: 'vent' }); const i = b.i(8, 13); b.m.warps.length = 0; b.m.solid[i] = 1; b.m.ground[i] = b.m.void!; b.m.height[i] = 0; escalier(b, 2, 'bas', 'phare_bas', 5.5, 5.4);
  b.enigme('rayon', 'ph_r3', 15, 11, { dir: 'o' }).enigme('miroir', 'ph_m4', 11, 11, { pli: 0 }).enigme('miroir', 'ph_m5', 11, 8, { pli: 0 }).enigme('miroir', 'ph_m6', 14, 8, { pli: 0 }).enigme('miroir', 'ph_m7', 5, 8, { pli: 0 }).enigme('miroir', 'ph_m8', 5, 6, { pli: 1 }).enigme('bloc', 'ph_b2', 8, 8, { aspect: 'chariot' }).enigme('cible', 'ph_c3', 8, 6, { txt: 'Le rayon entre dans la lentille, et la lentille s’en souvient.' });
  b.prop('lentille', 8.5, 4.4, { show: '!e_ph_c3' }).prop('lentille_on', 8.5, 4.4, { show: 'e_ph_c3' }).prop('engrenage', 12.4, 4).prop('caisse', 15.6, 4).prop('tonneau', 15.6, 5.2).prop('telescope', 1.9, 9.4).prop('chandelier', 1.7, 11.6); mur(b, 'fenetre', 5.4, 1.4); mur(b, 'fenetre', 11.4, 1.4); mur(b, 'fenetre', 14.4, 1.4);
  b.trigger(6.4, 6.9, 4.4, 2.2, 'rallume', { cond: 'e_ph_c3 & q:phare<4' });
  return b.npc({ id: 'et11', look: 'eteigneur', x: 8, z: 10, dir: 'o', trainer: 'et11', talk: 'eteigneuse_phare', sight: 6, show: '!t_et11' }).chest('pht2', 14, 4, 'breloque_lueur', 1).spawn(2, 6).done();
};
