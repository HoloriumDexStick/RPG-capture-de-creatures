import { MB, R, E, or, and, not, ruban, Shape } from '../../world/builder'; import { P, souple, bord, pied, tailler } from './outils'; import { noise2 } from '../../core/rng'; import { PINEDE } from './neige';
/**
 * Aubegivre, le port pris dans la glace : la ville où l'on attend l'aube.
 *  - on arrive du nord par le haut ; la rue tourne autour de la baie gelée, un étage plus bas à chaque escalier, et se referme en boucle ;
 *  - la baie se traverse en glissade : c'est le raccourci, et la leçon avant la grande salle ;
 *  - la Nef de glace, au nord-ouest : un plancher gelé, des colonnes en miroir, et Ansgar devant ses orgues. Deux escaliers, un de chaque côté de l'axe ;
 *  - au-delà du cordon de neige, la mer libre et ses récifs.
 */
export const aubegivre = () => {
  const b = new MB('aubegivre', 'Aubegivre', 'neige', 86, 78, { ground: 'neige', side: 'f_neve', music: 'neige', sub: 'On y attend l’aube depuis longtemps', seed: 1327, amb: 'neige' }), M = b.m;
  const L = (p: [number, number, number][]) => { const q = souple(p.map(([x, z]): P => [x, z])); return ruban(q.map(([x, z]): [number, number, number] => { let w = 0, s = 0; for (const [a, c, v] of p) { const k = 1 / (1 + Math.hypot(a - x, c - z) ** 3); w += k * v; s += k; } return [x, z, w / s]; })); }, va = (p: P[], w = 2, g = 'neige_tassee') => b.path(souple(p), w, g);
  const entree = and(L([[44.5, -3, 8], [45, 4, 8], [42, 11, 9], [37, 16, 9]]), (x, z) => z < 19), glace = R(11, 11, 15, 11), tribune = R(11, 4, 15, 7), porche = R(17, 22, 3, 3), parvis = and(or(E(19, 28.6, 11, 5, .14), L([[27, 27, 8], [35, 22.4, 8], [44, 22, 8], [52, 23.6, 7], [58, 21, 6]])), (x, z) => z > 18 && !(x < 30 && z < 24) && z < 34);
  const place = or(E(51, 35, 13.4, 6.6, .12), L([[40, 36, 6], [33, 40, 7], [26, 43, 8]])), ouest = or(E(18, 41.6, 11, 6, .18), L([[26, 43, 8], [31, 44, 7]])), baie = and(E(55, 56.6, 12, 6.6, .14), (x, z) => z > 49), tour = or(E(55, 56.6, 18.6, 11.4, .12), L([[29, 49, 7], [34, 53, 7], [40, 56, 7]])), anse = L([[70, 51, 6], [76, 45, 6], [75, 38, 7]]);
  const mole = L([[53, 64, 9], [54.6, 70, 7], [53.5, 76, 7], [53.5, 82, 8]]), mer: Shape = (x, z) => !mole(x, z) && (x + z * .42 + (noise2(x * .16, z * .16, 9) - .5) * 9 > 97 || z + x * .1 + (noise2(x * .2, z * .1, 4) - .5) * 5 > 75.5);
  const sol = tailler(b, [[mer, 1], [tour, 1], [mole, 1], [anse, 1], [ouest, 3], [place, 3], [parvis, 5], [glace, 5], [porche, 5], [tribune, 7], [or(R(13, 9, 1, 2), R(23, 9, 1, 2)), 5], [entree, 7], [R(35, 19, 5, 3), 5], [R(14, 30, 5, 4), 5], [R(14, 34, 5, 6), 3], [R(49, 23, 5, 5), 5], [R(49, 28, 5, 5), 3], [R(52, 38, 5, 4), 3], [R(52, 42, 5, 6), 1], [R(28, 42, 5, 4), 3], [R(28, 46, 5, 5), 1]], () => 'neige', () => PINEDE, 5);
  b.stairs(36, 19, 'n', 3).stairs(15, 34, 'n', 3).stairs(50, 28, 'n', 3).stairs(53, 42, 'n', 3).stairs(29, 46, 'n', 3).stairs(13, 9, 'n', 1).stairs(23, 9, 'n', 1);
  b.lake(and(mer, not(or(tour, anse, mole))), 'glace_bleue', 'neige').lake(baie, 'glace').lake(glace, 'glace');
  // les rues
  va([[44.5, -1], [45, 4], [42.4, 10.6], [38.4, 15.4], [37, 19], [36.6, 22.4]], 3); va([[36.6, 22.4], [29, 26.6], [20, 28.6], [18.5, 25]], 3); va([[18.5, 28], [17, 32], [16, 37], [18, 42], [26, 43.4], [31, 44]], 3); va([[36.6, 22.4], [44, 22.4], [50, 24], [51, 30], [51, 36]], 3); va([[51, 36], [42, 36.6], [33, 40.6], [26, 43.4]], 3); va([[51, 36], [53, 41], [54, 46.6]], 3); va([[30, 46], [31, 50], [36, 53.6], [39.4, 57], [43, 62], [52, 66], [62, 65.6], [70, 61], [71, 54], [67, 48.6], [58, 47.4], [50, 47.4], [42, 50], [36, 53]], 3); va([[52, 66], [54, 70], [53.5, 75], [53.5, 79]]); va([[70, 52], [75, 46], [75, 40]]); va([[52, 23.6], [58, 21]]);
  // la Nef de glace : sept colonnes, neuf glissades au moins, et l'on peut toujours redescendre : l'entrée large de trois cases rattrape celui qui s'arrête contre la colonne du milieu
  const col: P[] = [[15, 11], [21, 11], [12, 14], [24, 14], [14, 15], [22, 15], [18, 14]]; b.enigme('gel', 'au_nef', 18, 18); for (const [x, z] of col) { M.solid[b.i(x, z)] = 1; b.prop('colonne_glace', x + .5, z + .5, { r: .44, rot: 0, tag: 'salle' }); }
  b.prop('orgue_glace', 18.5, 5.2, { r: 0, rot: 0 }).each(R(15, 4, 7, 2), i => { M.solid[i] = 1; }); for (const x of [12.5, 24.5]) b.prop('colonne_glace', x, 5.5, { rot: 0 }).prop('lanterne_neige', x, 8.5, { rot: 0 });
  for (const x of [16, 21]) b.prop('colonne_glace', x, 25.4, { rot: 0 }).prop('lanterne_neige', x, 26.9, { rot: 0 });
  // la baie : barques prises dans la glace
  b.enigme('gel', 'au_baie', 55, 56); const pris = (x: number, z: number, id: string, rot = 0) => { M.solid[b.i(x, z)] = 1; b.prop(id, x + .5, z + .5, { r: .44, rot, tag: 'salle' }); };
  for (const [x, z] of [[49, 53], [60, 59], [52, 60], [63, 54], [57, 52], [46, 57]] as P[]) pris(x, z, (x + z) % 2 ? 'serac_bas' : 'rocher_neige');
  b.prop('barque', 60.6, 61.4, { r: .4, rot: 12 }).prop('barque', 47.4, 54.6, { r: .4, rot: -20 }); for (const [x, z] of [[60, 61], [61, 61], [47, 54], [46, 54]]) M.solid[b.i(x, z)] = 1;
  // les maisons
  b.gite(41, 29, 'gite_aubegivre').boutique(54, 29, 'boutique_aubegivre');
  for (const [x, z, w, to, d] of [[25, 23, 5, 'atelier_orgues', 2], [9, 37, 5, 'maison_veilleurs', 2], [22, 38, 6, 'maison_pecheur', 2.5]] as [number, number, number, string, number][]) b.house({ x, z, w, d: 4, h: 2.4, wall: 'bord_rouge', roof: 't_neige', door: d, chimney: true }, to, 5.5, 7.6);
  va([[44, 33.4], [44.6, 36]]); va([[57, 33.4], [56, 36]]); va([[27.5, 27.4], [27, 28]]); va([[11.5, 41.4], [13, 43], [17, 42]]); va([[25, 42.4], [25, 43.4]]);
  b.beacon('aubegivre', 50, 37);
  // la banquise ferme l'anse du côté du large : on n'y entre que par le rocher fêlé
  b.each((x, z) => x > 70 && z > 33 && z < 60, (i, x, z) => { if (!M.water[i] || ![-2, -1, 0, 1, 2].some(a => [-2, -1, 0, 1].some(c => b.in(x + a, z + c) && anse(x + a, z + c)))) return; M.solid[i] = 1; if (noise2(x * 1.7, z * 1.9, 21) > .52) b.prop(noise2(x, z, 5) > .5 ? 'serac_bas' : 'serac', x + .5, z + .5, { r: 0, s: .8 + noise2(x * 2, z, 7) * .5, tag: 'salle', rot: Math.round(noise2(x, z * 3, 8) * 360) }); });
  // le môle du sud : une grille que seul le Gardien fait ouvrir
  b.each((x, z) => z === 71 && mole(x, z), (i, x, z) => { if (M.path[i] === 1) b.enigme('porte', 'au_mole' + x, x, z, { aspect: 'grille', si: 'i:sceau_givre' }); else { M.solid[i] = 1; b.prop('serac_bas', x + .5, z + .5, { r: .44, s: .9, tag: 'salle', rot: (x * 47) % 360 }); } });
  // l'anse de l'est, derrière un rocher fêlé
  const C: P[] = []; b.each(and(anse, (x, z) => z === 46), (i, x, z) => { if (!M.solid[i] && !M.water[i]) C.push([x, z]); }); b.block('au_r', 'rocher_fele', C);
  b.props('lanterne_neige', [[47, 6], [34, 20], [46, 25], [23, 31], [13, 35], [20, 45], [34, 42], [47, 40], [57, 41], [50, 45], [33, 50], [40, 60], [47, 64], [66, 62], [73, 56], [63, 46]]).props('manchotte_neige', [[61, 36], [44, 64]]).props('cloche_neve', [[59, 20]]).props('bucher_neige', [[30, 26], [14, 43], [28, 41]]).props('luge', [[40, 20], [21, 44]]).props('trou_peche', [[51, 56]]);
  b.deco([['tonneau', 47, 48], ['caisse', 46, 48], ['tonneau', 64, 48], ['banc', 47, 34], ['banc', 55, 37], ['jarre', 61, 33], ['etal', 59, 36], ['charrette', 39, 38], ['banc', 12, 26], ['puits', 30, 42], ['filet', 36, 50]]);
  b.scatter([['congere', 3], ['houx_neige', 3], ['serac_bas', 1]], .2, and(pied(b), not(tribune)), { edge: true, on: ['neige'] }).scatter([['congere', 2], ['serac_bas', 1]], .1, bord(mer), { on: ['neige'] }).scatter([['herbe_neige', 3], ['etoile_neige', 2]], .06, sol, { on: ['neige'], gap: 0 });
  b.sign(42, 6, 'AUBEGIVRE\nVille de l’aube en retard.\nMerci de chuchoter avant le lever du jour.').sign(22, 29, 'LA NEF DE GLACE\nGardien : Ansgar.\nUne fois lancé, on ne s’arrête plus. Les colonnes, elles, ne bougent pas.').sign(57, 47, 'LA BAIE\nPrise depuis trois cents nuits.\nTraversée à pied, à plat ventre ou à regret.').sign(55, 68, 'LE MÔLE\nAu sud : le Verger de Verre.\nFermé pour cause de nuit.').sign(68, 52, 'Nord : l’anse aux Glaçons.\nUn rocher s’y est assis.');
  b.warp(41, 0, 8, .8, 'neige', 95, 85.4, 'n').warp(49, 77.2, 9, .8, 'verger_verre', 16, 2.4, 's');
  b.npc({ id: 'ansgar', look: 'g_givre', x: 18, z: 7.4, dir: 's', talk: 'ansgar' }).npc({ id: 'veilleuse_au', look: 'ancienne:2', x: 48, z: 45, dir: 's', talk: 'veilleuse_au' }).npc({ id: 'gosse_au', look: 'enfant_a:4', x: 43, z: 52, dir: 'e', talk: 'gosse_au' }).npc({ id: 'sonneur_au', look: 'montagnard:3', x: 57, z: 22, dir: 'n', talk: 'sonneur_au' }).npc({ id: 'souffleuse_au', look: 'villageoise:3', x: 48, z: 32, dir: 's', talk: 'souffleuse_au' }).npc({ id: 'matelot_au', look: 'pecheur:4', x: 40, z: 63, dir: 'n', talk: 'matelot_au' });
  b.npc({ id: 'au1', look: 'garde:3', x: 21, z: 29, dir: 'o', trainer: 'au1', sight: 4 }).npc({ id: 'au2', look: 'archiviste', x: 68, z: 63, dir: 'o', trainer: 'au2', sight: 4 });
  b.chest('au1', 75, 38, 'prisme_pur', 1).chest('au2', 54, 58, 'coeur_givre', 1).chest('au3', 11, 42, 'baume', 3).chest('au4', 54, 65, 'perle', 1).chest('au5', 24, 6, 'astrale', 1).chest('auh1', 61, 20, 'poussiere', 4, true);
  b.trigger(42, 4, 6, 2, 'arrivee_aubegivre', { cond: '!vu_aubegivre' }).recifs(4);
  return b.spawn(44.5, 3).done();
};
