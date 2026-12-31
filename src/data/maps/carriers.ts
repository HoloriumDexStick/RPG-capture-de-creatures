import { MB, R, E, or, and, ruban, Shape } from '../../world/builder'; import { P, souple, bord, pied, tailler, devale } from './outils';
/**
 * Route des Carriers, de Trois-Chemins à Rochelande : une ancienne carrière de pierre blonde, à ciel ouvert. La montagne est tombée sur la route.
 *  - un wagonnet que l'on pousse suit ses rails et enfonce l'éboulis qu'il rencontre. Le premier, tout droit, montre la règle ;
 *  - dans la grande taille, deux aiguilles et trois éboulis. La seconde aiguille est sur la terrasse que ferme le premier ;
 *  - la dernière voie enjambe la galerie basse sur ses chevalets : on passe dessous à pied, elle ouvre la route d'en face.
 */
export const carriers = () => {
  const b = new MB('carriers', 'Route des Carriers', 'carriere', 66, 58, { ground: 'craie', side: 'f_craie', music: 'montagne', sub: 'La route est dessous', seed: 1063, amb: 'vent' });
  const L = (p: P[], w: number, w0 = w) => ruban(souple(p).map(([x, z], i): [number, number, number] => [x, z, i < 10 ? w0 + (w - w0) * i / 10 : w])), va = (p: P[], w = 2) => b.path(souple(p), w, 'terre');
  // les tailles : la cour d'entrée, la grande taille, la galerie basse, la terrasse, puis la descente vers Rochelande
  const cour = or(L([[-3, 36], [4, 36], [9, 31], [8, 26]], 5), E(8.6, 26.6, 5.8, 4.6, .16)), col = L([[13, 27.6], [17, 29], [21, 28], [25, 26]], 3.4), taille = or(E(29, 27, 7.8, 6.6, .14), E(34, 23, 5, 4.4, .16), E(27, 31, 5, 3.6, .16), E(34, 28.8, 2.6, 2.6, .1), R(33, 30, 5, 3), R(33, 27, 4, 3)), poche = or(R(30, 33, 3, 7), E(30.5, 41.6, 4.2, 2.6, .2));
  const boyau = or(R(36, 14, 3, 7), L([[37.5, 17], [36.5, 13]], 3)), glissade = L([[28, 13.6], [28.6, 17], [29, 21]], 4), terrasse = or(E(31, 9, 11, 4.4, .18), E(20, 12, 6.4, 4, .2), E(41, 6.8, 5, 3, .2));
  const basse = or(L([[39.4, 29.4], [38.6, 33], [41, 38], [38.6, 44], [43, 49], [51, 51]], 4.8), E(39.8, 32.4, 3.4, 5.4, .1), E(41, 48, 5, 3.6, .2)), quai = E(44.4, 32.6, 2.8, 4, .12), haute = L([[45, 33], [48, 33], [51, 36], [57, 34], [58, 28], [54, 22], [56, 16]], 4.8, 3), sortie = L([[56, 14.4], [59, 10], [64, 11], [69, 11]], 4.8), bassin = or(E(57.4, 45, 6, 5, .14), L([[56, 38], [56, 43]], 3.4)), nid = E(49.6, 23, 3, 2.4, .2);
  const sol = tailler(b, [[cour, 1], [glissade, 3], [col, 1], [and(col, (x) => x > 19), 3], [taille, 3], [poche, 3], [boyau, 3], [terrasse, 5], [bassin, 1], [haute, 3], [quai, 3], [nid, 3], [sortie, 5], [basse, 1]], (x, z) => x + 4 * Math.sin(z * .4) < 15 ? 'herbe' : 'savane', x => x < 14 ? [['chene', 3], ['pin', 4], ['buisson', 3]] : [['pin', 4], ['rocher_craie', 3], ['ajonc', 2]], 3);
  const eau = E(58.6, 46, 3.4, 2.8, .16); b.lake(eau, 'galets', 'craie');
  // les sentiers
  va([[-1, 36], [4, 36], [8.6, 31], [8, 27.6], [14, 28], [18, 28]]); va([[20, 28], [25, 27], [30, 27.6], [35, 28.6]]); va([[30, 27], [33, 23], [37.6, 20], [37.4, 14]]); va([[36.6, 11], [31, 9], [24, 11.4], [18, 12]]); va([[39, 30], [38.6, 34], [41, 38], [38.8, 44], [43, 49], [50, 50.6]]);
  va([[44, 34.4], [48, 33], [51, 36], [57, 34], [58, 28], [54, 22], [56, 17]]); va([[56, 13], [59, 10], [64, 11], [67, 11]]); va([[55.6, 36], [56, 41], [53, 45]]);
  b.stairs(18, 27, 'e', 2).stairs(36, 28, 'o', 2).stairs(42, 34, 'e', 2).stairs(36, 13, 'n', 2).stairs(55, 16, 'n', 2).stairs(55, 40, 'n', 2); devale(b, 27, 11, 2);
  b.house({ x: 7, z: 20, w: 4, d: 3, h: 2.2, wall: 'pierre_blonde', roof: 't_lauze', door: 1.5, chimney: true }, 'cabane_carriers', 5.5, 7.6);
  // les voies : une toute droite pour apprendre, puis la grande, avec ses deux aiguilles
  const ligne = (f: Shape) => { const C: P[] = []; b.each(f, (i, x, z) => { if (!b.m.solid[i]) C.push([x, z]); }); return C; };
  b.enigme('wagon', 'ca_w', 5, 26, { dir: 'e' }).rail('ca_r', [[5, 26], [13, 26], [13, 28], [15, 28]]); 
  b.enigme('wagon', 'ca_v', 24, 25, { dir: 'e' }).rail('ca_s', [[24, 25], [27, 25]]).rail('ca_n0', [[27, 25], [28, 25]], '!e_ca_a').rail('ca_n', [[28, 25], [37, 25], [37, 18]]).rail('ca_t0', [[27, 25], [27, 26]], 'e_ca_a').rail('ca_t', [[27, 26], [27, 31], [31, 31]]).rail('ca_p0', [[31, 31], [31, 32]], '!e_ca_b').rail('ca_p', [[31, 32], [31, 37]]).rail('ca_q0', [[31, 31], [32, 31]], 'e_ca_b').rail('ca_q', [[32, 31], [47, 31]]);
  b.enigme('levier', 'ca_a', 25, 23, { aspect: 'aiguille' }).enigme('levier', 'ca_b', 21, 11, { aspect: 'aiguille' });
  for (const [id, f] of [['ca_e0', (x) => x === 15], ['ca_e1', and(boyau, (_x, z) => z === 18)], ['ca_e2', and(poche, (_x, z) => z === 37)], ['ca_e3', and(haute, (x) => x === 47)]] as [string, Shape][]) b.porte(id, 'e_' + id, 'eboulis', ligne(id === 'ca_e0' ? and(col, f) : f));
  // ce qui reste fermé : le nid de l'est, le fond de la galerie basse, le bout de la terrasse
  for (const [id, kind, f] of [['cab_f', 'rocher_fele', and(nid, x => x === 51)], ['cab_t', 'tempete', and(basse, (x, z) => x === 47 && z > 44)], ['cab_r', 'ronces', and(terrasse, (x, z) => x === 17 && z > 7)]] as [string, 'ronces' | 'rocher_fele' | 'tempete', Shape][]) b.block(id, kind, ligne(f));
  const rase = or(E(27, 32, 4, 2.4, .2), E(33, 21, 3, 1.6, .2), E(31, 7, 5, 1.8, .2), E(24, 8.6, 3, 1.4, .2), E(42.6, 47, 3, 2, .2), E(40.6, 41, 1.6, 2.4, .2), E(54.4, 35.4, 2, 1.4, .2), E(53, 21.6, 1.8, 1.6, .2), E(53.4, 46.4, 2.4, 2, .2));
  b.zone(1, 'carriers', and(rase, (x, z) => { const i = b.i(x, z); return !b.m.solid[i] && !b.m.water[i] && !b.m.ramp[i] && !b.m.path[i]; }), ['herbe_seche', 'herbe_seche', 'herbe']).zone(2, 'bassin_craie', eau);
  b.deco([['blocs_tailles', 28, 22], ['blocs_tailles', 42, 31], ['scie_pierre', 26, 21.6], ['blocs_tailles', 38, 8], ['grue', 41, 6], ['caisse', 12, 23], ['tonneau', 5, 24], ['charrette', 6, 36], ['blocs_tailles', 58, 24], ['scie_pierre', 61, 9], ['blocs_tailles', 38, 48], ['caisse', 30, 42], ['banc', 54, 42]]);
  b.props('lampion', [[11, 30], [34, 26], [39, 40], [50, 34], [58, 12]]);
  b.scatter([['ajonc', 3], ['fougere', 1]], .16, pied(b), { edge: true }).scatter([['rocher_craie', 1]], .12, pied(b), { edge: true, sc: [.3, .5] }).scatter([['herbe_seche', 6], ['fleurs_b', 1]], .07, sol, { on: ['craie'], gap: 1 }).scatter([['roseaux', 1]], .3, bord(eau), { on: ['craie'] });
  b.sign(3, 34, 'ROUTE DES CARRIERS\nEst : Rochelande, sous l’éboulis.\nOuest : Trois-Chemins.').sign(10, 24, 'LE WAGONNET\nOn se met derrière, on pousse.\nIl suit ses rails. Il revient tout seul.\nNe pas rester devant.').sign(22, 29, 'LA GRANDE TAILLE\nLa lanterne de l’aiguille montre le côté.\nUne voie, un éboulis.').sign(60, 13, 'Est : Rochelande.\nParlez bas en arrivant.');
  b.warp(0, 33, .8, 6, 'carrefour', 69.4, 39, 'o').warp(65.2, 8, .8, 6, 'rochelande', 2.4, 28, 'e');
  b.npc({ id: 'baptistin', look: 'mineur_h:2', x: 8, z: 28, dir: 'n', talk: 'baptistin' }).npc({ id: 'peseur', look: 'ancien:2', x: 26, z: 29, dir: 's', talk: 'peseur' }).npc({ id: 'dessinatrice', look: 'marchande:4', x: 55, z: 43, dir: 'e', talk: 'dessinatrice' });
  b.npc({ id: 'ka1', look: 'mineur:2', x: 10, z: 29, dir: 'n', trainer: 'ka1', sight: 3 }).npc({ id: 'ka2', look: 'montagnard:3', x: 30, z: 23, dir: 's', trainer: 'ka2', sight: 4 }).npc({ id: 'ka3', look: 'bucheronne', x: 30, z: 11, dir: 'n', trainer: 'ka3', sight: 3 }).npc({ id: 'ka4', look: 'enfant_b:3', x: 41, z: 43, dir: 'o', trainer: 'ka4', sight: 4 }).npc({ id: 'ka5', look: 'garde:2', x: 58, z: 30, dir: 'o', trainer: 'ka5', sight: 4, move: 'guet' }).npc({ id: 'ka6', look: 'nomade:4', x: 53, z: 23, dir: 'e', trainer: 'ka6', sight: 3 });
  b.chest('ca1', 42, 5, 'or', 3).chest('ca2', 15, 11, 'breloque_fauve', 1).chest('ca3', 28, 41, 'marteau', 1).chest('ca4', 32, 43, 'eclat_sagesse', 3).chest('ca5', 52, 50, 'sangle_atk', 1).chest('ca6', 48, 22, 'elixir_royal', 1).chest('ca7', 62, 43, 'fruit_def', 2).chest('ca8', 23, 24, 'infusion', 3).chest('cah1', 44, 46, 'poussiere', 3, true).chest('cah2', 59, 48, 'perle', 2, true).chest('cah3', 34, 30, 'nectar', 2, true);
  b.trigger(3, 34, 2, 5, 'arrivee_carriers', { cond: '!vu_carriers' }).trigger(20, 26, 2, 4, 'vue_taille', { cond: '!vu_taille' });
  return b.spawn(3, 36).done();
};
