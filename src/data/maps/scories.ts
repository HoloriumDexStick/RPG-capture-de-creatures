import { MB, R, E, or, not, and, N, ruban, Shape } from '../../world/builder'; import { P, souple, etage, boiser, bord, pied, clairiere, combler, devale, barre } from './outils';
const SABLE: [string, number][] = [['rocher_gres', 5], ['cactus', 2], ['rocher2', 2]], CENDRE: [string, number][] = [['rocher_lave', 4], ['charbon', 2], ['rocher2', 5]];
/**
 * Route des Scories, d'Ambrelune à Fournaise : le sable noircit pas à pas, et la terre se réchauffe.
 *  - au nord, la route contourne une table de grès par l'ouest ou par l'est ; une piste mène au Tombeau des Sabliers ;
 *  - au milieu, un mur de tourbillons, entre deux parois : le désert ne laisse passer que ceux qui portent son Voile ;
 *  - au sud, la cendre : une coulée de lave que l'on contourne par sa pointe, ou que l'on franchit sur sa croûte refroidie ; une piste mène aux Thermes.
 */
export const scories = () => {
  const b = new MB('scories', 'Route des Scories', 'desert', 74, 92, { ground: 'sable', side: 'f_gres', music: 'desert', sub: 'Le sable noircit, la terre chauffe', seed: 853, amb: 'desert' });
  const nord: Shape = (x, z) => z < 41 + Math.sin(x * .23) * 3 + Math.sin(x * .7) * 1.2, table = etage(37, 17, 11, 6), cime = etage(39, 15, 5, 2.6), dos = etage(34, 54, 12, 4.6), est = etage(61, 76, 7.4, 6), o = etage(9, 41, 6, 5);
  b.paint(not(nord), 'cendre').side(not(nord), 'f_basalte').paint(and(nord, N(.24, .12)), 'savane').paint(and(not(nord), (x, z) => z < 52 + Math.sin(x * .3) * 3, N(.45, .14)), 'sable');
  b.level(or(table, dos, est, o), 3).level(cime, 5);
  const lac = E(13, 77, 8, 5, .12), coulee = or(ruban([[13, 76, 4], [22, 73, 4], [27, 72, 3.4]]), ruban([[32, 71.6, 3.4], [39, 70, 4], [46, 71, 3.6]]));
  b.lave(or(lac, coulee));
  const va = (p: P[], w = 2, g = 'terre') => b.path(souple(p), w, g);
  va([[38, 0], [38, 6], [29, 8], [20, 10], [15, 17], [17, 25], [26, 28], [36, 27], [44, 30], [45.5, 37], [44, 43]], 3); va([[38, 6], [49, 8], [58, 14], [58, 22], [51, 28], [44, 30]]); va([[15, 17], [8, 22], [0, 25]], 3);
  va([[25, 17], [31, 18], [39, 20], [45, 18]]); va([[39, 17], [40, 14]]);
  va([[44, 43], [36, 45], [25, 45], [16, 49], [13, 57], [20, 63], [32, 62], [45, 61], [55, 65], [56, 72], [51, 78], [41, 81], [38, 92]], 3); va([[44, 43], [54, 45], [62, 50], [63, 57], [55, 61], [45, 61]], 2); va([[63, 55], [68, 55], [74, 56]], 3);
  va([[20, 63], [28, 67], [29.6, 74], [33, 80], [41, 81]], 2); va([[24, 54], [34, 53.4], [42, 54]], 2); va([[16, 49], [9, 48], [8.6, 45]], 2); va([[8.6, 43], [8.6, 39]], 2); va([[54, 78], [59, 77], [63, 74]], 2);
  b.stairs(25, 17, 'e', 2).stairs(39, 18, 'n', 2).stairs(21, 53, 'e', 2).stairs(8, 46, 'n', 2).stairs(53, 77, 'e', 2);
  devale(b, 44, 21); devale(b, 39, 57);
  clairiere(b, or(E(38, 14.6, 3, 1.6), E(9, 39, 3, 2.4), E(62, 74, 4, 3), E(60, 26, 2.6, 2.4), E(20, 34, 3, 2), E(35, 54, 11, 3), E(26, 80, 3, 2), E(61, 77, 5, 4)));
  b.zone(1, 'desert', and(or(E(27, 5, 4, 2, .2), E(10, 13, 3, 3, .3), E(51, 14, 3, 3, .3), E(23, 24, 3, 2, .3), E(48, 24, 3, 2, .2), E(30, 22, 3, 1.6, .2)), nord), ['herbe_seche']).zone(2, 'scories', and(or(E(30, 48.4, 5, 1.6, .3), E(18, 57, 3, 3, .3), E(52, 50, 4, 3, .3), E(38, 65, 5, 1.8, .3), E(60, 67, 2.4, 3, .3), E(46, 76, 4, 1.8, .3), E(34, 53, 7, 2, .3), E(26, 78, 4, 2, .3), E(60, 78, 3, 2, .3)), not(nord), not(or(lac, coulee))), ['herbe_cendre']);
  const lave = or(lac, coulee), semis = (s: Shape, L: [string, number][]) => boiser(b, L, (x, z) => !s(x, z) || lave(x, z) || bord(lave)(x, z), { nord: 3, cote: 2, sud: 2 }); const lisse: Shape = (x, z) => Math.min(x, z, b.W - 1 - x, b.H - 1 - z) < 3 + Math.sin(x * .4 + z * .3) && !b.m.path[b.i(x, z)] && !lave(x, z); b.mass(and(lisse, nord), SABLE, .7).mass(and(lisse, not(nord)), CENDRE, .7); semis(nord, SABLE); boiser(b, CENDRE, (x, z) => nord(x, z) || lave(x, z) || bord(lave)(x, z), { nord: 5, cote: 4, sud: 4 });
  b.prop('obelisque', 5.4, 21.4).prop('obelisque', 5.4, 28.6).prop('arche_gres', 28, 12.8, { s: .8 }).props('ossements', [[50, 32], [22, 60], [47, 67]]).props('colonne_brisee', [[11, 24], [40, 13], [52, 12]]).props('borne', [[33, 5], [20, 20], [49, 34], [39, 47], [17, 60], [59, 60]]).props('brasero', [[52, 82], [35, 84]]).deco([['cairn', 60, 18], ['cairn', 48, 47], ['cairn', 10, 55], ['cairn', 32, 82], ['tente', 32, 31], ['jarre', 30, 31], ['banc', 40, 24], ['charrette', 50, 63]]);
  for (const [x, z] of [[24, 70], [43, 67.6], [9, 70.6], [21, 80], [50, 69]] as P[]) if (!lave(Math.floor(x), Math.floor(z))) b.prop('rocher_lave', x, z);
  b.scatter([['rocher2', 3], ['buisson_sec', 3], ['cactus2', 2]], .2, and(pied(b), nord), { edge: true }).scatter([['rocher_lave', 3], ['rocher2', 3], ['herbe_cendre', 3]], .24, and(pied(b), not(nord)), { edge: true }).scatter([['cactus', 3], ['cactus2', 2], ['buisson_sec', 3]], .035, nord, { gap: 1, sep: 2 }).scatter([['charbon', 3], ['rocher_lave', 1], ['buisson_sec', 2]], .035, not(nord), { gap: 1, sep: 2 }).scatter([['herbe_cendre', 1]], .07, not(nord), { on: ['cendre'] });
  b.sign(41, 4, 'ROUTE DES SCORIES\nNord : Ambrelune. Sud : Thermes de Cendre et Fournaise.\nSi le vent se lève, s’asseoir. S’il se lève encore, rentrer.').sign(9, 19, 'Ouest : Tombeau des Sabliers.\nOn n’y entre pas pour être à l’heure.').sign(48, 33, 'LE MUR DU VENT\nPar ordre de Dunya : personne ne passe sans le Voile.').sign(67, 52, 'Est : Thermes de Cendre. L’eau est à point.').sign(43, 84, 'Sud : Fournaise.\nCouvrez vos oreilles. Pétronille travaille.');
  b.block('sc_t', 'tempete', [[43, 37], [44, 37], [45, 37], [46, 37], [47, 37]]).block('sc_r', 'rocher_fele', [[8, 47], [9, 47]]).block('sc_f', 'feu', [[56, 77], [56, 78]]);
  barre(b, R(3, 36, 68, 4), [], SABLE, 1); b.each(R(43, 34, 5, 8), i => { b.m.solid[i] = 0; b.m.path[i] = 1; }); barre(b, R(56, 69, 1, 14), [[56, 77], [56, 78]], [['rocher2', 3], ['rocher_lave', 2]], 3);
  b.warp(36, 0, 5, .8, 'ambrelune', 37.5, 63.4, 'n').warp(0, 23, .8, 5, 'tombeau', 63.4, 27, 'o').warp(73.2, 54, .8, 5, 'thermes', 2.6, 52.5, 'e').warp(36, 91.2, 5, .8, 'fournaise', 36.5, 2.6, 's');
  b.npc({ id: 'nomade_sc', look: 'nomade:4', x: 34, z: 30, dir: 's', talk: 'nomade_scories' }).npc({ id: 'rival_sc', look: 'rival', x: 42, z: 47, dir: 's', talk: 'nael_scories', show: '!nael_sc' });
  b.npc({ id: 'sc1', look: 'nomade:2', x: 24, z: 9, dir: 's', trainer: 'sc1', sight: 3 }).npc({ id: 'sc2', look: 'enfant_a:4', x: 55, z: 23, dir: 'n', trainer: 'sc2', sight: 4 }).npc({ id: 'sc3', look: 'mineur:3', x: 27, z: 43, dir: 's', trainer: 'sc3', sight: 3 }).npc({ id: 'sc4', look: 'forgeron', x: 47, z: 64, dir: 'n', trainer: 'sc4', sight: 3 }).npc({ id: 'sc5', look: 'montagnard:4', x: 33, z: 77, dir: 'o', trainer: 'sc5', sight: 3 });
  b.chest('sc1', 40, 13, 'argent', 5).chest('sc2', 9, 38, 'eclat_sagesse', 4).chest('sc3', 31, 52, 'infusion', 3).chest('sc4', 64, 73, 'abysse', 3).chest('sc5', 44, 53, 'heures', 3).chest('sch1', 60, 27, 'perle', 1, true).chest('sch2', 20, 34, 'plume_or', 1, true).chest('sch3', 26, 81, 'or', 2, true);
  combler(b, 38, 4, SABLE, [45, 44], [34, 54], [38, 88]);
  return b.spawn(38, 4).done();
};
/**
 * Thermes de Cendre : quatre vasques en gradins, un torrent d'eau chaude au milieu, et des geysers pour ascenseurs.
 *  - le torrent coupe chaque gradin en deux ; les deux rives ne se rejoignent qu'en bas, par le pont, et tout en haut, à la source ;
 *  - rive ouest : un premier geyser souffle toujours ; la vanne du haut réveille celui de l'autre rive ;
 *  - rive est : la seconde vanne donne assez de pression au grand geyser, qui mène à la source.
 */
