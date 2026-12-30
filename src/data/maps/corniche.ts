import { MB, R, E, or, not, and, Shape } from '../../world/builder'; import { P, souple, etage, bord, pied, clairiere, combler, devale, barre, sylve } from './outils';
/**
 * Route de la Corniche, entre Port-Nacre et Belle-Anse : quatre rebords de falaise les uns au-dessus des autres, et la mer en bas.
 * La grande corniche s'est effondrée au milieu. On passe donc par la plage, tout en bas, puis on remonte de rebord en rebord ;
 * ou par le chemin de crête, tout en haut, d'où l'on se laisse glisser de l'autre côté, sans retour. Sur le promontoire : l'Hôtel des Falaises.
 */
export const corniche = () => {
  const b = new MB('corniche', 'Route de la Corniche', 'lagune', 84, 58, { ground: 'herbe', side: 'f_gres', music: 'lagune', sub: 'Ne pas regarder en bas', seed: 671, amb: 'mer' });
  const l7 = (x: number) => 11 + Math.sin(x * .17) * 1.2 + Math.sin(x * .5) * .5, l5 = (x: number) => 21 + Math.sin(x * .21 + 1) * 1.2, l3 = (x: number) => 28.4 + Math.sin(x * .26 + 2) * 1.3 + Math.sin(x * .7) * .4, l1 = (x: number) => 38.6 + Math.sin(x * .2) * 1.8 + Math.sin(x * .55) * .6;
  const cap = etage(66, 23, 10, 7.4), eboulis: Shape = (x, z) => Math.abs(x + .5 - 42 + Math.sin(z * .5) * 1.4) < 4.6 && z >= l7(x), ile = E(66, 45, 2.8, 1.6, .2), mer: Shape = (x, z) => z > l1(x) && !ile(x, z);
  b.each(R(0, 0, 84, 50), (i, x, z) => { b.m.height[i] = z < l7(x) ? 7 : z < l5(x) ? 5 : z < l3(x) ? 3 : 1; }).level(cap, 5).level(eboulis, 1);
  b.paint((x, z) => z > l3(x) + 1.4, 'sable').paint(eboulis, 'sable'); b.paint(cap, 'herbe'); b.lake(mer, 'sable');
  const va = (p: P[], w = 2) => b.path(souple(p), w);
  va([[0, 17], [6, 16.4], [13, 17.6], [20, 16], [27, 17.6], [34, 16]], 3); va([[13, 17.6], [12, 15]]); va([[12, 10], [18, 6.6], [26, 9], [33, 6], [41, 8.6], [48, 6.6], [52, 9]]); va([[26, 9], [25, 5]]);
  va([[24, 17], [24, 22]]); va([[24, 24], [17, 25], [10, 24], [5, 25.6]]); va([[24, 24], [31, 25.4], [35, 24]]); va([[15, 25], [15, 29]]); va([[15, 32], [22, 34], [30, 32.6], [37, 35], [45, 33.4], [52, 35.6], [60, 34], [70, 35.6], [77, 33.4]], 3); va([[15, 32], [8, 34], [5, 32]]); va([[42, 34], [42, 26], [41.6, 18]]);
  va([[52, 34], [52, 31]]); va([[52, 26], [48.6, 24]]); va([[52, 26], [55, 24]]); va([[79, 26], [78, 31]]); va([[54, 17], [58, 17], [62, 22], [68, 24.4], [74, 20], [79, 17]], 3); va([[53, 25], [53.6, 21]]); va([[79, 17], [77, 14]]); va([[77, 10], [80, 8.6], [83.6, 8.6]], 3); va([[77, 10], [70, 7], [62, 9], [58, 6]]);
  b.stairs(12, 14, 'n', 2).stairs(24, 22, 'n', 2).stairs(15, 30, 'n', 2).stairs(52, 30, 'n', 2).stairs(54, 22, 'n', 2).stairs(77, 14, 'n', 2).stairs(78, 30, 'n', 2).stairs(80, 22, 'n', 2);
  b.house({ x: 61, z: 14, w: 11, d: 5, h: 5.4, wall: 'colombage', roof: 't_ardoise', door: 5, style: 'pignon', chimney: true }, 'hotel_falaises', 8.5, 11.6); b.path([[66.5, 19.6], [66.5, 23]], 3, 'paves');
  devale(b, 49, 8);
  // la crête s'est effondrée après la pente : on se laisse glisser, et l'on dégage le passage depuis l'est
  b.each(R(54, 6, 2, 2), i => { b.m.path[i] ||= 2; }); // rien ne pousse dans le passage à déblayer
  barre(b, R(54, 0, 2, 12), [[54, 6], [55, 6], [54, 7], [55, 7]], [['rocher', 3], ['rocher2', 2]], 7); b.porte('co_v', 'e_co_l', 'gravats', [[54, 6], [54, 7]]).enigme('levier', 'co_l', 57, 8, { txt: 'Un étai de chantier. Il ne tient plus que par habitude.' });
  clairiere(b, or(E(5, 26, 2.6, 2), E(58, 6, 3, 2), E(25, 5, 3, 2), E(48.4, 24, 1.8, 2), E(79, 26, 2, 3), E(5, 33, 3, 2.4), R(70, 21, 4, 6), R(63, 20, 7, 6)));
  b.zone(1, 'corniche', and(or(E(8, 19, 4, 1, .2), E(29, 20, 4, 1.2, .2), E(20, 10, 4, 1.4, .2), E(37, 5, 4, 1.6, .2), E(30, 27.4, 4, 1, .2), E(10, 27, 4, 1.2, .2), E(66, 6, 5, 1.6, .2), E(77, 22, 1.6, 2, .2), E(57, 26, 2, 1.4, .2), E(75, 17.6, 2, 1.2, .2)), not(mer)), ['herbe', 'herbe_seche']).zone(2, 'plage', or(mer, E(26, 36, 4, 1.4, .2), E(64, 37, 5, 1.4, .2)));
  b.border([['pin', 6], ['ajonc', 3], ['palmier', 1]], 3); sylve(b, or((x, z) => mer(x, z) || z > l3(x) || eboulis(x, z), E(58, 6, 3, 2), E(25, 5, 3, 2), E(48.4, 24, 1.8, 2), E(79, 26, 2, 3), E(5, 26, 2.6, 2), R(62, 20, 13, 6), R(35, 15, 4, 5)), [['pin', 6], ['ajonc', 2]], [['ajonc', 6], ['buisson', 3], ['rocher2', 1]]);
  b.props('rocher', [[39.4, 14.6], [44.4, 15.4], [38.8, 21], [45, 22]], { s: 1.1 }).props('rocher2', [[41, 15], [43.4, 17.4], [39.6, 24.4], [44.6, 27], [40, 29.6], [44, 30.4]]);
  b.props('lampion', [[4, 14.8], [21, 18.6], [60, 21], [73.4, 22.4], [81, 6.6]]).props('torche', [[18, 35], [47, 36], [72, 33.6]]).props('cairn', [[34, 13.8], [27, 4]]).props('borne', [[8, 31]]).props('flotteurs', [[30, 41], [58, 42], [75, 44]]).prop('barque', 11, 37, { rot: 0 });
  b.deco([['banc', 63.4, 21], ['banc', 69.8, 21], ['jardiniere', 64.4, 20.2], ['jardiniere', 68.8, 20.2], ['malles', 71.4, 20.4], ['casier', 66, 32.4], ['filet', 24, 31.6], ['conque', 5, 34], ['charrette', 28, 14.4], ['nichoir', 9, 12]]);
  b.scatter([['rocher2', 3], ['ajonc', 6], ['rocher', 1]], .34, pied(b), { edge: true }).scatter([['coquillage', 3], ['herbe_seche', 1]], .1, undefined, { on: ['sable'], gap: 1 }).scatter([['palmier', 1]], .03, undefined, { on: ['sable'], gap: 1, sep: 4 }).scatter([['fleurs', 6], ['fleurs_r', 3], ['herbe_seche', 4]], .2, undefined, { on: ['herbe'] }).scatter([['rocher2', 1]], .06, bord(mer), { edge: true, gap: 1 });
  b.recifs(5);
  b.sign(5, 14, 'ROUTE DE LA CORNICHE\nOuest : Port-Nacre. Est : Belle-Anse.\nLa grande corniche est tombée. Descendre à la plage, ou monter à la crête.').sign(35, 18.4, 'ÉBOULEMENT\nIci, il y avait une route. Elle est en bas.').sign(61, 23, 'HÔTEL DES FALAISES\nTrente chambres, une seule vue. Complet depuis onze ans.').sign(79, 11, 'Est : Belle-Anse, sa jetée, son bateau à l’arrêt.').sign(50, 32, 'Au nord, par l’escalier : l’hôtel, puis Belle-Anse.');
  b.warp(0, 14.4, .8, 5, 'lagune', 105.6, 30.5, 'o').warp(83.2, 6, .8, 5, 'belleanse', 2.4, 47.5, 'e');
  b.npc({ id: 'cantonnier', look: 'mineur', x: 33, z: 18, dir: 'e', talk: 'cantonnier' }).npc({ id: 'cliente', look: 'marchande:7', x: 72, z: 23, dir: 's', talk: 'cliente_hotel' }).npc({ id: 'baigneur', look: 'pecheur', x: 56, z: 36.6, dir: 's', talk: 'baigneur' });
  b.npc({ id: 'co1', look: 'garde:2', x: 17, z: 18.6, dir: 'n', trainer: 'co1', sight: 3 }).npc({ id: 'co2', look: 'villageoise:3', x: 29, z: 23.4, dir: 's', trainer: 'co2', sight: 3 }).npc({ id: 'co3', look: 'pecheur:3', x: 27, z: 35.4, dir: 'n', trainer: 'co3', sight: 3 }).npc({ id: 'co4', look: 'fauconniere:3', x: 34, z: 8, dir: 'n', trainer: 'co4', sight: 3 }).npc({ id: 'co5', look: 'enfant_a:2', x: 20, z: 31, dir: 's', trainer: 'co5', sight: 7 });
  b.chest('co1', 4, 26, 'argent', 5).chest('co2', 25, 4, 'eclat_sagesse', 3).chest('co3', 48, 24, 'elixir', 1).chest('co4', 58, 5, 'or', 3).chest('co5', 4, 33, 'abysse', 3).chest('co6', 79, 26, 'plume_or', 1).chest('co7', 66, 44, 'double_anneau', 1).chest('coh1', 42, 18, 'perle', 2, true).chest('coh2', 74, 25, 'poussiere', 3, true).chest('coh3', 78, 36, 'nectar', 2, true);
  combler(b, 3, 16.6, [['pin', 3], ['ajonc', 3]]);
  return b.spawn(3, 16.6).pli([[42, 14, 66, 44, 26], [24, 22, 26, 26, -45], [62, 26, 26, 24, 40]]).done();
};
