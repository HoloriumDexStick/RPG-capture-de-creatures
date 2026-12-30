import { MB, R, E, or, not, and, N, ruban, Shape } from '../../world/builder'; import { P, souple, etage, boiser, bord, pied, clairiere, combler, devale, barre, tailler } from './outils';
const ROCS: [string, number][] = [['rocher_gres', 5], ['cactus', 2], ['rocher2', 2], ['cactus2', 1]];
/**
 * Route des Dunes, entre la Plaine des Rosées et Ambrelune : des cirques et des défilés taillés dans le grès, sur trois niveaux.
 *  - la route directe se voit dès l'entrée, à l'ouest, et finit contre une falaise : il faut choisir le nord ou le sud ;
 *  - au sud, le défilé mène aux Gorges rousses et à la rive d'un lac salé, qui prend tout le fond du cirque : on ne le passe que sur le dos d'un Nimbe ;
 *  - rive ouest, une corniche d'une case de large est rompue : une pierre roulée dans la brèche la répare ;
 *  - au nord, la crête : un cul-de-sac en hauteur, d'où l'on dévale quatre gradins vers une plage que rien d'autre n'atteint ;
 *  - une oasis se devine derrière des tourbillons.
 */
export const dunes = () => {
  const b = new MB('dunes', 'Route des Dunes', 'desert', 92, 62, { ground: 'sable', side: 'f_gres', music: 'desert', sub: 'Le vent efface tout, sauf les pas des autres', seed: 811, amb: 'desert' });
  const mare = E(12, 11, 4, 2.4, .12), plages = or(E(56, 44, 4.4, 3, .1), E(37, 38, 3.2, 3.4, .1), E(52, 28, 4, 2.4, .1)), cirque = or(E(48, 37, 11.5, 8, .12), plages), prairie: Shape = (x, z) => x > 78 + Math.sin(z * .31) * 2.4 + Math.sin(z * .8);
  const bas: Shape = or(E(84, 33, 6.4, 5, .16), R(86, 30, 6, 5), ruban([[82, 36, 5], [84, 45, 4.4], [77, 52, 5], [67, 51, 4.4], [58, 53, 5.4], [51, 55, 5]]), R(49, 54, 5, 8), E(68, 47, 4, 3, .16), ruban([[58, 53, 4], [57, 46, 4]]), ruban([[79, 32, 4.4], [72, 34, 4], [67, 33, 3.6]]), cirque, ruban([[37, 37, 4.4], [33, 39, 4.4], [29, 43, 4.6], [31, 49, 4.4]]), E(8, 38, 6.4, 5, .16), R(0, 34, 6, 5), ruban([[8, 42, 4], [11, 49, 4.4], [18, 52, 5]]));
  const terrasse: Shape = or(ruban([[85, 28.6, 4], [85, 25, 5], [84, 20, 5], [76, 19, 4.4], [69, 21, 5], [62, 20, 6]]), ruban([[85, 20, 4], [84, 10, 3]]), E(82, 9, 6, 3.6, .16), E(29, 28, 6, 4.6, .14), ruban([[33, 32, 4.4], [31, 28, 4.4]]), R(19, 27, 6, 1), E(14, 28, 5.4, 4.4, .14), ruban([[13, 30, 4], [13, 33.6, 4]]), ruban([[34, 32, 4], [34, 35.6, 4]]), ruban([[14, 25, 5], [14, 18, 3.4]]), E(13, 11, 7, 5.4, .14)), crete: Shape = or(R(48, 6, 5, 5), ruban([[61, 17, 4], [60, 14, 5], [58, 9, 5.4], [49, 8, 5], [39, 9, 5.6], [33, 13, 5]]), E(35, 11, 6, 4.4, .14));
  const col = (z: number, n: number) => R(48, z, 5, n);
  tailler(b, [[bas, 1], [terrasse, 3], [col(23, 5), 1], [col(19, 4), 2], [col(15, 4), 3], [col(11, 4), 4], [crete, 5]], (x, z) => prairie(x, z) ? 'herbe' : N(.3, .12)(x, z) ? 'sable' : 'savane', (x, z) => prairie(x, z) ? [['chene', 3], ['rocher2', 2], ['buisson', 3]] : ROCS);
  b.paint(and(or(bas, terrasse), prairie), 'herbe').paint(and(or(bas, terrasse, crete), not(prairie), N(.24, .11, 4)), 'savane').paint(E(13, 11, 6, 4.6, .16), 'herbe'); b.lake(mare, 'sable', 'sable'); const lac = and(cirque, not(plages), bas); b.lake(lac, 'sable', 'sable');
  const va = (p: P[], w = 2) => b.path(souple(p), w); va([[91, 32], [85, 32], [79, 32], [72, 34], [68, 33]]); va([[83, 34], [84, 45], [77, 52], [67, 51], [58, 53], [51, 55], [51, 62]]); va([[58, 53], [57, 46]]); va([[85, 28], [84, 20], [76, 19], [69, 21], [62, 20]]); va([[60, 13], [58, 9], [49, 8], [36, 11]]); va([[37, 38], [33, 39], [29, 43], [31, 49]]); va([[33, 32], [30, 28]]); va([[14, 28], [13, 32]]); va([[29, 27], [14, 27.4]]); va([[29, 25], [29, 27]]); va([[12, 36], [8, 37], [0, 36]]); va([[14, 25], [14, 16]]); va([[8, 40], [11, 49], [18, 52]]);
  b.stairs(84, 28, 'n', 2).stairs(60, 16, 'n', 2).stairs(33, 35, 'n', 2).stairs(12, 33, 'n', 2); for (const z of [10, 14, 18, 22]) b.saut(49, z, 3);
  // la corniche rompue : la pierre dort dans le cirque, il faut l'amener dans l'axe
  b.enigme('trou', 'du_t1', 21, 27, { txt: 'La pierre se cale dans la brèche. La corniche tient de nouveau.' }).enigme('bloc', 'du_b1', 29, 25, { aspect: 'pierre' });
  b.zone(1, 'desert', and(or(E(84, 43, 2.6, 4, .3), E(70, 51, 5, 2, .3), E(68, 47, 3, 2, .3), E(78, 19, 5, 2, .3), E(63, 20, 3, 2.4, .3), E(48, 8, 5, 2, .3), E(29, 44, 3, 3, .3), E(27, 29, 4, 2, .3), E(13, 29, 4, 2, .3), E(11, 48, 3, 4, .3), E(6, 39, 3, 2, .3)), or(bas, terrasse, crete), not(or(lac, mare))), ['herbe_seche']).zone(2, 'mare2', or(lac, mare));
  for (const [x, z] of [[8.4, 8.6], [17.4, 9.4], [9, 13.4], [17, 14], [34.6, 35.6], [54.6, 47.4]] as P[]) b.prop('palmier', x, z);
  b.prop('obelisque', 38.5, 7.4).props('ossements', [[68, 45], [31, 51], [71, 32]]).props('borne', [[80, 30], [60, 51], [86, 25], [11, 36]]).deco([['cairn', 88, 35], ['cairn', 52, 7], ['charrette', 82, 36], ['colonne_brisee', 33, 11], ['colonne_brisee', 26, 28.6], ['banc', 80, 8]]);
  b.scatter([['rocher2', 3], ['buisson_sec', 3], ['cactus2', 2]], .2, pied(b), { edge: true }).scatter([['cactus', 3], ['cactus2', 2], ['buisson_sec', 3]], .03, undefined, { gap: 1, sep: 2, on: ['sable', 'savane'] }).scatter([['buisson', 2], ['ajonc', 3], ['fleurs', 2]], .07, undefined, { on: ['herbe'], gap: 1 }).scatter([['herbe_seche', 1]], .1, undefined, { on: ['savane'] });
  b.sign(85, 34, 'ROUTE DES DUNES\nEst : Plaine des Rosées. Ouest : Ambrelune, l’oasis.\nLa route tout droit s’est effondrée. On vogue : lac Salé au nord, gorges au sud.\nSans le Sceau de l’Onde, revenez plus tard.').sign(75, 32, 'ROUTE COUPÉE.\nLa falaise est descendue d’un étage. Elle n’a prévenu personne.').sign(54, 52, 'Sud : Gorges rousses. Nord : le Lac Salé.\nPas de pont. Pas de barque. On vogue, avec le Sceau de l’Onde, ou on fait demi-tour.').sign(5, 35, 'Ouest : Ambrelune.\nOn y vit la nuit. Le jour, on y attend la nuit.').sign(16, 25, 'Au nord : l’oasis des Trois Palmes.\n(Quelqu’un a ajouté : « Quand le vent voudra. »)');
  b.block('du_t', 'tempete', [[12, 19], [13, 19], [14, 19], [15, 19], [16, 19]].filter(([x, z]) => terrasse(x, z)) as P[]).block('du_f', 'rocher_fele', [[82, 24], [83, 24], [84, 24], [85, 24], [86, 24], [87, 24]].filter(([x, z]) => terrasse(x, z)) as P[]).block('du_r', 'ronces', [[82, 15], [83, 15], [84, 15], [85, 15], [86, 15]].filter(([x, z]) => terrasse(x, z)) as P[]);
  b.warp(91.2, 30, .8, 5, 'plaine', 2.6, 32, 'e').warp(0, 34, .8, 5, 'ambrelune', 71.4, 34.5, 'o').warp(49, 61.2, 5, .8, 'rousses', 38.5, 2.6, 's');
  b.npc({ id: 'chamelier', look: 'nomade:3', x: 67, z: 48, dir: 's', talk: 'chamelier' }).npc({ id: 'meteo', look: 'mineur_h:2', x: 80, z: 34, dir: 'e', talk: 'mesureur_vent' });
  b.npc({ id: 'du1', look: 'nomade:2', x: 74, z: 18, dir: 's', trainer: 'du1', sight: 4 }).npc({ id: 'du2', look: 'enfant_b:2', x: 79, z: 50, dir: 's', trainer: 'du2', sight: 4 }).npc({ id: 'du3', look: 'fauconniere:2', x: 53, z: 7, dir: 's', trainer: 'du3', sight: 3 }).npc({ id: 'du4', look: 'montagnard:3', x: 30, z: 41, dir: 's', trainer: 'du4', sight: 3 }).npc({ id: 'du5', look: 'garde:2', x: 14, z: 26, dir: 's', trainer: 'du5', sight: 4 });
  b.chest('du1', 66, 32, 'argent', 5).chest('du2', 32, 13, 'eclat_sagesse', 2).chest('du3', 12, 7, 'coeur_ardent', 1).chest('du4', 78, 8, 'sangle_def', 1).chest('du5', 55, 26, 'infusion', 3).chest('du6', 20, 52, 'heures', 2).chest('duh1', 62, 22, 'perle', 1, true).chest('duh2', 70, 46, 'or', 1, true).chest('duh3', 32, 50, 'poussiere', 2, true);
  return b.spawn(88, 32).pli([[46, 30, 48, 34, 45]], [4, 3, 20, 15]).done();
};
/** étoffes et étals du souk */
const SOUK: P[] = [[24, 43.4], [28.6, 41], [44.6, 41], [49.2, 41]];
/**
 * Ambrelune, l'oasis : l'eau au milieu, les palmiers autour, puis le souk, puis les maisons de terre crue.
 *  - au sud de l'eau, la place du Grand Sablier et sa Veilleuse ;
 *  - au nord, une terrasse de grès porte le cercle de sable où Dunya se bat, et regarde toute la ville ;
 *  - la ville dort le jour : ses habitants changent avec l'heure.
 */
