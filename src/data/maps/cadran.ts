import { MB, R, or, and, not, Shape } from '../../world/builder'; import { G } from '../../core/assets'; import { noise2 } from '../../core/rng'; import { clos } from './verre';
/** centre du Cadran : la case du moyeu */
const CX = 46, CZ = 48;
const ray = (x: number, z: number) => Math.hypot(x - CX, z - CZ), cap = (x: number, z: number) => (Math.atan2(z - CZ, x - CX) * 180 / Math.PI + 360) % 360;
/** portion d'anneau : du rayon r0 au rayon r1, du cap a0 au cap a1 (degrés : 0 = est, 90 = sud, 180 = ouest, 270 = nord) */
const arc = (r0: number, r1: number, a0: number, a1: number): Shape => (x, z) => { const r = ray(x, z), a = cap(x, z); return r >= r0 && r < r1 && (a >= a0 && a <= a1 || a - 360 >= a0 && a - 360 <= a1); };
/** le bord du Cadran s'est émietté : des morceaux entiers sont tombés dans les nuages */
const entier: Shape = (x, z) => ray(x, z) < 36.6 - Math.max(0, noise2(x * .8 + 9, z * .8, 61) - .56) * 9;
/**
 * Le Grand Cadran : une horloge grande comme une ville, couchée sur les nuages. Noctar l'a arrêtée sur la nuit.
 *  - quatre quartiers, un par heure, autour d'un moyeu. Rien ne les relie, sauf la grande aiguille : on la tourne, l'heure change, et elle fait un pont vers le quartier de cette heure ;
 *  - la nuit (sud, l'arrivée) : des murs courbes et des rondes d'Éteigneurs ; l'aube (ouest) : un jardin de verre ; le zénith (nord) : des miroirs, et un pont de lumière ; le couchant (est) : un carillon, et un troupeau de nuages ;
 *  - chaque quartier réveille une Heure, et avec elle les rouages sous le Cadran. Les quatre réveillées, la porte du Cœur s'ouvre, tout au nord.
 */
