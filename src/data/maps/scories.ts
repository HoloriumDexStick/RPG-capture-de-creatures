import { MB, R, E, or, not, and, N, ruban, Shape } from '../../world/builder'; import { P, souple, etage, boiser, bord, pied, clairiere, combler, devale, barre, tailler } from './outils';
const SABLE: [string, number][] = [['rocher_gres', 5], ['cactus', 2], ['rocher2', 2]], CENDRE: [string, number][] = [['rocher_lave', 4], ['charbon', 2], ['rocher2', 5]];
/**
 * Route des Scories, d'Ambrelune à Fournaise. Le grès, puis la cendre ; et un fleuve de lave qui coupe la carte.
 *  - il a une source : la Petite Bouche, un cratère à l'est, dont la lave tombe dans un bassin ; là, elle se sépare en deux bras, qui se rejoignent à l'ouest et filent vers la mer ;
 *  - au nord, la route file tout droit jusqu'à un mur de tourbillons ; à l'ouest, une corniche rompue mène au Tombeau des Sabliers, et une grille s'ouvre au retour ;
 *  - premier bras : une langue de croûte d'une case de large s'avance dans la lave, et s'arrête trop tôt. Il y manque une pierre ;
 *  - entre les deux bras, une île : la vanne, en haut des rochers, rend son souffle au geyser ;
 *  - second bras : on la passe dans les airs.
 */
