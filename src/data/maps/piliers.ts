import { MB, R, E, or, and, not, Shape } from '../../world/builder'; import { G } from '../../core/assets'; import { noise2 } from '../../core/rng';
import { fige } from './outils';
/**
 * Les Piliers du Couchant : une mer d'orage, et une spirale d'îles de basalte qui monte vers la colonne du milieu. On la voit dès l'arrivée, à la nage ; on n'y grimpe qu'après un tour complet.
 *  - la foudre saute de pilier en pilier : un anneau de cuivre s'allume par battement, au dernier le coup part. On compte, et l'on passe entre deux coups ;
 *  - cinq anneaux, puis quatre, puis trois, puis deux : plus on monte, plus l'orage est pressé ; certains arcs ne s'arrêtent jamais, et seul un bloc de cuivre les coupe ;
 *  - du monde sur les deux premières îles, plus personne ensuite. Les Nimbes sauvages s'arrêtent à la troisième.
 */
export const piliers = () => {
  const b = new MB('piliers', 'Les Piliers du Couchant', 'orage', 102, 104, { ground: 'orgue', side: 'f_orgue', music: 'orage', sub: 'On compte, puis on passe', seed: 1709, amb: 'orage' }), M = b.m; M.heure = 19.4;
  const F = (q: Shape) => fige(b, q), ch = (x: number, z: number, w: number, d: number) => R(x, z, w, d);
  // la spirale : six îles, et la colonne
  const a0 = F(E(88, 32.5, 5.4, 4, .22)), a = F(or(E(76, 27, 9.4, 7.2, .2), E(69, 23, 5.4, 4, .2))), t1 = F(or(ch(79, 32, 3, 22), E(80.5, 41.5, 4.6, 2.9, .05), E(80.5, 47.6, 4.6, 2.6, .05))), bb = F(or(E(85, 60, 8.4, 7.8, .22), E(79, 66.4, 6.4, 5, .15)));
  const t2 = F(or(ch(63, 69, 14, 3), E(62.5, 71.4, 4.2, 3.8, .1), ch(60, 71, 3, 14))), c1 = F(or(E(60, 87, 7.6, 5.8, .2), E(65, 84.4, 3.4, 2.6, .1))), c2 = F(or(E(48.6, 88, 7.4, 6, .2), E(45, 84, 4, 3.6, .1), ch(49, 80, 2, 6), ch(54, 80, 2, 6)));
  const t3 = F(or(ch(36, 82, 10, 3), E(34.6, 81.6, 4.1, 3.7, .1), ch(32, 70, 3, 12), E(32, 70.4, 4, 3.5, .1), ch(21, 67, 12, 3))), d1 = F(or(E(16.4, 66, 8, 7.2, .2), E(21.6, 68.4, 3.6, 3, .1), ch(13, 58, 7, 4))), d2 = F(or(E(15, 50.4, 8, 7, .2), ch(13, 54, 7, 4), E(17.4, 38.6, 5.2, 3.6, .05), ch(15, 38, 5, 10)));
  const t4 = F(or(ch(17, 22, 4, 17), E(18.5, 32, 4.8, 2.4, .05), E(19.4, 27.2, 5.2, 2.2, .05))), e1 = F(or(E(23.6, 17.6, 8.4, 6, .2), E(17.4, 20.6, 4.4, 3.4, .15), ch(26, 14, 5, 5))), e2 = F(or(E(38, 14, 7.6, 5.4, .2), E(44, 16.6, 3.4, 3, .1), ch(31, 14, 4, 5)));
  const t5 = F(or(ch(44, 15, 9, 3), E(54.2, 17.4, 4.1, 3.9, .1), ch(55, 18, 3, 12), E(56.4, 30.2, 4.1, 4.6, .16), ch(53, 31, 3, 11), E(54.5, 37.4, 4.6, 1.9, .04))), k1 = F(or(E(50, 50, 11, 9.4, .2), E(54, 43.4, 4, 3, .1), E(42.6, 54, 4, 4, .1))), k2 = F(E(48.6, 49, 7, 5.6, .14)), k3 = F(E(48, 46.4, 4.6, 3, .1)), k4 = F(R(45, 40, 7, 4));
  // la crique de la troisième île, au fond de la lagune, et les îlots du large
  const crique = F(or(E(49, 76.4, 4.2, 2.6, .18), ch(51, 77, 3, 5))), i1 = F(E(90, 85, 5.4, 4.2, .24)), i2 = F(E(11, 89, 6, 4, .24)), i3 = F(E(8, 8.6, 3.4, 2.6, .2)), i4 = F(E(29, 45, 3.4, 2.6, .2));
  // un arc qui barre la chaussée s'appuie sur ses deux bords : au-delà des piliers, il n'y a que le vide
  const cap = F(or(ch(80, 12, 3, 10), E(83, 10, 4.6, 2.8, .2)));
  const bouts: Shape = (x, z) => [[77, 84, 41], [77, 84, 47], [13, 22, 38], [14, 23, 32], [15, 24, 27], [51, 58, 37]].some(([p, q, r]) => Math.abs(z - r) < 3 && (x < p && x > p - 4 || x > q && x < q + 4));
  const terre = F(and(or(a0, a, cap, t1, bb, t2, c1, c2, t3, d1, d2, t4, e1, e2, t5, k1, crique, k4, i1, i2, i3, i4), not(bouts)));
  for (const [s, h] of [[or(a, cap, t1, bb, t2, c1), 3], [or(c2, t3, d1), 5], [or(d2, t4, e1), 7], [or(e2, t5, k1), 9], [k2, 11], [k3, 13], [k4, 15]] as [Shape, number][]) b.level(s, h);
  b.lake(not(terre), 'galets');
  b.stairs(85, 30, 'o', 3).stairs(54, 86, 'o', 3).stairs(15, 57, 'n', 3).stairs(30, 15, 'e', 3).stairs(47, 54, 'n', 3).stairs(47, 49, 'n', 3).stairs(47, 44, 'n', 3).stairs(51, 80, 's', 3);
  // le bord du monde : des récifs, et la mer qui continue
  const D = (x: number, z: number) => Math.min(x, z, 101 - x, 103 - z), entree: Shape = (x, z) => z < 9 && x > 65 && x < 79 || Math.abs(x - 90 - Math.sin(z * .5) * 1.4) < 3 && z > 5 && z < 32; /* la passe, puis le chenal qui contourne le cap */ /* le récif du large avance et recule, mais laisse toujours nager autour des terres */ const large = F((x, z) => { for (let k = -4; k <= 4; k++) for (let j = -4; j <= 4; j++) if (k * k + j * j < 17 && terre(x + k, z + j)) return true; return false; }); b.each((x, z) => !terre(x, z) && !entree(x, z) && (D(x, z) < 1.6 + (large(x, z) ? 0 : 1) * Math.max(0, noise2(x * .07, z * .07, 9) * 15 - 4.4) + noise2(x * .3, z * .3, 12) * 1.6 || D(x, z) > 7 && noise2(x * .13, z * .13, 29) > .76), i => { M.solid[i] = 1; });
  b.recifs();
  // la foudre : [source, arrivée, anneaux, décalage]
  const arc = (id: string, x: number, z: number, X: number, Z: number, n: number, d = 0) => b.enigme('foudre', id, x, z, { vers: [X, Z], rythme: [n, d] }), abri = (id: string, x: number, z: number) => b.enigme('abri', id, x, z);
  abri('pl_s1', 80, 35); arc('pl_a1', 77, 41, 84, 41, 5); arc('pl_a2', 77, 47, 84, 47, 4, 1); abri('pl_s2', 80, 53);
  abri('pl_s3', 77, 68); arc('pl_b1', 75, 70, 65, 70, 5); abri('pl_s4', 62, 71); arc('pl_b2', 61, 73, 61, 82, 5, 2); abri('pl_s5', 59, 85);
  abri('pl_s6', 46, 85); arc('pl_c1', 45, 83, 37, 83, 4); abri('pl_s7', 34, 83); arc('pl_c2', 33, 80, 33, 73, 4, 1); abri('pl_s8', 31, 71); arc('pl_c3', 30, 68, 23, 68, 3); abri('pl_s9', 20, 69);
  abri('pl_s10', 17, 45); arc('pl_d1', 13, 38, 22, 38, 1); b.enigme('bloc', 'pl_k1', 16, 42, { aspect: 'cuivre' }).enigme('dalle', 'pl_q1', 16, 38, { txt: 'Le bloc de cuivre se cale dans son logement. L’éclair s’y jette, et n’en ressort pas.' });
  arc('pl_d2', 14, 32, 23, 32, 5); arc('pl_d3', 15, 27, 24, 27, 1); b.enigme('bloc', 'pl_k2', 17, 35, { aspect: 'cuivre' }).enigme('dalle', 'pl_q2', 17, 27, { txt: 'Le deuxième bloc gronde, puis se tait. La route du nord est ouverte.' }); abri('pl_s11', 19, 35); abri('pl_s12', 19, 23);
  abri('pl_s13', 43, 14); arc('pl_e1', 44, 16, 52, 16, 4); abri('pl_s14', 54, 19); arc('pl_e2', 56, 20, 56, 28, 3, 1); abri('pl_s15', 55, 32); arc('pl_e3', 51, 37, 58, 37, 2); abri('pl_s16', 54, 42);
  arc('pl_m1', 58, 24, 66, 24, 3, 2);
  // le raccourci : de la troisième île, une herse s'ouvre sur la crique, et la crique sur la lagune
  b.enigme('levier', 'pl_lv', 49, 84, { aspect: 'treuil', txt: 'Un treuil, et une chaîne qui descend vers la crique. En bas, une herse se lève : on pourra revenir par la lagune.' }).porte('pl_g', 'e_pl_lv', 'grille', [[51, 79], [52, 79], [53, 79]]);
  // le sommet entre dans le nuage
  for (const q of [-1, 1]) b.prop('orgue_4', 48.5 + q * 2.6, 43.2).prop('orgue_3', 48.5 + q * 3.3, 45).prop('orgue_2', 48.5 + q * 4, 47); b.warp(47, 41, 3, .7, 'reposoir', 20.5, 52, 'n');
  // en bas, du monde ; plus haut, personne
  b.npc({ id: 'foudrologue', look: 'ancienne:2', x: 77, z: 32, dir: 's', talk: 'foudrologue' }).npc({ id: 'pd1', look: 'pecheur:4', x: 84, z: 64, dir: 'o', trainer: 'pd1', sight: 5 }).npc({ id: 'pd2', look: 'sorciere:2', x: 57, z: 88, dir: 'e', trainer: 'pd2', sight: 5 }).npc({ id: 'pd3', look: 'nomade:2', x: 87, z: 84, dir: 's', trainer: 'pd3', sight: 4 });
  b.sign(83, 28, 'LES PILIERS DU COUCHANT\nUn anneau s’allume. Puis un autre. Au dernier, ça tombe.\nComptez les anneaux. Après, courez.').sign(14, 45, 'UN SEUL ANNEAU\nCelui-là ne s’arrête jamais. Il aime le cuivre plus que vous.').sign(39, 11, 'Plus personne ne monte plus haut.\nOn dit que le nuage, là-bas, n’a pas bougé depuis l’automne.');
  b.chest('pl1', 69, 22, 'or', 4).chest('pl2', 92, 59, 'eclat_sagesse', 4).chest('pl3', 46, 90, 'elixir', 2).chest('pl4', 28, 44, 'abysse', 1).chest('pl5', 12, 64, 'plume_or', 3).chest('pl6', 10, 48, 'elixir_royal', 1).chest('pl7', 92, 83, 'perle', 3).chest('pl8', 8, 88, 'breloque_foudre', 1).chest('plh1', 8, 8, 'poussiere', 5, true).chest('plh2', 46, 75, 'nectar', 3, true);
  b.block('pl_roc', 'rocher_fele', [[80, 16], [81, 16], [82, 16]]).chest('pl9', 83, 9, 'prisme_pur', 1);
  b.beacon('piliers', 36, 14);
  const eau: Shape = (x, z) => !!M.water[b.i(x, z)] && !M.solid[b.i(x, z)], dalles: Shape = (x, z) => M.path[b.i(x, z)] === 1;
  b.zone(1, 'couchant', and(eau, (x, z) => x > 58 && z < 62 || z > 90)).zone(1, 'couchant', and(or(E(73, 24, 4, 2.4, .2), E(87, 60, 3.6, 3, .2), E(62, 89, 3, 1.8, .2)), not(dalles)), ['herbe_cendre']);
  b.scatter([['orgue_bas', 4], ['orgue_bas2', 3]], .1, and(terre, not(or(t1, t2, t3, t4, t5))), { edge: true, gap: 1, sep: 1, on: ['orgue'] });
  b.trigger(67, 5, 11, 2, 'arrivee_piliers', { cond: '!vu_piliers' }).trigger(46, 46, 5, 1, 'porte_piliers', { cond: '!vu_piliers2' });
  // là-haut, un nuage qui ne suit pas le vent
  b.prop('nuage_soir', 48, 42, { y: 18, s: .85, r: 0, show: '!ve_pose' });
  b.warp(67, 0, 11, .8, 'lagune', 28.5, 97.2, 'n').spawn(72, 3).done(); return M;
};
/**
 * Le Reposoir : au-dessus de l'orage, un gradin de basalte à six pans, seul sur une mer de nuages que le couchant éclaire par-dessous. Un axe, trois marches, et des orgues de pierre qui grandissent vers le fond.
 * Plus un bruit. Au-dessus du dernier gradin, un nuage attend. Ce n'est pas un nuage.
 */