export const cadran = () => {
  const b = new MB('cadran', 'Le Grand Cadran', 'cimes', 93, 101, { ground: 'dalle_ciel', side: 'f_cadran', music: 'cadran', sub: 'Il est minuit depuis trois saisons', seed: 1511, amb: 'vent' }), M = b.m, nuee = G('nuee'), H = (x: number, z: number) => M.height[b.i(x, z)]; M.domaine = 'cadran'; M.heure = 23;
  b.level(() => true, 0).paint(() => true, 'nuee').each(() => true, i => { M.solid[i] = 1; });
  const pose = (s: Shape, h: number, g = 'dalle_ciel') => b.each(s, i => { M.height[i] = h; M.solid[i] = 0; M.ground[i] = G(g); M.path[i] = 2; });
  /** mur courbe : un bandeau d'émail trop haut pour qu'on y monte */
  const mur = (s: Shape, h = 9) => b.each(and(s, (x, z) => M.ground[b.i(x, z)] !== nuee), i => { M.height[i] = h; M.solid[i] = 1; M.ground[i] = G('email'); M.path[i] = 2; });
  const moyeu: Shape = (x, z) => ray(x, z) < 8.4; pose(moyeu, 7); b.paint((x, z) => ray(x, z) < 6.2 && ray(x, z) > 2.4, 'email');
  // ---- la nuit, au sud : on arrive par là
  const quai = or(and(arc(28.5, 37, 51, 129), entier), R(44, 80, 5, 18), (x, z) => Math.hypot(x - 46, z - 92) < 5.4), cour = arc(13.5, 28.5, 51, 129); pose(quai, 5); pose(cour, 7);
  b.level(R(30, 69, 6, 5), 7).level(R(30, 74, 6, 4), 5).level(R(43, 72, 7, 5), 7).level(R(43, 77, 7, 4), 5); b.stairs(32, 74, 'n', 3).stairs(45, 77, 'n', 3);
  mur(and(arc(20.4, 22.6, 51, 129), not(arc(0, 40, 55, 65)))); mur(arc(22.6, 26, 104, 107.5)); mur(arc(25, 28.5, 70, 73.5)); mur(arc(13.5, 20.4, 104, 108)); mur(or(R(43, 76, 2, 1), R(48, 76, 2, 1)), 8);
  const P1: [number, number][] = [[45, 76], [46, 76], [47, 76]]; b.porte('gc_g1', 'e_gc_lev', 'grille', P1); // la grille du grand escalier : elle ne s'ouvre que de l'intérieur
  { const L: [number, number][] = []; b.each(and(arc(13.5, 20.4, 103, 109), (_x, z) => z === 64), (i, x, z) => { M.solid[i] = 0; M.height[i] = 7; M.ground[i] = G('dalle_ciel'); L.push([x, z]); }); b.porte('gc_g2', 'e_gc_lev', 'grille', L); }
  b.enigme('levier', 'gc_lev', 55, 64, { aspect: 'treuil', txt: 'Un treuil de laiton. Sa chaîne descend dans la pierre, des deux côtés.' });
  // ---- l'aube, à l'ouest
  const aube = or(and(arc(13.5, 37, 141, 219), entier), R(11, 35, 21, 14)); pose(aube, 7); mur(or(arc(13.5, 40, 152, 155), arc(13.5, 18.6, 147, 157)));
  { const L: [number, number][] = []; b.each(and(arc(21, 24, 151, 156), aube), (i, x, z) => { if (M.ground[i] !== G('email')) return; M.solid[i] = 0; M.height[i] = 7; M.ground[i] = G('dalle_ciel'); L.push([x, z]); }); b.block('gc_r', 'ronces', L.filter(([x, z]) => ![[0, -1], [0, 1]].every(([a, c]) => L.some(q => q[0] === x + a && q[1] === z + c)))); }
  clos(b, 'gc_jardin', 12, 36, 6, 3, 4, 1, '1011:4-12 1020:3-11 1112:20-30 1121:17-27 1222:31-39 2021 2030 2122:15-25 2131:24-32 2232:12-22 3031:21-29 3040 3132:10-20 3141:7-17 3242:23-31 4041:25-33 4050 4142:28-36 4151:4-14 4252:1-9 5051:14-22 5152 0212 0102:24-34 0001:27-37 0010:29-39 0111:11-19', { txt: 'La même pierre qu’au Verger. Quelqu’un a planté ici un jardin, il y a très longtemps, pour que l’aube sache où se poser.', txt2: 'Les haies s’ouvrent d’un coup. Sur l’horloge du monde, c’est le matin d’un seul côté.' });
  // ---- le zénith, au nord
  const midi = arc(13.5, 24.6, 231, 309), parvis = and(arc(27.4, 38, 241, 299), entier), seuil = R(40, 10, 13, 6); pose(midi, 7); pose(parvis, 7); pose(seuil, 9); pose(R(42, 16, 9, 2), 7); b.stairs(45, 16, 'n', 3);
  b.enigme('rayon', 'gc_soleil', 33, 31, { dir: 'e', si: 'h:zenith' }).enigme('miroir', 'gc_m1', 42, 31, { pli: 1 }).enigme('miroir', 'gc_m2', 42, 27, { pli: 1 }).enigme('bloc', 'gc_bloc', 46, 27, { aspect: 'pierre' }).enigme('miroir', 'gc_m3', 50, 27, { pli: 0 }).enigme('miroir', 'gc_m4', 50, 31, { pli: 0 }).enigme('cible', 'gc_c1', 58, 31, { txt: 'La fleur s’ouvre. Au-dessus du vide, l’air tremble, comme au-dessus d’une route en été.' }).enigme('cible', 'gc_c2', 50, 24, { txt: 'La fleur s’ouvre. De la poussière d’or se met à flotter au bord du vide.' });
  b.travee('gc_pl', 'h:zenith & e_gc_c1 & e_gc_c2', 45, 21, 3, 3, 7, 'lumiere');
  // ---- le couchant, à l'est : trois terrasses, deux creux, un seul troupeau
  const soir = arc(13.5, 21.5, -41, 41), nord = and(arc(27, 37, -41, -25), entier), sud = and(arc(27, 37, 25, 41), entier), fond = and(arc(27, 37, -18, 18), entier); for (const s of [soir, nord, sud, fond]) pose(s, 7);
  for (const [a, z] of [[-41, -25], [25, 41]]) { b.each(arc(21.5, 27, a, z), i => { M.height[i] = 5; M.solid[i] = 0; M.ground[i] = G('email'); M.path[i] = 2; }); for (const q of [a, z - 3.4]) mur(arc(21.5, 27, q, q + 3.4), 8); }
  b.combe('gc_ca', ['gc_k2'], 66, 35, 7).combe('gc_cb', 'gc_k2', 66, 61, 7);
  const cor = (id: string, x: number, z: number, o: object = {}) => b.enigme('corne', id, x, z, { air: 'gc', ...o }); cor('gc_k1', 61, 38, { txt: 'Le troupeau se couche dans le creux du nord, et il recommence à ronfler.' }); cor('gc_k2', 61, 58, { txt: 'Le troupeau se lève et passe de l’autre côté. Le creux du nord est vide.' }); cor('gc_k3', 70, 32, { si: 'gc_k1' }); cor('gc_k4', 70, 64, { si: 'gc_k2' });
  for (const [id, x, z, ton] of [['gc_n2', 62, 44, 2], ['gc_n0', 74, 27, 0], ['gc_n4', 77, 32, 4], ['gc_n1', 73, 69, 1], ['gc_n3', 77, 64, 3]] as [string, number, number, number][]) b.enigme('note', id, x, z, { ton, aspect: 'cloche' });
  b.enigme('chant', 'gc_carillon', 64, 52, { aspect: 'cloche', air: 'gc_n2 gc_n0 gc_n4 gc_n1 gc_n3', txt: 'Cinq coups, comme quand on rentrait pour le dîner. Une cloche ici, deux là-haut, deux là-bas.' });
  b.travee('gc_ps', 'h:crepuscule & e_gc_carillon', 68, 47, 5, 3, 7, 'lumiere');
  // ---- le moyeu et l'aiguille
  b.enigme('cadran', 'gc_moyeu', CX, CZ, { aspect: 'moyeu', txt: 'La couronne du Grand Cadran. Quatre poignées, quatre heures. Vers où tourner l’aiguille ?' });
  b.travee('gc_as', 'h:nuit', 45, 57, 3, 5, 7, 'grande').travee('gc_ao', 'h:aube', 33, 47, 5, 3, 7, 'grande').travee('gc_an', 'h:zenith', 45, 35, 3, 5, 7, 'grande').travee('gc_ae', 'h:crepuscule', 55, 47, 5, 3, 7, 'grande');
  // les quatre Heures, endormies puis réveillées
  for (const [n, x, z] of [['nuit', 37, 62], ['aube', 20, 31], ['zenith', 41, 19], ['soir', 80, 48]] as [string, number, number][]) { b.prop('heure_' + n, x + .5, z + .5, { show: '!gc_' + n, r: .74 }).prop(`heure_${n}_on`, x + .5, z + .5, { show: 'gc_' + n, r: .74 }).trigger(x - 1, z + 1, 3, 2, 'heure_' + n, { cond: '!gc_' + n }); }
  for (const [n, x, z] of [['nuit', 46.5, 64.5], ['aube', 30.5, 50.5], ['zenith', 46.5, 32], ['soir', 61.5, 48.5]] as [string, number, number][]) b.prop('rosace_' + n, x, z, { r: 0 });
  // la porte du Cœur, dans l'axe
  b.prop('porte_coeur', 46.5, 12, { show: '!gc_ouvert', r: .5 }).prop('porte_coeur_on', 46.5, 12, { show: 'gc_ouvert', r: .5 }); b.warp(45, 12.7, 3, .6, 'coeur', 20.5, 60.4, 'n', { cond: 'gc_ouvert' }); for (const s of [-1, 1]) b.prop('colonne_email', 46.5 + s * 5.2, 14.2).prop('colonne_email', 46.5 + s * 2.9, 17.4);
  b.prop('colonne_email', 52.5, 19.5); for (const [x, z] of [[41, 86], [52, 86], [39, 68], [54, 68], [41, 41], [52, 41], [41, 56], [52, 56]]) b.prop('colonne_email', x + .5, z + .5);
  // potelets au bord du vide
  const vide: Shape = (x, z) => !b.in(x, z) || M.ground[b.i(x, z)] === nuee, bouche = (x: number, z: number) => Math.min(Math.abs(x - CX), Math.abs(z - CZ)) < 3 && ray(x, z) < 30; b.each((x, z) => !vide(x, z) && !M.solid[b.i(x, z)] && H(x, z) >= 5 && !bouche(x, z) && (x + z) % 3 === 0, (_i, x, z) => { const d = ([[1, 0], [-1, 0], [0, 1], [0, -1]] as const).find(([a, c]) => vide(x + a, z + c)); if (d) b.prop('potelet', x + .5 + d[0] * .36, z + .5 + d[1] * .36, { r: .14 }); });
  // les rouages, au ras des nuages
  for (const [id, x, z, s] of [['rouage_g', 68.5, 71, 0], ['rouage_g', 24, 70.5, 1], ['rouage_g', 23.5, 25, 0], ['rouage_g', 69, 25.5, 1], ['rouage_g', 9, 72, 0], ['rouage_g', 84, 23, 0], ['rouage_g', 62, 90, 1], ['rouage_m', 34, 89.6, 0], ['rouage_m', 86.6, 72, 1], ['rouage_m', 8.6, 22, 1], ['rouage_m', 62, 9, 1], ['rouage_m', 31, 10, 0], ['rouage_m', 54.4, 58, 0], ['rouage_m', 38.6, 58, 1], ['rouage_m', 54.4, 39, 1], ['rouage_m', 38.6, 39, 0], ['rouage_p', 72, 84, 0], ['rouage_p', 19, 84, 1], ['rouage_p', 4.5, 52, 0], ['rouage_p', 70, 40.6, 0], ['rouage_p', 70, 56.4, 1]] as [string, number, number, number][]) b.prop(id, x, z, { y: .55, r: 0, flip: !!s, rot: (x * 7 + z * 3) % 60 });
  // herbes folles entre les dalles : les seuls Nimbes qui vivent ici
  const libre: Shape = (x, z) => M.ground[b.i(x, z)] === G('dalle_ciel') && !M.solid[b.i(x, z)] && !M.ramp[b.i(x, z)];
  b.zone(1, 'ruines', and(or(arc(30, 35, 54, 74), arc(30, 35, 106, 124), arc(24, 34, 158, 172), arc(30, 35, 29, 38), arc(30, 35, -38, -29)), libre), ['herbe', 'herbe2']);
  b.scatter([['herbe2', 4], ['etoile_neige', 2]], .05, and(libre, not(or(moyeu, arc(0, 23, 45, 135)))), { gap: 0, on: ['dalle_ciel'] });
  b.beacon('cadran', 46, 91).warp(44, 97.6, 5, .8, 'clairval', 38.5, 6.4, 's'); b.sign(50, 82, 'LE GRAND CADRAN\nSud : la nuit. Ouest : l’aube.\nNord : le zénith. Est : le couchant.\n(Un trait noir barre trois mots sur quatre.)');
  b.npc({ id: 'et20', look: 'eteigneur', x: 42, z: 73, dir: 'e', trainer: 'et20', sight: 4, move: 'ronde', ronde: [[48, 73]] }).npc({ id: 'et21', look: 'eteigneur', x: 57, z: 71, dir: 'o', trainer: 'et21', sight: 4, move: 'ronde', ronde: [[51, 71]] }).npc({ id: 'et22', look: 'eteigneur', x: 52, z: 64, dir: 's', trainer: 'et22', sight: 4 });
  b.npc({ id: 'et23', look: 'eteigneur', x: 27, z: 52, dir: 'e', trainer: 'et23', sight: 5 }).npc({ id: 'et24', look: 'eteigneur', x: 54, z: 34, dir: 'o', trainer: 'et24', sight: 5 }).npc({ id: 'et25', look: 'eteigneur', x: 64, z: 47, dir: 'o', trainer: 'et25', sight: 4 });
  b.npc({ id: 'nael_gc', look: 'rival', x: 50, z: 19, dir: 'n', talk: 'nael_gc', show: '!gc_rattrape' }).npc({ id: 'plumiau_gc', look: '', x: 50, z: 18.4, dir: 's', creature: 'Plumiau', vol: 2.7, show: '!gc_rattrape' });
  b.chest('gc1', 64, 74, 'elixir_royal', 2).chest('gc2', 20, 66, 'medaille', 2).chest('gc3', 71, 29, 'eclat_sagesse', 3).chest('gc4', 71, 69, 'elixir_royal', 2).chest('gc5', 57, 64, 'brasier', 2).chest('gch1', 27, 76, 'prisme_pur', 1, true).chest('gch2', 79, 54, 'poussiere', 4, true);
  b.trigger(42, 86, 9, 6, 'arrivee_cadran', { cond: '!vu_cadran' }).trigger(40, 50, 13, 4, 'premier_moyeu', { cond: '!vu_moyeu' }).trigger(43, 18, 7, 2, 'nael_gc', { cond: '!gc_nael' });
  return b.spawn(46, 95).done();
};
/**
 * Le Cœur : une seule grande salle, vide et silencieuse. Une nef entre deux fosses de rouages, trois marches, et le balancier arrêté.
 * Tout s'aligne : la porte, l'allée, l'escalier, Noctar, le balancier.
 */
