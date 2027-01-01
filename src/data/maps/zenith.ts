import { MB, R, E, or, and, not, ruban, Shape } from '../../world/builder'; import { G } from '../../core/assets';
import { P, souple, barre, fige, strates } from './outils';
const MIR = 'Un grand miroir de bronze. Il prend le soleil qui tombe du cratère, et le couche où l’on veut. De quel côté coucher les ombres ?';
/**
 * L'Escalier de Midi : le chemin de la Salle sans Ombre, au cœur du volcan, derrière la porte au soleil du cœur de braise.
 *  - une seule coulée, de la gueule au lac : elle tombe de bassin en bassin, et le chemin la croise quatre fois, chaque fois un palier plus haut ;
 *  - la lave, ici, ne coule qu'au soleil. À l'ombre d'un obélisque, elle fige : un grand miroir couche toutes les ombres du même côté, et l'on marche dessus ;
 *  - six pas d'ombre en bas, puis quatre, puis trois, puis deux : plus on monte, plus il est midi. Là-haut, il n'y a plus d'ombre du tout : c'est la lumière qui fait le pont ;
 *  - deux dresseurs en bas, une savante, puis plus personne. Les Nimbes sauvages s'arrêtent au deuxième palier.
 */
export const zenith = () => {
  const b = new MB('zenith', 'L’Escalier de Midi', 'volcan', 70, 96, { ground: 'sol_midi', side: 'f_midi', music: 'grotte', sub: 'La lave fige à l’ombre', seed: 1613, base: 4, dark: .42, indoor: true, amb: 'lave' }), M = b.m; M.soleil = true;
  // les bassins, et la coulée qui les relie
  const A = or(E(35.5, 78, 9.5, 7, .14), E(44, 73.4, 2.3, 4.4, .1)), B = E(32.5, 53, 10.4, 7.4, .14), C = E(37, 33, 9.6, 6.6, .14), D = or(E(38, 17, 10.4, 7, .14), E(28.6, 22.4, 3.4, 3.4, .14), ruban([[35, 15, 5], [30, 11.4, 4.6], [25, 10.4, 4.2], [19, 12.4, 4.6], [14, 13, 4.6], [10.4, 11.6, 4]]));
  const fil = ruban([[41.8, 4.6, 4], [41, 7.6, 4.6], [39, 12, 5], [39, 22, 5], [35.4, 27, 6], [38, 36, 6], [34, 43, 5], [31.4, 50, 6], [34.4, 59, 5.6], [38.6, 66, 4.8], [35.4, 73, 6], [33, 82, 6], [36.4, 88, 5.6], [36, 90, 6]]), lac = and(E(38.2, 89.8, 8.4, 3.6, .16), (x, z) => z < 91.2 + Math.sin(x * .55) * .9 + (x - 35) * .16), gueule = E(42, 4.4, 4.8, 2.6, .14), lave = fige(b, or(gueule, A, B, C, D, fil, lac));
  const marche: Shape[] = [(_x, z) => z < 8, (_x, z) => z >= 8 && z < 25, (_x, z) => z >= 25 && z < 41, (_x, z) => z >= 41 && z < 64, (_x, z) => z >= 64 && z < 86, (_x, z) => z >= 86], haut = [11, 8, 6, 4, 2, 0];
  // les paliers
  const F = (q: Shape) => fige(b, q);
  const p0 = F(or(E(53, 80, 9.6, 7.4, .2), E(59, 75, 4.4, 4, .2), ruban([[53, 84, 5], [51.6, 89, 5], [52.6, 93, 5], [52.6, 97, 5]]))), q0 = F(E(22.6, 76, 6.4, 5.6, .12)), p1 = F(E(15, 59, 10, 7.8, .12)), creux = F(or(R(9, 64, 2, 5), E(10, 70, 4, 2.6, .1))), q1 = F(E(42.4, 51.4, 4.6, 5, .12)), p2 = F(or(E(51.4, 37.6, 6.8, 5.4, .2), E(58, 34.6, 3.4, 2.6, .1), R(43, 31, 4, 8), ruban([[44.5, 43, 4], [46, 40, 5], [49, 37, 5]]))), q2 = F(E(23.4, 32.6, 5, 5.4, .12)), p3 = F(or(E(16, 22, 10.6, 8, .12), R(17, 14, 5, 4), R(24, 17, 4, 5), R(21, 16, 8, 2))), porche = F(or(E(19.5, 5, 8.2, 4.6, .1), R(17, 7, 5, 3))), detour = F(ruban([[9, 27, 3.6], [5.6, 34, 3.4], [6.6, 42, 3.4], [9, 53, 3.6]]));
  const sol = strates(b, [...marche.map((s, i): [Shape, number] => [and(lave, s), haut[i]]), [and(detour, (_x, z) => z < 35), 8], [and(detour, (_x, z) => z >= 35 && z < 44), 6], [and(detour, (_x, z) => z >= 44), 4], [p0, 2], [or(q0, R(20, 69, 3, 3), R(45, 69, 3, 3), R(44, 70, 2, 2)), 2], [or(p1, creux, R(20, 62, 3, 7)), 4], [or(q1, R(43, 46, 3, 2)), 4], [or(p2, R(43, 42, 3, 4)), 6], [or(q2, R(21, 29, 3, 2), R(26, 29, 3, 4)), 6], [or(p3, R(21, 25, 3, 4)), 8], [porche, 8]]);
  // les îlots, et les langues de pierre d'où l'on pose le pied dans l'ombre
  const ilots = or(/* A */ R(35, 76, 3, 4), R(34, 79, 1, 1), R(43, 78, 2, 3), R(45, 75, 2, 3), R(45, 69, 3, 3), /* B */ R(21, 54, 3, 3), R(23, 49, 4, 3), R(27, 51, 1, 1), R(31, 49, 3, 3), R(32, 52, 3, 1), R(33, 45, 3, 2), /* C */ R(37, 29, 3, 3), R(36, 31, 1, 1), R(42, 32, 1, 2), R(31, 29, 3, 3), R(30, 31, 1, 1), R(36, 34, 3, 2), /* D */ R(28, 18, 1, 1), R(30, 16, 3, 5), R(30, 8, 3, 2));
  const terre = fige(b, or(p0, q0, p1, q1, p2, q2, p3, porche)); b.lave(and(lave, not(or(terre, ilots))), 'sol_midi'); b.each((x, z) => !!M.water[b.i(x, z)], i => { M.ground[i] = G('lave_midi'); }); b.each(ilots, i => { M.solid[i] = 0; M.path[i] = 2; M.ground[i] = G('dalle_midi'); });
  b.each(R(30, 8, 3, 2), i => { M.height[i] = 8; }); void sol; void barre; void souple;
  b.stairs(20, 68, 'n', 3).stairs(43, 45, 'n', 3).stairs(21, 28, 'n', 3).stairs(5, 35, 'n', 2).stairs(5, 44, 'n', 2);
  const va = (p: P[], w = 3) => b.path(souple(p), w, 'dalle_midi');
  va([[53, 95], [53, 88], [52, 82], [46, 79]]); va([[28, 77], [23, 75], [21.5, 72]]); va([[21, 65], [18, 60], [20, 57], [22.6, 56.6]]); va([[39, 51], [43, 50], [44, 47]]); va([[44.5, 42], [49, 39], [47, 35], [45, 33]]); va([[27, 31], [23, 31]]); va([[22, 25], [20, 21], [19.5, 16]]); va([[19.5, 9], [19.5, 4]]);
  // les miroirs et les obélisques. `long` : autant de pas d'ombre que d'anneaux d'or
  const mir = (id: string, x: number, z: number, o: object = {}) => b.enigme('verriere', id, x, z, { aspect: 'heliostat', dir: 's', txt: MIR, ...o }), obe = (id: string, x: number, z: number, long: number) => b.enigme('liane', id, x, z, { aspect: 'obelisque', long, txt: `Un obélisque d’obsidienne. ${['', '', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six'][long]} anneaux d’or : ${['', '', 'deux', 'trois', 'quatre', 'cinq', 'six'][long]} pas d’ombre, et pas un de plus.` }), roule = (id: string, x: number, z: number, long: number) => b.enigme('bloc', id, x, z, { aspect: 'gnomon_' + long }).enigme('liane', id + 'o', x, z, { aspect: 'obelisque', long, air: id });
  mir('zo_m0', 48, 77); obe('zo_a1', 44, 77, 6); obe('zo_a2', 35, 78, 6);
  mir('zo_m1', 19, 54); obe('zo_b1', 24, 56, 4); mir('zo_m2', 24, 49); obe('zo_b2', 26, 50, 4); mir('zo_m3', 32, 49); obe('zo_b3', 33, 51, 4); mir('zo_m4', 44, 53);
  mir('zo_m5', 49, 36); roule('zo_r1', 45, 36, 3); mir('zo_m6', 39, 30); obe('zo_c1', 37, 30, 3); obe('zo_c2', 31, 30, 3); mir('zo_m7', 21, 33);
  mir('zo_m8', 24, 27); roule('zo_r2', 21, 20, 2);
  // la lumière du fond : de l'œil de la paroi à la fleur, par trois petits miroirs
  b.enigme('rayon', 'zo_s', 7, 24, { dir: 'e' }).enigme('miroir', 'zo_n1', 21, 24, { pli: 0 }).enigme('miroir', 'zo_n2', 21, 17, { pli: 1 }).enigme('miroir', 'zo_n3', 31, 17, { pli: 1 }).enigme('cible', 'zo_f', 31, 9, { txt: 'La fleur s’ouvre, et la lumière tombe droit. Un pont s’allume au-dessus de la lave. On a beau chercher, il n’a pas d’ombre. Il est midi.' });
  b.travee('zo_pont', 'e_zo_f', 18, 10, 3, 4, 8, 'lumiere');
  b.enigme('levier', 'zo_lv', 10, 27, { txt: 'Une chaîne descend dans la paroi. Plus bas, une herse remonte. On passera par là, désormais.' }).porte('zo_g', 'e_zo_lv', 'grille', [[5, 46], [6, 46], [7, 46], [8, 46]]);
  for (const [x, z] of [[45, 33], [24, 20]]) b.prop('borne_midi', x + .5, z + .5, { r: .46, tag: 'salle' });
  // en bas, du monde ; au deuxième palier, encore un peu ; plus haut, plus personne
  b.warp(51, 95.2, 4, .8, 'galeries_fond', 32, 10.2, 's');
  b.npc({ id: 'zo1', look: 'montagnard:4', x: 52, z: 84, dir: 's', trainer: 'zo1', sight: 4 }).npc({ id: 'gnomoniste', look: 'ancienne:2', x: 50, z: 80, dir: 'o', talk: 'gnomoniste' }).npc({ id: 'zo2', look: 'mineur:3', x: 21, z: 61, dir: 's', trainer: 'zo2', sight: 5 });
  b.sign(55, 87, 'L’ESCALIER DE MIDI\nIci, la lave coule au soleil.\nÀ l’ombre, elle se tait.').sign(17, 56, 'Quatre anneaux, quatre pas.\nOn compte avant de marcher, pas pendant.').sign(51, 35, 'Trois anneaux, et l’obélisque a des roues.\nPoussez. Ne tirez pas. Il n’aime pas ça.').sign(17, 24, 'Ici, les ombres ne vont presque plus nulle part.\nDemandez plutôt à la lumière.');
  b.block('zo_roc', 'rocher_fele', [[9, 66], [10, 66]]);
  b.chest('zo1', 46, 70, 'or', 4).chest('zo2', 10, 71, 'prisme_pur', 1).chest('zo3', 34, 45, 'elixir', 2).chest('zo4', 37, 35, 'griffe_ivoire', 1).chest('zo5', 59, 34, 'brasier', 1).chest('zo6', 9, 20, 'eclat_sagesse', 4).chest('zoh1', 60, 74, 'poussiere', 5, true);
  b.beacon('zenith', 12, 18); b.each(R(8, 14, 9, 8), i => { if (M.ground[i] === G('ruine')) M.ground[i] = G('dalle_midi'); });
  const hors = or(E(21, 56, 5, 4, 0), E(49, 79, 5, 3.4, 0)); b.zone(1, 'midi', and(or(p0, p1), not(or(hors, lave)), (x, z) => M.path[b.i(x, z)] !== 1 && z < 86));
  for (const s of [-1, 1]) b.prop('lion_midi', 19.5 + s * 2.6, 6.4, { rot: 0, tag: 'salle' }).prop('gnomon_2', 19.5 + s * 4.6, 4, { tag: 'salle' }); b.each(R(16, 0, 7, 3), i => { M.solid[i] = 0; M.ground[i] = G('dalle_midi'); M.height[i] = 8; }).prop('porte_soleil_on', 19.5, 1.4, { rot: 0, flip: false }).warp(18, 2.1, 3, .7, 'sans_ombre', 20.5, 48.4, 'n');
  b.scatter([['rocher_lave', 3], ['stalagmite', 2]], .05, and(or(p0, p1, p2, q0, creux), not(or(hors, lave, ilots, R(41, 74, 7, 8)))), { edge: true, gap: 1, sep: 1, on: ['sol_midi'] }).scatter([['rocher_lave', 1]], .025, and(or(p3, detour), not(lave)), { edge: true, gap: 1, sep: 2, on: ['sol_midi'] });
  for (const [x, z] of [[35, 76], [30, 53], [37, 33], [38, 17], [20, 11.5], [36, 89], [42, 4]]) b.light(x + .5, z + .5, 3, 0xff8a3c, 13, 11); b.light(19.5, 3, 4, 0xffe8a8, 10, 10);
  b.trigger(50, 89, 6, 2, 'arrivee_zenith', { cond: '!vu_zenith' }).trigger(18, 7, 3, 1, 'porte_zenith', { cond: '!vu_zenith2' });
  b.spawn(53, 93).done();
  // une corniche où l'on ne va jamais, entre la lave et la paroi : elle rentre dans la roche
  for (let n = 0; n < 4; n++) b.each((x, z) => { const i = b.i(x, z); return !!M.solid[i] && !M.water[i] && M.ground[i] !== M.void && x > 0 && z > 0 && x < b.W - 1 && z < b.H - 1 && !M.props.some(p => Math.floor(p.x) === x && Math.floor(p.z) === z); }, i => { const h = Math.max(...[i - 1, i + 1, i - b.W, i + b.W].map(j => M.ground[j] === M.void ? M.height[j] : 0)); if (h) M.ground[i] = M.void!; });
  return M;
};
/**
 * La Salle sans Ombre. Un axe, des obélisques de plus en plus courts, puis plus rien qui dépasse du sol.
 * Le soleil tombe d'aplomb : personne n'a d'ombre. Il y en a pourtant une, immense, au milieu. C'est la sienne.
 */
