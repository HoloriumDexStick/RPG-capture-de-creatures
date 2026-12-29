import { MB, R, E, or, not, and, Shape } from '../../world/builder'; import { P, souple, boiser, bord, pied, clairiere, combler, devale } from './outils';
/**
 * Belle-Anse : une ville en gradins, comme un théâtre dont la mer serait la scène. En bas le quai et sa jetée, au milieu les maisons, en haut les jardins.
 * Six escaliers relient les trois rangs, et l'on dévale du plus haut d'un bond. Au bout de la jetée, la navette attend une lumière.
 */
export const belleanse = () => {
  const b = new MB('belleanse', 'Belle-Anse', 'lagune', 68, 62, { ground: 'herbe', side: 'f_gres', music: 'lagune', sub: 'La ville qui regarde la mer', seed: 661, amb: 'mer' });
  const r = (x: number, z: number) => Math.hypot((x + .5 - 44) / 19, (z + .5 - 48) / 15) + Math.sin(Math.atan2(z - 48, x - 44) * 7) * .025, mer: Shape = (x, z) => r(x, z) < 1 || x > 58.4 + Math.sin(z * .4) * 1.2 && z > 40 || z > 57 + Math.sin(x * .3) && x > 26, quai: Shape = (x, z) => r(x, z) < 1.4, rang: Shape = (x, z) => r(x, z) < 1.92;
  b.each(not(rang), i => { b.m.height[i] = 5; }).each(and(rang, not(quai)), i => { b.m.height[i] = 3; }); b.paint(and(quai, not(mer)), 'paves'); b.paint(and(quai, (x, z) => z > 45 && !mer(x, z)), 'sable'); b.lake(mer, 'sable');
  const anneau = (k: number, de: number, a: number): P[] => Array.from({ length: 21 }, (_, i) => { const t = (de + (a - de) * i / 20) / 57.3; return [44 + Math.cos(t) * 19 * k, 48 + Math.sin(t) * 15 * k] as P; }), va = (p: P[], w = 2, g = 'terre') => b.path(souple(p), w, g);
  b.path(anneau(1.2, 172, 322), 3, 'paves'); b.path(anneau(1.52, 164, 318), 2, 'terre');
  // la rue haute, qui serpente dans les jardins
  va([[0, 14.6], [6, 16], [11, 12], [18, 13.6], [25, 9.4], [33, 12], [40, 8.6], [48, 11], [55, 9], [61, 13], [62, 19]], 3); va([[0, 47], [5, 45], [9, 47]], 3); va([[6, 16], [5, 24], [7, 31], [4, 38], [5, 45]]); va([[33, 12], [34, 17]]); va([[18, 13.6], [18, 19]]); va([[55, 9], [57, 15], [55, 19]]);
  b.stairs(17, 25, 'o', 2).stairs(33, 20, 'n', 2).stairs(56, 22, 'n', 2).stairs(10, 46, 'o', 2).stairs(28, 30, 'n', 2).stairs(48, 28, 'n', 2).stairs(19, 40, 'o', 2);
  // la jetée
  b.bridge(42, 32, 3, 15).bridge(36, 45, 14, 3).bridge(36, 41, 3, 4); b.prop('navette', 47, 43.4, { rot: 0 }).prop('barque', 40, 36.6, { s: .9 }).prop('barque', 33, 43, { s: .9 });
  b.gite(23, 22, 'gite_belleanse').boutique(49, 20, 'boutique_belleanse').house({ x: 38, z: 19, w: 6, d: 4, h: 3.2, wall: 'pierre', roof: 't_bleu', door: 2.5, style: 'plat', chimney: true }, 'capitainerie', 5.5, 7.6).house({ x: 25, z: 4, w: 6, d: 4, h: 2.4, wall: 'chaux', roof: 't_rouge', door: 2.5, chimney: true }, 'maison_filets', 5.5, 7.6).house({ x: 43, z: 3, w: 5, d: 4, h: 2.3, wall: 'colombage', roof: 't_violet', door: 2, chimney: true }, 'cartographe', 5.5, 7.6).house({ x: 10, z: 34, w: 5, d: 4, h: 2.3, wall: 'chaux', roof: 't_bleu', door: 2 }, 'vieux_loup', 4.5, 7.6);
  for (const [x, z] of [[25, 26], [51, 24], [40, 23], [27, 8], [45, 7], [12, 38]]) b.path([[x + 1, z + .6], [x + 1, z + 2.4]], 2);
  b.beacon('belleanse', 38, 29.6);
  devale(b, 47, 15);
  clairiere(b, or(E(62, 20, 3, 3), E(8, 8, 4, 2.4), E(20, 51, 3, 4), E(9, 53, 3, 3), R(6, 47, 3, 6)));
  b.border([['pin', 3], ['palmier', 4], ['chene', 1]], 3); b.each((x, z) => x > 38 && x < 50 && z > 55, i => { b.m.solid[i] = 0; }).warp(39, 61.2, 11, .8, 'passe', 29.5, 2.4, 's', { cond: 'q:phare>=4', msg: 'Le large. Sans le feu du phare pour se repérer, on tourne en rond et l’on revient ici.' }).recifs(3).props('flotteurs', [[37, 59], [51, 59]]); boiser(b, [['pin', 3], ['palmier', 4], ['massif_roses', 1]], (x, z) => mer(x, z));
  b.deco([['banc', 34, 27], ['banc', 45, 27.2], ['banc', 25, 34.2], ['ancre', 40.6, 31], ['filet', 28, 34.4], ['casier', 32, 31.6], ['casier', 32.8, 32], ['caisse', 38, 46], ['caisse', 37, 41.6], ['tonneau', 48.6, 45.6], ['malles', 44.4, 45.6], ['etal', 52, 30.2], ['etal', 54.8, 31.6], ['jardiniere', 20.4, 27], ['puits', 14, 15.6], ['charrette', 31, 13.6], ['oriflamme', 41.6, 30.6], ['oriflamme', 45.4, 30.6], ['banc', 30, 11], ['banc', 52, 12], ['conque', 60.6, 23], ['carillon', 37, 14], ['tonneau', 45.6, 22.8], ['nichoir', 12, 17]]);
  b.props('lampion', [[27, 32], [47.6, 31.4], [57, 36], [21, 38], [31, 24.4], [47, 23.4], [9, 13.6], [22, 11.4], [44, 11.8], [58, 12], [6.8, 43]]).props('flotteurs', [[32, 50], [52, 52], [56, 46]]).props('borne', [[20, 45], [60, 16]]);
  b.scatter([['coquillage', 1]], .12, undefined, { on: ['sable'], gap: 1 }).scatter([['palmier', 1]], .05, undefined, { on: ['sable'], gap: 1, sep: 3 }).scatter([['fleurs_r', 5], ['fleurs', 4], ['fleurs_b', 3], ['herbe2', 2]], .24, undefined, { on: ['herbe'] }).scatter([['palmier', 3], ['pin', 1]], .04, undefined, { gap: 1, sep: 3, on: ['herbe'] }).scatter([['buisson', 2], ['massif_roses', 3], ['buisson_baies', 1]], .05, undefined, { gap: 1, on: ['herbe'] }).scatter([['rocher2', 2], ['buisson', 3], ['massif_roses', 2]], .28, pied(b), { edge: true }).scatter([['rocher2', 1]], .05, bord(mer), { edge: true, gap: 1 });
  b.sign(5, 13, 'BELLE-ANSE\n« Vue sur mer. Mer sans vue sur vous. »').sign(3, 44, 'Ouest : Route de la Corniche, puis Port-Nacre.\nHôtel des Falaises : à mi-chemin, en l’air.').sign(45.6, 32, 'NAVETTE DES GRUES\nDépart : quand le Phare vieux éclairera.\nRetour : même réponse.').sign(37, 24, 'CAPITAINERIE\nLe capitaine est là. Le bateau aussi. C’est bien le problème.');
  b.warp(0, 12.4, .8, 5, 'ajoncs', 69.6, 38.5, 'o').warp(0, 44.6, .8, 5, 'corniche', 81.4, 8.5, 'o');
  b.npc({ id: 'passeuse', look: 'marchande:5', x: 38, z: 42, dir: 's', talk: 'passeuse' }).npc({ id: 'garde_ba', look: 'garde:3', x: 43, z: 34, dir: 'n', talk: 'garde_jetee' }).npc({ id: 'pecheur_ba', look: 'pecheur:4', x: 29, z: 36, dir: 'e', talk: 'pecheur_belleanse' }).npc({ id: 'gamin_ba', look: 'enfant_a:4', x: 33, z: 30, talk: 'gamin_belleanse', move: 'flane' }).npc({ id: 'peintre_ba', look: 'sorciere:2', x: 61, z: 20, dir: 's', talk: 'peintre_belleanse' }).npc({ id: 'voyageur_ba', look: 'nomade', x: 44, z: 44, dir: 's', talk: 'voyageur_quai' }).npc({ id: 'jardiniere_ba', look: 'ancienne', x: 21, z: 16, dir: 's', talk: 'jardiniere_belleanse' });
  b.npc({ id: 'ba1', look: 'pecheur:2', x: 55, z: 32.6, dir: 'o', trainer: 'ba1', sight: 3 });
  b.chest('ba1', 63, 19, 'eclat_sagesse', 3).chest('ba2', 8, 7, 'argent', 5).chest('ba3', 20, 53, 'abysse', 3).chest('ba4', 9, 53, 'elixir', 1).chest('bah1', 37, 46, 'perle', 1, true).chest('bah2', 61, 36, 'poussiere', 3, true).chest('bah3', 3, 27, 'nectar', 1, true);
  b.trigger(3, 12, 2, 7, 'arrivee_belleanse', { cond: 'q:phare==0' }).trigger(3, 43, 2, 7, 'arrivee_belleanse', { cond: 'q:phare==0' });
  combler(b, 3, 14.6, [['palmier', 2], ['pin', 2]]);
  return b.spawn(3, 14.6).done();
};
