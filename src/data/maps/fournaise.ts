import { G } from '../../core/assets'; import { MB, R, E, or, not, and, N, ruban, Shape } from '../../world/builder'; import { P, souple, etage, boiser, bord, pied, clairiere, combler, devale, barre, strates, niche, crevasse } from './outils';
const CENDRE: [string, number][] = [['rocher_lave', 4], ['charbon', 2], ['rocher2', 5]];
/**
 * Fournaise : une ville de forgerons sur le flanc du volcan, coupée en deux par une coulée de lave qui sort d'une gueule de roche, tout en haut.
 *  - on arrive tout en haut et l'on descend de terrasse en terrasse, au son des marteaux ;
 *  - rive ouest : la place, le gîte, la boutique, et en bas les hauts fourneaux ; rive est : l'artificerie et le Pas de tir ;
 *  - la lave coupe la ville d'un bord à l'autre. Le pont du haut est fermé par une grille, qui ne s'ouvre que de l'autre rive ;
 *  - le pont du bas a fondu : une vanne, derrière les hauts fourneaux, fait baisser la coulée, et une croûte de basalte remonte ;
 *  - rive est : l'artificerie, le Pas de tir, et tout en bas les Galeries de braise.
 */
export const fournaise = () => {
  const b = new MB('fournaise', 'Fournaise', 'volcan', 80, 70, { ground: 'cendre', side: 'f_basalte', music: 'volcan', sub: 'On y parle fort, et on s’y entend mal', seed: 941, amb: 'lave' });
  const g = (z0: number, a: number): Shape => (x, z) => z + .5 < z0 + Math.sin(x * .17 + a) * 1.6 + Math.sin(x * .43) * .6, g3 = g(39, 1), g5 = g(16.5, 3), pas = and(E(64, 13, 11, 7.6, .08), (_x, z) => z > 2); const gueule = E(50, 1.5, 9, 5.4, .1); b.level(g3, 3).level(or(g5, pas), 5).level(gueule, 8);
  const coulee = ruban([[50, 4.4, 4.6], [50, 8, 4.4], [49, 15, 4.4], [47, 24, 4], [46, 34, 4], [48, 43, 4.4], [54, 51, 4.6], [58, 60, 6], [58, 72, 7]]), lac = E(56, 61, 8, 5, .12), lave = or(coulee, lac); b.lave(lave);
  const va = (p: P[], w = 2, s = 'terre') => b.path(souple(p), w, s);
  va([[37, 0], [37, 6], [31, 10], [24, 11], [20, 14]], 3); va([[37, 6], [43, 10], [42, 13]]); va([[31, 10], [18, 7], [9, 8]]);
  b.paint(E(29, 28, 10, 6, .06), 'pierre').each(and(E(29, 28, 10, 6, .06), not(lave)), i => { b.m.path[i] = 1; });
  va([[20, 18], [20, 24], [24, 27]], 3); va([[41, 18], [40, 23], [36, 27]]); va([[36, 27], [43, 28], [53, 28], [60, 27], [66, 28], [71, 25]], 3); va([[60, 27], [60, 22]]); va([[24, 31], [17, 33], [11, 31]]); va([[30, 33], [30, 37]], 3); va([[66, 28], [68, 34], [66, 38]]);
  va([[30, 41], [30, 46], [22, 50], [14, 53], [11, 60], [20, 63], [32, 62], [40, 57], [42, 49], [36, 45], [30, 46]], 3); va([[42, 49], [47, 47], [53, 45]]); va([[53, 45], [60, 45], [66, 47], [71, 52], [70, 60]]); const gue: P[] = []; b.each(and(lave, R(43, 43, 14, 2)), (_i, x, z) => { gue.push([x, z]); }); b.enigme('levier', 'fo_v1', 11, 58, { txt: 'La grande vanne de coulée. Le fourneau gronde, la lave baisse, et une croûte noire remonte au milieu du fleuve.' }).porte('fo_g', 'e_fo_v1', 'coulee', gue).enigme('levier', 'fo_v2', 53, 31, { txt: 'La herse du vieux pont remonte en grinçant. On passe tout droit, désormais.' }).porte('fo_p', 'e_fo_v2', 'grille', [[47, 27], [47, 28], [47, 29]]); va([[66, 42], [66, 47]]); va([[60, 22], [62, 20], [63, 18]]); b.path([[63, 18], [63, 13]], 3, 'terre');
  b.pont(44, 27, 'eo'); b.stairs(19, 17, 'n', 3).stairs(41, 17, 'n', 2).stairs(59, 21, 'n', 3).stairs(29, 40, 'n', 3).stairs(65, 40, 'n', 2); devale(b, 11, 12); devale(b, 38, 37);
  b.gite(12, 24, 'gite_fournaise', 'romain').boutique(33, 20, 'boutique_fournaise', 'romain').house({ x: 63, z: 21, w: 7, d: 5, h: 3, wall: 'enduit', roof: 't_romain', door: 3, style: 'romain', chimney: true, porche: true }, 'artificerie', 6.5, 8.6).house({ x: 13, z: 44, w: 8, d: 5, h: 3.2, wall: 'enduit', roof: 't_romain', door: 3.5, style: 'romain', chimney: true, porche: true }, 'grande_forge', 7.5, 8.6).house({ x: 24, z: 4, w: 5, d: 4, h: 2.4, wall: 'enduit', roof: 't_romain', door: 2, style: 'romain', chimney: true }, 'chambre_fraiche', 5.5, 7.6).house({ x: 33, z: 50, w: 5, d: 4, h: 2.4, wall: 'enduit', roof: 't_romain', door: 2, style: 'romain', chimney: true }, 'maison_bruits', 4.5, 7.6).house({ x: 21, z: 55, w: 5, d: 4, h: 4.2, wall: 'enduit', roof: 't_romain', door: 2, style: 'romain', chimney: true }, 'vigie_volcan', 4.5, 8.6);
  for (const [x, z] of [[14, 28], [35, 24], [66, 26], [16, 49], [26, 8], [35, 54], [23, 59]]) b.path([[x + .6, z + .6], [x + .6, z + 2.4]], 2);
  b.beacon('fournaise', 28, 28); b.antre(72, 43, 'galeries', 31, 50.2); va([[72, 44], [70, 48]]);
  // les hauts fourneaux, alignés le long de la rue basse, et le Pas de tir
  b.prop('haut_four', 8.6, 49).prop('haut_four', 25.4, 47.4).prop('haut_four', 7.4, 56.4).props('enclume', [[12, 50], [25, 51]]); b.paint(E(63, 12, 7, 4.2, 0), 'pierre').each(E(63, 12, 7, 4.2, 0), i => { b.m.path[i] = 1; }); b.prop('mortiers', 57.6, 11).prop('mortiers', 69.4, 9.6).prop('mortiers', 63.5, 7.4).props('fusees', [[60, 8], [67, 8], [56, 13], [71, 14]]).props('torche', [[57, 16], [69, 16]]);
  clairiere(b, or(E(8, 8, 3, 2), E(71, 60, 3, 3), E(72, 24, 3, 2.4), E(10, 62, 4, 2.4), E(44, 60, 3, 2.4)));
  barre(b, R(13, 2, 1, 16), [[13, 7], [13, 8]], CENDRE, 5); barre(b, R(60, 56, 18, 1), [[69, 56], [70, 56], [71, 56]], CENDRE, 1);
  b.border(CENDRE, 3); boiser(b, CENDRE, (x, z) => lave(x, z) || bord(lave)(x, z), { nord: 3 });
  b.props('lanterne', [[22, 24], [36, 31], [27, 38], [33, 47], [55, 26], [62, 47]]).props('brasero', [[24, 33], [34, 33], [40, 12]]).deco([['banc', 25, 24], ['banc', 31, 32], ['caisse', 27, 50], ['caisse', 28, 51], ['tonneau', 11, 51], ['fusees', 58, 28], ['jarre', 15, 31], ['puits', 21, 30], ['oriflamme', 34, 8], ['etal', 38, 32], ['buches', 18, 52]]);
  b.scatter([['rocher_lave', 2], ['rocher2', 3], ['herbe_cendre', 3]], .22, pied(b), { edge: true }).scatter([['charbon', 3], ['buisson_sec', 3], ['rocher2', 1]], .03, undefined, { gap: 1, sep: 2 }).scatter([['herbe_cendre', 1]], .06, undefined, { on: ['cendre'] }).scatter([['rocher_lave', 1], ['rocher2', 1]], .1, bord(lave), { edge: true, gap: 1 });
  b.zone(1, 'scories', or(E(13, 5.4, 3, 1.6, .3), E(73, 56, 2, 4, .3), E(9, 58, 2.4, 3, .3)), ['herbe_cendre']);
  b.sign(40, 5, 'FOURNAISE\nNord : Route des Scories. En bas, à l’est : Galeries de braise.\n« PARLEZ PLUS FORT. »').sign(57, 23, 'Artificerie de Pétronille. Le Pas de tir est au-dessus.\nNe pas fumer. Ne pas éternuer.').sign(41, 25, 'VIEUX PONT\nHerse fermée. Le levier est de l’autre côté.\nOui, nous savons.').sign(42, 47, 'PONT DU BAS : FONDU.\nPour passer, baisser la coulée. Vanne derrière les hauts fourneaux, tout au sud-ouest.').sign(68, 46, 'GALERIES DE BRAISE\nElles descendent jusqu’au cœur, et ressortent à la Côte de Nacre. Quand le feu veut bien.');
  b.warp(35, 0, 5, .8, 'scories', 38.5, 89.4, 'n');
  b.npc({ id: 'petronille', look: 'g_braise', x: 63, z: 10, dir: 's', talk: 'petronille' }).npc({ id: 'fo_ap', look: 'forgeronne', x: 24, z: 50, dir: 's', talk: 'forgeronne_fournaise' }).npc({ id: 'fo_vi', look: 'villageoise:2', x: 33, z: 29, dir: 'o', talk: 'habitante_fournaise' }).npc({ id: 'fo_en', look: 'enfant_a:3', x: 26, z: 31, talk: 'enfant_fournaise', move: 'flane' }).npc({ id: 'fo_an', look: 'ancien:3', x: 41, z: 10, dir: 's', talk: 'ancien_fournaise' }).npc({ id: 'fx1', look: 'forgeron', x: 16, z: 62, dir: 'e', trainer: 'fx1', sight: 4 });
  b.block('fo_r', 'rocher_fele', [[13, 7], [13, 8]]).block('fo_f', 'feu', [[71, 56], [70, 56], [69, 56]]).chest('fou1', 7, 8, 'heures', 4).chest('fou2', 71, 61, 'griffe_ivoire', 1).chest('fou3', 73, 23, 'argent', 5).chest('fou4', 45, 60, 'eclat_sagesse', 3).chest('fouh1', 8, 63, 'perle', 1, true).chest('fouh2', 57, 7, 'plume_or', 1, true);
  b.trigger(34, 7, 9, 2, 'arrivee_fournaise', { cond: '!vu_fournaise' });
  combler(b, 37, 4, CENDRE);
  return b.spawn(37, 4).pli([[50, 34, 40, 40, 55], [22, 52, 24, 20, -40]], [55, 5, 72, 18]).done();
};
const gale = (id: string, name: string, w: number, h: number, sub: string, seed: number) => new MB(id, name, 'volcan', w, h, { ground: 'cendre', side: 'f_basalte', music: 'grotte', sub, seed, base: 4, dark: .6, indoor: true, amb: 'lave' });
/**
 * Galeries de braise, étage du haut : un lac de lave au milieu, et la galerie qui en fait le tour en montant.
 *  - à l'ouest, on descend vers le premier évent ; à l'est, des vapeurs portent jusqu'au balcon ;
 *  - la lave tranche chaque étage : en bas, une pierre à y pousser ; au milieu et en haut, on ne passe que par les vapeurs ;
 *  - chaque évent rouvert réveille un jet de vapeur ailleurs.
 */