export const sans_ombre = () => {
  const b = new MB('sans_ombre', 'La Salle sans Ombre', 'volcan', 41, 52, { ground: 'dalle_soleil', side: 'f_midi', music: 'coeur', sub: 'Midi juste', indoor: true, dark: .04, seed: 1621, amb: 'grotte' }), M = b.m; M.soleil = true; M.void = G('f_midi'); M.lave = true;
  const nef = R(17, 24, 7, 27), rond: Shape = (x, z) => Math.hypot((x - 20) / 1.12, z - 13) < 10.4, seuil = R(14, 22, 13, 4), sol = or(nef, rond, seuil), vide: Shape = (x, z) => Math.abs(x - 20) < 17.4 - Math.max(0, z - 38) * .5 && z < 45 && Math.hypot((x - 20) / 1.1, Math.min(0, z - 17)) < 16.6, lac = and(vide, not(sol));
  b.level(() => true, 8).each(() => true, i => { M.solid[i] = 1; M.ground[i] = M.void!; }).each(nef, i => { M.height[i] = 3; }).each(or(rond, seuil), i => { M.height[i] = 5; }).level(R(17, 26, 7, 2), 3).each(sol, i => { M.solid[i] = 0; M.path[i] = 1; M.ground[i] = G('dalle_soleil'); }); b.stairs(19, 26, 'n', 3);
  b.each((x, z) => z > 42 && !sol(x, z), (i, _x, z) => { M.height[i] = z > 49 ? 3 : 4; }); b.paint(R(19, 28, 3, 23), 'dalle_midi');
  // de part et d'autre de l'allée, toujours plus petits ; les deux derniers sont des lions, et eux non plus n'ont pas d'ombre
  for (const s of [-1, 1]) { [[6, 46], [4, 41], [3, 36], [2, 31.6]].forEach(([n, z]) => b.prop('gnomon_' + n, 20.5 + s * 2.9, z + .5, { flip: false })); b.prop('lion_midi', 20.5 + s * 3.4, 24.6, { rot: 0, flip: false }); for (const [x, z] of [[8.9, 17.5], [9.9, 12.5], [8.3, 7.5]]) b.prop('borne_midi', 20.5 + s * x, z, { flip: false }); }
  b.prop('ombre_zenith', 20.5, 12.5, { r: 0, flip: false, show: '!zo_leve' });
  b.light(20.5, 12, 8, 0xfff0c0, 20, 15).light(20.5, 36, 3, 0xffe0a0, 13, 11); for (const s of [-1, 1]) for (const z of [20, 36]) b.light(20.5 + s * 11, z, 2.4, 0xff8a3c, 12, 10);
  b.npc({ id: 'zenithar', look: 'ancien', x: 20, z: 11.6, dir: 's', talk: 'zenithar', creature: 'Zénithar', size: 1.6, show: 'zo_leve & !zenit_pris' } as any);
  b.warp(18, 50.2, 5, .8, 'zenith', 19.5, 3.6, 's').trigger(17, 46, 7, 2, 'arrivee_ombre', { cond: '!vu_ombre' }).trigger(16, 17, 9, 1, 'eveil_zenith', { cond: '!zo_leve' });
  b.spawn(20, 48).done(); b.each(lac, i => { M.height[i] = 1; M.solid[i] = 1; M.water[i] = 1; M.ground[i] = G('lave'); });
  return M;
};
