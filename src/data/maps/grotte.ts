import { MB, R, E, or, not, and } from '../../world/builder';
/** Grotte de la Cascade : une petite grotte cachée derrière la chute de la Plaine ; elle ressort sur le plateau des Vergers. */
export const cascade = () => {
  const b = new MB('cascade', 'Grotte de la Cascade', 'grotte', 34, 34, { ground: 'grotte', side: 'f_grotte', music: 'grotte', sub: 'Derrière l’eau, une autre lumière', seed: 219, base: 4, dark: .5, indoor: true, amb: 'grotte' });
  const lac = E(15, 17, 5, 3.6, .25), haut = E(25, 10, 6, 5, .25), sol = or(R(12, 25, 7, 9), E(15, 24, 7, 4.4, .25), E(15, 17, 10, 7.4, .25), R(20, 13, 10, 6), R(25, 18, 5, 16), haut, E(6, 9, 4, 3.6, .2), R(5, 10, 3, 5));
  b.each((x, z) => !sol(x, z), i => { b.m.solid[i] = 1; }).level(sol, 1); b.level(haut, 2); b.each(not(sol), i => { b.m.height[i] = 4; b.m.ground[i] = b.void(); });
  b.lake(and(lac, sol), 'galets', 'pierre').path([[15, 32], [15, 25], [8, 21], [7, 15], [6, 10]], 2, 'pierre').path([[15, 25], [22, 21], [23, 17], [23, 9]], 2, 'pierre').path([[27, 32], [27, 18], [23, 17]], 2, 'pierre').stairs(22, 14, 'n', 2);
  for (const [x, z, s] of [[11, 24, 1], [20, 24, 1.2], [6, 18, .9], [20, 11, .8], [28, 8, 1.3], [12, 12, 1.1]] as [number, number, number][]) b.prop('cristaux', x + .5, z + .5, { s }); b.props('torche', [[12, 28], [25, 28]]);
  b.zone(1, 'cascade', and(sol, not(or(lac, R(12, 28, 7, 6), R(25, 26, 5, 8))))).scatter([['stalagmite', 4], ['rocher2', 2]], .08, sol, { gap: 1, sep: 1 }).scatter([['petits_champi', 4], ['champi_bleu', 1]], .08, sol, { gap: 1 });
  b.warp(12, 33.2, 7, .8, 'plaine', 79.6, 20.2, 's').warp(25, 33.2, 5, .8, 'verger', 21.5, 8.2, 's');
  b.sign(17, 27, 'Quelqu’un a gravé : « L’eau cache, la lumière montre. À l’est, l’air sent la pomme. »').chest('cas1', 5, 7, 'ruban', 1).chest('cas2', 29, 9, 'perle', 1, true).chest('cas3', 24, 7, 'elixir', 2);
  return b.spawn(15, 31).done();
};
/** Grotte des Échos : galeries, lac souterrain et cristaux. */
export const grotte = () => {
  const b = new MB('grotte', 'Grotte des Échos', 'grotte', 64, 60, { ground: 'grotte', side: 'f_grotte', music: 'grotte', sub: 'Ici, les pas reviennent toujours', seed: 307, base: 4, dark: .72, indoor: true, amb: 'grotte' });
  const lac = E(18, 25, 9, 6, .3), sol = or(R(29, 48, 7, 12), E(32, 45, 10, 6, .3), R(18, 41, 12, 5), E(15, 40, 9, 6, .3), R(13, 28, 5, 10), E(18, 25, 14, 10, .25), R(27, 20, 10, 5), E(42, 22, 9, 8, .3), R(40, 28, 6, 14), E(48, 42, 10, 6, .3), R(40, 42, 6, 5), E(47, 11, 8, 7, .3), R(44, 14, 5, 6), R(44, 0, 6, 9), E(29, 9, 8, 5, .3), R(34, 8, 8, 4), E(8, 10, 5, 5, .3), R(8, 13, 4, 8));
  b.each((x, z) => !sol(x, z), i => { b.m.solid[i] = 1; }).level(sol, 1); b.level(or(E(47, 11, 9, 7.6, .3), R(44, 0, 6, 8), E(29, 9, 9, 6, .3), R(33, 7, 9, 5)), 2); b.each(not(sol), i => { b.m.height[i] = 4; b.m.ground[i] = b.void(); });
  b.lake(and(lac, sol), 'galets', 'pierre'); b.each(E(14.5, 22, 2.2, 1.7, 0), i => { b.m.water[i] = 0; b.m.path[i] = 2; });
  b.path([[32, 58], [32, 46], [20, 43], [15, 38], [15, 32]], 2, 'pierre').path([[32, 46], [44, 44], [43, 34], [42, 22], [46, 17], [47, 10], [47, 1]], 2, 'pierre').path([[42, 22], [32, 22]], 2, 'pierre'); b.stairs(45, 18, 'n', 2);
  b.props('torche', [[30, 53], [44, 40], [48, 14]]).props('lampe_mine', [[35, 44], [40, 25], [45, 4]]);
  for (const [x, z, s] of [[22, 38, 1], [10, 43, 1.2], [54, 45, 1.3], [53, 39, .9], [38, 17, 1], [48, 25, 1.1], [27, 21, .8], [10, 18, 1.3], [26, 31, 1], [24, 7, 1.2], [6, 9, 1.1], [52, 9, 1]] as [number, number, number][]) b.prop('cristaux', x + .5, z + .5, { s }); b.props('cristaux_r', [[30, 6], [8, 7], [51, 45]]);
  b.zone(1, 'grotte', and(sol, or(E(15, 40, 8, 5), E(48, 43, 9, 5), E(42, 22, 8, 7), E(29, 9, 7, 4), E(47, 11, 7, 5), E(18, 25, 14, 10), E(32, 44, 9, 5)))).zone(2, 'mare', and(lac, sol));
  b.scatter([['stalagmite', 5], ['rocher', 1], ['rocher2', 3]], .1, sol, { gap: 1, sep: 1 }).scatter([['petits_champi', 4], ['champi_bleu', 1]], .06, sol, { gap: 1 });
  b.prop('barque', 24.4, 31.4).beacon('grotte', 32, 45).sign(34, 50, 'Grotte des Échos. Sud : Sylvombre. Nord : Crêtes d’Ardoise.\nUne lanterne porte loin, ici.');
  b.warp(29, 57.2, 7, .8, 'foret', 64.5, 2.2, 's').warp(44, 0, 6, .8, 'cretes', 24, 71.2, 'n');
  b.npc({ id: 'gr1', look: 'mineur_h', x: 43, z: 37, dir: 's', trainer: 'gr1', sight: 4 }).npc({ id: 'gr2', look: 'enfant_a:2', x: 18, z: 41, dir: 'e', trainer: 'gr2', sight: 5 }).npc({ id: 'et4', look: 'eteigneur', x: 46, z: 8, dir: 's', trainer: 'et4', sight: 4 }).npc({ id: 'echo', look: 'ancien:2', x: 30, z: 22, dir: 'e', talk: 'echo' });
  b.chest('gr1', 14, 21, 'eclat_sagesse', 1).chest('gr2', 55, 42, 'abysse', 3).chest('gr3', 24, 9, 'montre', 1).chest('gr4', 9, 40, 'infusion', 2).chest('grh1', 9, 9, 'poussiere', 2, true);
  return b.spawn(32, 55).done();
};
