import { MB, ruban, R, E, or, not, and, Shape } from '../../world/builder'; import { strates, niche, crevasse, devale, souple, P } from './outils'; import { noise2 } from '../../core/rng';
type Pt = [number, number, number];
/** couloir de roche aux largeurs inégales */
const galerie = (p: Pt[]): Shape => { const q = souple(p.map(([x, z]): P => [x, z])); return ruban(q.map(([x, z]): Pt => { let w = 0, s = 0; for (const [a, c, v] of p) { const k = 1 / (1 + Math.hypot(a - x, c - z) ** 3); w += k * v; s += k; } return [x, z, w / s]; })); };
/** gros blocs bruts au pied des parois, et cristaux qui flottent au bord des chemins : ce sont eux qui éclairent la marche */
const seme = (b: MB, k: string, blocs: Pt[], vol: Pt[]) => { for (const [x, z, s] of blocs) b.prop('bloc_cristal' + k, x, z, { s }); for (const [x, z, s] of vol) b.prop('cristal_flottant' + k, x, z, { s }); };
/** cloison de roche en travers d'un passage : seules les cases `sauf` restent ouvertes */
const cloison = (b: MB, s: Shape, sauf: P[], h: number) => b.each((x, z) => s(x, z) && !b.m.solid[b.i(x, z)], (i, x, z) => { if (!sauf.some(([a, c]) => a === x && c === z)) { b.m.solid[i] = 1; b.m.height[i] = h; b.m.ground[i] = b.void(); } });
/**
 * Caverne de Cristal : une étoile à cinq branches autour d'un lac où pousse le plus grand des cristaux.
 *  - l'entrée est encore de la craie : trois notes toutes proches, et le rideau de cristal tombe ;
 *  - au cœur, le deuxième chant se joue sur les branches : l'air lui-même dessine le chemin (sud-est, terrasse de l'est, corniche du nord, puis on saute) ;
 *  - la branche du nord descend à la Gorge du chant ; on en remonte par la corniche de l'ouest, qu'on ne peut pas atteindre autrement.
 */
