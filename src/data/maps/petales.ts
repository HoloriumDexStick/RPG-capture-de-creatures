import { MB, R, E, or, not, and, ruban, Shape } from '../../world/builder'; import { P, souple, etage, strates, devale, sylve } from './outils';
/**
 * Route des Pétales, entre Rosépine et Grand-Midi : une grosse colline à trois étages, qu'un torrent descend en cascades. Rien n'y va droit.
 *  - les lacets : ils montent la colline d'un bord à l'autre, passent deux ponts, la source du sommet, puis redescendent par l'est ;
 *  - le bois du nord : il serpente dans les hautes herbes, grimpe sur le dos de la colline et redescend par l'est ;
 *  - les planches du lac, au sud : une barrière les coupe après l'île, et s'ouvre de l'autre rive, pour le retour ;
 *  - le Passage des Racines, sous la colline, d'une gueule à l'autre.
 * Les talus se dévalent d'étage en étage. À rouvrir plus tard : l'escalier de l'ouest (rocher fêlé), le clos aux ronces, l'îlot du lac.
 */
export const petales = () => {
  const b = new MB('petales', 'Route des Pétales', 'plaine', 92, 84, { ground: 'herbe', side: 'f_terre', music: 'plaine', sub: 'La colline aux mille détours', seed: 163, amb: 'oiseaux' });
  const e2 = etage(46, 37, 31, 21), e3 = etage(47, 34.5, 21.5, 12), e4 = etage(48, 29.5, 11.5, 5), clos = E(12, 73, 7, 5.4, .12);
  b.level(clos, 2).level(or(e2, R(29, 54, 9, 5), R(60, 54, 9, 5)), 3).level(e3, 5).level(e4, 7);
  // sous chaque raccourci, un gradin : on dévale la colline en deux bonds
  const haut = (x: number, z: number) => b.m.height[b.i(x, z)], gradins = [[35, 42], [54, 30], [40, 53], [70, 53]].map(([x, z]) => { while (haut(x, z + 1) === haut(x, z)) z++; const bas = haut(x, z + 1); b.each(E(x + 1, z + 3, 4.1, 2.7, .1), (i, _, c) => { if (c > z && b.m.height[i] === bas) b.m.height[i] = bas + 1; }); return [x, z]; });
  const source = E(48, 29, 3.2, 1.9, .1), lac = E(50, 71, 17, 7.4, .12), ile = E(50, 72, 3.8, 2.8, .08), ilot = E(63.6, 75.4, 2.2, 1.7, .06);
  const torrent: [number, number, number][] = [[48, 30, 2.4], [48, 36, 2.6], [49.5, 41, 2.8], [48, 46.5, 2.8], [46.5, 52.5, 3], [47.6, 59, 3], [48, 66, 4]], aval: [number, number, number][] = [[53, 76, 4], [55, 80, 3.6], [54, 84, 4]];
  const eau = and(or(source, lac, ruban(torrent), ruban(aval)), not(ile), not(ilot));
  b.lake(and(lac, not(ile), not(ilot)), 'galets', 'sable').lake(source, 'galets').river(torrent).river(aval); b.each(or(ile, ilot), i => { b.m.water[i] = 0; b.m.height[i] = 1; b.m.solid[i] = 0; }); b.paint(or(ile, ilot), 'herbe');
  // les lacets : ouest, plein est, retour à l'ouest, sommet, puis la descente
  const va = (p: P[], w = 2) => b.path(souple(p), w);
  va([[0, 24], [6, 24], [11, 29], [7, 35], [11, 42], [7, 49], [12, 56], [20, 61.5], [26, 61], [26, 57]], 3);
  va([[26, 55], [30, 50], [36, 53.5], [43, 52.5], [51, 52.5], [57, 55], [65, 54.5], [70, 51], [66, 48.5], [62, 47.5]], 3);
  va([[62, 44], [64, 41], [59, 37.5], [53, 40.5], [46, 40.5], [40, 43], [33, 42.5], [31, 38], [36, 36], [40, 35.5]]);
  va([[40, 33], [41, 29], [45, 26], [51, 26], [55, 28], [58, 30]]); va([[61, 30], [65, 27], [65, 31], [67, 32]]);
  va([[71, 32], [73, 37], [71, 42], [74, 46]]); va([[79, 46], [84, 50], [81, 56], [86, 62], [82, 67], [86, 71], [91, 71]], 3);
  // le bois du nord, les planches du lac, les deux gueules, la terrasse de l'ouest et le dos de la colline
  va([[8, 26], [11, 19], [15, 13], [22, 11], [29, 6.5], [38, 7], [46, 12], [54, 6.5], [62, 7], [69, 12], [75, 13]]); va([[82, 24], [85, 30], [81, 38], [83, 45], [84, 50]]); va([[56, 7], [58, 12], [59, 15]]);
  va([[20, 62], [22, 67], [27, 72], [32, 73]]); va([[69, 69], [73, 73], [78, 68], [82, 67]]);
  va([[26, 61.5], [30, 62.5], [33, 61]]); va([[64, 61], [69, 63], [75, 61], [82, 60]]);
  va([[16, 36], [20, 41], [19, 47], [25, 53]]); va([[17, 36], [21, 29], [23, 28]]); va([[31, 37], [28, 33], [27.4, 30]]); va([[65, 61.4], [58, 61.4]]); va([[59, 16], [59, 19.6], [68, 19], [73, 25], [72, 32]]); va([[59, 19.6], [50, 19], [47, 20.6], [38, 20], [30, 21], [27, 27]]);
  b.pont(46, 39, 'eo').pont(43, 51, 'eo');
  b.bridge(31, 72, 8, 2).bridge(37, 67, 2, 7).bridge(37, 67, 8, 2).bridge(43, 67, 2, 7).bridge(43, 72, 4, 2).bridge(53, 72, 8, 2).bridge(59, 68, 2, 6).bridge(59, 68, 10, 2);
  b.stairs(59, 15, 's', 2).stairs(26, 57, 'n', 2).stairs(62, 46, 'n', 2).stairs(40, 34, 'n', 2).stairs(60, 30, 'o', 2).stairs(69, 32, 'o', 2).stairs(77, 46, 'o', 2).stairs(14, 36, 'e', 2).stairs(19, 73, 'o', 2);
  for (const [x, z] of gradins) b.saut(x, z, 2).saut(x, z + 5, 2);
  b.antre(33, 59, 'terrier', 9.5, 31.2).antre(64, 59, 'terrier', 37.5, 31.2);
  b.porte('pe_v', 'e_pe_l', 'grille', [[62, 68], [62, 69]]).enigme('levier', 'pe_l', 70, 70, { txt: 'La barrière des planches. Le verrou est de ce côté du lac.' });
  b.block('pe_s', 'ronces', [[20, 73], [20, 74]]);
  b.zone(1, 'petales', and(or(E(10, 36, 5, 5, .3), E(9, 52, 5, 4, .3), E(82, 53, 5, 5, .3), E(84, 65, 5, 4, .3), E(30, 55, 5, 2.6, .2), E(63, 52, 5, 2.4, .2), E(74, 65, 4, 3, .3)), not(eau)), ['herbe', 'herbe2']);
  b.zone(2, 'plateau', and(or(E(38, 39.5, 5, 2.6, .3), E(58, 41, 4, 2.8, .3), E(44, 19.5, 9, 1.8, .3), E(20, 33, 3, 6, .3), E(73, 38, 3, 5, .3), E(66, 20, 6, 2, .3), E(54, 30, 3, 2.4, .3)), not(eau)), ['herbe', 'herbe2']);
  b.zone(3, 'mare', and(eau, R(0, 60, 92, 24))).zone(4, 'petales', and(or(E(17, 11, 5, 4, .3), E(33, 7, 6, 3, .3), E(51, 9, 5, 3.4, .3), E(70, 9, 6, 3.4, .3), E(82, 24, 4, 5, .3), E(25, 70, 4, 2.6, .3)), not(eau)), ['herbe', 'fleurs_r']);
  b.border([['chene', 4], ['cerisier', 3], ['bouleau', 2]], 3);
  // le bois remplit le bas de la colline et serre le sentier, sans jamais le cacher au sud
  const secret = or(E(32, 80, 4, 2, .1), R(28, 74, 2, 6), E(88, 40, 2.6, 2.4, .1), R(83, 39, 4, 2));
  b.each(secret, i => { b.m.solid[i] = 0; b.m.path[i] ||= 2; }); sylve(b, or(secret, clos, ile, ilot, E(48, 29, 5, 3.4), R(26, 59, 10, 4), R(62, 59, 10, 4), E(74, 24, 2.4, 2), E(70, 69, 3, 2)), [['chene', 3], ['cerisier', 4], ['bouleau', 2], ['chene2', 2]]);
  b.props('lampion', [[5, 22], [24, 60], [60, 48.6], [83, 69]]).props('souche_lampe', [[13, 15], [58, 9], [82, 34], [69, 29]]).props('borne', [[23, 63], [38, 36], [78, 44]]).props('torche', [[45, 38], [42, 50]]);
  b.prop('barque', 63.6, 66.4).prop('saule', 30, 67).prop('saule', 47.6, 70.6).prop('ancien', 11, 71.4, { s: .8 });
  b.deco([['charrette', 15, 58], ['banc', 44, 23.2], ['banc', 55, 50], ['nichoir', 35, 9], ['nichoir', 86, 47], ['cairn', 37, 31], ['cairn', 24, 26], ['cairn', 66, 24], ['ruche', 29, 58.6]]);
  b.props('menhir', [[43, 32], [53, 32], [57, 26]], { s: .9 }).prop('champi_bleu', 30.4, 80.6).prop('champi_bleu', 34.4, 80.4).prop('champi_bleu', 89, 40.6);
  // les trois fleurs de lune de l'herboriste
  for (const [x, z] of [[48.2, 25.4], [51.8, 71]]) b.prop('fleurs_r', x, z, { s: 1.7 }).light(x, z + .2, b.m.height[b.i(Math.floor(x), Math.floor(z))], 0xff9ad0, 5, 3.4);
  const bord = (s: Shape) => (x: number, z: number) => !s(x, z) && [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1]].some(([i, j]) => s(x + i, z + j));
  b.scatter([['roseaux', 1]], .36, and(bord(eau), R(0, 60, 92, 24)), { on: ['herbe', 'sable'] }).scatter([['rocher2', 4], ['rocher', 1]], .13, bord(eau), { edge: true, gap: 1 }).scatter([['nenuphar', 1]], .13, and(lac, eau), { water: true });
  const pied = (x: number, z: number) => z > 0 && b.m.height[b.i(x, z - 1)] > b.m.height[b.i(x, z)]; b.scatter([['rocher2', 3], ['buisson', 3], ['fougere', 4]], .34, pied, { edge: true });
  b.scatter([['fleurs_r', 6], ['fleurs', 3], ['fleurs_b', 2], ['herbe2', 3]], .17, undefined, { on: ['herbe'] }).scatter([['buisson', 3], ['buisson_baies', 3], ['souche', 1]], .022, undefined, { gap: 1, on: ['herbe'] });
  b.sign(5, 26, 'ROUTE DES PÉTALES\nOuest : Rosépine. Est : Grand-Midi.\nPar où l’on veut, mais jamais tout droit.').sign(14, 18, 'Nord : le bois, puis le dos de la colline.').sign(23, 59, 'Escalier : les lacets et la source.\nSud : les planches du lac, barrées après l’île. À droite : le Passage des Racines.').sign(60, 50, 'Encore un étage ! La source est tout en haut.').sign(88, 69, 'Est : Grand-Midi. Ouest : la colline, le lac, le bois.');
  b.warp(0, 22, .8, 5, 'rosepine', 69.4, 34.5, 'o').warp(91.2, 69, .8, 5, 'grandmidi', 2.4, 50.5, 'e');
  b.npc({ id: 'herboriste', look: 'villageoise:2', x: 9, z: 22, talk: 'herboriste' }).npc({ id: 'pecheur_pe', look: 'pecheur', x: 28, z: 70, dir: 'e', talk: 'pecheur_petales' }).npc({ id: 'promeneur_pe', look: 'nomade', x: 80, z: 65, talk: 'promeneur_petales' });
  b.npc({ id: 'rp1', look: 'fermier:3', x: 39, z: 51, dir: 's', trainer: 'rp1', sight: 3 }).npc({ id: 'rp2', look: 'enfant_b:4', x: 79, z: 24, dir: 'e', trainer: 'rp2', sight: 4 }).npc({ id: 'rp3', look: 'enfant_a:2', x: 38, z: 44, dir: 'n', trainer: 'rp3', sight: 3 }).npc({ id: 'rp4', look: 'pecheur:3', x: 49, z: 70, dir: 's', trainer: 'rp4', sight: 3 }).npc({ id: 'rp5', look: 'villageoise:3', x: 88, z: 73, dir: 'n', trainer: 'rp5', sight: 6 });
  b.chest('pet1', 46, 19, 'verre', 4).chest('pet2', 73, 50, 'infusion', 2).chest('pet3', 45, 31, 'eclat_sagesse', 1).chest('pet4', 27, 29, 'plume_or', 1).chest('pet5', 9, 74, 'gourde', 1).chest('pet6', 63, 75, 'coquille', 1).chest('pet7', 32, 80, 'argent', 3).chest('pet8', 88, 40, 'eveil', 1).chest('peth1', 29, 44, 'baie', 3, true).chest('peth2', 75, 14, 'miel', 1, true).chest('peth3', 58, 61, 'poussiere', 1, true);
  b.trigger(46, 24, 4, 3, 'fleur_crete', { cond: 'q:petales==1 & !fl_crete' }).trigger(50, 71, 3, 3, 'fleur_ile', { cond: 'q:petales==1 & !fl_ile' });
  return b.spawn(3, 24).pli([[46, 38, 50, 44, 55]], [26, 71, 37, 83]).done();
};
/** Passage des Racines : les galeries courent sous le plateau, d'une gueule à l'autre ; la salle des racines est à l'étage, par l'est, et l'on en redescend d'un bond. Le recoin de l'ouest est pris dans les ronces. */
export const terrier = () => {
  const b = new MB('terrier', 'Passage des Racines', 'grotte', 50, 34, { ground: 'grotte', side: 'f_grotte', music: 'grotte', sub: 'Au-dessus, quelqu’un marche', seed: 227, base: 4, dark: .56, indoor: true, amb: 'grotte' });
  // la galerie monte en travers jusqu'au nord-est, puis redescend sur elle-même ; la salle des racines la surplombe
  const mare = E(26.6, 27.4, 3.4, 2, .2), haut = or(ruban([[39, 7, 6], [31, 6, 6], [24, 9.6, 8], [21, 13, 6]]), R(37, 7, 6, 5), R(18, 12, 7, 4)), ouest = or(E(7.4, 15.4, 6, 4.4, .1), R(4, 17, 4, 5));
  const sol = strates(b, [[or(R(7, 29, 5, 5), ruban([[9.5, 31, 5], [11, 26, 6], [18, 25, 6], [26, 26, 7], [32, 22, 6], [36, 16, 6], [42, 15.4, 6], [44, 21, 6], [39, 26, 6], [37.5, 31, 5]]), R(35, 29, 5, 5), R(18, 16, 7, 8), R(37, 11, 5, 5), R(4, 21, 2, 8), R(4, 27, 6, 3)), 1], [or(haut, ouest), 3]]);
  // un éboulement coupe la galerie : on le dégage depuis l'est
  b.each(and(sol, R(15, 18, 2, 13)), (i, _x, z) => { if (z < 24 || z > 26) { b.m.solid[i] = 1; b.m.height[i] = 3; b.m.ground[i] = b.void(); } }).each(R(6, 21, 1, 6), i => { b.m.solid[i] = 1; b.m.height[i] = 4; b.m.ground[i] = b.void(); }); b.porte('te_v', 'e_te_l', 'gravats', [[15, 24], [15, 25], [15, 26]]).enigme('levier', 'te_l', 18, 23, { txt: 'Un étai retient l’éboulis. Il suffit de le basculer.' });
  b.lake(and(mare, sol), 'galets', 'pierre').path([[9.5, 33], [10, 27], [17, 25], [26, 25], [32, 22], [36, 16], [42, 15.6], [44, 21], [39, 26], [37.5, 33]], 2, 'pierre').path([[9, 28], [5, 28], [5, 18]], 2, 'pierre').path([[21, 12], [24, 9.6], [31, 6.6], [38, 8], [38, 15]], 2, 'pierre'); b.stairs(4, 21, 'n', 2).stairs(37, 12, 'n', 2); devale(b, 20, 14); b.block('ter_o', 'ronces', [[4, 25], [5, 25]]);
  for (const [x, z, s] of [[12, 23, .9], [21, 28, 1], [34, 24, 1.1], [46, 19, 1], [20, 8, 1.1], [30, 27, .8]] as [number, number, number][]) b.prop('cristaux', x + .5, z + .5, { s });
  b.props('torche', [[7, 30], [39, 30]]).prop('fleurs_r', 24.5, 7.6, { s: 1.7 }).light(24.5, 7.8, 1, 0xff9ad0, 6, 4);
  b.zone(1, 'racines', and(sol, not(or(mare, R(6, 28, 7, 6), R(34, 28, 7, 6))))).scatter([['stalagmite', 3], ['rocher2', 3], ['souche', 2]], .07, sol, { gap: 1, sep: 1 }).scatter([['petits_champi', 5], ['champi_bleu', 2], ['fougere', 2]], .1, sol, { gap: 1 });
  b.npc({ id: 'rp6', look: 'mineur_h', x: 33, z: 19, dir: 's', trainer: 'rp6', sight: 3 }).chest('ter1', 5, 13, 'veilleuse_poche', 1).chest('ter4', 11, 16, 'or', 2).chest('ter2', 41, 7, 'argent', 2).chest('ter3', 28, 5, 'poussiere', 1);
  b.trigger(23, 7, 3, 3, 'fleur_racines', { cond: 'q:petales==1 & !fl_racines' });
  b.warp(7, 33.2, 5, .8, 'petales', 33.5, 60.2, 's').warp(35, 33.2, 5, .8, 'petales', 64.5, 60.2, 's');
  return b.spawn(9, 31).pli([]).done();
};
