import { MB, R, E, or, not, and, ruban, Shape } from '../../world/builder'; import { P, souple, bord, pied, clairiere, combler, sylve } from './outils';
/**
 * Route du Grand Vent, de Trois-Chemins à Baie-des-Grues : trois marches de collines descendent en travers vers la mer, et le vent les remonte.
 *  - un couloir de vent emporte celui qui y met le pied ; un rocher y sert d'abri. Le premier, sur le plateau, montre la règle et dépose du bon côté ;
 *  - au milieu, un champ de vent barre la terrasse d'un bord à l'autre : on le traverse d'abri en abri, en choisissant où l'on entre ;
 *  - le treuil du grand moulin tourne les ailes, et le vent avec : le champ souffle dans l'autre sens, et le vallon de l'ouest descend tout seul vers la mer.
 */
export const grandvent = () => {
  const b = new MB('grandvent', 'Route du Grand Vent', 'cote', 100, 86, { ground: 'herbe', side: 'f_roche', music: 'plaine', sub: 'Tenez votre chapeau, et le reste', seed: 1049, amb: 'cote' });
  const v = (x: number, z: number, k: number) => Math.sin(x * .31 + k) * .9 + Math.sin(z * .37 + k * 2) * .9;
  // trois marches en travers, du nord-est vers la mer
  const pente = (x: number, z: number) => (x - z) * .7 + 4.6 * Math.sin((x + z) * .085 + .6) + v(x, z, 1) * 1.3, haut: Shape = (x, z) => pente(x, z) > 27, mil: Shape = (x, z) => pente(x, z) > -14;
  b.level(mil, 3).level(haut, 5);
  const mer: Shape = (x, z) => ((x + 6) / 26) ** 2 + ((z - 92) / 22) ** 2 < 1 + v(x, z, 3) * .06, source = E(9, 46, 5, 3.6, .2), ru = ruban([[9, 47, 4], [13, 55, 3.6], [8, 63, 4], [11, 71, 5], [8, 78, 6]]);
  b.lake(or(mer, source, ru), 'sable', 'sable');
  const va = (p: P[], w = 2) => b.path(souple(p), w), H = (x: number, z: number) => b.m.height[b.i(x, z)];
  // la grand-route : le plateau, la terrasse du milieu, la côte
  va([[100, 14], [94, 17], [88, 14.6], [83, 15.6]], 3); va([[82, 11], [84, 11], [88, 14.6]]); va([[80, 3.4], [75, 4], [71, 9], [64, 6], [58, 10], [56, 13]], 3); va([[78, 15], [74, 16], [71, 9]]); va([[94, 17], [95, 25], [89, 31], [83, 27]]);
  va([[50, 14], [44, 17], [38, 16], [34, 23], [40, 28], [47, 29], [53, 33]], 3); va([[38, 16], [31, 10], [23, 13], [18, 8]]); va([[31, 10], [27, 18], [22, 22], [20.6, 29.6]]);
  va([[49, 42.6], [57, 42.6], [65, 46], [63, 53], [56, 55], [51, 58], [45, 60.6], [40, 61]], 3); va([[65, 46], [74, 45], [81, 50], [87, 59], [81, 66], [73, 62], [63, 53]]);
  va([[37, 61], [35, 67], [43, 72], [52, 71], [58, 77], [53, 82]]); va([[43, 72], [42, 79], [46, 86]], 3); va([[35, 67], [28, 69], [21, 67]]);
  va([[13, 29.6], [10.4, 32], [11, 37], [18, 40], [20.5, 42.6]], 3); 
  const marches = (z: number) => { let X = 0; for (const j of [0, 1]) for (let x = 1; x < b.W; x++) if (H(x, z + j) > H(x - 1, z + j) && b.m.path.some((p, i) => p === 1 && (i / b.W | 0) === z && Math.abs(i % b.W - x) < 9)) { X = Math.max(X, x); break; } const bas = H(X - 3, z); b.level((x, k) => k >= z - 1 && k <= z + 2 && x >= X - 4 && x < X, bas).level((x, k) => k >= z - 1 && k <= z + 2 && x >= X && x < X + 4, bas + 2); b.stairs(X, z, 'e', 2); return X; };
  marches(13); marches(60); marches(29);
  // le vent : un couloir sur le plateau, un champ d'abris sur la terrasse, un vallon le long de la côte
  const abri = (L: [number, number][]) => L.forEach(([x, z], i) => { b.m.solid[b.i(x, z)] = 1; b.m.path[b.i(x, z)] = 0; b.prop(i % 3 ? 'rocher2' : 'rocher', x + .5, z + .5, { s: i % 3 ? 1.3 : .92, r: .4 }); });
  b.vent('gv_a', 79, 5, 3, 14, 'n'); abri([[79, 13], [80, 13], [81, 10]]);
  const FX = 44, FZ = 36; b.vent('gv_b', FX, FZ, 16, 5, 'e', 'e_gv_m'); abri(([[14, 0], [7, 3], [3, 4], [4, 1], [12, 0], [12, 1], [2, 4], [1, 0], [7, 1], [7, 2], [14, 4]] as [number, number][]).map(([x, z]) => [FX + x, FZ + z]));
  b.vent('gv_c', 19, 45, 3, 20, 'n', 'e_gv_m'); abri([[19, 55]]);
  const nord = or(R(FX - 3, FZ - 3, 23, 3), R(FX + 16, FZ - 1, 3, 5), R(FX - 3, FZ - 1, 3, 4)), sud = R(FX, FZ + 5, 17, 3), anse = or(R(15, 53, 4, 5), E(16, 55, 2.4, 2.4)), nid = E(83, 4.4, 3, 2.2), bel = E(83, 27, 3.4, 2.6, .2), coin = or(E(17.4, 8, 3, 2.4, .2), E(53, 82, 3, 2.2, .2), E(88, 60, 3, 2.4, .2), E(24, 27, 2.6, 2, .2));
  clairiere(b, or(nord, sud, and(anse, not(ru)), nid, bel, coin, R(78, 2, 4, 3), R(82, 10, 2, 2), R(82, 14, 2, 4), R(76, 14, 3, 5), R(75, 9, 4, 5), R(18, 42, 5, 3), R(18, 65, 5, 3)));
  // le grand moulin et son treuil, deux moulins plus petits, la maison du vent
  b.prop('moulin', 74.5, 53.5, { s: 1.15 }).enigme('levier', 'gv_m', 70, 51, { aspect: 'treuil', txt: 'Un treuil sous le grand moulin. Un tour, et les ailes changent de côté. Le vent aussi.' }); va([[65, 49], [69, 50.6]]); va([[70, 52], [73, 56]]);
  b.prop('moulin', 65.5, 13, { s: .9 }).prop('moulin', 26.5, 6, { s: .9 });
  b.house({ x: 78, z: 52, w: 5, d: 4, h: 2.4, wall: 'pierre', roof: 't_ardoise', door: 2, chimney: true }, 'maison_vent', 5.5, 7.6); va([[80.6, 56.6], [80, 60], [82, 65]]);
  const lande = or(E(66, 8, 9, 5, .2), E(92, 21, 6, 6, .2), E(43, 19, 9, 4, .2), E(30, 13, 8, 4, .2), E(40, 27, 6, 4, .2), E(72, 49, 11, 7, .2), E(80, 60, 8, 6, .2), E(57, 53, 7, 5, .2), E(44, 74, 9, 7, .2), E(33, 66, 6, 3, .2), E(14, 35, 5, 5, .2), E(86, 14, 3, 3, .2), E(8, 41, 7, 3, .2));
  b.zone(1, 'grandvent', and(or(E(68, 5, 5, 2, .2), E(92, 24, 4, 4, .2), E(44, 20, 4, 2.4, .2), E(30, 15, 5, 2.4, .2), E(41, 25, 4, 3, .2), E(68, 48, 3, 2, .2), E(84, 63, 4, 3, .2), E(56, 52, 4, 2, .2), E(14, 37, 3, 3, .2)), (x, z) => !b.m.water[b.i(x, z)]), ['herbe', 'herbe2', 'herbe']);
  b.zone(2, 'cote_vent', and(or(E(40, 74, 4, 3, .2), E(49, 76, 4, 3, .2), E(32, 67, 4, 2, .2)), not(mer)), ['herbe', 'herbe_seche']).zone(3, 'passe', or(source, mer));
  b.border([['bouleau', 3], ['pin', 2], ['buisson', 3]], 3); const pins: [string, number][] = [['buisson', 6], ['ajonc', 3], ['bouleau', 4], ['pin', 1], ['buisson_baies', 2]];
  b.ecueils([[15, 54], [14, 54], [13, 55], [12, 55], [11, 56], [10, 56]].filter(([x, z]) => b.m.water[b.i(x, z)]) as [number, number][]);
  sylve(b, or(lande, nord, sud, and(anse, not(ru)), nid, bel, coin, mer), pins, [['ajonc', 5], ['buisson', 3], ['fougere', 2]]);
  for (const [id, kind, s] of [['gv_r', 'ronces', R(19, 8, 4, 8)], ['gv_t', 'tempete', R(85, 28, 4, 5)], ['gv_p', 'rocher_fele', R(54, 75, 6, 2)]] as [string, 'ronces' | 'rocher_fele' | 'tempete', Shape][]) { const L: [number, number][] = []; b.each(s, (i, x, z) => { if (!b.m.solid[i] && !b.m.water[i]) L.push([x, z]); }); b.block(id, kind, L); }
  b.props('manche_air', [[77, 12], [41, 35], [61, 42], [17, 43], [23, 66]]).props('lampion', [[91, 13], [55, 8], [36, 19], [52, 44], [40, 76]]).props('borne', [[47, 13], [42, 59]]);
  b.deco([['meule', 90, 19], ['cairn', 63, 4], ['cairn', 33, 12], ['charrette', 84, 57], ['sac', 72, 57], ['sac', 73, 57], ['banc', 70, 46], ['nichoir', 38, 23], ['filet', 28, 70], ['barque', 9, 41]]);
  b.scatter([['ajonc', 4], ['fleurs', 3], ['fleurs_b', 3], ['herbe2', 6]], .17, undefined, { on: ['herbe'], gap: 0 }).scatter([['rocher2', 4], ['ajonc', 3], ['fougere', 2]], .3, pied(b), { edge: true }).scatter([['roseaux', 1]], .3, and(bord(or(source, ru)), not(anse)), { on: ['sable', 'herbe'] }).scatter([['coquillage', 2], ['algues', 1], ['rocher2', 1]], .12, bord(mer), { on: ['sable'] });
  b.sign(95, 12, 'ROUTE DU GRAND VENT\nEst : Trois-Chemins.\nSud : Baie-des-Grues, si le vent est d’accord.').sign(84, 17, 'LE VENT PORTE.\nUn rocher abrite.\nOn n’entre pas dans un couloir sans regarder où il va.').sign(41, 32, 'CHAMP DE VENT\nD’abri en abri, vers le bas.\nCe qui compte, c’est l’endroit où l’on entre.').sign(15, 42, 'LE VALLON\nIl monte tout seul. Il descend tout seul aussi, quand le grand moulin est tourné.').sign(45, 58, 'LA GRILLE DU MOULIN\\nElle monte quand les ailes changent de côté.\\nLe treuil est là-haut, au pied du moulin.').sign(49, 79, 'Nord : Trois-Chemins, par les trois marches.\nSud : Baie-des-Grues.');
  b.warp(99.2, 11, .8, 7, 'carrefour', 2.4, 31, 'e').warp(43, 85.2, 6, .8, 'baie', 59, 3, 's');
  b.npc({ id: 'meuniere', look: 'villageoise:3', x: 72, z: 58, dir: 's', talk: 'meuniere' }).npc({ id: 'chapeau', look: 'ancien:4', x: 43, z: 33, dir: 's', talk: 'chapeau' }).npc({ id: 'cerf_volant', look: 'enfant_a:2', x: 62, z: 9, dir: 'e', talk: 'cerf_volant' });
  b.npc({ id: 'gv1', look: 'fauconniere:2', x: 73, z: 7, dir: 'o', trainer: 'gv1', sight: 5 }).npc({ id: 'gv2', look: 'nomade:3', x: 36, z: 26, dir: 'n', trainer: 'gv2', sight: 4 }).npc({ id: 'gv3', look: 'garde:3', x: 54, z: 56, dir: 'n', trainer: 'gv3', sight: 4, move: 'guet' }).npc({ id: 'gv4', look: 'montagnard', x: 80, z: 48, dir: 's', trainer: 'gv4', sight: 4 }).npc({ id: 'gv5', look: 'pecheur:4', x: 40, z: 70, dir: 'e', trainer: 'gv5', sight: 5 });
  b.chest('gv1', 84, 4, 'fruit_vit', 2).chest('gv2', 81, 27, 'breloque_rafale', 1).chest('gv3', 16, 8, 'plume_hate', 1).chest('gv4', 16, 54, 'eclat_sagesse', 3).chest('gv5', 53, 82, 'sangle_def', 1).chest('gv6', 89, 60, 'or', 3).chest('gv7', 25, 27, 'elixir_royal', 1).chest('gv8', 62, 36, 'baume', 4).chest('gvh1', 42, 38, 'poussiere', 3, true).chest('gvh2', 6, 41, 'nectar', 3, true);
  b.trigger(94, 13, 2, 6, 'arrivee_vent', { cond: '!vu_vent' });
  // la grille du moulin : elle suit les ailes. Tant que le treuil n'est pas tourné, on voit la côte et l'on n'y descend pas
  for (const z of [57, 58, 62, 63]) { const i = b.i(43, z); if (!b.m.solid[i]) { b.m.solid[i] = 1; b.prop('rocher2', 43.5, z + .5, { s: 1.15, r: .4 }); } } b.porte('gv_g', 'e_gv_m', 'grille', [[43, 59], [43, 60], [43, 61]]);
  combler(b, 97, 15, pins, [52, 42], [44, 76], [20, 43], [16, 55], [75, 58]);
  return b.spawn(97, 15).done();
};
