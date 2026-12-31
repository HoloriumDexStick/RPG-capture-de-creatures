import { MB, R, E, or, not, and, ruban, Shape } from '../../world/builder'; import { P, souple, pied, clairiere, combler, sylve } from './outils';
/**
 * Trois-Chemins : une place ronde au fond d'un creux, et des chemins creux qui s'en échappent en tournant, comme les ailes d'un moulin.
 *  - entre les chemins, quatre buttes en virgule portent les champs ; on y monte par des marches, on en redescend d'un saut ;
 *  - à la bouche de chaque chemin, une borne à main montre la route ou les champs. Le vieux poteau dit dans quel sens les tourner ;
 *  - alors les racines s'écartent au sud : il y avait un quatrième chemin.
 */
const CX = 34, CZ = 31;
export const carrefour = () => {
  const b = new MB('carrefour', 'Trois-Chemins', 'plaine', 72, 66, { ground: 'herbe', side: 'f_terre', music: 'plaine', sub: 'Il y en a trois. On a compté', seed: 1031, amb: 'plaine' });
  const v = (x: number, z: number, k: number) => Math.sin(x * .39 + k) * .9 + Math.sin(z * .43 + k * 2) * .9;
  // un chemin creux : il part de la place vers l'angle a0 et tourne d'un tiers de tour en s'éloignant
  const bras = (a0: number, tour: number, r1: number, r0 = 6): P[] => { const L: P[] = []; for (let k = 0; k <= 9; k++) { const t = k / 9, r = r0 + (r1 - r0) * t, a = (a0 + tour * t ** .85) / 57.3; L.push([CX + Math.cos(a) * r, CZ + Math.sin(a) * r * .94]); } return L; };
  const nord: P[] = [...bras(-150, 84, 30), [49, -3]], est: P[] = [...bras(-52, 64, 34), [75, 39]], ouest: P[] = [...bras(118, 62, 30), [-3, 29]], sud = bras(34, 82, 27), larg = (L: P[], w: number) => ruban(L.map(([x, z], i): [number, number, number] => [x, z, w + (i > 7 ? .6 : 0)]));
  const place = E(CX, CZ, 9.4, 8, .05), val = E(29, 57, 6.4, 4.6, .16), creux = or(place, larg(nord, 5.4), larg(est, 5.4), larg(ouest, 5.4), larg(sud, 4.4), val, ruban([[29, 58, 4], [30, 62, 4], [29, 67, 5]]));
  b.level(not(creux), 3); const va = (p: P[], w = 2, g = 'terre') => b.path(souple(p), w, g);
  va(nord, 3); va(est, 3); va(ouest, 3); va(sud, 2); va([[29, 58], [30, 62], [29, 67]]); b.paint(E(CX, CZ, 6.6, 5.4), 'paves').each(E(CX, CZ, 6.6, 5.4), i => { b.m.path[i] = 1; });
  // les champs : on y monte par des marches ; ceux du sud-ouest ne s'atteignent que par le quatrième chemin
  va([[31, 16], [37, 18], [45, 15.4], [53, 17], [61, 13], [59, 6], [52, 6]]); va([[61, 13], [66, 18], [66, 24]]); va([[23, 20], [16, 21], [11.6, 19], [6, 22], [6, 12], [13, 8], [20, 10]]); va([[20, 10], [27, 5], [28, 3]]);
  va([[44, 30], [50, 33], [58, 36], [63, 45], [58, 54], [48, 52], [44, 44], [50, 33]]); va([[58, 54], [64, 59]]);
  va([[33, 44], [27, 45], [18, 46], [10, 44], [6, 51], [11, 59], [18, 61]]);
  b.stairs(29, 15, 'e', 2).stairs(24, 19, 'o', 2).stairs(42, 29, 'e', 2).stairs(35, 43, 'o', 2); b.stairs(13, 35, 'n', 2).stairs(55, 22, 'n', 2); va([[56, 19], [54, 17]]); va([[14, 32], [12, 27], [10, 21]]);
  const mare = E(54, 45, 4.6, 3.4, .2); b.lake(mare, 'galets', 'terre'); b.each(mare, i => { b.m.height[i] = 3; });
  b.house({ x: 41, z: 9, w: 8, d: 4, h: 2.7, wall: 'colombage', roof: 't_ardoise', door: 4, doorK: 1, chimney: true }, 'relais', 6.5, 8.6).house({ x: 9, z: 13, w: 5, d: 4, h: 2.3, wall: 'pierre', roof: 't_vert', door: 2, chimney: true }, 'cantonnier', 4.5, 7.6);
  // les bornes à main, le grand poteau, et les racines
  b.enigme('levier', 'tc_n', 28, 23, { aspect: 'borne_main' }).enigme('levier', 'tc_e', 41, 25, { aspect: 'borne_main' }).enigme('levier', 'tc_o', 27, 36, { aspect: 'borne_main' });
  const bouche: [number, number][] = []; b.each(R(36, 41, 7, 1), (_i, x, z) => { if (b.m.height[b.i(x, z)] === 1) bouche.push([x, z]); }); b.porte('tc_p', 'e_tc_n & !e_tc_e & e_tc_o', 'racines', bouche);
  b.prop('grand_poteau', CX + .5, 28.5); b.beacon('carrefour', CX, 33);
  // le vallon du quatrième chemin : quatre pierres, une par heure, et personne
  b.props('menhir', [[25, 54], [32, 54], [25, 58], [33, 58]], { s: 1.05 }).props('champi_bleu', [[23, 56], [34, 57]], { s: .7 });
  const bles = or(E(55, 11, 4.6, 3, .2), E(48, 18.6, 5, 1.6, .2), E(18, 50, 4.6, 3, .2), E(13, 53, 4, 3, .2)), verger = E(15, 26, 8, 3.4, .2), pre = or(E(57, 41, 9, 5, .2), E(53, 52, 8, 3, .2), E(14, 50, 9, 7, .2), E(24, 46, 7, 2, .2), E(56, 11, 8, 5, .2), E(45, 17, 9, 2.6, .2), E(12, 21, 9, 3, .2), verger, E(9, 12, 6, 5, .2)), coin = or(E(64, 59, 3.4, 2.6, .2), E(28, 4, 3, 2.4, .2), E(66, 25, 2.6, 2, .2), E(18, 61, 3, 2, .2));
  clairiere(b, or(coin, E(29, 57.4, 6.6, 3.6)));
  b.zone(1, 'carrefour', and(or(E(56, 11, 4, 3, .2), E(48, 18.6, 4, 1.4, .2), E(60, 41, 3, 3, .2), E(48, 48, 3, 2.6, .2), E(19, 50, 4, 2.6, .2), E(9, 50, 3, 3, .2)), (x, z) => !b.m.water[b.i(x, z)]), ['ble', 'ble', 'herbe']).zone(2, 'quatre', E(29, 56.6, 4.4, 2.8, .2), ['herbe', 'herbe2', 'fougere']);
  b.border([['chene', 4], ['bouleau', 2], ['chene2', 2]], 3);
  const haies: [string, number][] = [['chene', 3], ['cerisier', 2], ['bouleau', 2], ['chene2', 2]];
  b.props('cerisier', [[10, 25], [14, 27], [18, 25], [22, 27], [11, 29], [17, 29]]);
  sylve(b, or(pre, mare, coin, creux), haies, [['buisson', 5], ['buisson_baies', 3], ['ajonc', 2]]);
  for (const [id, kind, s] of [['tc_r', 'ronces', R(21, 5, 5, 6)], ['tc_f', 'rocher_fele', R(62, 19, 8, 2)], ['tc_t', 'tempete', R(59, 56, 9, 3)]] as [string, 'ronces' | 'rocher_fele' | 'tempete', Shape][]) { const L: [number, number][] = []; b.each(s, (i, x, z) => { if (!b.m.solid[i] && !b.m.water[i]) L.push([x, z]); }); b.block(id, kind, L); }
  b.deco([['epouvantail', 57, 9], ['meule', 62, 40], ['meule', 46, 49], ['epouvantail', 16, 51], ['charrette', 62, 48], ['jardiniere', 43, 13], ['tonneau', 49, 13], ['puits', 17, 14], ['buches', 7, 17], ['banc', 30, 27], ['banc', 38, 27], ['nichoir', 20, 23]]);
  b.props('lampion', [[29, 12], [41, 21], [22, 40], [56, 22], [11, 37]]).props('lanterne', [[39, 14], [50, 14]]);
  b.scatter([['fleurs', 5], ['fleurs_r', 3], ['fleurs_b', 2], ['herbe2', 5]], .2, not(creux), { on: ['herbe'] }).scatter([['buisson', 3], ['fleurs', 4], ['fougere', 3], ['rocher2', 1]], .3, pied(b), { edge: true }).scatter([['roseaux', 1]], .4, and((x, z) => ((x + .5 - 54) / 6) ** 2 + ((z + .5 - 45) / 4.6) ** 2 < 1, not(mare))).scatter([['nenuphar', 1]], .14, mare, { water: true });
  b.sign(38, 24, 'TROIS-CHEMINS\nNord : Sylvombre, par les Grands Fûts.\nOuest : Baie-des-Grues, par le Grand Vent.\nEst : Rochelande, par la Route des Carriers.').sign(31, 30, 'LE VIEUX POTEAU\nQui vient du nord montre sa route.\nQui vient de l’est ne montre que les champs.\nQui vient de l’ouest fait comme le premier.').sign(37, 15, 'RELAIS DES TROIS-CHEMINS\nOn n’y dort plus. On y attend encore.');
  b.warp(43, 0, 12, .8, 'futs', 26, 81, 'n').warp(0, 24, .8, 11, 'grandvent', 97.4, 15, 'o').warp(71.2, 33, .8, 12, 'carriers', 2.4, 36, 'e').warp(26, 65.2, 7, .8, 'serre', 17, 2.4, 's');
  b.npc({ id: 'postillon', look: 'fermier:2', x: 40, z: 15, dir: 's', talk: 'postillon' }).npc({ id: 'geometre', look: 'ancien:3', x: 30, z: 33, dir: 'e', talk: 'geometre' }).npc({ id: 'gamine_tc', look: 'enfant_b', x: 38, z: 34, dir: 'o', talk: 'gamine_tc', move: 'flane' }).npc({ id: 'eboulis_tc', look: 'mineur_h:2', x: 66, z: 36, dir: 'o', talk: 'eboulis_tc' });
  b.npc({ id: 'tc1', look: 'villageoise:4', x: 57, z: 35, dir: 'o', trainer: 'tc1', sight: 4 }).npc({ id: 'tc2', look: 'montagnard:4', x: 8, z: 21, dir: 'n', trainer: 'tc2', sight: 4 }).npc({ id: 'tc3', look: 'garde:3', x: 15, z: 38, dir: 'e', trainer: 'tc3', sight: 5, move: 'guet' });
  b.chest('tc1', 52, 5, 'argent', 4).chest('tc2', 28, 3, 'fruit_mag', 2).chest('tc3', 66, 25, 'breloque_seve', 1).chest('tc4', 65, 59, 'sangle_vit', 1).chest('tc5', 29, 57, 'heures', 4).chest('tc6', 19, 61, 'montre', 1).chest('tc7', 5, 12, 'elixir', 1).chest('tch1', 63, 47, 'poussiere', 2, true).chest('tch2', 8, 56, 'nectar', 2, true);
  b.trigger(43, 5, 8, 2, 'arrivee_carrefour', { cond: '!vu_carrefour' }).trigger(26, 52, 6, 2, 'quatrieme', { cond: '!vu_quatre' });
  combler(b, 46, 5, haies, [52, 18], [10, 21], [58, 40], [20, 46], [29, 57]);
  return b.spawn(46, 4).done();
};