export const reposoir = () => {
  const b = new MB('reposoir', 'Le Reposoir', 'cimes', 41, 56, { ground: 'nuee', side: 'f_orgue', music: 'couchant', sub: 'Juste avant la nuit', seed: 1733, amb: 'vent' }), M = b.m; M.heure = 18.7;
  const hexa = (r: number): Shape => (x, z) => { const X = Math.abs(x - 20), Z = Math.abs(z - 17); return Z <= r * .84 && X * .88 + Z * .52 <= r; }, h1 = and(hexa(15), (_, z) => z > 15), h2 = and(hexa(12.6), (_, z) => z > 12), h3 = hexa(7.6), nef = R(17, 28, 7, 28), sol = or(h1, h2, h3, nef);
  b.each(() => true, i => { M.solid[i] = 1; M.height[i] = 1; }).level(sol, 3).level(h2, 5).level(h3, 7).each(sol, i => { M.solid[i] = 0; M.path[i] = 1; M.ground[i] = G('orgue'); });
  b.stairs(19, 24, 'n', 3).stairs(19, 28, 'n', 3);
  for (const s of [-1, 1]) { [[1, 48], [1, 43], [2, 38], [2, 33]].forEach(([n, z]) => b.prop('orgue_' + n, 20.5 + s * 2.7, z + .5, { flip: false, rot: 0 })); ([[14.2, 20.5, 2], [12, 16.6, 2], [7.5, 15.4, 3], [5.5, 12.4, 4], [2.9, 11.2, 4]] as [number, number, number][]).forEach(([x, z, n]) => b.prop('orgue_' + n, 20.5 + s * x, z, { flip: false, rot: 0 })); }
  b.prop('nuage_soir', 20.5, 15, { y: 8.4, s: 1, r: 0, show: '!ve_pose' });
  b.light(20.5, 15, 5, 0xffa878, 9, 13);
  b.npc({ id: 'vesprelle', look: 'ancien', x: 20, z: 15.4, dir: 's', talk: 'vesprelle', creature: 'Vesprelle', size: 2, show: 've_pose & !vespr_pris' } as any);
  b.warp(18, 54.2, 5, .8, 'piliers', 48.5, 42.9, 's').trigger(17, 49, 7, 2, 'arrivee_reposoir', { cond: '!vu_reposoir' }).trigger(17, 21, 7, 1, 'eveil_vesprelle', { cond: '!ve_pose' });
  b.spawn(20, 51).done(); return M;
};