export const scories = () => {
  const b = new MB('scories', 'Route des Scories', 'desert', 74, 92, { ground: 'sable', side: 'f_gres', music: 'desert', sub: 'Le sable noircit, la terre chauffe', seed: 853, amb: 'desert' });
  const nord: Shape = (x, z) => z < 39 + Math.sin(x * .23) * 3 + Math.sin(x * .7) * 1.2, noir = not(nord);
  const bassin = E(63, 73.6, 8.4, 4.4, .1), fleuve = ruban([[3, 67, 9], [-3, 68, 11]]), c1 = or(ruban([[59, 71, 6], [52, 65, 6], [44, 61, 6.4], [33, 59.5, 6], [22, 59.5, 6], [11, 62, 6.4], [3, 66, 8]]), fleuve), c2 = or(bassin, ruban([[59, 75, 6.4], [50, 77, 6.4], [38, 76, 6], [26, 76, 6.4], [13, 74, 7], [3, 69, 8]])), cratere = E(63, 63, 4.4, 2, .06), chute = R(60, 63, 6, 7), bouche = or(cratere, chute);
  const bas: Shape = or(R(35, 0, 7, 6), E(38, 7, 7, 4, .14), ruban([[39, 10, 5], [41, 19, 5], [44, 27, 5], [44.5, 33, 5]]), R(42, 32, 5, 9), E(10, 27, 7.6, 4.4, .14), R(0, 23, 6, 5), ruban([[16, 28, 4], [25, 30, 4]]), R(24, 29, 5, 2), ruban([[30, 30, 4], [37, 29, 4], [43, 28, 4]]), E(44, 44, 12, 4.6, .14), ruban([[34, 45, 4.4], [24, 45, 5], [16, 47, 4.4]]), ruban([[54, 45, 5], [63, 50, 5], [69, 55, 5]]), R(68, 54, 6, 5), ruban([[40, 47, 5], [36, 53, 5]]), E(35, 53.6, 6.4, 3.6, .1), c1, R(33, 56, 1, 9), E(33, 66, 6, 3, .1), ruban([[25, 67, 4.4], [34, 67, 4.4], [44, 69, 5], [52, 71, 4.4]]), c2, E(44, 84.6, 11, 3.6, .12), ruban([[41, 85, 5], [38, 90, 5]]), R(36, 88, 5, 4), ruban([[33, 85, 4], [25, 85, 4]]), E(22, 85, 4, 2.6, .12), R(54, 84, 5, 2), E(63, 86, 5.4, 2.8, .12));
  const haut: Shape = or(ruban([[29, 7, 5], [22, 7, 5]]), E(20, 8, 5, 3.6, .14), R(15, 10, 1, 7), ruban([[20, 8, 4], [15.5, 9, 3.4]]), E(14, 19, 5, 3.6, .12), ruban([[45, 18.6, 4], [49, 18, 4.4], [56, 17, 5]]), E(59, 17, 6, 4.4, .14), R(60, 9, 2, 5), E(61, 7, 6, 3, .12), E(15.5, 67.4, 5.4, 3, .1), R(15, 65, 8, 4));
  tailler(b, [[bas, 1], [haut, 3], [bouche, 6]], (x, z) => nord(x, z) ? N(.3, .12)(x, z) ? 'sable' : 'savane' : 'f_basalte', (x, z) => z < 46 && nord(x, z) ? SABLE : CENDRE); b.side(noir, 'f_basalte'); const sol = or(bas, haut);
  b.paint(and(sol, noir), 'cendre').paint(and(sol, nord, N(.24, .12)), 'savane').paint(and(sol, noir, (x, z) => z < 49 + Math.sin(x * .3) * 2, N(.42, .14)), 'sable');
  // la langue de croûte : une case de large, de la lave des deux côtés, et une brèche
  const langue: Shape = (x, z) => x === 33 && z > 55 && z < 65, lave = or(and(or(c1, c2), not(langue), not(haut)), bouche), breche = b.i(33, 60); b.lave(lave).paint(langue, 'cendre'); b.each(langue, i => { b.m.path[i] = 1; }); b.each(R(33, 60, 1, 1), i => { b.m.water[i] = b.m.solid[i] = 1; b.m.path[i] = 0; }).paint(R(33, 60, 1, 1), 'lave'); void breche;
  const va = (p: P[], w = 2, g = 'terre') => b.path(souple(p).filter(([x, z]) => !lave(Math.floor(x), Math.floor(z))), w, g);
  va([[38, 0], [38, 8], [41, 19], [44, 27], [44.5, 43]], 3); va([[36, 7], [31, 7], [21, 8]]); va([[14, 19], [13, 24], [8, 26], [0, 25]]); va([[14, 28], [25, 30], [37, 29], [43, 28]]); va([[43, 20], [49, 18], [58, 17], [61, 13], [61, 8]]);
  va([[44, 43], [54, 45], [63, 50], [69, 55], [74, 56]]); va([[44, 45], [40, 47], [35, 53]]); va([[42, 45], [24, 45], [16, 47]]); va([[52, 71], [44, 69], [33, 67], [24, 67], [15, 67]]); va([[41, 84], [38, 89], [38, 92]]); va([[41, 85], [52, 85], [63, 86]]); va([[40, 85], [25, 85]]);
  b.stairs(32, 6, 'o', 2).stairs(13, 23, 'n', 2).stairs(46, 18, 'e', 2).stairs(21, 66, 'o', 2);
  b.enigme('trou', 'sc_t1', 15, 13, { txt: 'La pierre comble la corniche. On passe, un pied devant l’autre.' }).enigme('bloc', 'sc_b1', 20, 8, { aspect: 'pierre' });
  b.enigme('levier', 'sc_g1', 21, 28, { txt: 'La chaîne se déroule. À l’est, une grille remonte : la route est plus courte, maintenant.' }).porte('sc_g', 'e_sc_g1', 'grille', [[26, 29], [26, 30]]);
  b.enigme('trou', 'sc_t2', 33, 60, { txt: 'La roche siffle, fume, et noircit. La langue de croûte touche enfin l’autre rive.' }).enigme('bloc', 'sc_b2', 37, 53, { aspect: 'pierre' });
  b.enigme('levier', 'sc_v1', 12, 67, { txt: 'Une vanne de fonte, brûlante. Loin sous la cendre, quelque chose se remet à pousser.' }).enigme('geyser', 'sc_y1', 41, 70, { vers: [42, 84], si: 'e_sc_v1' }).enigme('geyser', 'sc_y2', 47, 83, { vers: [44, 69] });
  b.zone(1, 'desert', and(or(E(40, 14, 2, 4, .3), E(45, 24, 2, 3, .3), E(20, 8, 4, 2.4, .3), E(13, 19, 4, 2, .3), E(7, 28, 4, 2, .3), E(36, 29, 4, 1.6, .3), E(57, 18, 4, 2.4, .3)), sol, nord), ['herbe_seche']).zone(2, 'scories', and(or(E(38, 43, 4, 2.6, .3), E(25, 45, 5, 2, .3), E(62, 49, 4, 2.4, .3), E(31, 67, 4, 1.8, .3), E(47, 70, 4, 1.6, .3), E(15, 69, 3, 1.2, .3), E(47, 85, 5, 2.4, .3), E(29, 85, 3, 2, .3)), sol, noir, not(or(lave, langue))), ['herbe_cendre']);
  b.prop('obelisque', 5.4, 24.4).props('ossements', [[43, 16], [17, 46], [50, 72]]).props('colonne_brisee', [[19, 7], [57, 19]]).props('borne', [[35, 5], [51, 43], [44, 86]]).props('torche', [[37, 86], [47, 86]]).deco([['cairn', 63, 19], ['cairn', 52, 46], ['cairn', 30, 65], ['banc', 41, 6]]);
  b.scatter([['rocher2', 3], ['buisson_sec', 3], ['cactus2', 2]], .2, and(pied(b), nord), { edge: true }).scatter([['rocher_lave', 3], ['rocher2', 3], ['herbe_cendre', 3]], .2, and(pied(b), noir, not(langue)), { edge: true }).scatter([['cactus', 3], ['cactus2', 2], ['buisson_sec', 3]], .035, nord, { gap: 1, sep: 2 }).scatter([['charbon', 2], ['rocher_lave', 2], ['buisson_sec', 2]], .03, and(noir, not(langue), not(E(35, 53.6, 7, 4))), { gap: 1, sep: 2 }).scatter([['herbe_cendre', 1]], .07, noir, { on: ['cendre'] });
  b.sign(41, 4, 'ROUTE DES SCORIES\nNord : Ambrelune. Sud, tout droit : Fournaise.\nTout droit, c’est une façon de parler.').sign(17, 27, 'Ouest : Tombeau des Sabliers.\nOn n’y entre pas pour être à l’heure.').sign(45, 29, 'LE MUR DU VENT\nPar ordre de Dunya : personne ne passe sans le Voile.').sign(62, 49, 'Est : Thermes de Cendre. L’eau est à point.').sign(37, 51, 'FLEUVE DE BRAISE, BRAS DU MATIN\nIl descend de la Petite Bouche, à l’est. Il a mangé le pont, puis la pancarte du pont. Ceci est la troisième.').sign(38, 66, 'BRAS DU SOIR\nUn seul passage : par-dessus. Vanne en haut des rochers, à l’ouest.').sign(43, 86, 'Sud : Fournaise.\nCouvrez vos oreilles. Pétronille travaille.');
  b.block('sc_t', 'tempete', [[42, 35], [43, 35], [44, 35], [45, 35], [46, 35]]).block('sc_r', 'rocher_fele', [[60, 12], [61, 12]]).block('sc_f', 'feu', [[56, 84], [56, 85]]);
  b.warp(36, 0, 5, .8, 'ambrelune', 37.5, 63.4, 'n').warp(0, 23, .8, 5, 'tombeau', 63.4, 27, 'o').warp(73.2, 54, .8, 5, 'thermes', 2.6, 52.5, 'e').warp(36, 91.2, 5, .8, 'fournaise', 36.5, 2.6, 's');
  b.npc({ id: 'nomade_sc', look: 'nomade:4', x: 41, z: 30, dir: 's', talk: 'nomade_scories' }).npc({ id: 'rival_sc', look: 'rival', x: 41, z: 43, dir: 'e', talk: 'nael_scories', show: '!nael_sc' });
  b.npc({ id: 'sc1', look: 'nomade:2', x: 25, z: 6, dir: 's', trainer: 'sc1', sight: 3 }).npc({ id: 'sc2', look: 'enfant_a:4', x: 56, z: 16, dir: 's', trainer: 'sc2', sight: 4 }).npc({ id: 'sc3', look: 'mineur:3', x: 27, z: 44, dir: 's', trainer: 'sc3', sight: 3 }).npc({ id: 'sc4', look: 'forgeron', x: 49, z: 69, dir: 's', trainer: 'sc4', sight: 3 }).npc({ id: 'sc5', look: 'montagnard:4', x: 38, z: 84, dir: 's', trainer: 'sc5', sight: 3 });
  b.chest('sc1', 60, 6, 'argent', 5).chest('sc2', 13, 47, 'eclat_sagesse', 4).chest('sc3', 16, 65, 'infusion', 3).chest('sc4', 65, 86, 'abysse', 3).chest('sc5', 63, 16, 'heures', 3).chest('sch1', 53, 72, 'perle', 1, true).chest('sch2', 5, 27, 'plume_or', 1, true).chest('sch3', 21, 85, 'or', 2, true);
  return b.spawn(38, 4).pli([[40, 24, 40, 30, -40], [36, 66, 38, 28, 28]]).done();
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
  // la grande source jaillit à l'est ; le trop-plein du bain de l'est rejoint le torrent en biais
  const torrent = ruban([[45, 7.4, 5], [42, 14, 4], [36, 20, 5], [37.5, 28, 4], [31.6, 35, 5], [33.4, 43, 4], [29.6, 50, 5], [35, 56, 4.4], [40, 61, 4], [38, 67, 4.4]]), bras = ruban([[54, 53, 5], [48, 51.6, 5], [41, 54, 5], [33, 51, 5]]), vasques = or(E(46, 8, 6, 2.8, .2), E(35.4, 21.4, 5.6, 3, .2), E(32, 36.4, 5, 3, .2), E(29.4, 50.4, 5.4, 3.4, .2), E(15, 36, 5, 2.4, .2), E(54, 22.4, 4.6, 2.4, .2), E(10.6, 57.2, 4.4, 2.4, .2), E(55, 52.4, 4.6, 4.2, .2)), eau = or(torrent, bras, vasques);
  b.lake(eau, 'galets', 'galets');
  const va = (p: P[], w = 2, s = 'terre') => b.path(souple(p), w, s);
  va([[0, 52], [6, 51], [13, 50], [19, 53], [24, 57.4], [32, 58], [44, 58], [50, 58], [60, 56], [62, 49], [55, 47], [47, 47]], 3); va([[13, 50], [11, 47]]);
  va([[11, 43], [10, 40], [8, 36], [9, 33]]); va([[10, 40], [18, 40], [26, 38]]); va([[26, 38], [25, 33], [18, 31.6]]);
  va([[9, 26], [15, 25], [22, 26], [24, 22]]); va([[15, 25], [13, 21], [18, 19]]); va([[9, 26], [6, 21]]);
  va([[47, 40], [53, 39], [60, 38], [61, 33]]); va([[53, 39], [46, 36], [45, 32]]); va([[61, 28], [60, 24], [58, 18.6], [49, 18.6]]); va([[60, 26], [53, 26], [46, 25.6]]);
  va([[22, 13], [18, 9], [24, 5], [33, 3.8], [43, 3], [52, 5], [54, 10], [52, 13]]); va([[18, 9], [11, 9]]);
  b.pont(33, 57, 'eo'); b.stairs(10, 44, 'n', 2).stairs(60, 30, 'n', 2); devale(b, 24, 26); devale(b, 49, 26); devale(b, 52, 41);
  b.enigme('geyser', 'th_g1', 9, 33, { vers: [9, 27] }).enigme('geyser', 'th_g2', 47, 47, { vers: [47, 40], si: 'e_th_v1' }).enigme('geyser', 'th_g3', 22, 22, { vers: [22, 13], si: 'e_th_v1 & e_th_v2' });
  b.enigme('levier', 'th_v1', 6, 20, { txt: 'Une vanne de bronze. L’eau gronde sous les pierres, puis file vers l’autre rive.' }).enigme('levier', 'th_v2', 49, 18, { txt: 'La seconde vanne. Quelque part sur l’autre rive, une bouche de pierre se racle la gorge.' });
  va([[22, 22], [24, 23]]); clairiere(b, or(E(11, 8.6, 3, 2), E(52, 11.6, 3, 2), E(6, 21, 2.4, 2.4), E(18, 31.4, 3, 1.6), E(62, 60, 2.6, 2), E(7, 61, 3, 2), R(15, 57, 10, 7), R(20, 42, 10, 6)));
  b.zone(1, 'thermes', and(or(E(20, 46.6, 5, 1.6, .3), E(5, 57, 2.4, 3, .3), E(48, 61, 6, 2, .3), E(64, 53, 2, 4, .3), E(20, 36, 3, 2, .3), E(56, 36, 4, 1.8, .3), E(16, 22, 3, 2, .3), E(63, 23, 2.4, 3, .3), E(27, 11, 4, 1.6, .3), E(43, 9, 3, 2, .3)), not(eau)), ['herbe_seche', 'herbe']).zone(2, 'thermes', eau);
  barre(b, R(14, 2, 1, 15), [[14, 8], [14, 9], [14, 10]], [['rocher_gres', 3], ['rocher2', 1]], 7);
  b.house({ x: 17, z: 58, w: 6, d: 4, h: 2.6, wall: 'enduit', roof: 't_romain', door: 2.5, style: 'romain', porche: true }, 'domus', 6.5, 9.6).house({ x: 22, z: 44, w: 4, d: 3, h: 2.4, wall: 'enduit', roof: 't_romain', door: 1.5, style: 'romain' }, 'etuve', 4.5, 7.6);
  b.border([['rocher_gres', 3], ['pin', 3], ['rocher2', 2]], 3); boiser(b, [['pin', 3], ['rocher_gres', 3], ['rocher2', 2], ['buisson_sec', 2]], (x, z) => eau(x, z) || bord(eau)(x, z), { nord: 3 });
   b.path([[19.6, 62.6], [23, 62], [24, 58]], 2); b.path([[23.6, 47.6], [22.6, 50], [20, 53]], 2);
  b.props('lampion', [[8, 49], [23, 60], [44, 60.5], [59, 58], [13, 42], [44, 38]]).props('torche', [[27, 40], [57, 41], [20, 30], [26, 4]]).deco([['banc', 18, 49], ['banc', 52, 61], ['panier', 20, 55], ['jarre', 20, 47], ['jarre', 63, 55], ['cairn', 9, 11], ['cairn', 51, 14], ['cairn', 62, 41], ['carillon', 44, 6], ['parasol', 24, 53]]);
  b.scatter([['rocher2', 4], ['rocher', 1]], .13, bord(eau), { edge: true, gap: 1 }).scatter([['roseaux', 1]], .1, bord(eau), { gap: 1 }).scatter([['rocher2', 3], ['buisson_sec', 2], ['fougere', 2]], .3, pied(b), { edge: true }).scatter([['pin', 2], ['buisson_sec', 3], ['ajonc', 2]], .035, undefined, { gap: 1, sep: 2 }).scatter([['herbe_seche', 3], ['fleurs_r', 1]], .08);
  b.sign(5, 48, 'THERMES DE CENDRE\nOuest : Route des Scories.\nBain chaud, bain très chaud, bain déconseillé.').sign(7, 31, 'GEYSER\nPlacez-vous au centre. Pliez les genoux. Pensez à autre chose.').sign(44, 46, 'Geyser de l’Est. Hors service sans la vanne du haut, rive ouest.').sign(20, 24, 'Grand geyser. Il lui faut ses deux vannes.');
  b.warp(0, 50, .8, 5, 'scories', 71.4, 56.5, 'o');
  b.npc({ id: 'baigneuse', look: 'ancienne:2', x: 24, z: 55, dir: 'n', talk: 'doyenne_bains' }).npc({ id: 'baigneur', look: 'ancien:4', x: 46, z: 54, dir: 'n', talk: 'baigneur_th' }).npc({ id: 'baignade', look: 'enfant_b:4', x: 16, z: 41, talk: 'enfant_bains', move: 'flane' });
  b.npc({ id: 'th1', look: 'pecheur:2', x: 57, z: 57, dir: 'o', trainer: 'th1', sight: 4 }).npc({ id: 'th2', look: 'villageoise:4', x: 23, z: 36, dir: 's', trainer: 'th2', sight: 3 }).npc({ id: 'th3', look: 'garde:3', x: 56, z: 20, dir: 'o', trainer: 'th3', sight: 4 }).npc({ id: 'et14', look: 'eteigneur', x: 32, z: 4, dir: 'o', trainer: 'et14', talk: 'eteigneur_source', sight: 5, show: '!t_et14' });
  b.block('th_f', 'feu', [[14, 8], [14, 9], [14, 10]]).chest('th1', 18, 30, 'argent', 5).chest('th2', 52, 10, 'or', 4).chest('th3', 62, 61, 'infusion', 3).chest('th4', 10, 8, 'elixir', 2).chest('th5', 46, 26, 'eclat_sagesse', 3).chest('th6', 7, 62, 'heures', 2).chest('thh1', 62, 38, 'perle', 1, true).chest('thh2', 27, 32, 'nectar', 3, true);
  combler(b, 4, 52, [['pin', 3], ['rocher_gres', 3]]);
  return b.spawn(4, 52).pli([[34, 32, 58, 58, 52]]).done();
};
