import { MB, R, E, or, not, and, Shape } from '../../world/builder'; import { P, souple, etage, bord, pied, clairiere, combler, devale, sylve } from './outils';
/**
 * Route des Salines, entre Saulnoy et Port-Nacre : un damier de bassins, et des digues étroites entre eux. Le but se voit dès le départ, le chemin non.
 *  - trois vannes barrent les digues. La première s'ouvre d'un levier, sous les yeux ; les deux autres partagent les leurs : ouvrir l'une ferme l'autre ;
 *  - les dunes de l'est montrent la sortie, mais un remblai la ferme : sa vanne s'ouvre du côté sud, et devient le chemin sec du retour ;
 *  - une fois la grande vanne ouverte, la digue droite devient le raccourci du retour.
 */
export const salines = () => {
  const b = new MB('salines', 'Route des Salines', 'lagune', 84, 48, { ground: 'herbe', side: 'f_gres', music: 'lagune', sub: 'Un pas de travers, et c’est la soupe', seed: 641, amb: 'mer' });
  const dunes = etage(69, 30.5, 11, 8.4), crete = etage(70, 29.6, 5.6, 4), ouest = etage(8, 26, 7, 8);
  b.paint(E(66, 33, 17, 12, .1), 'sable').level(dunes, 3).level(crete, 5).level(ouest, 3);
  // le damier : des bassins de sel, taillés au cordeau, séparés par des digues
  const marais: Shape = (x, z) => x > 15 && x < 57 && z > 9 && z < 40, X = [16, 24, 32, 41, 49, 57], Z = [10, 17, 24, 32, 40];
  const bassin: Shape = (x, z) => { if (!marais(x, z)) return false; const i = X.findIndex((v, k) => x >= v && x < X[k + 1]), j = Z.findIndex((v, k) => z >= v && z < Z[k + 1]); if (i < 0 || j < 0) return false; const a = x - X[i], c = z - Z[j]; return a > 1 && c > 1 && !(hashe(i, j) < .2 && a > 3 && c > 3); }, hashe = (i: number, j: number) => ((i * 37 + j * 61 + 11) % 17) / 17;
  b.paint(marais, 'sable'); b.lake(bassin, 'sable');
  // les digues que l'on emprunte ; les autres sont noyées
  const noie = (x: number, z: number, w: number, d: number) => b.each(R(x, z, w, d), i => { b.m.water[i] = 1; b.m.path[i] = 0; }), digue = (x: number, z: number, w: number, d: number) => b.each(R(x, z, w, d), i => { b.m.water[i] = 0; b.m.path[i] = 1; }).paint(R(x, z, w, d), 'sable');
  b.each(marais, i => { b.m.water[i] = 1; }); void noie;
  for (const [x, z, w, d] of [
    [47, 9, 3, 9], [40, 16, 10, 2], [40, 10, 2, 8], [32, 10, 10, 2], [32, 10, 2, 8], [24, 16, 10, 2], [24, 16, 2, 9], [15, 23, 11, 2], // la digue des sauniers : en créneaux
    [47, 16, 2, 9], [40, 23, 9, 2], [40, 23, 2, 10], [32, 31, 10, 2], [32, 24, 2, 9], [24, 24, 10, 2], // la digue du milieu
    [32, 31, 2, 10], [49, 31, 8, 2], [49, 23, 2, 10], [47, 23, 4, 2], [24, 31, 2, 10], [16, 31, 10, 2], [15, 31, 3, 2]] as [number, number, number, number][]) digue(x, z, w, d);
  // plates-formes de récolte
  for (const [x, z] of [[40, 16], [24, 16], [32, 24], [47, 23], [32, 31], [24, 31]]) digue(x - 1, z - 1, 4, 4);
  const eau: Shape = (x, z) => !!b.m.water[b.i(x, z)], va = (p: P[], w = 2, g = 'terre') => b.path(souple(p), w, g);
  va([[70, 0], [69, 4], [62, 6.6], [55, 5], [48.5, 8]], 3); va([[69, 4], [75, 9], [72, 15], [77, 21]]); va([[62, 6.6], [64, 12], [61, 16], [64, 19]]); va([[79.6, 21], [81.4, 28], [81.4, 36], [79, 42], [72, 45], [62, 42.6]]); va([[75, 9], [79, 14], [79.6, 21]]);
  va([[15, 24], [11, 20], [12, 13], [7, 9]]); va([[15, 31.4], [13, 35], [15, 40], [22, 42.4], [30, 41.4], [29, 47]], 3); va([[62, 42.6], [54, 43.4], [46, 41.8], [38, 44], [30, 43.4]], 3); va([[56, 32], [58, 36], [56, 42]]); va([[7, 24], [6, 29], [9, 30]]);
  va([[64, 23], [61.5, 27], [61, 33], [64, 37]], 2, 'sable'); va([[64, 36], [69, 35.6]], 2, 'sable'); va([[70, 32], [70, 29]], 2, 'sable'); va([[79, 31], [76.6, 34], [70, 36]], 2, 'sable');
  b.stairs(63, 20, 's', 2).stairs(63, 40, 'n', 2).stairs(14, 24, 'o', 2).stairs(80, 30, 'o', 2).stairs(69, 35, 'n', 2);
  devale(b, 73, 37);
  // le remblai : il ferme le sud à qui n'a pas traversé les bassins
  b.level(and(R(57, 39, 2, 8), not(R(57, 42, 2, 3))), 3).each(R(57, 39, 2, 8), i => { b.m.path[i] = b.m.height[i] === 1 ? 1 : 0; }); b.side(R(57, 39, 2, 8), 'f_gres'); b.porte('sa_v6', 'e_sa_l4', 'vanne', [[57, 42], [57, 43], [57, 44]]).enigme('levier', 'sa_l4', 54, 41, { txt: 'La vanne du remblai. Vue d’ici, elle a l’air toute simple.' });
  // vannes et leviers
  b.enigme('levier', 'sa_l1', 42, 15, { txt: 'Un levier de fonte. La chaîne plonge dans l’eau, et reparaît à la vanne d’à côté.' }).porte('sa_v1', 'e_sa_l1', 'vanne', [[36, 9], [36, 10], [36, 11]]);
  b.enigme('levier', 'sa_l2', 50, 22, { txt: 'Une seule chaîne pour deux vannes : quand l’une se lève, l’autre retombe.' }).porte('sa_v2', 'e_sa_l2', 'vanne', [[44, 23], [44, 24]]).porte('sa_v3', '!e_sa_l2 & e_sa_l3', 'vanne', [[24, 36], [25, 36]]);
  b.enigme('levier', 'sa_l3', 31, 33, { txt: 'La grande vanne du sud. Rien ne bouge, tant que celle du milieu est levée.' }).porte('sa_v4', 'e_sa_l3', 'vanne', [[32, 36], [33, 36]]).porte('sa_v5', 'e_sa_l1 & e_sa_l2 & e_sa_l3', 'vanne', [[52, 31], [52, 32]]);
  digue(32, 38, 2, 4); digue(24, 38, 2, 2); digue(50, 26, 5, 3); digue(55, 36, 2, 4); /* la vanne aux trois leviers mène droit à celle du remblai */
  b.zone(1, 'salines', and(or(E(74, 5, 4, 2, .3), E(56, 9, 4, 2, .2), E(66, 15, 4, 3, .3), E(75, 27, 3, 4, .3), E(60, 30, 2, 3, .3), E(76, 41, 4, 2.4, .3), E(68, 38.4, 4, 1.4, .2), E(8, 15, 3, 3, .3), E(9, 38, 3, 4, .3), E(46, 44.6, 5, 1.6, .3), E(20, 44.6, 4, 1.6, .3), E(6, 21, 2, 3, .2)), not(eau)), ['herbe_seche', 'herbe']).zone(2, 'plage', eau);
  clairiere(b, or(E(6, 8, 3, 2.6), E(9, 29, 3.4, 3), E(79, 44.6, 2, 1.6), E(70, 29.6, 3.4, 2)));
  const saline = and(E(30, 4.6, 5.6, 3), (_x, z) => z > 2 && z < 7); b.cascade('sa_c', 29, 9, saline, 'e').path([[31, 9], [32, 9]], 1); b.paint((x, z) => z > 8 && z < 14 && x > 23 && x < 33 && !!b.m.water[b.i(x, z)] && !b.m.ramp[b.i(x, z)], 'sable'); /* un seul fond, du pied de la chute au grand bassin */
  b.border([['pin', 3], ['palmier', 3], ['ajonc', 3]], 3); sylve(b, or(saline, marais, dunes, E(6, 8, 3, 2.6), E(9, 29, 3.4, 3), E(79, 44.6, 2, 1.6), R(12, 16, 4, 7), R(48, 40, 9, 3), R(56, 38, 4, 9)), [['pin', 4], ['palmier', 2]], [['buisson', 5], ['ajonc', 3], ['buisson_baies', 2], ['fougere', 3], ['herbe_seche', 1]]);
  for (const [x, z] of [[39.6, 18.6], [23.6, 18.6], [27.4, 15.6], [34.6, 26.6], [31.6, 23.7], [46.5, 25.5], [34.6, 33.6], [23.6, 33.6], [26.6, 30.6], [42.6, 18.8]]) { const i = b.i(Math.floor(x), Math.floor(z)); if (!b.m.water[i]) b.prop('tas_sel', x, z, { s: .8 }); }
  b.prop('moulin', 54.6, 8.6, { s: .9 }).prop('moulin', 10.4, 27.4, { s: .9 }).props('flotteurs', [[46, 14], [22, 25], [39, 27], [51, 34]]).props('torche', [[66, 5], [60, 40], [18, 40]]).props('borne', [[73, 12], [79, 30], [12, 17], [34, 45]]).prop('barque', 37, 21, { s: .9 }).prop('barque', 28.6, 36.6, { s: .9 });
  b.deco([['caisse', 46, 7], ['tonneau', 52, 7], ['sac', 13, 26], ['sac', 14, 28], ['charrette', 60, 9], ['banc', 77, 24], ['cairn', 70, 28], ['cairn', 82, 36], ['nichoir', 58, 5], ['epouvantail', 78, 6], ['panier', 26, 41], ['oriflamme', 74, 31]]);
  b.scatter([['roseaux', 1]], .34, bord(eau), { on: ['herbe'] }).scatter([['coquillage', 4], ['herbe_seche', 3]], .1, undefined, { on: ['sable'], gap: 1 }).scatter([['rocher2', 2], ['ajonc', 5], ['herbe_seche', 3]], .34, pied(b), { edge: true }).scatter([['fleurs', 5], ['fleurs_b', 3], ['herbe_seche', 4]], .14, undefined, { on: ['herbe'] });
  b.sign(66, 8, 'ROUTE DES SALINES\nNord : Saulnoy. Sud : Port-Nacre.\nTout droit par les digues.\nÀ l’est, les dunes : beau point de vue, remblai fermé au sud.').sign(45, 7, 'DIGUES DES SAUNIERS\nUne vanne se lève au levier. Merci de la laisser comme vous l’avez trouvée.\n(Personne ne le fait.)').sign(33, 45, 'Sud : Côte de Nacre et Port-Nacre.\nNord : les digues, la grande vanne.');
  b.warp(68, 0, 5, .8, 'saulnoy', 30.5, 57.4, 'n').warp(27, 47.2, 5, .8, 'lagune', 48.5, 2.4, 's');
  b.npc({ id: 'saunier_sa', look: 'fermier:2', x: 48, z: 6, dir: 's', talk: 'saunier_salines' }).npc({ id: 'compteuse_sa', look: 'ancienne:2', x: 10, z: 31, dir: 's', talk: 'compteuse_salines' });
  b.npc({ id: 'sa1', look: 'pecheur:3', x: 48, z: 12, dir: 'n', trainer: 'sa_1', sight: 3 }).npc({ id: 'sa2x', look: 'villageoise:2', x: 25, z: 22, dir: 'n', trainer: 'sa_2', sight: 3 }).npc({ id: 'sa3x', look: 'enfant_b:4', x: 78, z: 17, dir: 's', trainer: 'sa_3', sight: 3 }).npc({ id: 'sa4', look: 'montagnard:3', x: 72, z: 29, dir: 'o', trainer: 'sa_4', sight: 3 }).npc({ id: 'sa5', look: 'garde:3', x: 31, z: 40, dir: 's', trainer: 'sa_5', sight: 7 });
  b.chest('sal1', 5, 8, 'or', 2).chest('sal2', 54, 27, 'eclat_sagesse', 2).chest('sal3', 24, 39, 'perle', 1).chest('sal4', 69, 27, 'elixir', 1).chest('sal5', 10, 32, 'infusion', 2).chest('sal6', 79, 45, 'abysse', 3).chest('sal7', 27, 5, 'elixir_royal', 2).chest('salh1', 33, 13, 'perle', 1, true).chest('salh2', 7, 21, 'poussiere', 2, true).chest('salh3', 71, 14, 'nectar', 2, true);
  combler(b, 70, 3, [['ajonc', 4], ['pin', 2]]);
  return b.spawn(70, 3).done();
};
