import { MB, R, E, or, not, and, Shape } from '../../world/builder'; import { P, souple, etage, boiser, pied, clairiere, combler } from './outils';
/** ceux qui dorment debout, tant que le Bois des Songes les tient ; au réveil, ils reprennent leur phrase où ils l'avaient laissée */
const DORMEURS: [string, string, number, number, any][] = [['fosco', 'fermier:3', 27, 39, 's'], ['berthe', 'villageoise:4', 42, 38, 's'], ['petit_lin', 'enfant_a:2', 21, 27, 's'], ['oncle_sel', 'ancien:3', 47, 28, 's'], ['garde_sn', 'garde:2', 36, 47, 's']];
/**
 * Saulnoy : une ville ronde, comme son bassin. Quatre tables salantes se partagent l'eau, deux digues les séparent en croix, et la Veilleuse est au milieu.
 * La rue fait le tour ; les digues coupent. Au nord, la terrasse de la salorge, où l'on garde le sel ; à l'ouest, le chemin du bois, que personne ne prend plus.
 */
export const saulnoy = () => {
  const b = new MB('saulnoy', 'Saulnoy', 'plaine', 68, 60, { ground: 'herbe', side: 'f_gres', music: 'village', sub: 'Où l’on dort debout', seed: 631, amb: 'oiseaux' });
  const terrasse: Shape = (x, z) => z < 13.5 + Math.sin(x * .24) * .8 && x > 14 && x < 56, butte = etage(59, 33, 6, 6); b.level(terrasse, 3).level(butte, 3);
  const C: P = [34, 31], bassin = E(C[0], C[1], 12.6, 9.6), ile = E(C[0], C[1], 2.9, 2.5), croix: Shape = (x, z) => Math.abs(x - 33.5) < 1.1 || Math.abs(z - 30.5) < 1.1, coin: Shape = (x, z) => Math.abs(Math.abs(x + .5 - C[0]) - 7.6) < 1.1 && Math.abs(z + .5 - C[1]) > 5.6;
  b.paint(E(C[0], C[1], 13.6, 10.6), 'sable'); b.lake(and(bassin, not(or(ile, croix, coin))), 'sable');
  { /* aucun doigt d'eau d'une case : un bassin est fait de carrés pleins */ const m = b.m, W = m.w, e = Uint8Array.from(m.water), plein = (k: number) => !!(e[k] && e[k + 1] && e[k + W] && e[k + W + 1]); b.each(bassin, i => { if (e[i] && !plein(i) && !plein(i - 1) && !plein(i - W) && !plein(i - W - 1)) m.water[i] = 0; }); }
  const digues = and(bassin, or(ile, croix, coin)); b.paint(digues, 'sable').each(digues, i => { b.m.path[i] = 1; }); b.paint(ile, 'paves');
  const va = (p: P[], w = 2, g = 'terre') => b.path(souple(p), w, g), tour = Array.from({ length: 33 }, (_, i) => { const a = i / 32 * Math.PI * 2; return [C[0] + Math.cos(a) * 14.8, C[1] + Math.sin(a) * 11.8] as P; });
  va([[0, 34], [6, 32], [12, 34.4], [19, 32]], 3); va([[67, 47], [60, 45], [54, 48.4], [48, 45], [44, 41]], 3); va([[30, 59], [31.6, 54], [28, 49], [31, 43]], 3);
  va([[33, 19], [32.6, 16]]); va([[33, 12], [27, 11.4], [21, 10]]); va([[33, 12], [40, 11], [47, 9.6], [52, 8]]); va([[45, 23], [49, 20], [50, 17]]); va([[50, 13], [49, 11]]);
  va([[12, 34], [9, 38], [11, 44], [17, 47.4], [24, 47], [28.5, 48]]); va([[6, 32], [8, 28], [12, 26.6], [20, 27]]); va([[48, 30], [53, 26], [57, 22], [62, 24], [64, 30], [62, 38], [56, 41], [48, 38]]); va([[59, 37], [59, 32]]); va([[54, 48.4], [55, 53], [60, 54]]); va([[17, 47.4], [16, 53], [22, 55], [28, 54]]);
  b.path(tour, 3, 'paves'); // la rue ronde passe par-dessus les chemins qui la rejoignent : elle n'est jamais coupée
  b.stairs(32, 14, 'n', 2).stairs(49, 14, 'n', 2).stairs(58, 38, 'n', 2);
  b.house({ x: 24, z: 5, w: 8, d: 5, h: 3.2, wall: 'planches', roof: 't_ardoise', door: 3.5, style: 'pignon' }, 'salorge', 6.5, 8.6);
  b.gite(12, 21, 'gite_saulnoy').boutique(50, 19, 'boutique_saulnoy').house({ x: 13, z: 40, w: 6, d: 4, h: 2.4, wall: 'pierre', roof: 't_chaume', door: 2.5, chimney: true }, 'maison_dormeurs', 5.5, 7.6).house({ x: 43, z: 4, w: 5, d: 4, h: 2.3, wall: 'chaux', roof: 't_ardoise', door: 2, chimney: true }, 'juge_amities', 4.5, 8.6);
  for (const [x, z] of [[27, 10], [14, 25], [52, 23], [15, 44], [45, 8]]) b.path([[x + .6, z + .6], [x + .6, z + 2.6]], 2);
  b.beacon('saulnoy', 34, 30.4);
  const tas = [[26.5, 24.2], [41.5, 24.2], [26.5, 37.8], [41.5, 37.8]] as P[]; for (const [x, z] of tas) if (!b.m.water[b.i(Math.floor(x), Math.floor(z))]) b.prop('tas_sel', x, z, { s: .85 });
  b.props('tas_sel', [[35.4, 8.4], [37, 9], [36.4, 7]]).prop('tas_sel', 22, 12.4).prop('moulin', 59, 29.6);
  clairiere(b, or(E(60, 54, 3.4, 2.4), E(56.6, 33, 1.6, 2.4), E(19, 7, 3, 2.4), E(52, 7, 2.6, 2), E(5, 27, 2, 2), R(8, 26, 8, 2), R(49, 23, 9, 4)));
  b.border([['saule', 4], ['chene', 3], ['bouleau', 2]], 3); boiser(b, [['saule', 4], ['chene', 2], ['bouleau', 3]], (x, z) => bassin(x, z));
  b.deco([['banc', 25, 20.4], ['banc', 42.4, 20.6], ['banc', 30, 45], ['banc', 40, 43.4], ['caisse', 33.6, 6], ['tonneau', 34, 10], ['sac', 22.6, 9.6], ['sac', 23.2, 11], ['caisse', 49, 32.6], ['tonneau', 19.4, 24], ['jardiniere', 12.6, 26.4], ['jardiniere', 18, 26.4], ['nichoir', 6, 30], ['puits', 20.4, 43.4], ['panier', 24, 43], ['carillon', 60, 41], ['cairn', 61, 31.6]]);
  b.props('lampion', [[17, 30], [49.7, 34.6], [27, 44], [43, 45], [30, 19.6], [38, 19.6], [49.2, 25], [65, 43], [7, 36]]).props('flotteurs', [[28, 28], [40, 34]]).props('borne', [[20, 36], [48, 24.6], [35, 55]]);
  b.scatter([['fleurs_b', 6], ['fleurs', 3], ['herbe2', 3]], .2, undefined, { on: ['herbe'] }).scatter([['saule', 2], ['bouleau', 3]], .035, undefined, { gap: 1, sep: 3 }).scatter([['buisson', 3], ['buisson_baies', 2]], .03, undefined, { gap: 1, on: ['herbe'] }).scatter([['rocher2', 2], ['buisson', 3], ['fougere', 3]], .3, pied(b), { edge: true });
  b.sign(27, 55, 'SAULNOY\n« Le sel conserve tout. Même les rancunes. »').sign(4, 37, 'Ouest : Route des Saules, Plaine des Rosées et Bois des Songes.\nLe Bois est déconseillé. Très.').sign(63, 43, 'Est : Route des Ajoncs, puis Belle-Anse.').sign(33, 57, 'Sud : Route des Salines, puis Port-Nacre.').sign(30, 12, 'SALORGE\nSel gros, sel fin, sel de mauvaise humeur.');
  b.warp(0, 32, .8, 5, 'saules', 69.6, 35.5, 'o').warp(28, 59.2, 5, .8, 'salines', 70.5, 2.4, 's').warp(67.2, 45, .8, 5, 'ajoncs', 2.4, 6.5, 'e');
  b.npc({ id: 'medecin_sn', look: 'mere', x: 37, z: 43, dir: 'n', talk: 'soigneuse_saulnoy' }).npc({ id: 'cribleur', look: 'fermier', x: 40, z: 13, dir: 's', talk: 'cribleur' }).npc({ id: 'gamine_sn', look: 'enfant_b:2', x: 48, z: 41, talk: 'gamine_saulnoy', move: 'flane' }).npc({ id: 'meuniere_sn', look: 'marchande:4', x: 62, z: 33, dir: 'o', talk: 'meuniere' });
  for (const [id, look, x, z, dir] of DORMEURS) b.npc({ id: 'd_' + id, look, x, z, dir, talk: 'dort_' + id, dort: true, show: '!q:songes>=4' }).npc({ id: 'r_' + id, look, x, z, dir, talk: 'reveil_' + id, show: 'q:songes>=4' });
  b.npc({ id: 'sn1', look: 'montagnard:2', x: 58, z: 53, dir: 'o', trainer: 'sn1', sight: 3 });
  b.chest('sn1', 61, 54, 'eclat_sagesse', 2).chest('sn2', 18, 6, 'argent', 4).chest('sn3', 56, 32, 'heures', 2).chest('sn4', 53, 7, 'infusion', 2).chest('snh1', 4, 26, 'perle', 1, true).chest('snh2', 22, 56, 'nectar', 1, true);
  b.trigger(3, 31, 2, 7, 'arrivee_saulnoy', { cond: 'q:songes==0' });
  combler(b, 30, 56, [['saule', 3], ['chene', 2]]);
  return b.spawn(30, 56).pli([[34, 24, 54, 48, 42]]).done();
};
