import { MB, R, E, or, not, and, ruban } from '../../world/builder';
/**
 * Route des Pétales, entre les Vergers et Sylvombre. À l'œil, une allée toute droite ; en réalité, quatre façons de la suivre :
 *  - l'allée elle-même, courte, gardée par deux Veilleurs et coupée d'herbes hautes ;
 *  - le plateau du nord, par l'escalier de l'ouest : il franchit le torrent plus haut et se dévale en deux endroits ;
 *  - le Passage des Racines, sous le plateau, dont les deux gueules s'ouvrent au bord de l'allée ;
 *  - les planches du lac, au sud, par une trouée entre les arbres.
 * S'y ajoutent ce que l'on verra sans pouvoir l'atteindre du premier coup : la crête de l'est (rocher fêlé), le clos aux ronces, l'îlot du lac,
 * et deux recoins que rien n'annonce, derrière les arbres. Le torrent relie tout : crête, plateau, allée, lac, puis le sud.
 */
export const petales = () => {
  const b = new MB('petales', 'Route des Pétales', 'plaine', 88, 62, { ground: 'herbe', side: 'f_terre', music: 'plaine', sub: 'Toute droite, à ce qu’on dit', seed: 163, amb: 'oiseaux' });
  const plateau = (x: number, z: number) => z < 19 + Math.sin(x * .19) * 1.3 + Math.sin(x * .47) * .7, crete = or(E(38, 5, 10, 6, .16), E(56, 5, 11, 6, .16), R(36, 0, 20, 8));
  b.level(plateau, 2).level(crete, 3).level(E(76, 50, 7, 5.4, .14), 2);
  const lac = E(44, 47, 15, 8, .14), ile = E(43.5, 46, 3.6, 2.6, .1), ilot = E(52.6, 51, 2.3, 1.8, .06), rive: [number, number, number][] = [[46.5, 2, 2.6], [46.5, 8, 3], [46, 14, 3.4], [45.4, 21, 3.4], [45.5, 31, 3.6], [44.5, 38, 4.4], [44, 44, 6]], aval: [number, number, number][] = [[43, 52, 5], [41, 57, 4], [42, 62, 4.4]], eau = and(or(lac, ruban(rive), ruban(aval)), not(ile), not(ilot));
  b.lake(and(lac, not(ile), not(ilot)), 'galets', 'sable').river(rive).river(aval); b.each(or(ile, ilot), i => { b.m.water[i] = 0; b.m.height[i] = 1; b.m.solid[i] = 0; }); b.paint(or(ile, ilot), 'herbe');
  // l'allée, puis les détours
  b.path([[0, 31], [9, 31], [17, 29], [29, 30], [40, 31.5], [51, 31.5], [60, 29.5], [70, 31], [79, 30], [87, 30]], 3);
  b.path([[13, 30], [13, 21], [14, 15], [24, 13], [34, 14], [42, 14.5], [50, 14.5], [59, 13], [68, 14], [74, 14], [74, 21], [74, 30]], 2);
  b.path([[24, 30], [24, 22]], 2).path([[65, 30], [65, 22]], 2);
  b.path([[19, 30], [19, 37], [22, 43], [28, 46.5]], 2).path([[59, 46.5], [64, 44], [67, 38], [66, 31]], 2);
  b.path([[34, 14], [34, 10], [36, 6], [41, 5]], 2).path([[60, 13], [60, 9], [57, 5]], 2);
  b.path([[65, 45], [70, 49], [76, 50]], 2);
  b.pont(42, 30, 'eo').pont(42, 13, 'eo').bridge(28, 46, 13, 2).bridge(46, 46, 14, 2);
  b.stairs(13, 20, 'n', 2).stairs(74, 20, 'n', 2).stairs(34, 11, 'n', 2).stairs(59, 11, 'n', 2).stairs(69, 49, 'e', 2);
  b.border([['chene', 4], ['cerisier', 3], ['bouleau', 2]], 3);
  // rideaux d'arbres : on devine le lac sans voir le chemin ; deux trouées seulement
  const nord = or(E(31, 38.4, 9, 2.9, .2), E(56, 38.6, 8, 2.8, .2)), rideau = and(or(nord, E(9, 41, 8.5, 5.6, .2), E(14, 55, 13, 4.6, .2), E(18.5, 50.5, 2.6, 3.4, .2), E(77, 38, 8, 4.6, .2), E(31, 55.5, 9, 2.6, .2), E(62, 56, 5, 4, .2), E(80, 5, 7, 3, .2), E(77, 12, 2.4, 5, .2), E(83, 16, 3, 5, .2)), not(eau)), cache = or(E(8, 50, 4.6, 3.2, .1), R(11, 48, 11, 1), R(32, 35, 2, 3), E(82, 9, 3.4, 4, .1), R(77, 10, 4, 1));
  b.each(cache, i => { b.m.path[i] ||= 2; b.m.solid[i] = 0; }); b.mass(and(rideau, not(cache)), [['chene', 3], ['cerisier', 3], ['bouleau', 2], ['chene2', 2]]);
  b.saut(30, 18, 2).saut(55, 18, 2).saut(78, 54, 2);
  b.antre(24, 21, 'terrier', 9.5, 24.2).antre(65, 21, 'terrier', 36.5, 24.2);
  b.block('pe_s', 'ronces', [[69, 49], [69, 50]]).block('pe_n', 'rocher_fele', [[59, 11], [60, 11]]);
  // herbes hautes : l'allée n'est pas gratuite, le plateau et la rive ont leurs propres habitants
  b.zone(1, 'petales', and(or(E(33, 26.6, 6, 3, .3), E(56, 26, 5, 3.4, .3), E(8, 26, 5, 3, .3), E(80, 25.4, 5, 3.4, .3), E(33, 32.8, 5, 1.8, .3)), not(eau)), ['herbe', 'herbe2']);
  b.zone(2, 'plateau', and(or(E(24, 9, 6, 3.6, .3), E(67, 9, 6, 3.6, .3), E(52, 17, 4, 2, .2), E(8, 13, 4, 5, .3), E(40, 5, 5, 3, .3), E(79, 15, 4, 3, .3)), not(eau)), ['herbe', 'herbe2']);
  b.zone(3, 'mare', eau).zone(4, 'petales', and(or(E(24, 50, 5, 3, .3), E(60, 49, 3.6, 3, .3), E(70, 42, 4, 3, .3)), not(eau)), ['herbe', 'herbe2']);
  // rangs de cerisiers : l'allée d'honneur plantée jusqu'à la forêt
  for (let x = 6; x < 84; x += 5) for (const z of [27.6, 34.4]) if (b.free(x, Math.floor(z), 0) && !eau(x, Math.floor(z)) && !(z > 30 && [21, 26, 31, 36, 41, 51, 56, 61].includes(x))) b.prop('cerisier', x + .5, z, { s: .96 + (x % 3) * .06 });
  b.props('lampion', [[4, 29], [36, 29], [54, 33], [83, 32]]).props('souche_lampe', [[18, 40], [68, 35], [27, 16]]).props('borne', [[12, 27], [73, 28]]).props('torche', [[49, 12]]).props('flotteurs', [[27, 44], [60, 45]]);
  b.prop('barque', 58.4, 43.2).prop('saule', 28, 43).prop('saule', 59, 41.4).prop('saule', 40.4, 43.6).prop('ancien', 77, 47.6, { s: .8 });
  // une table de pique-nique renversée par le vent, un pique-niqueur prudent, les ruches égarées de Ruchelle
  b.deco([['charrette', 15, 33], ['banc', 38, 27], ['banc', 70, 27], ['nichoir', 10, 33], ['nichoir', 51, 27], ['nichoir', 63, 17], ['carillon', 40, 11], ['cairn', 38, 3], ['cairn', 17, 11], ['cairn', 70, 11], ['ruche', 78, 33], ['ruche', 80, 34], ['jardiniere', 85, 27], ['epouvantail', 6, 34], ['oriflamme', 36, 27], ['tente', 21, 33.6], ['brasero', 23, 35], ['buches', 18, 34]]);
  b.props('menhir', [[53, 3], [57, 2], [60, 4]], { s: .9 }).prop('souche', 7, 48).prop('champi_bleu', 6, 51.4).prop('champi_bleu', 10, 51.8);
  // les trois fleurs de lune de l'herboriste
  for (const [x, z] of [[41.5, 3.6], [44.6, 45.2]]) { b.prop('fleurs_r', x, z, { s: 1.7 }).light(x, z + .2, 1, 0xff9ad0, 5, 3.4); }
  const bord = (s: any) => (x: number, z: number) => !s(x, z) && [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1]].some(([i, j]) => s(x + i, z + j));
  b.scatter([['roseaux', 1]], .4, bord(eau), { on: ['herbe', 'sable'] }).scatter([['rocher2', 4], ['rocher', 1]], .13, bord(eau), { edge: true, gap: 1 }).scatter([['nenuphar', 1]], .13, and(lac, eau), { water: true });
  const pied = (x: number, z: number) => z > 0 && b.m.height[b.i(x, z - 1)] > b.m.height[b.i(x, z)]; b.scatter([['rocher2', 3], ['buisson', 3], ['fougere', 4]], .3, pied, { edge: true });
  b.scatter([['fleurs_r', 6], ['fleurs', 3], ['fleurs_b', 2], ['herbe2', 3]], .17, undefined, { on: ['herbe'] }).scatter([['cerisier', 3], ['chene', 2], ['bouleau', 2]], .035, not(R(0, 24, 88, 13)), { gap: 1, sep: 2 }).scatter([['buisson', 3], ['buisson_baies', 3], ['souche', 1]], .018, undefined, { gap: 1, on: ['herbe'] });
  b.sign(5, 28, 'ROUTE DES PÉTALES\nOuest : Vergers de Rosépine. Est : Sylvombre.\nTout droit. On ne peut pas se perdre.').sign(16, 27, 'Nord : le plateau. Vue superbe, talus glissants.\nSud : « Attention, planches mouillées. »').sign(62, 32, 'Passage des Racines : à vos risques. La lumière reste dehors.').sign(82, 28, 'Est : Sylvombre. Ouest : les Vergers. Vous voyez ? Tout droit.');
  b.warp(0, 29, .8, 5, 'verger', 75.6, 29.5, 'o').warp(87.2, 28, .8, 5, 'foret', 2.4, 42.5, 'e');
  b.npc({ id: 'herboriste', look: 'villageoise:2', x: 11, z: 33, talk: 'herboriste' }).npc({ id: 'pecheur_pe', look: 'pecheur', x: 26, z: 45, dir: 'e', talk: 'pecheur_petales' }).npc({ id: 'promeneur_pe', look: 'nomade', x: 71, z: 28, talk: 'promeneur_petales' });
  b.npc({ id: 'rp1', look: 'fermier:3', x: 36, z: 32, dir: 'n', trainer: 'rp1', sight: 3 }).npc({ id: 'rp2', look: 'enfant_b:4', x: 57, z: 32, dir: 'n', trainer: 'rp2', sight: 4 }).npc({ id: 'rp3', look: 'enfant_a:2', x: 54, z: 13, dir: 's', trainer: 'rp3', sight: 3 }).npc({ id: 'rp4', look: 'pecheur:3', x: 42, z: 45, dir: 's', trainer: 'rp4', sight: 3 }).npc({ id: 'rp5', look: 'villageoise:3', x: 69, z: 40, dir: 'o', trainer: 'rp5', sight: 4 });
  b.chest('pet1', 21, 10, 'verre', 4).chest('pet2', 70, 6, 'infusion', 2).chest('pet3', 38, 4, 'eclat_sagesse', 1).chest('pet4', 56, 3, 'plume_or', 1).chest('pet5', 78, 49, 'gourde', 1).chest('pet6', 52, 50, 'perle', 1).chest('pet7', 7, 50, 'argent', 3).chest('pet8', 82, 8, 'eveil', 1).chest('peth1', 33, 36, 'baie', 3, true).chest('peth2', 57, 51, 'miel', 1, true).chest('peth3', 80, 17, 'poussiere', 1, true);
  b.trigger(40, 3, 3, 3, 'fleur_crete', { cond: 'q:petales==1 & !fl_crete' }).trigger(43, 45, 3, 3, 'fleur_ile', { cond: 'q:petales==1 & !fl_ile' });
  return b.spawn(3, 31).done();
};
/** Passage des Racines : les galeries courent sous le plateau, d'une gueule à l'autre ; au fond, la salle où les racines du verger se rejoignent. */
export const terrier = () => {
  const b = new MB('terrier', 'Passage des Racines', 'grotte', 46, 27, { ground: 'grotte', side: 'f_grotte', music: 'grotte', sub: 'Au-dessus, quelqu’un marche', seed: 227, base: 4, dark: .56, indoor: true, amb: 'grotte' });
  const mare = E(22, 18.6, 3.6, 1.8, .2), haut = or(E(24, 7, 9, 3.6, .18), R(23, 8, 4, 4)), sol = or(R(7, 18, 5, 9), R(34, 18, 5, 9), E(9.5, 16, 6, 4.6, .2), E(36.5, 15, 6, 5, .2), E(23, 15.6, 9, 4.6, .2), R(12, 14, 22, 3), haut, R(31, 6, 7, 5), E(38, 8, 4.4, 3.4, .2), E(7, 7, 4, 3, .2), R(6, 8, 3, 6));
  b.each((x, z) => !sol(x, z), i => { b.m.solid[i] = 1; }).level(sol, 1); b.level(haut, 2); b.each(not(sol), i => { b.m.height[i] = 4; b.m.ground[i] = b.void(); });
  b.lake(and(mare, sol), 'galets', 'pierre').path([[9, 26], [9, 16], [16, 14.6], [30, 14.6], [36, 16], [36, 26]], 2, 'pierre').path([[7, 14], [7, 8]], 2, 'pierre').path([[24, 14], [24, 7], [30, 7]], 2, 'pierre').path([[37, 14], [37, 8]], 2, 'pierre'); b.stairs(24, 11, 'n', 2);
  for (const [x, z, s] of [[13, 19, .9], [5, 15, 1], [31, 18.4, 1.1], [41, 13, 1], [17, 6, 1.1], [28, 19, .8]] as [number, number, number][]) b.prop('cristaux', x + .5, z + .5, { s });
  b.props('torche', [[6, 21], [39, 21]]).prop('fleurs_r', 20.5, 5.6, { s: 1.7 }).light(20.5, 5.8, 1, 0xff9ad0, 6, 4);
  b.zone(1, 'racines', and(sol, not(or(mare, R(6, 21, 7, 6), R(33, 21, 7, 6))))).scatter([['stalagmite', 3], ['rocher2', 3], ['souche', 2]], .07, sol, { gap: 1, sep: 1 }).scatter([['petits_champi', 5], ['champi_bleu', 2], ['fougere', 2]], .1, sol, { gap: 1 });
  b.npc({ id: 'rp6', look: 'mineur_h', x: 27, z: 13, dir: 's', trainer: 'rp6', sight: 3 }).chest('ter1', 7, 6, 'verre', 3).chest('ter2', 39, 7, 'argent', 2).chest('ter3', 29, 6, 'poussiere', 1);
  b.trigger(19, 5, 3, 3, 'fleur_racines', { cond: 'q:petales==1 & !fl_racines' });
  b.warp(7, 26.2, 5, .8, 'petales', 24.5, 22.2, 's').warp(34, 26.2, 5, .8, 'petales', 65.5, 22.2, 's');
  return b.spawn(9, 24).done();
};