export const cristal = () => {
  const b = new MB('cristal', 'Caverne de Cristal', 'cristal', 64, 60, { ground: 'quartz', side: 'f_quartz', music: 'cristal', sub: 'Elle répète tout, sauf le silence', seed: 1093, base: 4, dark: .5, indoor: true, amb: 'grotte' });
  const entree = and((x, z) => x + (z - 39) * .12 < 17.8 || z < 39.5, or(galerie([[17, 61, 6], [14, 57, 6], [12, 53, 6], [15, 48.6, 7], [14.6, 43, 9]]), E(13, 43, 8.4, 6.6, .12))), seuil = galerie([[18, 39, 5], [23, 37, 5]]), coeur = or(E(33, 32, 11.4, 8.6, .13), galerie([[23, 36, 6], [28, 34, 9]]), E(38, 24, 4.6, 4.4, .1)), lac = E(33.6, 31.4, 7.2, 4.6, .14), ilot = E(33.4, 31.2, 1.9, 1.5, 0);
  const sudest = galerie([[40, 37, 7], [46, 42, 6], [52, 43, 7], [56, 49, 7]]), est = or(galerie([[46, 30.6, 5.4], [54, 25, 9], [55, 18, 7], [49, 12, 7], [42, 11, 6], [39, 15, 6], [38.6, 17, 6]]), E(54, 24, 5.4, 4.6, .14)), nord = galerie([[29, 26, 6], [26, 20, 5], [21, 15, 6], [22, 9, 8]]), ouest = or(galerie([[8.6, 36.4, 5.6], [7, 32, 6], [9.4, 28, 6], [10.4, 23, 8], [14, 19, 6]]), E(9.6, 22.6, 5.2, 4.4, .14));
  const sol = strates(b, [[coeur, 1], [sudest, 1], [nord, 1], [est, 3], [entree, 3], [seuil, 3], [ouest, 5]]);
  // la craie de Rochelande s'arrête à deux pas du premier rideau : ensuite, tout est cristal
  const craie: Shape = (x, z) => z + (noise2(x * .3, z * .3, 71) - .5) * 5 - x * .55 > 34; b.paint(and(sol, craie), 'craie').side(and(craie, x => x < 24), 'f_craie');
  b.lake(and(lac, coeur, not(ilot)), 'quartz', 'quartz');
  const va = (p: P[], g = 'craie') => b.path(souple(p), 2, g); va([[15.4, 59.4], [14, 57], [12, 53], [14.6, 49], [15.6, 44], [18.5, 38.6], [21, 38], [25, 36], [29, 38.6]]); va([[29, 38.6], [37, 38.6], [46, 42], [51, 43]]); va([[40, 37], [42, 31], [47, 30], [54, 25], [55, 18], [49, 12], [42, 11], [39, 15], [38.6, 18]]); va([[25, 35], [26, 28], [27, 21], [21, 15], [22, 9]]);
  b.stairs(21, 37, 'o', 2).stairs(43, 30, 'e', 2); devale(b, 37, 17); devale(b, 7, 34);
  // premier chant : trois notes, sous les yeux
  b.enigme('note', 'cs_a1', 10, 46, { ton: 0 }).enigme('note', 'cs_a2', 13, 48, { ton: 2 }).enigme('note', 'cs_a3', 15, 46, { ton: 4 }).enigme('chant', 'cs_1', 13, 41, { air: 'cs_a1 cs_a3 cs_a2', txt: 'Trois notes. Puis plus rien. Le grand cristal a l’air d’attendre la suite… ou qu’on les lui rende.' });
  b.porte('cs_p1', 'e_cs_1', 'cristal', [[18, 38]]); cloison(b, x => x === 18, [[18, 38]], 5);
  // deuxième chant : une note par branche
  b.enigme('note', 'cs_b1', 52, 41, { ton: 1 }).enigme('note', 'cs_b2', 57, 23, { ton: 3 }).enigme('note', 'cs_b3', 46, 11, { ton: 4 }).enigme('note', 'cs_b4', 25, 32, { ton: 0 }).enigme('chant', 'cs_2', 31, 25, { air: 'cs_b1 cs_b2 cs_b3 cs_b4', txt: 'Quatre notes, dans quatre coins. L’air fait tout le tour de la caverne. Il doit falloir le suivre.' });
  b.porte('cs_p2', 'e_cs_2', 'cristal', [[24, 17], [25, 17]]); cloison(b, (x, z) => z === 17 && x > 18 && x < 32, [[24, 17], [25, 17]], 3);
  niche(b, 21, 5, 'bas', 'cristal_fond', 9.5, 33.6); niche(b, 8, 18, 'bas', 'cristal_fond', 10.5, 21.4); crevasse(b, 52, 14, 'cristal_fond', 47.5, 13.5);
  b.block('cs_o', 'rocher_fele', [[53, 45], [54, 45]]); cloison(b, (x, z) => z === 45 && x > 45, [[53, 45], [54, 45]], 3);
  b.props('grand_cristal_b', [[33, 30]]); for (const [x, z, s] of [[29, 24, 1], [41, 35, 1.1], [23, 28, .9], [36, 40, 1], [47, 40, 1.2], [58, 27, 1.1], [50, 21, .9], [57, 16, 1.2], [44, 12, .9], [20, 13, 1], [26, 24, .8], [5, 25, 1.2], [14, 20, 1]] as Pt[]) b.prop('cristaux', x + .5, z + .5, { s }); for (const [x, z, s] of [[30, 39, 1], [44, 35, .9], [51, 29, 1.1], [52, 10, 1], [24, 11, 1.1], [42, 9, .8], [11, 27, 1], [54, 50, 1.2], [15, 52, .8]] as Pt[]) b.prop('cristaux_r', x + .5, z + .5, { s });
  b.props('geode', [[10, 51], [16, 41], [57, 26], [12, 22]]).props('lampe_mine', [[10, 55], [17, 43], [21, 35]]).props('caisse', [[13, 55]]).props('blocs_tailles', [[8, 47]]);
  seme(b, '', [[24.4, 9, 1], [33, 37.2, .8], [45.4, 43.8, 1.1], [57.4, 47, 1], [48.4, 27.4, 1.2], [58.4, 18.6, 1], [41, 13.6, .9], [8, 30, 1.1], [7.2, 24.4, 1], [46.6, 9.6, 1], [41.4, 25.6, .8]], [[20.4, 10.6, 1], [27.4, 29.6, 1.1], [41.8, 28.6, 1], [39.6, 35.4, 1.15], [51.6, 47.4, 1], [50.4, 26.4, 1.1], [57.6, 15.6, 1], [44.6, 13.4, 1.1], [13, 24.6, 1], [9.6, 34.2, 1.1], [50.4, 9.4, 1], [24.4, 13.4, .9]]);
  b.zone(1, 'cristal', and(sol, not(or(entree, seuil, lac, E(33, 25, 5, 3), R(40, 29, 7, 4), R(8, 28, 6, 6), E(38, 24, 5, 5))))).zone(2, 'lac_cristal', and(lac, coeur)).scatter([['stalagmite', 3], ['cristaux', 4]], .06, and(sol, not(craie)), { gap: 1, sep: 1, sc: [.55, .9] }).scatter([['rocher_craie', 2], ['stalagmite', 1]], .07, and(sol, craie), { gap: 1, sep: 1, sc: [.5, .7] });
  b.sign(14, 54, 'Craie bleue, sur la paroi :\n« Ici, on a cessé de creuser. Quelqu’un chantait. »').sign(38, 36, 'Gravé en tout petit :\n« Nord : fermé, mais ça répond.\nEst : ça monte. Sud-est : ça s’arrête. »');
  b.warp(11, 59.2, 5, .8, 'rochelande', 34.5, 25, 's');
  b.npc({ id: 'cc1', look: 'mineur:2', x: 22, z: 38, dir: 'o', trainer: 'cc1', sight: 4 }).npc({ id: 'cc2', look: 'forgeronne', x: 55, z: 22, dir: 's', trainer: 'cc2', sight: 4 }).npc({ id: 'cc3', look: 'archiviste', x: 49, z: 42, dir: 'o', trainer: 'cc3', sight: 4 }).npc({ id: 'accordeur', look: 'ancien:3', x: 29, z: 27, dir: 's', talk: 'accordeur' });
  b.chest('cc1', 6, 43, 'nectar', 2).chest('cc2', 56, 50, 'prisme_pur', 1).chest('cc3', 58, 21, 'breloque_lueur', 1).chest('cc4', 33, 32, 'perle', 3).chest('cc5', 6, 22, 'plume_or', 1).chest('cch1', 40, 39, 'poussiere', 3, true).chest('cch2', 23, 8, 'eclat_sagesse', 3, true);
  b.trigger(7, 50, 11, 2, 'arrivee_cristal', { cond: '!vu_cristal' }).trigger(26, 34, 4, 5, 'vue_coeur', { cond: '!vu_coeur' });
  return b.spawn(13, 57).done();
};
/**
 * La Gorge du chant : on arrive d'en haut, tout au bout, et l'on remonte de terrasse en terrasse jusqu'à la grande salle.
 *  - le bas : une galerie qui contourne un lac violet ; on n'en sort que par l'escalier de l'est ;
 *  - l'antichambre, au milieu : le dernier chant se rend à l'envers, avec une note sur chaque étage ;
 *  - la corniche de l'est ne s'atteint qu'en tombant de la crevasse du dessus ; la galerie de l'ouest remonte à la caverne ;
 *  - la salle du chant, au nord, sur son axe : porte, allée, colonnes de cristal, et celui qui chante.
 */
