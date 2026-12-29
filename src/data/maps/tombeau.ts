import { MB, R, E, or, not, and, N, Shape } from '../../world/builder'; import { P, souple, boiser, pied, clairiere, combler, devale, barre, strates, niche, crevasse } from './outils';
const ROCS: [string, number][] = [['rocher_gres', 5], ['cactus', 2], ['rocher2', 2]];
/**
 * Tombeau des Sabliers : la pyramide du roi Sahar, quatre degrés de grès au bout d'une allée d'obélisques.
 *  - la porte est au pied, bien en vue, et fermée : le sablier qui l'ouvre est tout en haut ;
 *  - les escaliers ne se suivent pas. À chaque degré, il faut faire le tour : le sud, puis l'ouest, puis l'est, et combler une brèche en route ;
 *  - derrière, une cour effondrée que le sable garde.
 */
export const tombeau = () => {
  const b = new MB('tombeau', 'Tombeau des Sabliers', 'desert', 66, 58, { ground: 'sable', side: 'f_gres', music: 'ruines', sub: 'Ici repose un roi en retard', seed: 907, amb: 'desert' });
  const deg = [R(16, 11, 30, 18), R(20, 11, 22, 14), R(24, 11, 14, 10), R(28, 11, 6, 6)]; deg.forEach((s, i) => b.level(s, 1 + (i + 1) * (i === 3 ? 1.75 : 2)).paint(s, 'ruine')); b.level(deg[3], 8);
  b.paint(and(not(deg[0]), N(.26, .12)), 'savane').paint(and(R(24, 29, 14, 22), (x, z) => Math.abs(x - 30.5) < 6.4 + Math.sin(z * .6) * .6), 'ruine');
  const va = (p: P[], w = 2, g = 'terre') => b.path(souple(p), w, g);
  va([[66, 27], [60, 28], [55, 34], [54, 42], [47, 48], [38, 50], [31, 47]], 3); va([[31, 47], [22, 50], [12, 47], [8, 38], [9, 26], [8, 14], [12, 7], [24, 5.4], [38, 6], [50, 6], [55, 13], [56, 22], [60, 28]]); b.path([[31, 49], [31, 30]], 4, 'pierre');
  b.stairs(34, 29, 'n', 3).stairs(19, 15, 'e', 2).stairs(38, 14, 'o', 2).stairs(30, 17, 'n', 2); b.path([[35, 27], [18, 26.6], [17.6, 16]], 2, 'pierre').path([[22, 16], [22, 22.6], [39.6, 22.6], [40.6, 16]], 2, 'pierre').path([[36, 15], [36, 18.6], [31, 18.6], [31, 13]], 2, 'pierre');
  b.each(R(31, 21, 1, 2), i => { b.m.height[i] = 5; b.m.solid[i] = 1; b.m.path[i] = 0; }); b.each(R(31, 24, 1, 1), i => { b.m.solid[i] = 1; b.m.path[i] = 0; }).props('rocher2', [[31, 24]]); b.enigme('trou', 'to_t1', 31, 23, { txt: 'La pierre comble la brèche. Le degré se referme sous tes pieds.' }).enigme('bloc', 'to_b1', 25, 23, { aspect: 'pierre' }).enigme('levier', 'to_a1', 29, 12, { aspect: 'sablier', txt: 'Tout en haut, un sablier attend depuis mille ans. Il coule. En bas, une grille se lève.' });
  // la porte du roi : une ouverture noire au pied du premier degré
  { for (const X of [30, 31]) { const s = b.i(X, 28); b.m.height[s] = 1; b.m.path[s] = 1; b.m.solid[s] = 0; (b.m.toits ??= []).push(s, 3); } b.prop('antre', 31, 29, { r: 0, rot: 0 }).warp(30.4, 28.25, 1.2, .6, 'tombeau_salles', 23, 40.2, 'n').porte('to_d', 'e_to_a1', 'grille', [[30, 29], [31, 29]]); }
  clairiere(b, or(E(31, 7, 6, 2), E(8, 48, 3, 2), E(56, 10, 3, 2.4), E(58, 46, 3, 2), E(31, 40, 9, 7)));
  b.zone(1, 'desert', and(or(E(14, 42, 4, 4, .3), E(6, 30, 2, 5, .3), E(11, 10, 3, 3, .3), E(44, 45, 4, 2, .3), E(52, 28, 3, 4, .3), E(51, 17, 3, 4, .3), E(22, 7.6, 4, 1.4, .3), E(47, 38, 4, 3, .3)), not(deg[0])), ['herbe_seche']);
  va([[50, 47], [57, 47]]); barre(b, or(R(55, 43, 1, 12), R(55, 43, 10, 1)), [[55, 46], [55, 47]], ROCS, 1); barre(b, R(18, 40, 1, 16), [[18, 48], [18, 49], [18, 50]], ROCS, 1); barre(b, R(46, 15, 19, 2), [], ROCS, 1); barre(b, R(11, 21, 5, 2), [[5, 21]], ROCS, 1);
  b.border(ROCS, 3); boiser(b, ROCS, (x, z) => deg[0](x, z) || x > 22 && x < 40 && z > 28 && z < 50, { nord: 3 });
  b.props('obelisque', [[25, 34], [36, 34], [25, 40], [36, 40], [25, 46], [36, 46]]).props('statue', [[24, 32], [37, 32]]).props('colonne', [[18, 31], [21, 31], [43, 31], [40, 31]]).props('colonne_brisee', [[15, 34], [46, 33], [40, 8], [26, 8]]).props('torche', [[28, 31], [33, 31], [29, 12], [32, 12]]).props('ossements', [[50, 40], [12, 20]]).props('brasero', [[21, 12], [40, 12]]).deco([['cairn', 60, 31], ['cairn', 10, 34], ['jarre', 23, 31], ['jarre', 39, 33], ['tente', 50, 44], ['caisse', 52, 47]]);
  b.scatter([['rocher2', 3], ['buisson_sec', 3]], .16, pied(b), { edge: true }).scatter([['cactus', 2], ['cactus2', 2], ['buisson_sec', 3], ['rocher_gres', 1]], .035, not(deg[0]), { gap: 1, sep: 2, on: ['sable', 'savane'] });
  b.sign(58, 25, 'TOMBEAU DES SABLIERS\nEst : Route des Scories.\n« Sahar, roi. Mort à l’heure, contre son gré. »').sign(28, 32, 'Au voleur : le trésor du roi était du temps. Il n’en reste plus.').sign(35, 32, 'La porte n’a pas de serrure. Elle a une heure.\nLe sablier est au sommet. Le roi aimait qu’on monte.');
  b.warp(65.2, 25, .8, 5, 'scories', 2.6, 25.5, 'e');
  b.npc({ id: 'archeo', look: 'villageoise:4', x: 49, z: 46, dir: 's', talk: 'archeologue' }).npc({ id: 'to1', look: 'nomade:3', x: 41, z: 6, dir: 'e', trainer: 'to1', sight: 4 }).npc({ id: 'to2', look: 'enfant_a:4', x: 13, z: 45, dir: 'n', trainer: 'to2', sight: 4 }).npc({ id: 'et12', look: 'eteigneur', x: 30, z: 36, dir: 's', trainer: 'et12', sight: 5, show: '!t_et12' });
  b.block('to_t', 'tempete', [[55, 46], [55, 47]]).block('to_r', 'rocher_fele', [[18, 48], [18, 49], [18, 50]]).chest('to1', 32, 11, 'or', 3).chest('to2', 8, 50, 'argent', 5).chest('to3', 58, 48, 'infusion', 3).chest('toh1', 57, 9, 'perle', 1, true);
  combler(b, 62, 28, ROCS);
  return b.spawn(62, 28).done();
};
/** les murs du tombeau : grès doré, sol de dalles */
const crypte = (id: string, name: string, w: number, h: number, sub: string, seed: number, dark: number) => new MB(id, name, 'ruines', w, h, { ground: 'ruine', side: 'f_gres', music: 'ruines', sub, seed, base: 4, dark, indoor: true, amb: 'grotte' });
/**
 * Les salles du roi : un sablier ouvre une porte. Puis deux qui se contredisent. Puis trois à la fois.
 *  - salle basse : le premier sablier, la première porte ;
 *  - salle des deux ailes : le sablier du milieu ouvre l'ouest quand il coule, l'est quand il dort ;
 *  - la galerie domine tout ; une crevasse y donne sur la chambre aux offrandes, à l'étage du dessous.
 */
