import { MB, E, or, and, ruban, Shape } from '../../world/builder'; import { P, souple, bord, pied, tailler } from './outils'; import { G } from '../../core/assets';
/**
 * Rochelande, la ville des carriers : une seule rue, en spirale, taillée dans la pierre blonde autour d'un puits.
 *  - on arrive par le haut, à l'ouest ; on tourne par le nord, l'est, puis le sud, un gradin plus bas à chaque escalier ;
 *  - une brèche au sud, au dernier gradin, descend vers la Route des Tremblants et Fangeline ;
 *  - au fond du puits s'ouvre la Caverne de Cristal, qui répète tout ce qu'on dit : la ville entière parle bas ;
 *  - une nacelle de carrier relie le fond à l'entrée, une fois remise en marche d'en bas.
 */
export const rochelande = () => {
  const b = new MB('rochelande', 'Rochelande', 'carriere', 66, 64, { ground: 'craie', side: 'f_craie', music: 'village', sub: 'La ville qui parle bas', seed: 1079, amb: 'vent' });
  const L = (p: [number, number, number][]) => { const q = souple(p.map(([x, z]): P => [x, z])); return ruban(q.map(([x, z]): [number, number, number] => { let w = 0, s = 0; for (const [a, c, v] of p) { const k = 1 / (1 + Math.hypot(a - x, c - z) ** 3); w += k * v; s += k; } return [x, z, w / s]; })); }, va = (p: P[], w = 2, g = 'terre') => b.path(souple(p), w, g);
  // la spirale, du plus haut au plus bas
  const haut = or(L([[-3, 28, 6], [5, 28, 7], [11, 22, 8], [17, 14, 9], [27, 9, 10], [38, 8.6, 9], [47, 12, 8]]), E(10, 24, 5, 5, .2), E(14.6, 22, 3.6, 2.4, .1)), est = L([[46, 12, 7], [52, 18, 9], [56, 27, 9.5], [54, 37, 9], [49, 44, 8]]), sud = L([[50, 43, 7], [43, 50, 9.5], [33, 53.6, 9], [22, 51, 9], [15, 44, 8], [15, 38, 6]]), porte = L([[34, 53, 5], [37, 58, 5], [35.6, 67, 5.4]]), puits = or(E(33, 32, 14.4, 13, .12), E(24, 36.6, 8, 6, .2), E(41, 27, 7, 8, .2)), gradin = L([[20, 28, 5], [20.6, 22, 5.6], [27, 17.6, 5.6], [36, 17, 5.4], [43, 18.6, 4.6]]), etang = E(38, 37.4, 4.4, 2.8, .18), atelier = E(58, 53, 6, 4.4, .2), col = L([[49, 47, 3.4], [54, 51.6, 3.4]]);
  const sol = tailler(b, [[puits, 1], [gradin, 4], [atelier, 3], [col, 3], [porte, 3], [sud, 3], [est, 5], [haut, 7]], (x, z) => 'savane', () => [['pin', 4], ['rocher_craie', 3], ['ajonc', 2]], 5);
  b.lake(etang, 'galets', 'craie');
  va([[-1, 28], [5, 28], [11, 22.6], [18, 15.6], [27, 12], [38, 11.6], [47, 13]], 3, 'paves'); va([[52, 13], [51.6, 22], [52, 29], [53, 37], [50, 41]], 3, 'paves'); va([[47, 47], [41, 50], [33, 53], [23, 51], [16, 45], [15.4, 40]], 3, 'paves'); va([[34, 53], [36.6, 58], [35.6, 65]], 3, 'paves'); va([[19, 38], [25, 36], [31, 31], [34, 25]]);
  b.stairs(50, 12, 'o', 3).stairs(49, 48, 'n', 3).stairs(18, 38, 'o', 2).stairs(17, 22, 'o', 2);
  // les maisons suivent la spirale ; la porte donne toujours sur la rue
  b.gite(20, 7, 'gite_rochelande').boutique(30, 4, 'boutique_rochelande');
  for (const [x, z, to] of [[38, 6, 'maison_echo'], [54, 24, 'maison_tailleur'], [29, 47, 'maison_solange']] as [number, number, string][]) b.house({ x, z, w: x === 54 ? 5 : 6, d: 4, h: 2.5, wall: 'pierre_blonde', roof: 't_lauze', door: 2.5, chimney: true }, to, 5.5, 7.6);
  va([[23, 11.4], [23.4, 13]], 2, 'paves'); va([[33, 8.4], [33, 11.6]], 2, 'paves'); va([[40.6, 10.4], [40.6, 12]], 2, 'paves'); va([[56.4, 28.4], [55, 30.4]], 2, 'paves'); va([[31.6, 51.4], [31.6, 53]], 2, 'paves'); va([[15, 22.6], [19.4, 23], [21, 26]]); va([[21, 21], [27, 17.6], [36, 17]]);
  b.beacon('rochelande', 9, 24).antre(34, 23, 'cristal', 13.5, 57);
  // la nacelle des carriers : du fond du puits à l'ancien gradin, tout près de l'entrée
  b.enigme('levier', 'ro_l', 28, 28, { aspect: 'treuil', txt: 'Le treuil de la nacelle. Quelqu’un a accroché un mot : « Doucement. »' }).enigme('geyser', 'ro_n1', 24, 28, { aspect: 'nacelle', vers: [20, 26], si: 'e_ro_l' }).enigme('geyser', 'ro_n2', 20, 28, { aspect: 'nacelle', vers: [24, 30], si: 'e_ro_l' });
  // deux recoins fermés : la première taille, au sud-est, et le bout de l'ancien gradin
  const ligne = (f: Shape) => { const C: P[] = []; b.each(f, (i, x, z) => { if (!b.m.solid[i] && !b.m.ramp[i]) C.push([x, z]); }); return C; };
  b.block('ro_r', 'rocher_fele', ligne(and(or(col, atelier), x => x === 53))).block('ro_f', 'feu', ligne(and(gradin, x => x === 41)));
  // une ville de tailleurs : des blocs qui attendent, une scie, une grue, des rails au repos
  b.deco([['blocs_tailles', 12, 28], ['charrette', 7, 30], ['banc', 18, 13], ['jardiniere', 27, 10], ['banc', 35, 13], ['blocs_tailles', 45, 9], ['tonneau', 28, 8], ['caisse', 37, 8], ['puits', 54, 33], ['blocs_tailles', 57, 20], ['statue', 24, 51], ['jarre', 53, 28], ['banc', 52, 40], ['scie_pierre', 22, 47], ['blocs_tailles', 18, 48], ['blocs_tailles', 26, 54], ['etal', 38, 54], ['tonneau', 36, 50], ['caisse', 44, 47], ['grue', 42, 24], ['blocs_tailles', 44, 27], ['blocs_tailles', 41, 30], ['scie_pierre', 38, 26], ['gisement2', 30, 24], ['gisement2', 38, 23], ['charrette', 27, 36], ['banc', 31, 38], ['blocs_tailles', 58, 55], ['scie_pierre', 59, 50], ['caisse', 24, 17]]);
  b.props('lampion', [[5, 25], [16, 18], [27, 14], [44, 13], [50, 20], [50, 32], [47, 43], [37, 51], [20, 51], [14, 41], [24, 33], [36, 30], [31, 19]]);
  b.scatter([['ajonc', 3], ['fougere', 1]], .15, pied(b), { edge: true }).scatter([['rocher_craie', 1]], .1, pied(b), { edge: true, sc: [.3, .5] }).scatter([['fleurs_b', 2], ['fleurs', 1], ['herbe_seche', 3]], .05, sol, { on: ['craie'], gap: 1 }).scatter([['roseaux', 1]], .3, bord(etang), { on: ['craie'] });
  b.zone(2, 'bassin_craie', etang);
  b.sign(4, 26, 'ROCHELANDE\nUne seule rue. Elle descend.\nMerci de parler bas : la grotte répète tout.').sign(37, 25, 'CAVERNE DE CRISTAL\nOuverte par erreur.\nFermée par prudence.').sign(27, 30, 'NACELLE\nTrois blocs, ou une personne.\nPas les deux.').sign(34, 57, 'Sud : Route des Tremblants, puis Fangeline.\nOn y marche en restant debout, et sans avancer.').sign(47, 50, 'Est : la première taille.\nOn n’y va plus. Un rocher dort devant.');
  b.warp(0, 25, .8, 7, 'carriers', 63.4, 11, 'o').warp(32, 63.2, 8, .8, 'noue', 56, 2.4, 's');
  b.npc({ id: 'doyenne_ro', look: 'ancienne', x: 11, z: 25, dir: 'o', talk: 'doyenne_ro' }).npc({ id: 'aldebert', look: 'mineur_h:3', x: 36, z: 27, dir: 'o', talk: 'aldebert' }).npc({ id: 'gamin_ro', look: 'enfant_a:3', x: 34, z: 10, dir: 's', talk: 'gamin_ro', move: 'flane' }).npc({ id: 'treuilliste', look: 'montagnard:4', x: 28, z: 32, dir: 'n', talk: 'treuilliste_ro' }).npc({ id: 'marchande_ro', look: 'marchande:5', x: 38, z: 52, dir: 's', talk: 'marchande_ro' }).npc({ id: 'crieur_ro', look: 'garde', x: 50, z: 25, dir: 'e', talk: 'crieur_ro' });
  b.npc({ id: 'rl1', look: 'mineur:3', x: 29, z: 18, dir: 'o', trainer: 'rl1', sight: 3 }).npc({ id: 'rl2', look: 'bucheronne', x: 41, z: 34, dir: 's', trainer: 'rl2', sight: 3 }).npc({ id: 'rl3', look: 'nomade:2', x: 20, z: 49, dir: 'e', trainer: 'rl3', sight: 3 });
  b.chest('rl1', 43, 17, 'breloque_braise', 1).chest('rl2', 61, 52, 'coeur_givre', 1).chest('rl3', 57, 54, 'elixir', 2).chest('rl4', 43, 30, 'or', 2).chest('rl5', 13, 38, 'eclat_sagesse', 3).chest('rlh1', 56, 21, 'perle', 2, true).chest('rlh2', 25, 40, 'poussiere', 3, true).chest('rlh3', 27, 6, 'nectar', 2, true);
  b.trigger(2, 25, 3, 7, 'arrivee_rochelande', { cond: '!vu_rochelande' }).trigger(31, 26, 7, 2, 'echo_grotte', { cond: '!vu_echo' });
  const m = b.spawn(3, 28).done(), gris = G('paves'), blond = G('paves_craie'); for (let i = 0; i < m.ground.length; i++) if (m.ground[i] === gris) m.ground[i] = blond; return m;
};
