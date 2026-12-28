import { MB, R, E, or, not, and, ruban, Shape } from '../../world/builder'; import { P, souple, etage, barre, sylve, bord, pied, clairiere, combler, devale } from './outils';
/**
 * Route des Ajoncs, entre Saulnoy et Belle-Anse : une lande haute, et des chemins creux que le passage a creusés dedans.
 *  - en bas, les chemins creux : à l'abri du vent, deux fourches, un cul-de-sac et son coffre ;
 *  - en haut, la lande : on y voit tout, le moulin, la mer, et les chemins que l'on n'a pas pris ;
 *  - le chemin creux du nord s'est éboulé : pour passer, il faut prendre par le sud, ou grimper ;
 *  - on passe de l'un à l'autre par quatre escaliers, et on redescend d'un bond.
 */
export const ajoncs = () => {
  const b = new MB('ajoncs', 'Route des Ajoncs', 'plaine', 72, 54, { ground: 'herbe', side: 'f_terre', music: 'plaine', sub: 'Le vent connaît le chemin', seed: 651, amb: 'vent' });
  const creux = or(ruban([[-1, 6, 7], [9, 7.4, 7], [18, 11, 6.4], [21, 20, 6.4], [17, 28, 6.4], [21, 36, 6.4], [31, 39.4, 6.4], [40, 35, 6.4], [43, 27, 6.4], [51, 21, 6.4], [59, 25, 6.4], [61, 34, 7], [73, 38, 8]] as [number, number, number][]), ruban([[18, 11, 6], [30, 9.4, 6], [41, 12, 6], [48, 20, 6]] as [number, number, number][]), ruban([[31, 39, 6], [38, 45.4, 6], [50, 45, 6], [59, 41, 6], [62, 36, 6]] as [number, number, number][]), ruban([[17, 28, 5], [8, 29, 5], [6, 36, 6]] as [number, number, number][]));
  const lande: Shape = (x, z) => !creux(x, z), h1 = etage(31, 24, 7.6, 6.4), h2 = etage(58, 10, 7, 4.6); b.level(lande, 3).level(h1, 5).level(h2, 5);
  const va = (p: P[], w = 2) => b.path(souple(p), w);
  // les chemins creux
  va([[0, 6.6], [9, 8], [18, 11.6], [21, 20], [17, 28.6], [21, 36], [31, 39.6], [40, 35], [43, 27.6], [51, 21.4], [59, 25.6], [61, 34], [71, 38]], 3); va([[18, 11.6], [30, 10], [41, 12.6], [48, 20.4]]); va([[31, 39.6], [38, 46], [50, 45.4], [59, 41.4], [63, 36]]); va([[17, 28.6], [8, 29.4], [6, 37]]);
  // la lande : ses sentiers, au vent
  va([[26, 14], [27, 17.4], [35, 17], [41, 18], [39, 24], [37, 31], [28, 33.4], [26, 27], [25.6, 18]]); va([[33, 17], [33, 15]]); va([[31, 30], [31, 33]]); va([[31, 26], [31, 22]]); 
  va([[47, 13], [52, 15], [60, 16.4], [66, 18], [66.6, 27]]); va([[58, 16], [58, 13]]); va([[58, 11], [55, 9.6]]); va([[47, 28], [52, 28.6], [54, 34], [50, 39]]); va([[52, 28.6], [51, 26]]); va([[50, 39], [45.6, 40.4]]); va([[10, 13], [11, 20], [9, 24]]); va([[12, 12], [9, 15]]); va([[14, 35], [13, 42], [20, 46], [28, 47]]); va([[17, 43], [21, 42]]);
  b.stairs(33, 13, 's', 2).stairs(31, 35, 'n', 2).stairs(30, 28, 'n', 2).stairs(57, 13, 'n', 2).stairs(46, 14, 'e', 2).stairs(11, 11, 's', 2).stairs(18, 36, 'o', 2).stairs(49, 42, 'n', 2);
  return finir(b, lande, creux);
};
function finir(b: MB, lande: Shape, creux: Shape) {
  devale(b, 36, 30); 
  clairiere(b, or(E(6, 37, 2.6, 2), E(56, 9, 4, 2.4), E(31, 23.4, 4, 3)));
  b.zone(1, 'ajoncs', or(E(30, 7.6, 4, 1.4, .2), E(20, 17, 1.8, 4, .3), E(9, 27.6, 3, 1.4, .2), E(50, 47, 5, 1.4, .2), E(44, 24, 2, 3, .3), E(61, 29, 2, 3, .3), E(34, 20, 3, 1.4, .2), E(38, 27, 1.8, 3, .2), E(62, 18.4, 4, 1.6, .2), E(50, 32, 2.6, 3, .3), E(11, 17, 2.4, 3, .3), E(18, 47, 4, 1.8, .3)), ['herbe', 'herbe_seche']);
  b.border([['ajonc', 7], ['pin', 3], ['chene', 1]], 3); barre(b, R(41, 7, 2, 13), [], [['rocher', 2], ['rocher2', 3]], 1); sylve(b, or(creux, E(56, 9, 4, 2.4), E(31, 23.4, 4, 3)), [['pin', 4], ['ajonc', 3], ['chene', 1]], [['ajonc', 7], ['rocher2', 1], ['fougere', 2]]);
  b.prop('moulin', 55, 7.4).props('cairn', [[29, 21], [61, 15], [14, 20], [50, 36]]).props('borne', [[24, 12], [27, 42], [56, 27.4]]).props('lampion', [[5, 9], [15, 9.6], [44.2, 33], [65, 35]]).prop('menhir', 33.6, 22, { s: 1.1 }).prop('menhir', 28.6, 22.6);
  b.deco([['banc', 34, 25], ['charrette', 36, 9], ['souche', 12, 28], ['buches', 45, 44], ['nichoir', 40, 20], ['panier', 60, 8.4], ['tente', 21, 45], ['brasero', 19, 45], ['ruche', 53, 32]]);
  b.scatter([['ajonc', 8], ['rocher2', 2], ['fougere', 2]], .42, pied(b), { edge: true }).scatter([['fleurs', 6], ['fleurs_r', 2], ['herbe_seche', 4]], .2, undefined, { on: ['herbe'] }).scatter([['fougere', 3], ['buisson', 2]], .05, creux, { gap: 1 });
  b.sign(4, 5, 'ROUTE DES AJONCS\nOuest : Saulnoy. Est : Belle-Anse.\nEn bas, à l’abri. En haut, au vent.\nÉboulement au nord : prendre par le sud.').sign(66, 34.4, 'Est : Belle-Anse. On sent déjà la mer.').sign(35, 14, 'Au sud, par l’escalier : la lande et les Deux-Bavards.');
  b.warp(0, 4, .8, 6, 'saulnoy', 65.6, 47.5, 'o').warp(71.2, 35, .8, 6, 'belleanse', 2.4, 15.5, 'e');
  b.npc({ id: 'bergere_aj', look: 'fauconniere', x: 32, z: 26, dir: 's', talk: 'bergere_ajoncs' }).npc({ id: 'colporteur_aj', look: 'marchand:2', x: 40, z: 14, dir: 's', talk: 'colporteur_ajoncs' });
  b.npc({ id: 'aj1', look: 'enfant_b:2', x: 22, z: 23, dir: 'o', trainer: 'aj1', sight: 3 }).npc({ id: 'aj2', look: 'fermier:2', x: 33, z: 8, dir: 's', trainer: 'aj2', sight: 3 }).npc({ id: 'aj3', look: 'sorciere:2', x: 54, z: 30, dir: 'o', trainer: 'aj3', sight: 3 }).npc({ id: 'aj4', look: 'montagnard', x: 63, z: 16, dir: 'o', trainer: 'aj4', sight: 3 }).npc({ id: 'aj5', look: 'garde', x: 43, z: 43, dir: 's', trainer: 'aj5', sight: 5, move: 'guet' });
  b.block('aj_f', 'feu', [[57, 16], [58, 16]]).block('aj_g', 'feu', [[19, 36], [19, 37]]).chest('aj1', 5, 38, 'eclat_sagesse', 3).chest('aj2', 57, 8, 'grelot', 1).chest('aj3', 27, 48, 'cape', 1).block('aj_b', 'brume', [[65, 23], [66, 23], [67, 23]]).chest('aj4', 67, 26, 'plume_hate', 1).chest('aj5', 31, 21, 'plume_or', 1).chest('ajh1', 9, 23, 'poussiere', 2, true).chest('ajh2', 45, 40, 'perle', 1, true).chest('ajh3', 52, 14, 'infusion', 2, true);
  combler(b, 2.4, 6.5, [['ajonc', 5], ['pin', 1]]);
  return b.spawn(2.4, 6.5).done();
}