export const tombeau_salles = () => {
  const b = crypte('tombeau_salles', 'Les salles du roi', 48, 44, 'Le sable retient son souffle', 911, .62);
  const basse = R(15, 31, 17, 13), ailes = R(11, 16, 25, 11), sol = strates(b, [[or(basse, R(21, 26, 5, 6), ailes, R(8, 20, 4, 2), R(2, 17, 7, 9), R(35, 20, 4, 2), R(39, 17, 7, 9)), 1], [or(R(9, 9, 29, 7), R(21, 4, 5, 6)), 3]]);
  b.path([[23, 42], [23, 18]], 3, 'pierre').path([[8, 21], [39, 21]], 2, 'pierre').path([[14, 17], [14, 12], [23, 11], [23, 5]], 2, 'pierre').path([[23, 12], [35, 12]], 2, 'pierre'); b.stairs(13, 16, 'n', 2);
  b.enigme('levier', 'to_s1', 18, 34, { aspect: 'sablier', txt: 'Un sablier plus haut qu’un enfant. Le sable attend, tout en haut.' }).porte('to_p1', 'e_to_s1', 'grille', [[21, 29], [22, 29], [23, 29], [24, 29], [25, 29]]);
  b.enigme('levier', 'to_s2', 23, 23, { aspect: 'sablier', txt: 'Sur le socle : « Qu’il coule, et l’ouest s’ouvre. Qu’il dorme, et c’est l’est. »' }).porte('to_p2', 'e_to_s2', 'grille', [[10, 20], [10, 21]]).porte('to_p3', '!e_to_s2 & e_to_s3', 'grille', [[37, 20], [37, 21]]).enigme('levier', 'to_s3', 4, 19, { aspect: 'sablier' }).enigme('levier', 'to_s4', 43, 19, { aspect: 'sablier' });
  b.porte('to_p4', 'e_to_s2 & e_to_s3 & e_to_s4', 'grille', [[21, 8], [22, 8], [23, 8], [24, 8], [25, 8]]);
  niche(b, 23, 3, 'bas', 'tombeau_fond', 24.5, 7.4); crevasse(b, 33, 12, 'tombeau_fond', 41.5, 14.5);
  b.props('colonne', [[17, 32], [29, 32], [17, 39], [29, 39], [15, 18], [32, 18], [15, 25], [32, 25], [12, 10], [18, 10], [28, 10]]).props('torche', [[20, 32], [27, 32], [13, 22], [33, 22], [20, 11], [26, 11], [4, 24], [43, 24]]).props('statue', [[18, 35], [28, 35]]).props('jarre', [[16, 36], [16, 37], [30, 36], [7, 24], [40, 24], [12, 26], [36, 10]]).props('colonne_brisee', [[29, 36], [34, 25], [7, 18]]).prop('cadran_sol', 23.5, 35.6, { r: 0 });
  b.zone(1, 'temple', and(sol, not(or(R(19, 36, 9, 8), R(21, 4, 5, 5))))).scatter([['rocher2', 2], ['jarre', 1]], .03, sol, { gap: 1, sep: 1 });
  b.warp(20, 41.2, 7, .8, 'tombeau', 31, 30.3, 's').sign(26, 34, 'I — Celui qui retourne le sable ouvre la porte.').sign(26, 25, 'II — Un seul sablier, deux portes. Il en faut toujours une fermée.').sign(19, 12, 'III — Que tous coulent ensemble, et le roi reçoit.');
  b.npc({ id: 'to3', look: 'mineur_h:3', x: 14, z: 24, dir: 'n', trainer: 'to3', sight: 4 }).npc({ id: 'et13', look: 'eteigneur', x: 41, z: 21, dir: 'o', trainer: 'et13', sight: 2, show: '!t_et13' });
  b.chest('ts1', 5, 25, 'heures', 3).chest('ts2', 44, 25, 'eclat_sagesse', 3).chest('ts3', 10, 14, 'infusion', 2).chest('tsh1', 30, 41, 'poussiere', 3, true);
  return b.spawn(23, 40).done();
};
/**
 * La chambre du roi : trois sabliers, et l'épitaphe qui dit lesquels retourner. Le Grand Sablier est au fond, sur son estrade.
 */
