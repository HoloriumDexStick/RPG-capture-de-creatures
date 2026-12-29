import { MB, R, E, or, not, and, Shape } from '../../world/builder'; import { noise2 } from '../../core/rng'; import { P, remous, barre, bord } from './outils';
/**
 * La Passe des Courants : la grande carte de mer, entre l'Île du Phare et Baie-des-Grues. On y va où l'on veut.
 *  - la pleine mer fait le tour : des îlots, une épave, des hauts-fonds, et rien qui oblige ;
 *  - deux grands courants la bordent, l'un file à l'est par le sud, l'autre à l'ouest par le nord : des raccourcis ;
 *  - au milieu, les Remous : vingt bassins calmes reliés par des courants à sens unique, et l'Œil, une île où l'eau ne bouge plus. On n'y est jamais pris : tous les courants finissent par ressortir au sud.
 */
const CX = 61.5, CZ = 43.5;
export const passe = () => {
  const b = new MB('passe', 'La Passe des Courants', 'lagune', 124, 92, { ground: 'sable', side: 'f_gres', music: 'lagune', sub: 'Ici, la mer a un avis', seed: 1301, amb: 'mer' }), m = b.m;
  const tortues = or(E(21, 17, 9, 5, .16), E(30, 21, 4, 2.6, .16)), brume = E(102, 17, 9.5, 5.4, .14), epave = or(E(101, 68, 9, 5.4, .16), E(93, 72, 4, 2.6, .14)), radeau = R(17, 62, 9, 5), oeil = E(61, 43, 4.2, 3.4, .05), ilets = or(E(57, 11, 2.4, 1.8, .1), E(80, 79, 2.2, 1.7, .1), E(9, 37, 2.2, 1.9, .1), E(44, 77.6, 2.6, 1.8, .1), E(112, 41, 2.2, 1.8, .1), E(12, 80, 2.4, 1.8, .1)), terre = or(tortues, brume, epave, oeil, ilets);
  b.lake(not(or(terre, radeau)), 'sable'); b.bridge(17, 62, 9, 5).level(radeau, 1);
  b.paint(and(tortues, or(E(19, 16.4, 5.6, 2.8, .2), E(30, 21, 2, 1.2, .2))), 'herbe').paint(and(brume, not(E(102, 17, 6, 3, .2))), 'galets').paint(and(epave, E(103, 67, 5, 2.4, .25)), 'herbe').paint(oeil, 'ruine');
  // les Remous
  const zone: Shape = (x, z) => Math.abs((x - CX) / 27) ** 2.6 + Math.abs((z - CZ) / 24) ** 2.6 < 1, N: [number, number, number][] = [], ou: Record<number, number> = {}, J: Record<number, P> = { 1: [-1, 1], 2: [0, -1], 3: [1, 0], 5: [1, -1], 6: [0, 0], 7: [0, 0], 8: [-1, 1], 9: [0, -1], 10: [-1, 1], 11: [-2, 0], 13: [2, 0], 14: [1, 0], 15: [1, 1], 16: [0, 0], 17: [0, 1], 18: [0, -1], 19: [-1, 1], 21: [0, 0], 22: [0, 1], 23: [1, -1] };
  for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) { const n = j * 5 + i; if (i % 4 === 0 && j % 4 === 0) continue; ou[n] = N.length; const [a, c] = J[n] ?? [0, 0]; N.push([CX + (i - 2) * 11 + a, CZ + (j - 2) * 9.4 + c, n === 12 ? .1 : 2.4 + (n * 7 % 3) * .25]); }
  const V = ([[2, 1], [1, 6], [2, 3], [7, 2], [3, 8], [6, 5], [5, 10], [6, 7], [11, 6], [8, 7], [8, 9], [13, 8], [9, 14], [10, 11], [10, 15], [12, 11], [11, 16], [17, 12], [14, 13], [13, 18], [19, 14], [15, 16], [16, 17], [16, 21], [17, 22], [18, 19], [23, 18], [21, 22], [22, 23]] as P[]).map(([p, q]) => [ou[p], ou[q]] as P);
  remous(b, 'pa_r', zone, N, V, or(E(61, 43, 6.4, 5, .02), R(60, 62, 3, 9)));
  // les deux grands courants, le long des récifs
  b.enigme('courant', 'pa_sud', 14, 83, { dir: 'e', vers: [104, 85] }).enigme('courant', 'pa_nord', 40, 5, { dir: 'o', vers: [106, 7] });
  // le bord du monde : une couronne de récifs, ouverte à l'ouest et à l'est
  const porte: Shape = (x, z) => z > 47 && z < 56 || z < 9 && x > 22 && x < 36, D = (x: number, z: number) => Math.min(x, z, 123 - x, 91 - z); b.each((x, z) => !porte(x, z) && D(x, z) < 2.4 + noise2(x * .17, z * .17, 9) * 1.6 || !zone(x, z) && D(x, z) > 9 && noise2(x * .13, z * .13, 23) > .735, (i, x, z) => { if (m.water[i] && !terre(x, z) && !bord(terre)(x, z) && !bord(radeau)(x, z) && !R(56, 66, 11, 8)(x, z)) m.solid[i] = 1; });
  b.warp(0, 47, .8, 9, 'ile_phare', 55, 27.5, 'o', { cond: 'q:phare>=4', msg: 'Au bout, il devrait y avoir un phare. Sans son feu, on tourne en rond et l’on revient ici.' }).warp(123.2, 47, .8, 9, 'baie', 2.4, 47.5, 'e');
  b.warp(24, 0, 11, .8, 'belleanse', 44.5, 59.4, 'n').recifs(7);
  b.each((x, z) => zone(x, z) && !!m.solid[b.i(x, z)] && !!m.water[b.i(x, z)], (_i, x, z) => { if ((x * 3 + z * 5) % 11 === 0 && noise2(x * .7, z * .7, 4) > .4) b.prop(noise2(x, z, 6) > .6 ? 'corail' : 'rocher2', x + .5, z + .5, { s: 1.5, r: .3 }); });
  // l'Œil : douze pierres levées autour d'un bassin, et rien qui bouge
  for (let k = 0; k < 7; k++) { const a = Math.PI * (1 + k / 6); b.prop('menhir', 61.5 + Math.cos(a) * 3.3, 43.6 + Math.sin(a) * 2.5, { s: .78 }); }
  // le banc des tortues, l'îlot de brume, l'épave, le radeau
  barre(b, and(brume, (x) => x === 101), [[101, 16], [101, 17], [101, 18]], [['rocher', 3], ['rocher2', 2]]); b.each(and(brume, (x) => x === 101), i => { m.path[i] ||= 0; }).block('pa_brume', 'brume', [[101, 16], [101, 17], [101, 18]]); b.each((x, z) => z > 9 && z < 25 && (x === 101 || x === 100) && !brume(x, z), i => { m.solid[i] = 1; }).each((x, z) => x > 101 && x < 114 && z > 9 && z < 25 && !brume(x, z) && bord(brume)(x, z), (i, x, z) => { m.solid[i] = 1; if ((x + z) % 2) b.prop('rocher2', x + .5, z + .5, { s: 1.5, r: .3 }); });
  b.prop('epave', 102, 66.6, { r: 1.1 }).deco([['malles', 98.4, 69.6], ['tonneau', 106.4, 68], ['caisse', 105.6, 69.4], ['ancre', 94, 72], ['tente', 18.8, 63.6], ['caisse', 22.4, 62.8], ['filet', 18.4, 65.6], ['tonneau', 23.6, 63], ['brasero', 24, 18], ['conque', 56.6, 10.6]]).props('lampion', [[18, 65], [24, 65]]).props('flotteurs', [[4, 46], [4, 57], [119, 46], [119, 57], [56, 73], [67, 73], [23, 3], [36, 3]]);
  for (const [x, z] of [[14.6, 15], [17, 18.6], [21, 14], [26, 16], [31, 20.6], [99, 65.4], [107, 66], [92, 71.6], [80.6, 78.6], [9.4, 36.6], [44.6, 77], [112.4, 40.6], [12.6, 79.6]]) b.prop('palmier', x, z, { s: .95 });
  const eau: Shape = (x, z) => !!m.water[b.i(x, z)] && !m.solid[b.i(x, z)]; b.zone(1, 'passe', and(eau, (x, z) => !zone(x, z) && !R(40, 5, 67, 3)(x, z) && !R(14, 83, 91, 3)(x, z))).zone(2, 'plage', and(or(E(19, 17, 4, 1.8, .2), E(104.6, 70, 3, 1.4, .2)), terre), ['herbe', 'herbe_seche']);
  b.scatter([['coquillage', 1]], .1, undefined, { on: ['sable'], gap: 1 }).scatter([['fleurs', 4], ['herbe_seche', 3]], .2, undefined, { on: ['herbe'] }).scatter([['rocher2', 1]], .1, bord(eau), { on: ['sable', 'galets'], edge: true, gap: 1 });
  b.sign(22, 65, 'LE RADEAU\nOuest : Île du Phare vieux. Est : Baie-des-Grues.\nSud : le Grand Courant, il va vite à l’est. Nord : son frère, il va vite à l’ouest, jusqu’à Belle-Anse.\nAu milieu : les Remous. Entrée au sud. Bon courage.').sign(63, 43, 'Celui qui a posé ces pierres est venu ici sans barque. Il n’a pas dit comment.');
  b.npc({ id: 'radeliere', look: 'marchande:5', x: 20, z: 65, dir: 's', talk: 'radeliere' }).npc({ id: 'naufrage', look: 'ancien:3', x: 97, z: 68, dir: 'e', talk: 'naufrage' });
  b.npc({ id: 'pa1', look: 'pecheur:3', x: 25, z: 19, dir: 's', trainer: 'pa1', sight: 4 }).npc({ id: 'pa2', look: 'nomade:3', x: 96, z: 18, dir: 'e', trainer: 'pa2', sight: 4 }).npc({ id: 'pa3', look: 'garde:3', x: 104, z: 71, dir: 'o', trainer: 'pa3', sight: 4 }).npc({ id: 'pa4', look: 'sorciere:2', x: 61, z: 44, dir: 's', trainer: 'pa4', sight: 2 });
  b.chest('pas1', 61, 41, 'elixir_royal', 2).chest('pas2', 59, 42, 'eclat_sagesse', 3).chest('pas3', 107, 17, 'abysse', 1).chest('pas4', 15, 17, 'or', 3).chest('pas5', 100, 69, 'gourde', 1).chest('pas6', 57, 10, 'argent', 5).chest('pash1', 80, 79, 'perle', 2, true).chest('pash2', 12, 80, 'poussiere', 3, true).chest('pash3', 112, 41, 'nectar', 2, true);
  b.trigger(1, 47, 5, 9, 'vue_passe', { cond: '!vu_passe' }).trigger(118, 47, 5, 9, 'vue_passe', { cond: '!vu_passe' }).trigger(57, 45, 9, 3, 'oeil_passe', { cond: '!vu_oeil' });
  return b.spawn(22, 64).done();
};
