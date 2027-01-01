import { MB, R, E, or, not, and } from '../../world/builder'; import { P, souple, boiser, bord, clairiere, combler } from './outils';
/**
 * Bois aux Lucioles : il y fait nuit à toute heure, et l'on ne voit que ce que l'on éclaire.
 * Trois nuées de lucioles suivent ceux qui marchent doucement. Rendues à leurs souches, elles écartent les racines qui ferment le cœur du bois :
 *  - la première est tout près de sa souche, pour comprendre ; la deuxième dort derrière la mare ; la troisième au bout d'un sentier qui se croise.
 */
export const lucioles = () => {
  const b = new MB('lucioles', 'Bois aux Lucioles', 'foret', 62, 56, { ground: 'foret', side: 'f_terre', music: 'reve', sub: 'Ici, la nuit ne finit pas', seed: 433, amb: 'foret' }); b.m.heure = 23.5; b.m.ombre = .62;
  const mare = or(E(47, 26, 5.6, 4, .22), E(51, 30, 3, 2.4, .2)), coeur = E(30, 12, 8.4, 6, .12), va = (p: P[], w = 2) => b.path(souple(p), w);
  b.level(or(coeur, R(28, 16, 5, 4)), 2).level(E(9, 20, 6, 6, .18), 2); b.lake(mare, 'galets', 'terre');
  va([[31, 55], [29, 50], [33, 46], [30, 41]], 3); va([[30, 41], [23, 38], [17, 41], [11, 38], [12, 32], [18, 29]]); va([[8, 25], [10, 28], [12, 32]]); va([[17, 41], [16, 47], [9, 49]]);
  va([[30, 41], [37, 39], [44, 42], [51, 39], [54, 34], [55, 26], [52, 20], [45, 19], [40, 23], [40, 29]]); va([[44, 42], [46, 48], [53, 49]]); va([[30, 41], [31, 35], [28, 30], [31, 25], [30, 21]]); va([[18, 29], [24, 27], [28, 30]]);
  b.stairs(30, 19, 'n', 2).stairs(8, 25, 'n', 2); b.path([[30, 17], [30, 13]], 2);
  clairiere(b, or(E(30, 40, 4.4, 3.4), E(40, 28, 3, 2.4), E(9, 19, 4, 3.6), coeur, E(54, 49, 3, 2.4), E(8, 49, 3, 2.4), E(34, 48, 3, 2)));
  b.enigme('nuee', 'lu_n1', 35, 48).enigme('foyer', 'lu_f1', 27, 40, { txt: 'La souche s’illumine. Quelque part au nord, des racines ont bougé.' }).enigme('nuee', 'lu_n2', 41, 28).enigme('foyer', 'lu_f2', 33, 38, { txt: 'Les lucioles s’installent, et le bois soupire.' }).enigme('nuee', 'lu_n3', 8, 18).enigme('foyer', 'lu_f3', 31, 43, { txt: 'La souche se remplit de lumière.' });
  b.porte('lu_p1', 'e_lu_f1', 'racines', [[30, 23], [31, 23], [29, 23]]).porte('lu_p2', 'e_lu_f1 & e_lu_f2 & e_lu_f3', 'racines', [[28, 17], [29, 17], [30, 17], [31, 17], [32, 17]]);
  b.zone(1, 'lucioles', and(or(E(20, 35, 4, 3, .3), E(13, 44, 4, 2.4, .3), E(38, 44, 4, 2.4, .3), E(56, 31, 2.6, 5, .3), E(47, 21, 4, 2, .3), E(24, 30, 3, 2, .3), E(50, 45, 4, 2, .3)), not(mare)), ['fougere', 'fougere', 'herbe']).zone(2, 'mare', mare);
  b.border([['pin', 4], ['chene2', 4], ['chene', 2]], 4); b.mass(and(R(24, 20, 14, 4), not(R(29, 20, 3, 5))), [['pin', 3], ['chene2', 3]]); b.mass(and(E(30, 12, 11.4, 9, .05), not(coeur), not(R(28, 16, 5, 9))), [['pin', 3], ['chene2', 3]]); boiser(b, [['pin', 4], ['chene2', 4], ['chene', 2]], () => false, { nord: 2, cote: 2, sud: 2 });
  b.prop('ancien', 30.5, 8.8, { s: 1.1 }); for (const [x, z] of [[25, 10], [36, 10], [26, 14.4], [35, 14.4], [53, 47.6], [7, 47.6], [6, 17], [11.6, 17.4]]) b.prop('champi_bleu', x, z, { s: .85 }); b.props('menhir', [[25, 12.4], [36, 12.4]], { s: .9 });
  b.scatter([['fougere', 6], ['petits_champi', 5], ['fleurs_b', 1]], .24).scatter([['souche', 3], ['champignon', 3], ['rocher2', 2]], .03, undefined, { gap: 1 }).scatter([['roseaux', 1]], .4, bord(mare)).scatter([['nenuphar', 1]], .2, mare, { water: true });
  b.sign(28, 51, 'BOIS AUX LUCIOLES\nLes lucioles suivent ceux qui marchent doucement (Maj).\nElles fuient ceux qui courent.').sign(28, 26, 'Au nord, le Cœur. Trois souches, trois lumières.');
  b.warp(28.6, 55.2, 5, .8, 'verger', 35.5, 2.4, 's');
  b.npc({ id: 'veilleur_lu', look: 'ancien:2', x: 27, z: 47, dir: 'e', talk: 'veilleur_lucioles' }).npc({ id: 'enfant_lu', look: 'enfant_a:2', x: 53, z: 50, dir: 'n', talk: 'enfant_lucioles', show: '!lu_enfant' }).npc({ id: 'lu1', look: 'sorciere:2', x: 13, z: 33, dir: 'e', trainer: 'lu1', sight: 3, move: 'guet' }).npc({ id: 'lu2', look: 'garde:3', x: 54, z: 35, dir: 'n', trainer: 'lu2', sight: 3 });
  b.chest('lu1', 27, 9, 'echo', 3).chest('lu2', 33, 9, 'eclat_sagesse', 2).chest('lu3', 8, 50, 'verre', 4).chest('lu4', 6, 20, 'infusion', 2).chest('luh1', 42, 26, 'poussiere', 1, true).chest('luh2', 24, 26, 'miel', 1, true);
  b.trigger(28, 12, 5, 2, 'coeur_lucioles', { cond: '!lu_coeur' });
  combler(b, 31, 52, [['pin', 3], ['chene2', 3]]);
  return b.spawn(31, 52).pli([[31, 26, 32, 28, 40]]).done();
};