export const tombeau_fond = () => {
  const b = crypte('tombeau_fond', 'La chambre du roi', 50, 44, 'Il n’a pas fini sa phrase', 919, .66);
  const roi = R(15, 26, 20, 16), sol = strates(b, [[or(R(6, 17, 9, 7), R(14, 19, 6, 3), roi, R(19, 14, 11, 9), R(19, 21, 11, 6), R(29, 19, 7, 3), R(35, 20, 9, 5)), 1], [or(R(18, 5, 13, 9), R(6, 9, 13, 3), R(4, 8, 6, 9), R(30, 8, 3, 3)), 3], [or(R(36, 9, 10, 8), R(39, 17, 2, 2)), 2], [or(R(44, 22, 1, 1), R(45, 20, 4, 4), R(39, 19, 2, 1)), 1]]);
  b.path([[24, 8], [24, 14], [24, 40]], 3, 'pierre').path([[8, 20], [42, 21]], 2, 'pierre').path([[7, 10], [22, 10]], 2, 'pierre'); b.stairs(23, 14, 'n', 3).stairs(6, 17, 'n', 2);
  niche(b, 24, 4, 'haut', 'tombeau_salles', 23.5, 5.4);
  b.enigme('levier', 'to_k1', 8, 21, { aspect: 'sablier', txt: 'Gravé sur le bois : « Matin ».' }).enigme('levier', 'to_k2', 27, 17, { aspect: 'sablier', txt: 'Gravé sur le bois : « Midi ».' }).enigme('levier', 'to_k3', 41, 22, { aspect: 'sablier', txt: 'Gravé sur le bois : « Soir ».' });
  b.porte('to_k', 'e_to_k1 & !e_to_k2 & e_to_k3', 'grille', Array.from({ length: 11 }, (_, i) => [19 + i, 25] as [number, number]));
  b.paint(E(24.5, 36, 6, 3.4, 0), 'laiton').prop('grand_sablier', 24.5, 33.4, { s: .8, show: '!q:sabliers>=3' }).prop('grand_sablier_on', 24.5, 33.4, { s: .8, show: 'q:sabliers>=3' });
  // la chambre aux offrandes : on n'y tombe que de la galerie, on en sort en se laissant glisser, sans retour
  b.each(R(39, 17, 2, 3), i => { b.m.solid[i] = 0; b.m.ground[i] = b.m.ground[b.i(40, 12)]; }); b.path([[41, 12], [40, 16]], 2, 'pierre').saut(39, 18, 2).block('to_o', 'rocher_fele', [[44, 22]]);
  b.props('colonne', [[17, 28], [32, 28], [17, 34], [32, 34], [17, 39], [32, 39], [19, 7], [29, 7]]).props('torche', [[21, 27], [28, 27], [20, 31], [29, 31], [20, 38], [29, 38], [21, 15], [28, 15], [12, 9], [36, 24], [38, 10]]).props('statue', [[21, 7], [28, 7]]).props('jarre', [[7, 23], [13, 18], [43, 24], [37, 15], [44, 10], [44, 11], [16, 41], [33, 41]]).props('colonne_brisee', [[11, 22], [36, 20]]);
  b.zone(1, 'temple', and(sol, not(or(roi, R(18, 5, 13, 9))))).sign(21, 11, 'ÉPITAPHE DU ROI SAHAR\n« Mon matin a coulé. Mon soir a coulé.\nMais midi… midi, je l’ai gardé pour moi. »');
  b.npc({ id: 'et17', look: 'eteigneur', x: 24, z: 30, dir: 'n', trainer: 'et17', talk: 'capitaine_sables', sight: 3, show: '!t_et17' }).npc({ id: 'sahar', look: 'ancien:4', x: 24, z: 38, dir: 'n', talk: 'roi_sahar', show: 'q:sabliers>=3' });
  b.trigger(20, 31, 9, 2, 'grand_sablier', { cond: 't_et17 & q:sabliers<3' });
  b.chest('tf1', 5, 9, 'argent', 6).chest('tf2', 43, 14, 'montre', 1).chest('tf3', 38, 11, 'or', 3).chest('tf5', 47, 22, 'double_anneau', 1).chest('tf4', 17, 32, 'eclat_sagesse', 4).chest('tfh1', 31, 40, 'perle', 2, true);
  return b.spawn(24, 7).done();
};