export const ambrelune = () => {
  const b = new MB('ambrelune', 'Ambrelune', 'desert', 74, 66, { ground: 'sable', side: 'f_gres', music: 'desert', sub: 'Où la nuit est le jour', seed: 823, amb: 'desert' });
  const terrasse: Shape = (x, z) => z < 14.5 + Math.sin(x * .21) * 1.2 && x > 11 && x < 62, est = etage(63, 21, 6.4, 5.4), eau = E(37, 25, 12.4, 6, .1), ile = E(40, 24.4, 2.8, 1.9, .05);
  b.level(terrasse, 3).level(est, 3); b.paint(E(37, 25, 16, 9, .16), 'herbe').paint(and(terrasse, N(.3, .13)), 'savane').paint(and((_x, z) => z > 46, N(.2, .13, 3)), 'savane'); b.lake(and(eau, not(ile)), 'sable', 'sable'); b.each(ile, i => { b.m.water[i] = 0; }).paint(ile, 'herbe');
  const va = (p: P[], w = 2, g = 'terre') => b.path(souple(p), w, g);
  va([[73, 35], [66, 36], [58, 34], [51, 36], [46, 39]], 3); va([[37, 65], [36, 58], [39, 52], [37, 46]], 3); b.paint(E(37, 43, 9, 5.4, .06), 'pierre').each(E(37, 43, 9, 5.4, .06), i => { b.m.path[i] = 1; });
  va([[28, 42], [21, 40], [16, 35], [17, 27], [22, 20], [30, 17.4], [40, 17], [50, 18], [54, 24], [54, 30], [51, 36]]); va([[46, 43], [54, 45], [63, 47], [64, 53], [57, 56], [51, 60], [44, 58], [38, 53]]); va([[28, 44], [21, 46], [17, 52], [23, 57], [30, 55], [37, 60]]); va([[36, 17.4], [36, 9]], 3); va([[40, 7], [47, 5.6], [57, 7]]); va([[34, 10], [25, 11.4], [20, 8.6], [15, 7.4]]); va([[54, 26], [58, 27], [62, 27]]); va([[63, 24], [63, 19]]);
  b.stairs(35, 15, 'n', 3).stairs(62, 26, 'n', 2);
  // le cercle de sable de Dunya
  b.paint(E(36, 8.4, 6.4, 3.6, 0), 'pierre').paint(E(36, 8.4, 5, 2.7, 0), 'sable').each(E(36, 8.4, 6.4, 3.6, 0), i => { b.m.path[i] = 1; }); b.props('torche', [[30, 6], [42, 6], [30, 11], [42, 11]]).prop('obelisque', 36.5, 4.6).props('colonne', [[31, 5], [41, 5]]);
  b.gite(17, 47, 'gite_ambrelune', 'grec').boutique(53, 38, 'boutique_ambrelune', 'grec').house({ x: 20, z: 31, w: 6, d: 4, h: 2.7, wall: 'chaux_blanche', roof: 't_bleu', door: 2.5, style: 'grec', porche: true }, 'maison_sables', 6.5, 7.6).house({ x: 47, z: 50, w: 6, d: 4, h: 2.5, wall: 'chaux_blanche', roof: 't_bleu', door: 2.5, style: 'grec', dome: true }, 'maison_nadir', 5.5, 7.6).house({ x: 24, z: 51, w: 5, d: 4, h: 3.4, wall: 'chaux_blanche', roof: 't_bleu', door: 2, style: 'grec' }, 'bain_sable', 5.5, 8.6).house({ x: 60, z: 40, w: 5, d: 4, h: 2.6, wall: 'chaux_blanche', roof: 't_bleu', door: 2, style: 'grec', dome: true }, 'dome_heures', 5.5, 8.6).house({ x: 8, z: 38, w: 5, d: 4, h: 3, wall: 'chaux_blanche', roof: 't_bleu', door: 2, style: 'grec' }, 'poterie', 4.5, 7.6);
  for (const [x, z] of [[19, 51], [55, 42], [22, 35], [49, 54], [26, 55], [62, 44], [10, 42]]) b.path([[x + .6, z + .6], [x + .6, z + 2.6]], 2); b.path([[19.6, 53], [19.6, 57]], 2).path([[10.6, 44.6], [15, 45.6]], 2).path([[62.6, 46], [59.4, 46.4]], 2);
  b.beacon('ambrelune', 37, 47).prop('grand_sablier', 37, 41.4, { show: '!q:sabliers>=3' }).prop('grand_sablier_on', 37, 41.4, { show: 'q:sabliers>=3' });
  SOUK.forEach(([x, z], i) => { b.prop('voile_souk', x, z - 1, {}).prop(i % 2 ? 'jarre' : 'panier', x + .8, z - .6, { s: .9 }); }); for (const [x, z] of SOUK) b.prop('etal', x, z - 1.4, { s: .9 });
  for (const [x, z, s] of [[24, 24, 1], [26.6, 30.4, 1.1], [33, 32.6, 1], [42, 32.8, 1.1], [48.6, 30, 1], [50.6, 22.4, 1.05], [28, 19.4, .95], [45, 18.9, 1], [40.4, 24, .9], [57, 60, 1], [12, 46, 1], [66, 31, 1.05]] as [number, number, number][]) b.prop('palmier', x, z, { s });
  clairiere(b, or(E(56, 8, 4, 3), E(16, 8, 4, 3), E(63, 19, 4, 2.6), E(12, 57, 4, 3), E(62, 57, 4, 3), E(71, 35, 4, 3), ile));
  barre(b, R(54, 24, 17, 1), [[62, 24], [63, 24]], ROCS, 3);
  b.border(ROCS, 3); boiser(b, [['rocher_gres', 4], ['palmier', 3], ['cactus', 2], ['buisson_sec', 2]], or(eau, R(18, 28, 38, 22)), { nord: 3 });
  b.deco([['banc', 30, 34], ['banc', 45, 34.4], ['jarre', 27, 36], ['tente', 14, 31], ['charrette', 63, 37], ['puits', 12, 48], ['oriflamme', 31, 12.6], ['oriflamme', 41, 12.6], ['panier', 23, 37]]);
  b.props('lampion', [[32, 38], [42, 38], [19, 38], [60, 37], [44, 55], [20, 21], [52, 20]]).props('lanterne', [[30, 47], [44, 47]]).props('flotteurs', [[32, 25], [45, 27]]);
  b.scatter([['nenuphar', 1]], .06, and(eau, not(ile)), { water: true }).scatter([['roseaux', 1]], .3, bord(eau), { on: ['herbe', 'sable'] }).scatter([['fleurs_r', 3], ['herbe2', 3], ['fleurs', 2]], .14, undefined, { on: ['herbe'] }).scatter([['cactus2', 2], ['buisson_sec', 3], ['rocher2', 1]], .03, undefined, { gap: 1, sep: 2, on: ['sable', 'savane'] }).scatter([['rocher2', 3], ['buisson_sec', 2]], .3, pied(b), { edge: true });
  b.zone(1, 'mare2', and(eau, not(ile)));
  b.sign(68, 32, 'AMBRELUNE\nEst : Route des Dunes. Sud : Route des Scories.\n« Parle bas : il fait jour, on dort. »').sign(40, 60, 'Sud : Route des Scories, Tombeau des Sabliers, et Fournaise.').sign(31, 18, 'CERCLE DE DUNYA\nUn salut. Un duel. Un salut.');
  b.warp(73.2, 33, .8, 5, 'dunes', 2.6, 36.5, 'e').warp(35, 65.2, 5, .8, 'scories', 37.5, 2.6, 's');
  b.npc({ id: 'dunya', look: 'g_sable', x: 36, z: 7, dir: 's', talk: 'dunya' });
  b.npc({ id: 'am_jour', look: 'garde:3', x: 41, z: 45, dir: 's', talk: 'veilleur_jour', show: '!h:nuit' }).npc({ id: 'am_ep', look: 'marchande:3', x: 28, z: 42, dir: 's', talk: 'epiciere_souk', show: 'h:nuit' }).npc({ id: 'am_et', look: 'marchand:2', x: 45, z: 42, dir: 's', talk: 'drapier_souk', show: 'h:nuit' }).npc({ id: 'am_co', look: 'ancien:2', x: 33, z: 46, dir: 'e', talk: 'conteur_souk', show: 'h:nuit' }).npc({ id: 'am_en', look: 'enfant_a:2', x: 31, z: 35, talk: 'enfant_oasis', move: 'flane' }).npc({ id: 'am_pu', look: 'villageoise:3', x: 47, z: 33, dir: 'o', talk: 'porteuse_eau' }).npc({ id: 'am1', look: 'nomade:4', x: 16, z: 10, dir: 'e', trainer: 'am1', sight: 4 });
  b.block('am_f', 'feu', [[62, 24], [63, 24]]).chest('am1', 63, 18, 'or', 3).chest('am2', 40, 23, 'eclat_sagesse', 3).chest('am3', 14, 7, 'heures', 3).chest('am4', 57, 7, 'ruban', 1).chest('amh1', 12, 58, 'perle', 1, true).chest('amh2', 63, 58, 'plume_or', 1, true);
  b.trigger(66, 32, 2, 7, 'arrivee_ambrelune', { cond: 'q:sabliers==0' });
  combler(b, 68, 36, ROCS);
  return b.spawn(68, 36).pli([[37, 28, 58, 52, 42]], [26, 2, 46, 18]).done();
};
/**
 * Gorges rousses : la terre s'est ouverte, et l'on circule sur quatre hauteurs à la fois.
 *  - au nord, le plateau ; dessous, une terrasse, puis une corniche, puis le lit d'une rivière à sec ; au sud, l'autre rive ;
 *  - un seul escalier descend du plateau, à l'ouest : la moitié est ne se gagne que par le fond, de chambre en chambre ;
 *  - deux arches naturelles enjambent le lit et le coupent en trois chambres : d'une chambre à l'autre, on remonte, on traverse, on redescend ;
 *  - l'arche de l'est est rompue : une pierre roulée dans la brèche la répare ;
 *  - tout au bout du lit, des tourbillons gardent la dernière chambre.
 */