export const galeries = () => {
  const b = gale('galeries', 'Galeries de braise', 64, 54, 'La montagne retient son souffle', 947);
  const langue: Shape = (x, z) => z === 41 && x > 19 && x < 23, lac = or(E(31, 27, 9, 5.4, .14), /* l'anneau reste fermé au sud de l'îlot, même une fois la carte pliée */ E(34.5, 30, 5, 3, .08), /* la chute de lave s'étale dans un bassin */ E(39.5, 36.4, 4, 2.3, .1), E(12, 46, 4, 2.6, .1), E(52, 44, 4.4, 3, .1), and(R(20, 36, 3, 12), not(langue)), R(36, 16, 4, 20), R(38, 7, 3, 7)), bas = or(R(26, 38, 12, 16), E(31, 38, 11, 5, .2), E(14, 42, 9, 6, .2), R(18, 39, 10, 5), E(50, 41, 9, 6, .2), R(38, 38, 8, 5)), milieu = or(E(9, 28, 6, 7, .2), R(6, 33, 7, 5), R(12, 20, 8, 6), E(31, 27, 14, 9.4, .14), R(42, 26, 8, 4), E(54, 27, 6, 6, .2)), haut = or(E(12, 11, 8, 5, .2), R(2, 7, 6, 8), R(18, 8, 26, 5), E(49, 11, 9, 5, .2), R(9, 14, 6, 8), R(52, 14, 6, 8));
  const sol = strates(b, [[bas, 1], [milieu, 3], [haut, 5]]); b.lave(and(lac, sol));
  b.path([[31, 52], [31, 40], [14, 40], [9, 36], [9, 28], [14, 23], [12, 15], [13, 11], [49, 11]], 2, 'pierre').path([[31, 40], [48, 40]], 2, 'pierre').path([[54, 18], [54, 27], [46, 28]], 2, 'pierre').path([[18, 23], [24, 20], [28, 20]], 2, 'pierre');
  b.stairs(8, 37, 'n', 2).stairs(11, 20, 'n', 2).stairs(54, 20, 'n', 2);
  b.paint(langue, 'cendre').each(R(21, 41, 1, 1), i => { b.m.water[i] = b.m.solid[i] = 1; b.m.path[i] = 0; }).paint(R(21, 41, 1, 1), 'lave'); b.enigme('trou', 'ga_t1', 21, 41, { txt: 'La pierre s’enfonce, siffle, et tient bon.' }).enigme('bloc', 'ga_b1', 26, 40, { aspect: 'pierre' }); b.path([[26, 41], [23, 41]], 1, 'pierre');
  // la croûte tiède : elle ne porte qu'un pas ; foulée d'une seule traite, elle se soude et la coulée figée ouvre l'îlot
  const ile = or(R(33, 25, 2, 1), R(32, 26, 4, 1), R(32, 27, 5, 1), R(32, 28, 4, 1), R(33, 29, 2, 1)); b.each(ile, i => { b.m.water[i] = b.m.solid[i] = 0; b.m.path[i] = 2; }).paint(ile, 'cendre');
  ([[24, 25], [25, 25], [25, 26], [25, 27], [25, 28], [25, 29], [26, 25], [26, 27], [26, 28], [26, 29], [27, 25], [27, 27], [27, 28], [28, 25], [28, 26], [28, 27], [28, 28], [29, 25], [29, 26], [29, 27], [29, 28]] as P[]).forEach(([x, z], i) => b.enigme('tiede', 'ga_c' + i, x, z)); b.porte('ga_ile', 'e_ga_c0', 'coulee', [[30, 27], [31, 27]]);
  b.enigme('levier', 'ga_v1', 20, 11, { txt: 'Un clapet d’évent, soudé par le froid. Il cède. Plus bas, la vapeur se remet à siffler.' }).enigme('geyser', 'ga_g1', 47, 39, { vers: [47, 28], si: 'e_ga_v1' });
  niche(b, 11, 6, 'bas', 'galeries_fond', 10.5, 9.4); niche(b, 51, 6, 'bas', 'galeries_fond', 53.5, 9.4); crevasse(b, 33, 10, 'galeries_fond', 31.5, 13.5);
  b.each(R(7, 6, 1, 11), i => { b.m.solid[i] = 1; b.m.height[i] = 6; b.m.ground[i] = b.void(); }).each(R(7, 10, 1, 2), i => { b.m.solid[i] = 0; b.m.height[i] = 5; b.m.ground[i] = b.m.ground[b.i(13, 10)]; }).block('ga_r', 'rocher_fele', [[7, 10], [7, 11]]).chest('ga5', 3, 10, 'loupe', 1);
  b.props('lampe_mine', [[27, 42], [37, 42], [18, 39], [11, 29], [15, 21], [25, 9], [35, 9], [51, 24], [44, 40]]).props('rocher_lave', [[24, 44], [8, 42], [57, 41], [6, 26], [57, 28], [22, 22], [6, 11], [56, 12]]).props('caisse', [[36, 47], [36, 46], [58, 25]]).props('tonneau', [[27, 47], [45, 43]]).props('charrette', [[50, 37]]).props('fusees', [[35, 50]]);
  b.zone(1, 'volcan', and(sol, not(or(lac, R(26, 43, 12, 11), E(11, 8, 3, 3), E(51, 8, 3, 3))))).scatter([['rocher_lave', 2], ['rocher2', 4], ['stalagmite', 2]], .07, and(sol, not(lac)), { gap: 1, sep: 1 });
  b.warp(28, 51.2, 7, .8, 'fournaise', 72.5, 44.4, 's').sign(35, 41, 'Ouest : évent du haut. Est : ascenseur à vapeur (en panne).').sign(20, 26, 'CROÛTE TIÈDE\nUn pas par plaque. Pas deux.\nToutes d’une traite, et elle tiendra pour de bon.');
  b.npc({ id: 'ga1', look: 'mineur:3', x: 16, z: 38, dir: 's', trainer: 'ga1', sight: 3, move: 'guet' }).npc({ id: 'ga2', look: 'mineur_h:2', x: 28, z: 19, dir: 's', trainer: 'ga2', sight: 2 }).npc({ id: 'et15', look: 'eteigneur', x: 16, z: 11, dir: 'e', trainer: 'et15', sight: 3, show: '!t_et15' });
  b.chest('ga1', 7, 43, 'argent', 5).chest('ga2', 56, 44, 'infusion', 3).chest('ga3', 40, 23, 'eclat_sagesse', 3).chest('ga4', 58, 27, 'heures', 3).chest('ga6', 34, 26, 'coeur_ardent', 1).chest('gah1', 5, 30, 'poussiere', 3, true);
  return b.spawn(31, 50).pli([[32, 26, 38, 32, -50]]).done();
};
/**
 * Galeries de braise, le fond : les deux autres évents, puis le cœur de la montagne.
 *  - du côté de la Côte de Nacre, un feu barre la sortie : il attend le Sceau de Braise.
 */
