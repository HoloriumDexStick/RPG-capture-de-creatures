import { MB, R, E, or, not, and, ruban, Shape } from '../../world/builder'; import { DV, type Dir } from '../../world/dir'; import { P, souple, bord, pied, clairiere, combler, barre, sylve } from './outils';
/**
 * Route des Grands Fûts, de Sylvombre à Trois-Chemins : deux ravins se rejoignent en Y et coupent la forêt en trois.
 *  - le vieux pont du milieu est tombé : on voit les collines à dix pas, et l'on ne passe pas ;
 *  - au bord des ravins, de très grands arbres morts tiennent encore debout. Poussés depuis leur pied, ils tombent en travers et font un pont, pour toujours ;
 *  - on tourne donc par l'ouest, un ravin après l'autre ; de l'autre côté, un dernier arbre retombe vers le nord et rend le retour court ;
 *  - au sud, la forêt s'ouvre sur les collines : une longue butte à franchir, puis la route blanche de Trois-Chemins.
 */
export const futs = () => {
  const b = new MB('futs', 'Route des Grands Fûts', 'foret', 92, 84, { ground: 'foret', side: 'f_roche', music: 'foret', sub: 'Les ponts y poussent debout', seed: 1021, amb: 'foret' });
  const v = (x: number, z: number, k: number) => Math.sin(x * .43 + k) * .9 + Math.sin(z * .37 + k * 2) * .9;
  // deux ravins, un Y : le grand descend vers l'est, le petit vient du nord
  const grand = ruban([[-3, 19, 4.6], [9, 24, 4.6], [21, 29.5, 4.8], [31, 37, 4.6], [43, 40, 5], [54, 49, 4.8], [63, 55, 5], [73, 58, 8], [81, 66, 7], [95, 70, 6]]), petit = ruban([[40, -3, 4.4], [43, 6, 4.4], [37, 16, 4.6], [38, 26, 4.4], [45, 33, 4.4], [44, 41, 4.6]]), piton = E(76.5, 60, 3.6, 2.7, .1), eau = and(or(grand, petit, E(75, 60, 8.6, 6.4, .2), E(75.4, 55, 5, 3.4, .1)), not(piton));
  b.level(() => true, 3).lake(eau, 'galets').each(eau, i => { b.m.height[i] = 1; });
  // le sud : la longue butte en travers, et l'herbe qui gagne
  const butte = and(ruban([[-4, 57, 10], [10, 55, 9], [24, 58, 9], [36, 66, 10], [46, 76, 9], [52, 90, 10]]), not(eau)), est: Shape = (x, z) => ((x - 95) / 20) ** 2 + ((z - 88) / 12) ** 2 < 1 + v(x, z, 4) * .06;
  b.level(butte, 5).level(est, 5);
  const sud: Shape = (x, z) => z > 33 + Math.max(0, x - 18) * .62 + v(x, z, 6) * 1.6; b.paint(and(sud, not(eau)), 'herbe');
  const va = (p: P[], w = 2) => b.path(souple(p), w);
  // la rive du nord : on arrive de Sylvombre, la route file au vieux pont, et s'arrête net
  va([[67, 0], [66, 6], [60, 11], [64, 17], [73, 20], [75, 27], [68, 32], [60, 31], [57, 37], [60, 43], [57.6, 48.6]], 3);
  va([[60, 31], [53, 27], [55, 20], [49, 15], [44, 16.6]]); va([[75, 27], [82, 32], [80, 40], [73, 44], [76, 49.6]]); va([[73, 20], [80, 17], [83, 11], [79, 7]]);
  // l'ouest : entre les deux ravins
  va([[33, 16.6], [28, 12], [20, 13], [15, 19], [21, 22.6]]); va([[28, 12], [29, 21], [33, 28], [38, 32]]); va([[20, 13], [12, 9], [6, 12]]);
  // le sud : la butte, puis la route blanche
  va([[21, 32], [19, 38], [26, 44], [22, 49], [32, 51], [41, 53], [47, 60], [52, 64]]); va([[19, 38], [10, 38], [6, 45]]); va([[57, 57.6], [57, 62], [52, 64], [49, 68]], 2); va([[57, 62], [66, 66], [70, 73], [63, 77], [57, 74], [52, 64]]);
  va([[45, 68], [38, 67], [31, 62], [23, 58]]); va([[23, 58], [13, 54], [5, 56]]); va([[23, 58], [21, 60]]); va([[21, 64], [27, 69], [22, 75], [28, 79], [26, 84]], 3); va([[27, 69], [35, 76], [40, 81]]); va([[21, 64], [12, 66], [7, 73], [11, 79], [22, 75]]);
  b.stairs(46, 67, 'o', 2).stairs(20, 61, 'n', 2);
  // les arbres à pousser : le ravin fait juste cinq cases à leur pied, et les deux rives se font face
  const arbre = (id: string, x: number, z: number, dir: Dir) => { const [a, c] = DV[dir]; for (let k = 0; k <= 6; k++) for (const j of [0, 1]) { const i = b.i(x + a * k + (a ? 0 : j), z + c * k + (c ? 0 : j)), vide = k > 0 && k < 6; b.m.water[i] = +vide; b.m.height[i] = vide ? 1 : 3; b.m.path[i] = vide ? 0 : 1; b.m.ground[i] = b.m.ground[vide ? b.i(39, 6) : b.i(x + a * (k ? 8 : -2), z + c * (k ? 8 : -2))]; } b.fut(id, x, z, dir); };
  arbre('fu_a', 39, 15, 'o'); arbre('fu_b', 20, 26, 's'); arbre('fu_c', 57, 55, 'n'); arbre('fu_d', 75, 51, 's'); arbre('fu_e', 77, 61, 's');
  va([[21, 23], [21, 25]]); va([[21, 33], [20, 36]]); va([[58, 57], [57, 60]]); va([[76, 58.6], [78, 60]]); va([[78, 69], [79, 72], [83, 73]]);
  const nid = E(83, 73, 3, 2.2, .2), bosse = E(79, 7, 3.4, 2.4, .2), ouest = E(6, 11.6, 3, 2.4, .2), combe = E(6, 46, 3, 2.6, .2), pointe = E(39, 33, 2.6, 2.2, .2), camp = E(63, 78, 5, 2.6, .2), belv = E(5, 55.6, 3.2, 2, .2);
  clairiere(b, or(nid, bosse, ouest, combe, pointe, camp, belv, E(76.4, 60, 3, 2)));
  const prairie = and(or(E(40, 58, 6, 4, .3), E(52, 70, 6, 4.6, .3), E(28, 46, 6, 3.4, .3), E(16, 71, 8, 5, .3), E(30, 74, 7, 5, .3), E(66, 70, 6, 4, .3), E(62, 62, 5, 2.4, .3)), not(eau));
  b.zone(1, 'futs', and(or(E(62, 14, 4, 3, .3), E(70, 24, 4, 3, .3), E(56, 33, 3, 3, .3), E(80, 36, 3.4, 4, .3), E(24, 16, 4, 2.6, .3), E(31, 24, 3, 3.4, .3), E(16, 36, 4, 2.4, .3)), not(eau)), ['fougere', 'herbe', 'fougere']);
  b.zone(2, 'futs', and(or(E(24, 47, 3.4, 3, .3), E(41, 57, 4, 2.6, .3), E(65, 71, 4, 2.6, .3), E(13, 70, 4, 3, .3), E(31, 73, 3, 3, .3), E(34, 63, 4, 2, .3)), not(eau)), ['herbe', 'herbe2', 'ble']);
  b.border([['pin', 4], ['chene2', 4], ['chene', 2]], 3);
  const futaie: [string, number][] = [['pin', 4], ['chene2', 4], ['chene', 2], ['bouleau', 1]], bosquet: [string, number][] = [['chene', 3], ['bouleau', 3], ['chene2', 2], ['automne', 1]];
  sylve(b, or(sud, E(76.4, 60, 3, 2), nid), futaie, [['fougere', 6], ['buisson', 3], ['petits_champi', 2], ['champignon', 1]]); sylve(b, or(prairie, E(76.4, 60, 3, 2), nid), bosquet, [['buisson', 4], ['buisson_baies', 2], ['ajonc', 2], ['fougere', 2]]);
  // deux culs-de-sac fermés d'un bord à l'autre
  for (const [id, kind, s] of [['fu_r', 'ronces', R(74, 15, 14, 2)], ['fu_p', 'rocher_fele', R(2, 41, 12, 1)]] as [string, 'ronces' | 'rocher_fele', Shape][]) { const L: [number, number][] = []; b.each(s, (i, x, z) => { if (!b.m.solid[i] && !b.m.water[i]) L.push([x, z]); }); b.block(id, kind, L); }
  b.prop('tente', 61, 77.4).prop('brasero', 64.6, 78.4).props('lampion', [[64, 5], [55, 40], [23, 42], [24, 80]]).props('borne', [[62, 33], [31, 13], [18, 33], [54, 61], [24, 66]]).props('buches', [[62, 28], [17, 15]]).props('souche', [[70, 17], [25, 14], [51, 18]]);
  b.scatter([['mort', 3], ['rocher2', 4], ['rocher', 2]], .16, bord(eau), { edge: true, gap: 1, sep: 1 }).scatter([['rocher2', 3], ['buisson', 3], ['fougere', 5]], .34, pied(b), { edge: true }).scatter([['fougere', 6], ['petits_champi', 3], ['fleurs_b', 1]], .22, not(sud)).scatter([['fleurs', 4], ['fleurs_r', 2], ['herbe2', 5], ['fleurs_b', 2]], .2, sud, { on: ['herbe'] }).scatter([['buisson', 3], ['souche', 2], ['rocher2', 2]], .02, undefined, { gap: 1 });
  b.sign(69, 5, 'ROUTE DES GRANDS FÛTS\nNord : Sylvombre.\nSud : Trois-Chemins, quand les arbres veulent bien.').sign(60, 47, 'PONT TOMBÉ.\nDe l’autre côté, un grand mort attend qu’on le pousse vers ici.\nPasser par l’ouest.').sign(42, 18, 'ARBRES MORTS\nIls tombent du côté opposé à la main.\nPousser, puis reculer. Pas l’inverse.').sign(29, 79, 'Sud : Trois-Chemins.\nNord : Sylvombre, par la butte et les ravins.');
  b.warp(64, 0, 6, .8, 'foret', 37, 75.4, 'n').warp(23, 83.2, 6, .8, 'carrefour', 48.5, 2.6, 's');
  b.npc({ id: 'hermeline', look: 'bucheronne', x: 45, z: 13, dir: 's', talk: 'hermeline' }).npc({ id: 'mesureur', look: 'ancien:2', x: 61, z: 45, dir: 's', talk: 'mesureur' }).npc({ id: 'campeuse_fu', look: 'nomade', x: 66, z: 77, dir: 'o', talk: 'campeuse_futs' });
  b.npc({ id: 'fu1', look: 'enfant_b:3', x: 58, z: 14, dir: 'e', trainer: 'fu1', sight: 4 }).npc({ id: 'fu2', look: 'montagnard:2', x: 78, z: 41, dir: 's', trainer: 'fu2', sight: 4 }).npc({ id: 'fu3', look: 'bucheronne', x: 23, z: 22, dir: 'o', trainer: 'fu3', sight: 4 }).npc({ id: 'fu4', look: 'fauconniere:3', x: 34, z: 65, dir: 'e', trainer: 'fu4', sight: 5 }).npc({ id: 'fu5', look: 'garde:2', x: 24, z: 72, dir: 'n', trainer: 'fu5', sight: 4, move: 'guet' });
  b.chest('fu1', 79, 6, 'prisme_pur', 1).chest('fu2', 5, 11, 'eveil', 2).chest('fu3', 5, 46, 'eclat_sagesse', 1).chest('fu4', 39, 33, 'argent', 5).chest('fu5', 84, 73, 'plume_or', 1).chest('fu6', 4, 55, 'infusion', 2).chest('fu7', 40, 80, 'or', 2).chest('fuh1', 63, 80, 'poussiere', 2, true).chest('fuh2', 32, 24, 'nectar', 2, true);
  b.trigger(62, 5, 8, 2, 'arrivee_futs', { cond: '!vu_futs' });
  combler(b, 67, 3, futaie, [21, 34], [22, 70], [78, 70]);
  return b.spawn(67, 3).done();
};