export const cristal_fond = () => {
  const b = new MB('cristal_fond', 'La Gorge du chant', 'cristal', 62, 54, { ground: 'quartz', side: 'f_quartz', music: 'cristal', sub: 'Quelqu’un a oublié la fin', seed: 1097, base: 4, dark: .56, indoor: true, veine: ['#780ca4', '#e04cdc'], amb: 'grotte' });
  const bas = or(galerie([[9, 36, 8], [15, 42, 7], [24, 46, 8], [34, 44, 9], [42, 39, 8]]), E(34, 43, 9, 5, .14)), lac = E(33.6, 43.6, 5.4, 2.9, .18), anti = or(E(31, 27, 9.4, 4.8, .12), galerie([[36, 28, 6], [41, 31, 6], [42, 35, 6]])), ouest = galerie([[23, 28, 6], [17, 30, 6], [11, 25, 8]]), est = galerie([[39, 26, 6], [46, 24, 6], [53, 28, 8], [54, 36, 7]]), salle = or(R(29, 17, 4, 5), R(23, 5, 16, 13), E(31, 11.5, 10.4, 7.4, .05)), corniche = or(E(48.4, 13.4, 5.6, 4, .14), galerie([[50, 14, 6], [55, 17, 5], [56, 20, 6], [55, 24, 6]]));
  const sol = strates(b, [[bas, 1], [or(est, ouest), 3], [anti, 3], [corniche, 5], [salle, 5]]);
  b.lake(and(lac, bas), 'quartz', 'quartz'); const va = (p: P[], g = 'grotte') => b.path(souple(p), 2, g); va([[9, 38], [15, 42], [24, 46.4], [30, 47.6], [39, 43], [42, 37]]); va([[42, 32], [38, 29], [31, 27], [23, 28], [17, 30], [11, 26]]); va([[39, 27], [46, 24], [53, 28], [54, 36]]); b.path([[31, 27], [31, 9]], 2, 'pierre');
  b.stairs(41, 34, 'n', 2).stairs(30, 19, 'n', 2); devale(b, 55, 21);
  cloison(b, (x, z) => z === 18 && x > 20 && x < 42, [[30, 18], [31, 18]], 7);
  b.porte('cs_p3', 'e_cs_3', 'cristal', [[30, 18], [31, 18]]);
  niche(b, 9, 31, 'haut', 'cristal', 21.5, 7.4); niche(b, 10, 20, 'haut', 'cristal', 8.5, 20.4);
  // dernier chant : une note par étage, et l'air se rend à l'envers
  b.enigme('note', 'cs_c1', 21, 44, { ton: 2 }).enigme('note', 'cs_c2', 13, 25, { ton: 0 }).enigme('note', 'cs_c3', 36, 25, { ton: 4 }).enigme('note', 'cs_c4', 49, 25, { ton: 1 }).enigme('note', 'cs_c5', 33, 29, { ton: 3 }).enigme('chant', 'cs_3', 26, 25, { air: 'cs_c5 cs_c3 cs_c2 cs_c3 cs_c1 cs_c4', pli: 1, txt: 'L’air s’arrête… puis la paroi le renvoie, tout bas, en commençant par la fin.' });
  // la salle : allée, colonnes de cristal, et le maître des lieux dans l'axe
  ([[26, 15, .8], [26, 10, .9], [28, 6.6, .75]] as Pt[]).forEach(([x, z, s], i) => { const id = ['grand_cristal_b', 'grand_cristal', 'grand_cristal_r'][i % 3]; b.prop(id, x, z, { s, flip: false }).prop(id, 62 - x, z, { s, flip: true }); }); for (const z of [16.4]) b.prop('torche', 29, z).prop('torche', 33, z);
  b.block('cs_f', 'brume', [[50, 33], [51, 33], [52, 33], [53, 33], [54, 33], [55, 33], [56, 33]]);
  for (const [x, z, s] of [[7, 40, 1], [18, 45, 1.1], [28, 48, .9], [40, 40, 1.2], [45, 38, .9], [15, 24, 1.1], [43, 23, 1], [56, 26, 1.1], [46, 11, 1.2], [38, 31, .9], [13, 31, .8]] as Pt[]) b.prop('cristaux_r', x + .5, z + .5, { s }); for (const [x, z, s] of [[6, 35, .9], [30, 48, 1.2], [44, 41, 1], [8, 26, 1], [22, 30, 1.1], [50, 24, .9], [51, 11, 1], [57, 32, 1.2]] as Pt[]) b.prop('cristaux_r', x + .5, z + .5, { s }); b.props('geode', [[12, 44], [20, 27], [44, 27], [45, 15]]);
  seme(b, '_r', [[12.6, 39.4, 1], [19.6, 46, 1], [37.4, 46.2, 1.1], [44.6, 38, 1], [35.4, 30.8, .9], [17, 27.4, 1.1], [9, 22.6, 1], [56.6, 29.6, 1], [47.6, 15.4, 1.1], [42, 23.4, .9]], [[6.6, 36.6, 1], [18.4, 41.6, 1.1], [27, 43.6, 1], [38.6, 41.4, 1.1], [43.6, 33.8, 1], [21.6, 27.4, 1], [28.6, 30.6, 1.1], [14.6, 29, 1], [52.4, 25.4, 1.1], [54, 35.2, 1], [50.6, 11.6, 1], [54.6, 19.4, 1], [28, 12.6, .9], [34, 12.6, .9]]);
  b.zone(1, 'cristal_fond', and(sol, not(or(lac, salle, corniche, E(31, 27, 7, 4), E(9, 35, 4, 3), R(39, 30, 6, 7), E(11, 22, 4, 3))))).zone(2, 'lac_cristal', and(lac, bas)).scatter([['stalagmite', 3], ['cristaux_r', 4]], .065, and(sol, not(salle)), { gap: 1, sep: 1, sc: [.55, .95] }).scatter([['champi_bleu', 1], ['petits_champi', 2]], .04, and(sol, not(salle)), { gap: 1 });
  b.npc({ id: 'cc4', look: 'nomade:3', x: 27, z: 46, dir: 'o', trainer: 'cc4', sight: 4 }).npc({ id: 'cc5', look: 'eteigneur', x: 39, z: 30, dir: 'e', trainer: 'cc5', sight: 4 }).npc({ id: 'cc6', look: 'mineur_h:2', x: 18, z: 29, dir: 'e', trainer: 'cc6', sight: 4 }).npc({ id: 'prismo', look: '', creature: 'Prismosaure', size: 1.15, x: 30.5, z: 7, dir: 's', talk: 'prismo', show: '!prismo_pris' });
  b.chest('cf1', 47, 12, 'or', 3).chest('cf2', 54, 37, 'elixir_royal', 1).chest('cf3', 7, 24, 'arome_mag', 2).chest('cf4', 36, 40, 'ambroisie', 1).chest('cfh1', 29, 47, 'poussiere', 3, true).chest('cfh2', 45, 25, 'eclat_sagesse', 3, true);
  b.sign(37, 27, 'Une main d’enfant, il y a très longtemps :\n« Quand elle le dit à l’envers,\nc’est qu’elle veut jouer. »');
  b.trigger(6, 33, 6, 3, 'arrivee_fond', { cond: '!vu_fond' }).trigger(30, 15, 2, 2, 'vue_salle', { cond: '!vu_salle' });
  return b.spawn(9, 37).done();
};
