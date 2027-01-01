import { MB, R, E, or, and, Shape } from '../../world/builder'; import { P, souple, pied, combler, sylve } from './outils'; import { G } from '../../core/assets'; import { cimes, L } from './nuages';
/**
 * Nid-du-Vent : un village sur sept rochers, en anneau autour d'un trou plein de nuages. On passe de l'un à l'autre par des ponts suspendus.
 *  - la rue fait le tour : porte de l'ouest, gîte et bergerie en haut, boutique à l'est, ateliers de laine en bas ;
 *  - au milieu, l'Aiguille : la Veilleuse et le grand mât des cerfs-volants, reliés aux deux rives. C'est la traversée, l'autre chemin ;
 *  - la Porte des Neiges, à l'est, s'ouvre quand la tempête tombe : après le duel contre Naël, la garde sonne la cloche.
 */
export const nid = () => {
  const b = new MB('nid', 'Nid-du-Vent', 'cimes', 72, 62, { ground: 'alpage', side: 'f_cime', music: 'village', sub: 'Tenez la rampe, et votre chapeau', seed: 1193, amb: 'vent' });
  const ouest = or(L([[-3, 35, 8], [6, 34, 9], [13, 31, 9]]), E(10, 38, 6, 3.6, .2)), haut = and(or(E(19, 14, 10.6, 7, .16), L([[24, 16, 9], [27, 12, 8]])), (x, z) => x < 29 + Math.sin(z * .9)), bergerie = or(and(E(43, 11, 9.6, 6.6, .18), (x, z) => x > 35 + Math.sin(z * .8)), L([[46, 13, 9], [53, 15, 6]])), est = or(E(59, 27, 8.4, 7, .18), E(62, 22, 6, 4, .1), L([[60, 30, 9], [66, 25, 7], [76, 24, 6]])), aiguille = E(35, 29.6, 5.4, 4.6, .14), bas = or(E(45, 48, 11, 7, .18), L([[50, 46, 9], [56, 43, 7]]), L([[42, 52, 6], [41, 56, 5]])), sudo = or(E(19, 50, 8.6, 6.2, .2), L([[17, 47, 8], [12, 44, 6]])), balcon = E(30, 56.6, 4, 2.8, .2);
  cimes(b, [[sudo, 3], [bas, 3], [balcon, 3], [ouest, 5], [aiguille, 5], [est, 5], [haut, 7], [bergerie, 7]], []);
  const M = b.m, va = (p: P[], w = 2, g = 'sente_cime') => b.path(souple(p), w, g);
  va([[-1, 35], [6, 34.4], [12, 32], [15, 27]], 3, 'sente_cime'); va([[15, 22], [17, 18], [22, 17], [28, 13]], 3, 'sente_cime'); va([[36, 14], [42, 14.6], [48, 14], [54, 16]], 3, 'sente_cime'); va([[56, 22], [58, 27], [60, 31], [58, 37]], 3, 'sente_cime'); va([[60, 29], [66, 25.6], [73, 24]], 3, 'sente_cime'); va([[55, 44], [49, 48], [42, 50], [37, 50]], 3, 'sente_cime'); va([[27, 51], [20, 51], [15, 47], [12, 41]], 3, 'sente_cime');
  // les terres qui portent les escaliers, entre deux étages
  b.level(R(12, 21, 5, 4), 7).level(R(12, 25, 5, 4), 5).level(R(53, 16, 6, 3), 7).level(R(53, 19, 6, 4), 5).level(R(56, 34, 5, 4), 5).level(R(54, 38, 7, 6), 3).level(R(10, 37, 5, 3), 5).level(R(10, 40, 5, 5), 3).each(or(R(12, 21, 5, 8), R(53, 16, 6, 7), R(54, 34, 7, 10), R(10, 37, 5, 8)), i => { M.solid[i] = 0; if (M.ground[i] === G('nuee')) M.ground[i] = G('alpage'); });
  b.stairs(13, 25, 'n', 3).stairs(55, 19, 'n', 2).stairs(57, 38, 'n', 3).stairs(11, 40, 'n', 3);
  // l'enclos : un petit troupeau y dort toujours, et l'on marche sur son dos
  const enclos = and(E(40.6, 8.4, 3.6, 2.3, .16), bergerie); b.level(enclos, 5).paint(enclos, 'eboulis').combe('nd_enclos', [], 40, 8, 7); b.each(enclos, i => { M.path[i] = 2; });
  // les ponts : trois sur l'anneau, deux qui se croisent à l'Aiguille, un pour le balcon
  b.corde('nd_p1', 30, 13, 'eo', 6, 7).corde('nd_p2', 17, 29, 'eo', 13, 5).corde('nd_p3', 40, 29, 'eo', 10, 5).corde('nd_p4', 27, 50, 'eo', 7, 3).corde('nd_p5', 34, 55, 'eo', 5, 3);
  va([[15, 29], [14, 30]], 2, 'sente_cime'); va([[31, 30], [35, 31], [38, 30]], 2, 'sente_cime'); va([[51, 30], [56, 29]], 2, 'sente_cime'); va([[41, 51], [41, 55]]); va([[43, 13], [43, 10]]); va([[17, 17], [12, 15], [11, 12]]);
  b.gite(13, 9, 'gite_nid').boutique(60, 19, 'boutique_nid');
  for (const [x, z, w, to] of [[46, 8, 5, 'maison_bergere'], [40, 43, 6, 'atelier_laine'], [17, 44, 5, 'maison_cordier']] as [number, number, number, string][]) b.house({ x, z, w, d: 4, h: 2.4, wall: 'pierre', roof: 't_meleze', door: w === 6 ? 2.5 : 2, chimney: true }, to, 5.5, 7.6);
  va([[15.6, 13.4], [16.6, 17]], 2, 'sente_cime'); va([[62.6, 23.4], [62.6, 27]], 2, 'sente_cime'); va([[48.2, 12.4], [48.2, 14]], 2, 'sente_cime'); va([[42.6, 47.4], [42.6, 50]], 2, 'sente_cime'); va([[19.2, 48.4], [19.2, 51]], 2, 'sente_cime');
  b.beacon('nid', 35, 28);
  b.props('cerf_volant', [[32, 27], [25, 9], [51, 44]], { s: 1.25 }).props('cerf_volant_b', [[38, 27], [55, 24], [12, 48]], { s: 1.25 }).props('moulinet', [[10, 33], [30, 31], [57, 31], [47, 46], [22, 14], [37, 12]]).props('manche_air', [[8, 32], [27, 16], [62, 33]]);
  b.deco([['etendoir_laine', 38, 46], ['etendoir_laine', 48, 51], ['tas_laine', 37, 48], ['tas_laine', 45, 47], ['tas_laine', 52, 11], ['etendoir_laine', 20, 10], ['banc', 21, 18], ['banc', 33, 32], ['banc', 60, 32], ['tonneau', 23, 47], ['caisse', 24, 47], ['jardiniere', 20, 13], ['puits', 24, 13], ['caisse', 67, 22], ['tonneau', 58, 23], ['etal', 55, 27], ['charrette', 48, 43], ['corne', 45, 14.6]]);
  b.props('lampion', [[9, 36], [16, 31], [18, 18], [27, 12], [39, 15], [51, 14], [53, 28], [64, 28], [55, 41], [37, 51], [25, 53], [14, 45], [37, 32], [33, 29], [30, 57]]);
  const place = or(E(35, 30, 5, 4, .1), E(44, 14, 8, 3, .1), E(20, 18, 7, 3, .1), E(58, 28, 6, 4, .1), E(44, 50, 9, 3, .1), E(19, 50, 7, 3, .1), balcon, E(9, 35, 5, 2.6, .1), E(41, 56, 2.4, 2, .1), E(11, 12, 2.6, 2.4, .1), E(43, 10, 3, 2, .1), E(11.5, 30, 2, 1.6, .1), E(42, 54, 2, 1.4, .1), E(52, 46, 4, 3, .1));
  sylve(b, place, [['arolle', 4], ['rocher', 3], ['genevrier', 5]], [['genevrier', 5], ['rocher2', 3], ['etoile_neige', 2]]);
  const neige: [number, number][] = []; b.each((x, z) => x === 69 && est(x, z), (i, x, z) => { if (!M.solid[i]) neige.push([x, z]); }); b.porte('nd_neige', 'porte_neige', 'grille', neige);
  b.scatter([['etoile_neige', 5], ['fleurs_b', 2], ['fleurs', 1], ['herbe2', 4]], .15, undefined, { on: ['alpage'], gap: 0 }).scatter([['rocher2', 4], ['genevrier', 3], ['etoile_neige', 2]], .22, pied(b), { edge: true, on: ['alpage', 'eboulis'] });
  b.sign(5, 32, 'NID-DU-VENT\nSept rochers, cinq ponts.\nTenez la rampe.').sign(11, 29, 'Tout droit : l’Aiguille, et l’autre rive.\nEn haut : gîte et bergerie.\nEn bas : la laine.').sign(67, 27, 'PORTE DES NEIGES\nEst : Névé d’Aubegivre.\nOuverte quand la cloche sonne.').sign(43, 54, 'LE BALCON\nUn pont, un banc, et rien d’autre à faire.');
  b.warp(0, 32, .8, 6, 'nuages', 109.4, 16, 'o').warp(71.2, 21, .8, 7, 'neige', 2.6, 15.5, 'e');
  b.npc({ id: 'bergere_nd', look: 'villageoise:2', x: 44, z: 11, dir: 's', talk: 'bergere_nd' }).npc({ id: 'cordier_nd', look: 'pecheur:3', x: 26, z: 48, dir: 's', talk: 'cordier_nd' }).npc({ id: 'gosse_nd', look: 'enfant_b:4', x: 32, z: 30, dir: 'n', talk: 'gosse_nd', move: 'flane' }).npc({ id: 'garde_nd', look: 'garde:2', x: 68, z: 22, dir: 's', talk: 'garde_nd' }).npc({ id: 'fileuse_nd', look: 'ancienne:2', x: 46, z: 51, dir: 's', talk: 'fileuse_nd' }).npc({ id: 'nael_nd', look: 'rival', x: 66, z: 25, dir: 'e', talk: 'nael_nid', show: '!nael_nid' }).npc({ id: 'rn7', look: 'fauconniere:4', x: 22, z: 54, dir: 'n', trainer: 'rn7', sight: 4 });
  b.chest('nd1', 29, 58, 'poussiere', 4).chest('nd2', 41, 6, 'plume_or', 1).chest('nd3', 10, 12, 'baume', 3).chest('ndh1', 33, 56, 'perle', 1, true);
  b.trigger(4, 31, 2, 8, 'arrivee_nid', { cond: '!vu_nid' }).trigger(62, 23, 2, 7, 'nael_nid', { cond: '!nael_nid' });
  combler(b, 4, 35, [['rocher', 2], ['genevrier', 4]], [35, 31], [58, 27], [44, 14], [20, 17], [44, 49], [20, 51], [30, 57]);
  return b.spawn(4, 35).done();
};