export const galeries_fond = () => {
  const b = gale('galeries_fond', 'Le cœur de braise', 66, 60, 'Ici, la montagne est éveillée', 953);
  const lac = or(E(31, 32, 7, 4, .12), E(8, 33, 3, 2.7, .1), R(38, 24, 3, 9), R(29, 24, 4, 18), R(29, 24, 12, 6)), bas = or(E(31, 32, 14, 7.6, .14), R(8, 27, 12, 8), E(9, 32, 7, 6, .2), R(41, 30, 10, 5), E(54, 34, 8, 6, .2), R(51, 38, 7, 22)), milieu = or(E(10, 20, 7, 5, .2), R(14, 18, 12, 5), E(53, 21, 8, 5, .2), R(43, 19, 8, 5), R(8, 23, 6, 5)), haut = or(E(10, 11, 6, 4, .2), R(8, 7, 5, 9), R(8, 9, 6, 7), E(53, 11, 6, 4, .2), R(51, 7, 5, 9), R(51, 9, 6, 7), E(31, 13, 8, 5, .14), R(25, 16, 13, 6));
  const sol = strates(b, [[bas, 1], [milieu, 3], [haut, 5]]); b.lave(and(lac, sol, bas));
  b.path([[10, 10], [10, 19], [10, 28], [18, 31], [22, 37.4], [40, 37.4], [45, 33], [54, 33], [54, 58]], 2, 'pierre').path([[53, 10], [53, 20], [45, 21]], 2, 'pierre').path([[12, 20], [24, 20]], 2, 'pierre').path([[31, 20], [31, 12]], 2, 'pierre');
  b.stairs(9, 16, 'n', 2).stairs(9, 27, 'n', 2).stairs(52, 16, 'n', 2).stairs(24, 19, 'e', 2);
  const gue: P[] = []; b.each(and(lac, sol, bas, R(29, 36, 4, 3)), (_i, x, z) => { if (z === 37 || z === 38) gue.push([x, z]); }); b.porte('ga_k', 'e_ga_v2', 'coulee', gue);
  b.enigme('levier', 'ga_v2', 11, 34, { txt: 'Le deuxième évent. Une bouffée brûlante, et le sol se met à ronronner. La grande coulée baisse d’un cran.' }).enigme('levier', 'ga_v3', 57, 20, { txt: 'Le dernier évent. Toute la galerie inspire.' }).enigme('geyser', 'ga_g2', 45, 31, { vers: [45, 22], si: 'e_ga_v2' });
  b.porte('ga_c', 'e_ga_v1 & e_ga_v2 & e_ga_v3', 'grille', [[27, 19], [27, 20]]).each(or(R(27, 16, 1, 7), R(22, 5, 6, 13)), (i, x, z) => { if (x < 27 ? b.m.height[i] === 5 : z < 19 || z > 20) { b.m.solid[i] = 1; b.m.height[i] = 6; b.m.ground[i] = b.void(); } }).each(R(15, 0, 12, 16), i => { if (b.m.solid[i]) b.m.height[i] = 8; });
  niche(b, 10, 6, 'haut', 'galeries', 11.5, 7.4); niche(b, 53, 6, 'haut', 'galeries', 51.5, 7.4);
  // le passage vers la mer : un feu à chaque bout, et entre les deux une chambre que l'on voit des deux côtés
  b.block('ga_f', 'feu', [[53, 42], [54, 42], [53, 49], [54, 49]]).each(or(R(50, 42, 9, 1), R(50, 49, 9, 1)), (i, x) => { if (x < 53 || x > 54) { b.m.solid[i] = 1; b.m.height[i] = 2; b.m.ground[i] = b.void(); } });
  b.props('lampe_mine', [[7, 12], [13, 22], [18, 34], [36, 37], [48, 35], [56, 13], [48, 20], [57, 36], [51, 45], [57, 45], [51, 54], [57, 54]]).props('rocher_lave', [[5, 21], [4, 36], [26, 26], [58, 34], [59, 22], [26, 12], [37, 12]]).props('brasero', [[29, 9], [34, 9]]);
  b.zone(1, 'braises', and(sol, not(or(lac, R(23, 6, 16, 17), R(50, 42, 9, 18), E(10, 9, 3, 3), E(53, 9, 3, 3))))).scatter([['rocher_lave', 2], ['rocher2', 4], ['stalagmite', 2]], .07, and(sol, not(or(lac, R(23, 6, 16, 17)))), { gap: 1, sep: 1 });
  b.warp(51, 57.2, 7, .8, 'lagune', 20.5, 39.4, 's').sign(56, 52, 'Nord : Galeries de braise, et Fournaise au-dessus.\nLe feu du passage ne laisse passer personne.');
  b.npc({ id: 'ga3', look: 'montagnard:3', x: 37, z: 36, dir: 'n', trainer: 'ga3', sight: 3 }).npc({ id: 'et16', look: 'eteigneur', x: 31, z: 14, dir: 's', trainer: 'et16', talk: 'capitaine_braise', sight: 4, show: '!t_et16' });
  b.trigger(28, 11, 7, 3, 'coeur_volcan', { cond: 't_et16 & q:souffle<3' });
  b.chest('gf1', 4, 20, 'or', 3).chest('gf2', 25, 37, 'braisette', 3).chest('gf6', 56, 46, 'griffe_ivoire', 1).chest('gf3', 59, 33, 'brasier', 1).chest('gf4', 36, 12, 'astrale', 1).chest('gf5', 33, 15, 'eclat_sagesse', 4).chest('gfh1', 9, 37, 'perle', 2, true);
  // la porte au soleil : on la voit dès la première visite, elle attend midi
  b.each(or(R(30, 7, 4, 1), R(28, 8, 8, 2)), i => { b.m.solid[i] = 0; b.m.height[i] = 5; b.m.ground[i] = G('pierre'); }); for (const [id, k] of [['porte_soleil', '!gc_zenith'], ['porte_soleil_on', 'gc_zenith']]) b.prop(id, 32, 8, { rot: 0, flip: false, show: k }); b.warp(30.5, 8.7, 3, .6, 'zenith', 53, 93.2, 'n', { cond: 'gc_zenith' }).trigger(31, 9, 2, 1, 'porte_midi', { cond: '!gc_zenith & !vu_porte_midi' });
  return b.spawn(10, 9).pli([[34, 28, 40, 36, 50]]).done();
};