export const thermes = () => {
  const b = new MB('thermes', 'Thermes de Cendre', 'thermes', 68, 66, { ground: 'sable', side: 'f_gres', music: 'lagune', sub: 'On y monte comme un bouchon', seed: 877, amb: 'desert' });
  const g = (z0: number, a: number): Shape => (x, z) => z + .5 < z0 + Math.sin(x * .19 + a) * 1.8 + Math.sin(x * .47 + a) * .6, g3 = g(43, 0), g5 = g(29.5, 2), g7 = g(16, 4); b.level(g3, 3).level(g5, 5).level(g7, 7);
  b.paint(N(.4, .13), 'galets').paint(and(N(.3, .12, 6), (_x, z) => z > 44), 'cendre').paint(and(g7, N(.6, .16, 3)), 'cendre');
  const torrent = ruban([[34, 8, 5], [34, 15, 4], [33, 21, 5], [34, 29, 4], [35, 35, 5], [34, 43, 4], [33, 49, 5], [36, 56, 4.4], [35, 66, 4.4]]), vasques = or(E(34, 8, 7, 3, .12), E(33, 22.4, 7, 3, .12), E(35, 36, 7.4, 3, .12), E(32, 50, 8, 3.4, .12), E(15, 36, 5, 2.4, .12), E(54, 22.4, 4.6, 2.4, .12), E(13, 57, 5, 2.4, .12), E(55, 52, 5, 2.6, .12)), eau = or(torrent, vasques);
  b.lake(eau, 'galets', 'galets');
  const va = (p: P[], w = 2, s = 'terre') => b.path(souple(p), w, s);
  va([[0, 52], [6, 51], [13, 50], [19, 53], [24, 57.4], [32, 58], [44, 58], [50, 58], [60, 56], [62, 49], [55, 47], [47, 47]], 3); va([[13, 50], [11, 47]]);
  va([[11, 43], [10, 40], [8, 36], [9, 33]]); va([[10, 40], [18, 40], [26, 38]]); va([[26, 38], [25, 33], [18, 31.6]]);
  va([[9, 26], [15, 25], [22, 26], [24, 22]]); va([[15, 25], [13, 21], [18, 19]]); va([[9, 26], [6, 21]]);
  va([[47, 40], [53, 39], [60, 38], [61, 33]]); va([[53, 39], [46, 36], [45, 32]]); va([[61, 28], [60, 24], [58, 18.6], [49, 19.6], [45, 25]]);
  va([[22, 13], [18, 9], [24, 5], [33, 3.6], [43, 5], [47, 10], [52, 12]]); va([[18, 9], [11, 9]]);
  b.pont(33, 57, 'eo'); b.stairs(10, 44, 'n', 2).stairs(60, 30, 'n', 2); devale(b, 24, 26); devale(b, 49, 26); devale(b, 52, 41);
  b.enigme('geyser', 'th_g1', 9, 33, { vers: [9, 27] }).enigme('geyser', 'th_g2', 47, 47, { vers: [47, 40], si: 'e_th_v1' }).enigme('geyser', 'th_g3', 22, 22, { vers: [22, 13], si: 'e_th_v1 & e_th_v2' });
  b.enigme('levier', 'th_v1', 6, 20, { txt: 'Une vanne de bronze. L’eau gronde sous les pierres, puis file vers l’autre rive.' }).enigme('levier', 'th_v2', 49, 18, { txt: 'La seconde vanne. Quelque part sur l’autre rive, une bouche de pierre se racle la gorge.' });
  va([[22, 22], [24, 23]]); clairiere(b, or(E(11, 8.6, 3, 2), E(52, 11.6, 3, 2), E(6, 21, 2.4, 2.4), E(18, 31.4, 3, 1.6), E(62, 60, 2.6, 2), E(7, 61, 3, 2)));
  b.zone(1, 'thermes', and(or(E(20, 46.6, 5, 1.6, .3), E(5, 57, 2.4, 3, .3), E(48, 61, 6, 2, .3), E(64, 53, 2, 4, .3), E(20, 36, 3, 2, .3), E(56, 36, 4, 1.8, .3), E(16, 22, 3, 2, .3), E(63, 23, 2.4, 3, .3), E(27, 11, 4, 1.6, .3), E(43, 9, 3, 2, .3)), not(eau)), ['herbe_seche', 'herbe']).zone(2, 'thermes', eau);
  barre(b, R(14, 2, 1, 15), [[14, 8], [14, 9], [14, 10]], [['rocher_gres', 3], ['rocher2', 1]], 7);
  b.border([['rocher_gres', 3], ['pin', 3], ['rocher2', 2]], 3); boiser(b, [['pin', 3], ['rocher_gres', 3], ['rocher2', 2], ['buisson_sec', 2]], (x, z) => eau(x, z) || bord(eau)(x, z), { nord: 3 });
  b.house({ x: 17, z: 59, w: 5, d: 3, h: 2.2, wall: 'planches', roof: 't_chaume', door: 2 }).house({ x: 25, z: 45, w: 4, d: 3, h: 2.1, wall: 'planches', roof: 't_chaume', door: 1.5 }); b.path([[19.6, 62.6], [23, 62], [24, 58]], 2); b.path([[26.6, 48.6], [23, 50], [20, 53]], 2);
  b.props('lampion', [[8, 49], [23, 60], [42, 55], [59, 58], [13, 42], [44, 38]]).props('torche', [[27, 40], [57, 41], [20, 28], [26, 4]]).deco([['banc', 18, 49], ['banc', 47, 55], ['banc', 21, 41], ['panier', 20, 55], ['jarre', 22, 46], ['jarre', 58, 54], ['tonneau', 30, 46], ['cairn', 9, 11], ['cairn', 51, 14], ['cairn', 62, 41], ['carillon', 44, 6], ['parasol', 44, 52], ['parasol', 24, 53]]);
  b.scatter([['rocher2', 4], ['rocher', 1]], .13, bord(eau), { edge: true, gap: 1 }).scatter([['roseaux', 1]], .1, bord(eau), { gap: 1 }).scatter([['rocher2', 3], ['buisson_sec', 2], ['fougere', 2]], .3, pied(b), { edge: true }).scatter([['pin', 2], ['buisson_sec', 3], ['ajonc', 2]], .035, undefined, { gap: 1, sep: 2 }).scatter([['herbe_seche', 3], ['fleurs_r', 1]], .08);
  b.sign(5, 48, 'THERMES DE CENDRE\nOuest : Route des Scories.\nBain chaud, bain très chaud, bain déconseillé.').sign(7, 31, 'GEYSER\nPlacez-vous au centre. Pliez les genoux. Pensez à autre chose.').sign(44, 46, 'Geyser de l’Est. Hors service sans la vanne du haut, rive ouest.').sign(20, 24, 'Grand geyser. Il lui faut ses deux vannes.');
  b.warp(0, 50, .8, 5, 'scories', 71.4, 56.5, 'o');
  b.npc({ id: 'baigneuse', look: 'ancienne:2', x: 24, z: 55, dir: 'n', talk: 'doyenne_bains' }).npc({ id: 'baigneur', look: 'ancien:4', x: 46, z: 54, dir: 'n', talk: 'baigneur' }).npc({ id: 'baignade', look: 'enfant_b:4', x: 16, z: 41, talk: 'enfant_bains', move: 'flane' });
  b.npc({ id: 'th1', look: 'pecheur:2', x: 57, z: 57, dir: 'o', trainer: 'th1', sight: 4 }).npc({ id: 'th2', look: 'villageoise:4', x: 23, z: 36, dir: 's', trainer: 'th2', sight: 3 }).npc({ id: 'th3', look: 'garde:3', x: 56, z: 20, dir: 'o', trainer: 'th3', sight: 4 }).npc({ id: 'et14', look: 'eteigneur', x: 32, z: 4, dir: 'o', trainer: 'et14', talk: 'eteigneur_source', sight: 5, show: '!t_et14' });
  b.block('th_f', 'feu', [[14, 8], [14, 9], [14, 10]]).chest('th1', 18, 30, 'argent', 5).chest('th2', 52, 10, 'or', 4).chest('th3', 62, 61, 'infusion', 3).chest('th4', 10, 8, 'elixir', 2).chest('th5', 46, 26, 'eclat_sagesse', 3).chest('th6', 7, 62, 'heures', 2).chest('thh1', 62, 38, 'perle', 1, true).chest('thh2', 27, 32, 'nectar', 3, true);
  combler(b, 4, 52, [['pin', 3], ['rocher_gres', 3]]);
  return b.spawn(4, 52).done();
};
