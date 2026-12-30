import { MB, R, E, or, not, and, Shape } from '../../world/builder'; import { P, souple, boiser, pied, clairiere, combler } from './outils';
/** ruelle en pétale : une boucle autour d'un jardin */
const petale = (cx: number, cz: number, rx: number, rz: number): P[] => Array.from({ length: 25 }, (_, i) => { const a = i / 24 * Math.PI * 2; return [cx + Math.cos(a) * rx, cz + Math.sin(a) * rz] as P; });
/**
 * Rosépine : une ville en forme de rose. Au cœur, un rosier géant ; autour, quatre ruelles en pétale, chacune fermée sur un jardin et une maison ;
 * au nord, le cinquième pétale : la terrasse des ruches, où trois miroirs doivent rendre l'aube aux abeilles.
 */
export const rosepine = () => {
  const b = new MB('rosepine', 'Rosépine', 'plaine', 72, 62, { ground: 'herbe', side: 'f_terre', music: 'village', sub: 'La ville qui pousse autour d’une rose', seed: 401, amb: 'oiseaux' });
  const terrasse: Shape = (x, z) => z < 14.5 + Math.sin(x * .21) * .9; b.level(terrasse, 2);
  const parterre = E(36, 30, 4.6, 3.6, .06), va = (p: P[], w = 2, g = 'terre') => b.path(souple(p), w, g);
  va([[36, 61], [35, 57], [30.5, 53], [31, 47], [36, 42]], 3); va([[0, 33], [7, 35.5], [15, 33.5], [22, 35.5], [28, 32]], 3); va([[71, 34], [65, 38], [58, 39], [50, 37], [43, 33]], 3);
  // quatre pétales, aucun de la même taille : la rose s'ouvre vers l'est et le sud-ouest
  for (const [x, z, rx, rz] of [[17.6, 24, 6.4, 5.4], [54.5, 25, 10.6, 8.6], [18.6, 45.4, 10.4, 7.6], [57.4, 48.4, 6.6, 5.8]]) b.path(petale(x, z, rx, rz), 2);
  va([[24, 25], [27, 28.4], [30, 28]]);  va([[51, 50], [46, 53], [40, 51.4], [31, 54]]); va([[48, 37], [50, 42], [52, 45]]); va([[17, 29], [15, 34]]); va([[58, 33], [60, 38]]); va([[23, 39], [24, 35]]); va([[62, 44], [65, 38]]); b.path(petale(36, 30.5, 8, 6.8), 3, 'paves'); va([[36, 37], [36, 43]], 3, 'paves');
  va([[39, 24], [42, 20], [41, 16]]); va([[17, 18], [15, 16]]); va([[41, 12], [46, 11.4], [52, 12], [57, 10]]); va([[14, 12], [10, 9]]);
  b.stairs(41, 15, 'n', 2).stairs(14, 15, 'n', 2);
  b.level(parterre, 2).paint(parterre, 'labour').each(parterre, i => { b.m.path[i] = 2; }).prop('rosier', 36, 30.4, { s: 1.5, r: 2.2 }); for (const [x, z] of [[33.2, 31.4], [38.8, 31.4], [33.8, 28.4], [38.2, 28.4]]) b.prop('massif_roses', x, z); b.light(36, 31, 3, 0xff9ab8, 7, 7);
  // les maisons, chacune au milieu de son pétale
  b.house({ x: 16, z: 20, w: 6, d: 4, h: 2.6, wall: 'colombage', roof: 't_rouge', door: 2.5, chimney: true }, 'parfumerie', 5.5, 7.6).house({ x: 50, z: 20, w: 6, d: 4, h: 2.4, wall: 'chaux', roof: 't_chaume', door: 2.5, chimney: true }, 'roseraie', 5.5, 7.6);
  b.gite(16, 40, 'gite_rosepine').boutique(55, 44, 'boutique_rosepine').house({ x: 50, z: 6, w: 5, d: 4, h: 2.2, wall: 'planches', roof: 't_vert', door: 2, chimney: true }, 'rucher', 4.5, 7.6);
  for (const [x, z] of [[18.5, 24], [52.5, 24], [18.5, 44], [57.5, 48]]) b.path([[x + 1, z + .6], [x + 1, z + 6]], 2);
  for (const [x, z] of [[18.5, 24], [52.5, 24], [18.5, 44], [57.5, 48]]) for (const [i, j] of [[-3.6, 2.2], [-1.8, 3], [3.8, 3], [5.4, 2.2], [-2.4, 4.4], [4.6, 4.4]]) b.prop('massif_roses', x + i, z + j, { s: .95 });
  b.beacon('rosepine', 36, 43);
  // la terrasse des ruches : lumière, trois miroirs, et la charrette oubliée en travers
  b.each(R(9, 4, 31, 9), i => { b.m.path[i] ||= 2; });
  b.enigme('rayon', 'ro_aube', 11, 6, { dir: 'e' }).enigme('miroir', 'ro_m1', 21, 6, { pli: 0 }).enigme('miroir', 'ro_m2', 21, 11, { pli: 0 }).enigme('bloc', 'ro_char', 27, 11, { aspect: 'chariot' }).enigme('miroir', 'ro_m3', 33, 11, { pli: 1 }).enigme('cible', 'ro_fleur', 33, 5, { txt: 'La fleur de verre s’ouvre. Une lueur d’aube glisse de ruche en ruche, et tout le coteau se met à bourdonner.' });
  b.props('ruche', [[29, 4], [31, 4], [35, 4], [37, 4], [29, 6], [37, 6], [39, 5]]).prop('ruche', 39.4, 7.6, { s: 1.6, r: .8 });
  const mur = and(R(58, 2, 3, 13), not(R(58, 8, 3, 2))), jardin = E(64, 8.6, 3.4, 4, .05); b.each(R(56, 8, 5, 2), i => { b.m.path[i] = 1; b.m.height[i] = 2; }); clairiere(b, jardin); b.porte('ro_grille', 'e_ro_fleur', 'racines', [[59, 8], [59, 9]]);
  clairiere(b, or(E(64, 55, 3, 2.4), R(57, 49, 6, 7), E(7, 46, 3, 3), R(8, 45, 4, 3)));
  b.border([['cerisier', 4], ['chene', 3], ['bouleau', 2]], 3); b.mass(mur, [['cerisier', 3], ['chene', 2]]); boiser(b, [['cerisier', 5], ['chene', 2], ['bouleau', 2]]);
  b.props('arche_roses', [[36, 53.4], [6, 34.6], [65, 32.6]], { r: .16 });
  b.deco([['banc', 30, 41], ['banc', 42.6, 41], ['banc', 25, 37.4], ['jardiniere', 32, 39], ['jardiniere', 40, 39], ['charrette', 48, 46.4], ['tonneau', 49.6, 47.4], ['caisse', 46.4, 47.6], ['nichoir', 12, 31], ['nichoir', 60, 28], ['nichoir', 30, 54], ['carillon', 47, 18], ['puits', 27, 50.4], ['etal', 46.6, 38.6], ['tonneau', 56, 6.6]]);
  b.props('lampion', [[29, 38], [43, 38], [33, 51], [11, 37], [62, 36], [40, 18], [25, 20], [47, 28]]).props('massif_roses', [[31, 24], [41, 23], [27, 33], [45, 34], [12, 20], [60, 20], [12, 50], [47, 47], [39, 55], [33, 58]]).prop('fleurs_r', 64, 6, { s: 1.6 }).light(64, 6.4, 2, 0xff9ad0, 5, 4);
  b.scatter([['fleurs_r', 8], ['fleurs', 2], ['fleurs_b', 1], ['herbe2', 2]], .26, undefined, { on: ['herbe'] }).scatter([['cerisier', 5], ['bouleau', 1]], .04, undefined, { gap: 1, sep: 3 }).scatter([['buisson', 2], ['massif_roses', 3]], .03, undefined, { gap: 1, on: ['herbe'] }).scatter([['rocher2', 2], ['buisson', 3], ['fougere', 3]], .3, pied(b), { edge: true });
  b.sign(39, 57, 'ROSÉPINE\n« On n’arrache rien. On contourne. »').sign(3, 31, 'Ouest : Vergers, puis Clairval.\nGîte et boutique au sud de la rose.').sign(68, 36, 'Est : Route des Pétales, puis Grand-Midi.').sign(38, 13, 'TERRASSE DES RUCHES\nMerci de ne pas déplacer les miroirs. (Trop tard.)');
  b.warp(0, 31, .8, 5, 'verger', 75.6, 29.5, 'o').warp(71.2, 31.6, .8, 5, 'petales', 2.4, 24.5, 'e').warp(33.6, 61.2, 5, .8, 'ruchers', 52, 2.4, 's');
  b.npc({ id: 'cheffe_ruches', look: 'apicultrice:2', x: 25, z: 8, dir: 's', talk: 'cheffe_ruches' }).npc({ id: 'jardinier_ro', look: 'fermier:2', x: 31, z: 35, dir: 'n', talk: 'jardinier_rose' }).npc({ id: 'petite_ro', look: 'enfant_b:3', x: 44, z: 36, talk: 'petite_rose', move: 'flane' }).npc({ id: 'ancienne_ro', look: 'ancienne:2', x: 24, z: 33, talk: 'ancienne_rose' }).npc({ id: 'garde', look: 'garde', x: 67, z: 31, dir: 's', talk: 'garde_foret' });
  b.npc({ id: 'naelro', look: 'rival', x: 62, z: 33, dir: 'o', talk: 'nael_rose', show: 'q:cadran>=4 & !t_sa_rose & !i:sceau_seve' }).npc({ id: 'ro1', look: 'villageoise:3', x: 58, z: 53, dir: 'n', trainer: 'ro1', sight: 3 });
  b.chest('ro1', 64, 5, 'eclat_sagesse', 2).chest('ro2', 64, 55, 'argent', 3).chest('ro3', 6, 46, 'infusion', 2).chest('ro4', 10, 11, 'miel', 1).chest('roh1', 66, 10, 'perle', 1, true).chest('roh2', 24, 53, 'nectar', 1, true).chest('roh3', 47, 20, 'baie', 3, true);
  b.trigger(66, 31, 1, 6, 'barrage_foret', { cond: 'q:cadran<4' }).trigger(59, 31, 2, 7, 'nael_rose', { cond: 'q:cadran>=4 & !t_sa_rose & !i:sceau_seve' });
  combler(b, 36, 58, [['cerisier', 3], ['chene', 2]]);
  return b.spawn(36, 58).pli([[36, 14, 62, 34, 24], [36, 40, 36, 30, 34]]).done();
};
