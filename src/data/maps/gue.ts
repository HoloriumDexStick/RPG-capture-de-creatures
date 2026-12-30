import { MB, R, E, or, not, and, ruban } from '../../world/builder'; import { P, souple, bord, sylve, pied, clairiere, combler } from './outils';
/**
 * Route du Vieux Gué, entre Clairval et la Plaine : petite, coupée en deux par un ruisseau. Elle apprend une seule chose : ce que l'on voit et que l'on n'atteint pas, on l'aura plus tard.
 *  - la route du pont serpente dans le bois, passe le ruisseau, puis fait un crochet par l'est ;
 *  - le sentier de l'ouest suit la rive, mais une planche manque : un tronc, poussé depuis le sud, la remplace, et le raccourci reste ;
 *  - le balcon : on monte, on découvre l'îlot et son coffre, et l'on redescend en glissant.
 */
export const gue = () => {
  const b = new MB('gue', 'Route du Vieux Gué', 'plaine', 56, 46, { ground: 'herbe', side: 'f_terre', music: 'plaine', sub: 'Un pont, des planches et un regret', seed: 311, amb: 'oiseaux' });
  const cours: [number, number, number][] = [[-2, 23.5, 3.4], [8, 22, 3.2], [16, 24, 3.4], [24, 22.6, 3], [30.5, 22.6, 3], [37, 25, 3.4], [45, 27, 4.6], [58, 25.5, 4]], anse = E(45.8, 28, 7.4, 5, .2), ilot = E(45.6, 27.8, 3.5, 2.5, .15), eau = and(or(ruban(cours), anse), not(ilot));
  b.level(or(E(46, 11, 9, 6.6, .16), R(50, 4, 6, 10)), 2); b.lake(and(anse, not(ilot)), 'galets', 'sable').river(cours); b.each(ilot, i => { b.m.water[i] = 0; b.m.solid[i] = 0; b.m.height[i] = 1; }).paint(ilot, 'herbe');
  const va = (p: P[], w = 2) => b.path(souple(p), w);
  va([[36, 0], [36, 5], [30, 9], [23, 7.5], [18.5, 12], [24, 17], [30.5, 18.5]], 3); va([[30.5, 26], [30, 29], [36, 32], [44, 34.5], [43, 39], [37, 41], [36.5, 45]], 3);
  va([[8, 0], [8, 6], [13, 10], [8, 15], [9, 19]]); va([[9, 26], [15, 30], [10, 35], [5, 39], [6, 45]]);
  va([[13, 10], [18.5, 12]]); va([[15, 30], [22, 33], [29.5, 28.5]]); va([[31, 9], [34, 12]]); va([[40, 12], [45, 9], [50, 12], [47, 15]]); va([[47, 20], [40, 20.6], [33, 18.6]]);
  b.pont(29, 19, 'ns').bridge(8, 19, 1, 7).stairs(37, 12, 'e', 2).saut(46, 16, 2);
  b.zone(1, 'plaine', and(or(E(21, 21, 4, 2, .3), E(13, 6, 3, 3, .3), E(25, 37, 6, 4, .3), E(38, 36, 3.6, 2, .3), E(13, 40, 4, 3, .3), E(4, 11, 3, 5, .3), E(42, 21, 3, 1.4, .2)), not(eau)), ['herbe', 'herbe2']).zone(2, 'mare', eau);
  clairiere(b, or(ilot, E(4, 30, 3.4, 2.6), E(51, 34, 4, 3), R(4, 29, 8, 3), R(46, 33, 6, 2)));
  b.border([['chene', 4], ['chene2', 2], ['bouleau', 2]], 3); b.path([[8, 26], [8, 28]], 3).enigme('trou', 'gu_t', 8, 22, { txt: 'Le tronc prend la place de la planche emportée. On peut passer, une fois pour toutes !' }).enigme('bloc', 'gu_b', 8, 28, { aspect: 'tronc' });
  sylve(b, or(ilot, E(3.6, 30, 2.4, 1.6), E(51.4, 34, 2.4, 1.6), E(49, 10, 4, 3)), [['chene', 4], ['chene2', 2], ['bouleau', 3]]);
  b.prop('barque', 39.4, 28.6).prop('saule', 21, 26.4).prop('saule', 50, 31.6).props('lampion', [[39, 6], [33, 17], [28, 28]]).props('borne', [[10, 17], [7, 27], [39, 40]]).prop('banc', 49, 8.6);
  b.deco([['cairn', 43, 7], ['nichoir', 21, 10], ['souche', 27, 12], ['charrette', 26, 30], ['nichoir', 17, 33], ['epouvantail', 30, 39]]);
  b.scatter([['roseaux', 1]], .4, bord(eau), { on: ['herbe', 'sable'] }).scatter([['rocher2', 4], ['rocher', 1]], .12, bord(eau), { edge: true, gap: 1 }).scatter([['nenuphar', 1]], .14, and(anse, eau), { water: true }).scatter([['rocher2', 2], ['buisson', 3], ['fougere', 4]], .34, pied(b), { edge: true });
  b.scatter([['fleurs', 4], ['fleurs_b', 3], ['fleurs_r', 1], ['herbe2', 4]], .15, undefined, { on: ['herbe'] });
  b.sign(33, 5, 'ROUTE DU VIEUX GUÉ\nNord : Clairval. Sud : Plaine des Rosées.\nLe gué, lui, a été emporté par la crue.').sign(11, 28, 'Planches posées par Lise. Il en manque une.\nUn tronc bien poussé ferait l’affaire.').sign(39, 43, 'Sud : Plaine des Rosées. Nord : Clairval, par le pont.');
  b.warp(33.6, 0, 5, .9, 'clairval', 29.5, 47.4, 'n').warp(5.6, 0, 5, .9, 'clairval', 7, 47.4, 'n').warp(34, 45, 5, 1, 'plaine', 40.5, 2.2, 's').warp(3.6, 45, 5, 1, 'plaine', 6, 2.4, 's');
  b.npc({ id: 'passeur', look: 'pecheur:4', x: 41, z: 31, dir: 'n', talk: 'passeur_gue' }).npc({ id: 'gu1', look: 'enfant_b:2', x: 27, z: 15, dir: 's', trainer: 'gu1', sight: 7 }).npc({ id: 'gu2', look: 'villageoise:4', x: 18, z: 34, dir: 'n', trainer: 'gu2', sight: 3 });
  b.block('gu_r', 'rocher_fele', [[37, 12], [37, 13]]).chest('gu1', 45, 27, 'argent', 3).chest('gu2', 52, 8, 'pendule', 1).chest('gu3', 3, 30, 'nectar', 1).chest('guh1', 52, 34, 'miel', 1, true).chest('guh2', 13, 14, 'baie', 2, true);
  combler(b, 36, 3, [['chene', 3], ['bouleau', 2]]);
  return b.spawn(36, 3).pli([[28, 24, 30, 26, 45]]).done();
};