export const coeur = () => {
  const b = new MB('coeur', 'Le Cœur du Cadran', 'ruines', 41, 64, { ground: 'dalle_ciel', side: 'f_cadran', music: 'coeur', sub: 'On n’entend plus rien', indoor: true, dark: .34, seed: 1523, amb: 'grotte' }), M = b.m; M.domaine = 'cadran'; M.heure = 23; M.void = G('f_cadran');
  const nef = R(16, 24, 9, 38), rond: Shape = (x, z) => Math.hypot((x - 20) / 1.1, z - 14) < 11.4 && z > 3, fosse = or(R(5, 29, 11, 28), R(25, 29, 11, 28)), avant = R(13, 22, 15, 5), sol = or(nef, rond, avant);
  b.level(() => true, 8).each(() => true, i => { M.solid[i] = 1; M.ground[i] = M.void!; }).each(fosse, i => { M.height[i] = 0; M.ground[i] = G('email'); }).each(nef, i => { M.height[i] = 3; }).each(avant, i => { M.height[i] = 3; }).each(rond, i => { M.height[i] = 5; }).each(sol, i => { M.solid[i] = 0; M.path[i] = 1; M.ground[i] = G('dalle_ciel'); });
  b.each((x, z) => z > 61 || z > 56 && (x < 16 || x > 24), i => { M.height[i] = i >= 62 * M.w ? 3 : 4; }).level(R(16, 20, 9, 5), 5).level(R(13, 25, 15, 3), 3).each(and(avant, (_x, z) => z < 25), i => { M.height[i] = 5; }); b.stairs(19, 25, 'n', 3);
  b.paint(R(19, 26, 3, 36), 'email').paint(and(rond, (x, z) => { const r = Math.hypot(x - 20, z - 14); return r > 4.6 && r < 6.6 || r > 9.3; }), 'email');
  for (let z = 30; z <= 58; z += 7) for (const s of [-1, 1]) b.prop('colonne_email', 20.5 + s * 3.9, z + .5); for (let z = 28; z < 61; z += 2) for (const s of [-1, 1]) if ((z - 30) % 7) b.prop('potelet', 20.5 + s * 4.3, z + .5, { r: .14 });
  b.prop('balancier', 20.5, 5.6, { r: 0, y: 5.3 }); for (const s of [-1, 1]) b.prop('poids_horloge', 20.5 + s * 4.6, 5.4, { r: 0, y: 5.2 }).prop('colonne_email', 20.5 + s * 7.4, 8.4).prop('colonne_email', 20.5 + s * 10.6, 14.5).prop('colonne_email', 20.5 + s * 7.6, 20.6);
  for (const [n, x, z] of [['aube', 13, 11], ['zenith', 16, 8], ['soir', 24, 8], ['nuit', 27, 11]] as [string, number, number][]) b.prop(`heure_${n}_on`, x + .5, z + .5, { r: .74 });
  for (const [x, z, c] of [[20, 9, 0xffe2a0], [20, 20, 0xc8d4ff], [20, 34, 0xa8b8ff], [20, 48, 0xa8b8ff], [20, 59, 0xfff0c8]] as [number, number, number][]) b.light(x + .5, z + .5, 4, c, 12, 11); for (const [x, z] of [[10, 34], [10, 48], [31, 41], [30, 54]]) b.light(x, z, 2, 0xffb860, 9, 9);
  b.npc({ id: 'noctar', look: 'noctar', x: 20, z: 10, dir: 'n', talk: 'noctar_fin', show: '!fin' }).npc({ id: 'chronimbe_c', look: '', x: 20, z: 10, dir: 's', talk: 'chronimbe', creature: 'Chronimbe', size: 2.2, show: 'fin & !chronimbe_pris' });
  b.warp(18, 61.2, 5, .8, 'cadran', 46.5, 14.4, 's'); b.trigger(17, 14, 7, 2, 'noctar_fin', { cond: '!fin' }).trigger(16, 54, 9, 3, 'arrivee_coeur', { cond: '!vu_gc_coeur' });
  b.spawn(20, 59).done();
  // les fosses et leurs rouages : creusés après coup, sinon elles seraient comblées comme un recoin sans issue
  b.each(fosse, i => { M.height[i] = 0; M.solid[i] = 1; M.ground[i] = G('email'); });
  for (const [id, x, z, s] of [['rouage_g', 10.5, 32.5, 0], ['rouage_g', 10.5, 50, 0], ['rouage_g', 30.5, 41, 1], ['rouage_m', 12, 41.4, 1], ['rouage_m', 29, 32, 0], ['rouage_m', 29, 50.4, 0], ['rouage_p', 7.6, 41, 0], ['rouage_p', 33.6, 51, 1], ['rouage_p', 33.6, 32, 1]] as [string, number, number, number][]) b.prop(id, x, z, { y: .1, r: 0, flip: !!s, rot: (x * 7 + z * 3) % 60 });
  return M;
};