export const rousses = () => {
  const b = new MB('rousses', 'Gorges rousses', 'desert', 88, 66, { ground: 'terre', side: 'f_gres', music: 'desert', base: 3, sub: 'La terre s’ouvre, et raconte', seed: 839, amb: 'desert' });
  const v = (x: number) => Math.sin(x * .14 + .4) * 2.2 + Math.sin(x * .39) * .7, entre = (a: number, c: number): Shape => (x, z) => z + .5 > a + v(x) && z + .5 <= c + v(x), H = b.m.height;
  const plateau: Shape = (x, z) => z + .5 <= 13.5 + v(x), terrasse = or(and(entre(13, 20.5), (x) => x < 35 || x > 43), and(entre(13, 30), R(45, 0, 6, 66))), corniche = entre(13, 28), arche1 = R(24, 24, 4, 24), arche2 = R(51, 22, 4, 26), lit = and(entre(27.5, 42.5), (x) => x > 4 && x < 83, not(or(arche1, arche2)));
  b.level(plateau, 7).level(corniche, 3).level(terrasse, 5).level(lit, 1); b.paint(lit, 'sable').paint(and(plateau, N(.42, .12)), 'savane').paint(and((_x, z) => z > 43, N(.4, .11, 2)), 'savane').paint(and(or(terrasse, corniche), N(.25, .2)), 'sable');
  const flaque = E(62, 34, 4, 2.3, .1); b.lake(and(flaque, lit), 'sable', 'sable');
  const va = (p: P[], w = 2) => b.path(souple(p), w);
  // le plateau et la terrasse
  va([[38, 0], [38, 5], [31, 8], [22, 7], [14, 10], [13, 13]], 3); va([[38, 5], [47, 8], [57, 6], [66, 9]], 3); va([[38, 5], [39, 10]]); va([[14, 10], [8, 9], [5, 6]]);
  va([[13, 16], [20, 18], [30, 17]]); va([[13, 16], [8, 18]]); va([[67, 16], [60, 17], [54, 17]]); va([[67, 16], [75, 17]]);
  // la corniche, l'arche de l'ouest, la rive du sud
  va([[30, 23], [25, 25], [16, 25], [10, 25]]); va([[30, 23], [36, 22], [40, 25]]); va([[25, 25], [25.5, 36], [26, 47]]); va([[26, 47], [18, 50], [10, 49]], 3); va([[26, 47], [34, 51], [42, 50], [44, 56], [38, 59], [28, 57], [18, 59]], 2); va([[53, 47], [62, 50], [71, 49], [78, 52]]);
  va([[52.6, 47], [52.6, 25]]); va([[56, 24], [56, 17]]); va([[53, 25], [60, 25], [66, 25], [71, 26]]);
  // les trois chambres, et la dernière
  va([[9, 30], [11, 34], [17, 36], [20, 33]]); va([[40, 26], [40, 32], [34, 34], [32, 37]]); va([[40, 32], [46, 35], [48, 35]]); va([[70, 30], [68, 35], [60, 38], [57, 36]]); va([[68, 35], [73, 35], [78, 34]]);
  b.stairs(12, 14, 'n', 3).stairs(55, 22, 'n', 2).stairs(29, 21, 'n', 2).stairs(9, 28, 'n', 2).stairs(39, 28, 'n', 2).stairs(70, 28, 'n', 2).stairs(49, 34, 'e', 2); devale(b, 60, 19); devale(b, 17, 23);
  // au pied de la rive sud, les éboulis remplissent le lit : on ne marche jamais caché derrière la roche
  const ombre: Shape = (x, z) => H[b.i(x, z)] === 1 && !b.m.ramp[b.i(x, z)] && [1, 2].some(j => z + j < b.H && H[b.i(x, z + j)] > 1), col: Shape = (x, z) => H[b.i(x, z)] === 1 && x > 71 && x < 75 && z !== 35 && z !== 34, est: Shape = (x, z) => z > 43 && x > 45 && x < 50, breche: Shape = (x, z) => z === 41 && x > 50 && x < 55 && x !== 52;
  for (const s of [ombre, col, est, breche]) b.each(s, i => { b.m.path[i] = 0; }).mass(s, [['rocher_gres', 3], ['rocher2', 3]], .8);
  b.enigme('levier', 'ro_l1', 7, 35, { txt: 'Un contrepoids descend le long de la paroi. À l’est, dans la chambre du milieu, une grille remonte.' }).porte('ro_g', 'e_ro_l1', 'grille', [[48, 34], [48, 35]]);
  b.enigme('trou', 'ro_t1', 52, 41, { txt: 'La pierre se coince dans la brèche. L’arche tient de nouveau d’une rive à l’autre.' }).enigme('bloc', 'ro_b1', 52, 37, { aspect: 'pierre' });
  clairiere(b, or(E(7, 17.6, 3, 2), E(74, 17, 3, 2), E(5, 6, 2.6, 2), E(78, 33, 4, 4), E(20, 33, 3, 2), E(18, 58.6, 3, 2), E(78, 52, 3, 2)));
  b.zone(1, 'rousses', and(or(E(27, 5, 5, 2, .3), E(56, 9, 5, 1.8, .3), E(18, 15.6, 4, 1.6, .2), E(33, 26, 3.4, 1.6, .2), E(12, 37, 5, 2.4, .3), E(36, 38, 4, 2, .3), E(45, 31, 3, 2, .3), E(66, 38, 4, 2, .3), E(62, 27, 5, 1.4, .2), E(14, 53, 5, 2, .3), E(33, 55, 4, 1.6, .3), E(66, 53, 5, 2, .3), E(79, 38, 3, 2, .2)), not(flaque)), ['herbe_seche']).zone(2, 'mare2', and(flaque, lit));
  barre(b, R(9, 2, 1, 14), [[9, 8], [9, 9]], ROCS, 7);
  b.border(ROCS, 3); boiser(b, ROCS, (x, z) => flaque(x, z), { nord: 2, cote: 2, sud: 1 });
  b.prop('arche_gres', 20, 4.6, { s: 1.1 }).prop('arche_gres', 62, 48, { s: .9 }).props('ossements', [[14, 32], [66, 31], [36, 31], [80, 31]]).props('borne', [[33, 4], [43, 9], [22, 22], [30, 50]]).deco([['cairn', 34, 10], ['cairn', 10, 14], ['cairn', 64, 7], ['cairn', 22, 49], ['cairn', 74, 24], ['tente', 38, 56], ['brasero', 39, 59], ['caisse', 40, 57], ['lampe_mine', 17, 27], ['lampe_mine', 56, 26], ['colonne_brisee', 77, 36]]);
  for (const [x, z] of [[57.6, 32.4], [66.6, 33], [79.6, 36.6], [76, 32]] as P[]) b.prop('palmier', x, z, { s: .95 });
  b.scatter([['rocher2', 3], ['buisson_sec', 3], ['cactus2', 2]], .24, pied(b), { edge: true }).scatter([['cactus', 3], ['buisson_sec', 4], ['cactus2', 2], ['rocher_gres', 1]], .04, undefined, { gap: 1, sep: 2 }).scatter([['herbe_seche', 1]], .07, undefined, { on: ['savane', 'terre'] });
  b.sign(41, 4, 'GORGES ROUSSES\nQuatre hauteurs, deux arches, une rivière partie sans laisser d’adresse.\nPour descendre : par l’ouest. Pour l’est : par le fond.').sign(56, 46, 'Arche rompue. Le pont ne tient qu’à une pierre.').sign(70, 37, 'La dernière chambre. Le vent y tourne depuis toujours.');
  b.block('ro_t', 'tempete', [[72, 34], [72, 35]]).block('ro_r', 'rocher_fele', [[24, 27], [25, 27], [26, 27], [27, 27]]).block('ro_f', 'feu', [[9, 8], [9, 9]]);
  b.warp(36, 0, 5, .8, 'dunes', 51.5, 59.4, 'n');
  b.npc({ id: 'geologue', look: 'mineur_h:3', x: 36, z: 55, dir: 's', talk: 'geologue' }).npc({ id: 'rx1', look: 'montagnard:2', x: 24, z: 9, dir: 's', trainer: 'rx1', sight: 3 }).npc({ id: 'ro2', look: 'mineur:2', x: 22, z: 27, dir: 'e', trainer: 'ro2', sight: 3 }).npc({ id: 'ro3', look: 'nomade:3', x: 42, z: 34, dir: 'o', trainer: 'ro3', sight: 4 }).npc({ id: 'ro4', look: 'fauconniere:4', x: 64, z: 24, dir: 's', trainer: 'ro4', sight: 3 });
  b.chest('gor1', 6, 18, 'marteau', 1).chest('gor2', 19, 32, 'argent', 5).chest('gor3', 32, 36, 'eclat_sagesse', 2).chest('gor4', 76, 17, 'infusion', 3).chest('gor5', 79, 32, 'breloque_roche', 1).chest('gor6', 80, 52, 'or', 3).chest('gor7', 17, 60, 'heures', 2).chest('gor8', 4, 5, 'medaille', 1).chest('gorh1', 58, 37, 'perle', 1, true).chest('gorh2', 71, 47, 'plume_or', 1, true);
  combler(b, 38, 4, ROCS);
  return b.spawn(38, 4).pli([[28, 34, 34, 34, 50], [64, 36, 30, 32, -50]]).done();
};
