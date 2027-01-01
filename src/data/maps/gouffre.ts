import { MB, R, E, or, not, and, Shape } from '../../world/builder'; import { noise2 } from '../../core/rng'; import type { Dir } from '../../world/dir'; import { P, souple, sylve, bord, pied, clairiere, combler, barre } from './outils';
/**
 * Le Gouffre, au nord de Clairval, à deux pas du village de départ : cinq anneaux de terre qui descendent en vis autour d'un puits. L'entrée de la grotte se voit d'en haut, tout au fond, au milieu ; il faut cinq Sceaux pour l'atteindre, un étage à la fois.
 *  - la margelle (niveau 11) : le belvédère, le torrent qui saute dans le vide ;
 *  - l'anneau des fougères (9) est ouvert ; son escalier est pris dans les ronces ;
 *  - l'anneau des racines (7) : un éboulis ferme la moitié du tour ;
 *  - l'anneau noyé (5) : le torrent l'a rempli, on n'y passe qu'à la nage ;
 *  - l'anneau luisant (3) : une colonne de sable tourne devant le dernier escalier ;
 *  - le fond (1) : l'étang noir et le Seuil de Minuit.
 * Son mécanisme : le Gouffre respire. Le jour il souffle, et ses bouches portent vers le haut ; la nuit il aspire, et l'on descend. Chaque bouche se débouche d'abord d'en bas : c'est un raccourci qui se gagne.
 */
const CX = 43.5, CZ = 48.5;
export const gouffre = () => {
  const b = new MB('gouffre', 'Le Gouffre', 'foret', 88, 100, { ground: 'herbe', side: 'f_terre', music: 'reve', sub: 'On y jette des cailloux, on attend encore', seed: 1201, amb: 'vent', base: 11 }), m = b.m; m.domaine = 'gouffre';
  const ray = (x: number, z: number) => Math.hypot(x + .5 - CX, (z + .5 - CZ) / 1.03) + (noise2(x * .16, z * .16, 7) - .5) * 2.2, ang = (x: number, z: number) => (Math.atan2(z + .5 - CZ, x + .5 - CX) * 57.3 + 360) % 360;
  const C = [37, 30.5, 24, 17, 10.4], N = [11, 9, 7, 5, 3, 1], an = (k: number): Shape => (x, z) => { const r = ray(x, z); return (k === 0 || r < C[k - 1]) && (k === 5 || r >= C[k]); }, sect = (a: number, c: number): Shape => (x, z) => { const t = ang(x, z); return a < c ? t >= a && t <= c : t >= a || t <= c; }, pt = (d: number, r: number): P => [CX + Math.cos(d / 57.3) * r - .5, CZ + Math.sin(d / 57.3) * r * 1.03 - .5], arc = (a: number, c: number, r: number, on = 1.1): P[] => { const n = Math.max(2, Math.round(Math.abs(c - a) / 11)); return Array.from({ length: n + 1 }, (_, i) => pt(a + (c - a) * i / n, r + (i % 2 ? on : -on) * (i && i < n ? 1 : 0))); };
  for (let k = 1; k < 6; k++) b.level(an(k), N[k]);
  b.paint(an(2), 'foret').paint(an(3), 'galets').paint(an(4), 'grotte').paint(an(5), 'ruine').side(or(an(1), an(2)), 'f_terre').side(an(3), 'f_roche').side(or(an(4), an(5)), 'f_basalte');
  const va = (p: P[], w = 2, g = 'terre') => b.path(souple(p), w, g);
  // le torrent : il saute d'anneau en anneau, droit au nord, et remplit le quatrième
  const cours = (z0: number, z1: number, l: number): [number, number, number][] => [[43.6, z0, l], [44.4, (z0 + z1) / 2, l + .3], [43.6, z1, l]];
  const lac3 = and(an(3), or(sect(22, 128), sect(202, 322))), etang = and(an(5), (x, z) => ray(x, z) > 5.4 && z < 47), ile = E(50, 68.6, 3.2, 1.7, .05), eau3 = and(lac3, not(ile));
  b.river(cours(-2, 12, 3)).river(cours(11, 19, 3)).river(cours(18, 26, 3.2)); b.lake(eau3, 'galets', 'galets').river(cours(31, 39, 3)).lake(etang, 'galets');
  // chemins : la margelle, puis chaque anneau dans son sens
  va([[43, 99], [42, 94], [43.4, 89.6]], 4); va(arc(118, 62, 40.4, .4), 3); va(arc(62, -58, 40.4, .7), 3); va(arc(-58, -132, 40.6, .5)); va(arc(-132, -196, 40, .4));
  va([...arc(-62, -82, 33.6), ...arc(-98, -178, 33.6)]); va(arc(-62, 22, 33.6, 1.2)); va(arc(-178, -238, 33.4, .8));
  va(arc(180, 40, 27.4)); va(arc(40, -22, 27.4)); va(arc(180, 246, 27.2, .9)); va(arc(320, 386, 20.6, .7), 2, 'galets'); va(arc(204, 126, 20.6, .8), 2, 'galets');
  va(arc(166, 4, 13.6, .5), 2, 'pierre'); va(arc(166, 238, 13.6, .4), 2, 'pierre'); va(arc(4, -58, 13.6, .4), 2, 'pierre'); va([[53, 48], [49, 52.4], [44, 53.4], [43.4, 50]], 2, 'pierre');
  b.pont(40, 4, 'eo').bridge(40, 14, 8, 2);
  /** escalier entre deux anneaux ; l'obstacle, s'il y en a un, tient toute la marche du haut */
  const marche = (x: number, z: number, d: Dir, w: number, id?: string, o?: 'ronces' | 'rocher_fele' | 'tempete') => { b.stairs(x, z, d, w); const [dx, dz] = { n: [0, -1], s: [0, 1], e: [1, 0], o: [-1, 0] }[d], L: [number, number][] = []; b.each(R(x - 6, z - 6, 13, 13), (i, X, Z) => { const j = b.i(X + dx, Z + dz); if (m.ramp[i] && !m.ramp[j] && (dx ? Z >= z && Z < z + w : X >= x && X < x + w)) L.push([X + dx, Z + dz]); }); if (id && o) b.block(id, o, L); return L; };
  marche(61, 15, 'n', 3); marche(13, 47, 'o', 3, 'gx_ronces', 'ronces'); marche(65, 38, 'e', 2); marche(27, 51, 'o', 2); marche(53, 47, 'e', 2);
  // les anneaux coupés : un éboulis, une tornade, un feu et une brume
  const rayon = (k: number, a: number, l: number): Shape => and(an(k), sect(a - l, a + l));
  const ferme = (k: number, a: number, l: number, id: string, kind: 'rocher_fele' | 'tempete' | 'feu' | 'brume', L: [string, number][]) => { const f = rayon(k, a, l), v = Math.abs(Math.cos(a / 57.3)) > .71 /* le chemin descend au lieu de traverser : on barre une ligne, pas une colonne */, ch: [number, number][] = [], col = new Set<number>(); b.each(f, (i, x, z) => { if (m.path[i] === 1) { ch.push([x, z]); col.add(v ? z : x); } }); const mid = [...col].sort((p, q) => p - q)[col.size >> 1]; barre(b, f, ch, L, N[k]); const seuil = rayon(k, a, l + 12), passe: [number, number][] = []; b.each(seuil, (i, x, z) => { if ((v ? z : x) === mid && m.path[i] === 1) passe.push([x, z]); }); barre(b, (x, z) => seuil(x, z) && (v ? z : x) === mid, passe, L, N[k]); b.block(id, kind, passe); };
  ferme(2, 100, 6, 'gx_roc', 'rocher_fele', [['rocher', 3], ['rocher2', 2]]); ferme(4, 84, 9, 'gx_sable', 'tempete', [['stalagmite', 3], ['rocher2', 2]]); ferme(4, 212, 9, 'gx_brume', 'brume', [['stalagmite', 1]]); b.mass(and(an(4), sect(256, 264)), [['stalagmite', 3], ['rocher2', 2]], .9); ferme(1, 150, 4, 'gx_feu', 'feu', [['chene2', 2], ['rocher', 3]]);
  // les bouches : on débouche d'en bas, on remonte le jour, on redescend la nuit
  const bouche = (id: string, x: number, z: number, vers: P, si?: string) => { b.each(E(x + .5, z + .5, 1.7, 1.4), i => { if (!m.water[i] && !m.ramp[i]) m.path[i] ||= 2; }); return b.enigme('geyser', id, x, z, { aspect: 'souffle', vers, si }); };
  bouche('gx_u2', 63, 67, [71, 77], '!h:nuit & e_gx_l2'); bouche('gx_d2', 73, 78, [61, 68], 'h:nuit & e_gx_l2'); b.enigme('levier', 'gx_l2', 58, 72, { txt: 'Une dalle de pierre couvre un trou. Elle glisse, et le Gouffre se remet à respirer : le jour il souffle, la nuit il aspire.' });
  bouche('gx_u4', 33, 57, [5, 60], '!h:nuit & e_gx_l4'); bouche('gx_d4', 4, 57, [35, 59], 'h:nuit & e_gx_l4'); b.enigme('levier', 'gx_l4', 38, 61, { txt: 'La dalle est froide et couverte de lumière bleue. Dessous, une longue inspiration.' });
  bouche('gx_u5', 38, 53, [10, 33], '!h:nuit'); bouche('gx_i1', 52, 75, [50, 69], 'h:nuit & e_gx_l2'); bouche('gx_i2', 48, 68, [51, 74]);
  b.beacon('gouffre', 35, 91).enigme('cadran', 'gx_cad', 51, 92, { txt: 'Un cadran de pierre, gravé d’une spirale. Le Gouffre respire à l’heure que l’on choisit ici.' }).enigme('cadran', 'gx_cad2', 47, 57, { txt: 'Le même cadran qu’en haut, usé par bien plus de mains.' });
  clairiere(b, or(E(22, 75, 3, 2),E(76, 41, 3, 3), E(49, 90, 6, 4), E(36, 90, 6, 4), E(71, 77, 5, 4), E(6, 59, 4, 5), E(9, 33, 4, 4), E(65, 46, 3, 3), E(27, 47, 3, 4), an(5), E(74, 58, 3, 4), ile, E(58, 71, 2, 2), E(52, 75, 2.4, 1.6)));
  // herbes hautes, une faune par étage
  const large = (k: number, a: number, c: number, r = 3): Shape => and(an(k), sect(a, c), (x, z) => Math.abs(ray(x, z) - (C[k - 1] + C[k]) / 2) < r);
  b.zone(1, 'gouffre1', or(large(1, 318, 344), large(1, 232, 252), large(1, 186, 206), large(1, 160, 174)), ['fougere', 'herbe', 'fougere']).zone(2, 'gouffre2', or(large(2, 122, 150), large(2, 204, 236), large(2, 62, 84), large(2, 4, 30)), ['fougere', 'herbe2']);
  b.zone(3, 'gouffre3', eau3).zone(4, 'gouffre4', or(large(4, 108, 156), large(4, 20, 60), large(4, 176, 198)), 'petits_champi', .3).zone(5, 'gouffre5', and(an(5), not(etang), (x, z) => z > 47 && ray(x, z) > 6));
  b.scatter([['rocher2', 3], ['roseaux', 3], ['rocher', 1]], .1, and(an(3), not(eau3)), { gap: 1 });
  b.border([['pin', 3], ['chene2', 3], ['chene', 3]], 2); const reste = (k: number, s: Shape = () => false) => or(not(an(k)), s);
  sylve(b, reste(0, or(E(49, 90, 6, 4), E(36, 90, 6, 4), E(71, 77, 5, 4), E(6, 59, 4, 5), E(9, 33, 4, 4))), [['pin', 3], ['chene2', 3], ['chene', 3]], [['fougere', 5], ['buisson', 3], ['buisson_baies', 1]]);
  // face à l'arrivée, rien de haut : le regard tombe jusqu'au fond
  const vue = or(sect(-20 + 360, 24), sect(58, 122)), courts: [string, number][] = [['buisson', 3], ['fougere', 4], ['buisson_baies', 1], ['rocher2', 1]]; for (const k of [1, 2]) sylve(b, or(not(and(an(k), vue)), E(76, 41, 5, 4), E(74, 58, 3, 4)), courts, courts);
  sylve(b, reste(1, E(74, 58, 3, 4)), [['chene2', 3], ['bouleau', 2], ['saule', 2]], [['fougere', 6], ['buisson', 2], ['petits_champi', 1]]); sylve(b, reste(2, or(E(58, 71, 2, 2), E(52, 75, 2.4, 1.6))), [['chene2', 3], ['mort', 3], ['champignon', 2]], [['fougere', 5], ['champignon', 1], ['souche', 1]]); sylve(b, reste(3, or(E(65, 46, 3, 3), E(27, 47, 3, 4))), [['mort', 3], ['rocher', 3], ['saule', 1]], [['rocher2', 4], ['roseaux', 5], ['fougere', 2]]); sylve(b, reste(4), [['champi_bleu', 4], ['stalagmite', 5]], [['petits_champi', 3], ['rocher2', 3], ['champi_bleu', 1]]);
  // au milieu, tout en bas : l'entrée
  b.antre(43, 50, 'seuil', 20.5, 48.4); b.props('obelisque', [[39, 52], [47, 52]], { s: .8 }).props('borne', [[36, 47], [50, 49], [40, 57], [49, 56]]);
  b.ecueils([[24, 62], [31, 67], [63, 60], [58, 32], [28, 33], [36, 29]]).scatter([['nenuphar', 1]], .06, eau3, { water: true }).scatter([['rocher2', 3], ['fougere', 3]], .3, and(pied(b), or(an(1), an(2))), { edge: true }).scatter([['rocher2', 1]], .2, and(pied(b), or(an(3), an(4))), { edge: true }).scatter([['fougere', 4], ['fleurs_b', 2], ['petits_champi', 2]], .14, or(an(0), an(1)), { on: ['herbe'] }).scatter([['fougere', 4], ['petits_champi', 3]], .14, an(2), { on: ['foret'] }).scatter([['roseaux', 1]], .2, and(bord(eau3), an(3)));
  b.props('lampion', [[47, 95], [69, 14]]).props('souche_lampe', [[24, 13], [14, 62], [75, 34]]).props('champi_bleu', [[20, 55], [67, 52], [22, 46]]).props('menhir', [[31, 87], [72, 74]], { s: .8 }).deco([['banc', 53, 89], ['banc', 77, 42], ['cairn', 15, 27], ['cairn', 70, 24]]);
  b.sign(46, 95, 'LE GOUFFRE\nSud : Clairval. Tout droit : rien, pendant longtemps.').sign(75, 78, 'BOUCHE D’AIR\nLe jour, le Gouffre souffle. La nuit, il aspire.\nSi elle se tait, c’est que quelqu’un l’a bouchée. D’en bas.').sign(49, 54, 'Quelqu’un a gravé un croissant de lune, et rien d’autre.');
  b.warp(40.5, 99.2, 6, .8, 'clairval', 8.9, 2.6, 's');
  b.npc({ id: 'vertigine', look: 'montagnard:3', x: 47, z: 88, dir: 'n', talk: 'vertigine' }).npc({ id: 'caillou', look: 'enfant_b:3', x: 40, z: 87, dir: 'n', talk: 'caillou' }).npc({ id: 'racinier', look: 'mineur_h:2', x: 21, z: 59, dir: 'n', talk: 'racinier' });
  b.npc({ id: 'gx1', look: 'bucheronne', x: 37, z: 12, dir: 's', trainer: 'gx1', sight: 5 }).npc({ id: 'gx2', look: 'fauconniere:4', x: 13, z: 33, dir: 'e', trainer: 'gx2', sight: 4 }).npc({ id: 'gx3', look: 'mineur:2', x: 48, z: 75, dir: 'n', trainer: 'gx3', sight: 5 }).npc({ id: 'gx4', look: 'pecheur:3', x: 24, z: 57, dir: 'n', trainer: 'gx4', sight: 3 }).npc({ id: 'gx5', look: 'sorciere:2', x: 36, z: 60, dir: 'o', trainer: 'gx5', sight: 4 });
  b.chest('gouf1', 6, 63, 'plume_hate', 1).chest('gouf2', 75, 60, 'argent', 3).chest('gouf3', 21, 75, 'eclat_sagesse', 2).chest('gouf4', 31, 23, 'braisette', 2).chest('gouf5', 51, 68, 'veilleuse_poche', 1).chest('gouf6', 38, 36, 'astrale', 1).chest('gouf7', 53, 37, 'or', 3).chest('gouf8', 65, 45, 'infusion', 3).chest('goufh1', 9, 30, 'plume_or', 1, true).chest('goufh2', 68, 56, 'poussiere', 2, true).chest('goufh3', 49, 45, 'perle', 2, true);
  for (const [x, z, y] of [[43, 43, 2], [36, 50, 2], [51, 50, 2], [27, 42, 4], [60, 50, 4], [44, 63, 4]]) b.light(x, z, y, 0x5a9aff, 8, 7);
  b.trigger(40, 88, 7, 5, 'vue_gouffre', { cond: '!vu_gouffre' }); m.profond = { haut: 9, bas: 1, noir: .82 };
  combler(b, 43, 96, [['fougere', 3], ['rocher2', 2]]);
  return b.spawn(43, 96).done();
};
/** Le Seuil de Minuit : une seule nef, un lac noir de chaque côté, et au bout une porte plus haute que tout. */
export const seuil = () => {
  const b = new MB('seuil', 'Le Seuil de Minuit', 'grotte', 43, 54, { ground: 'ruine', side: 'f_basalte', music: 'ruines', sub: 'Quelque chose respire derrière la porte', indoor: true, dark: .5, seed: 1213, amb: 'grotte' }), m = b.m; m.domaine = 'gouffre'; b.void();
  /* tout se règle sur l'axe de la porte, x = 21,5 */ const nef = R(17, 14, 9, 36), salle = E(21, 13, 13, 8.6, .02), lac = and(or(E(9.6, 32, 6.4, 13, .1), E(32.4, 32, 6.4, 13, .1)), not(or(R(16, 0, 11, 54), R(38, 0, 5, 54), R(9, 19, 1, 1)))), sol = or(nef, salle, lac, R(6, 28, 12, 4), R(25, 28, 12, 4)); let mur = 0;
  b.each((x, z) => !sol(x, z) || x < 2 || z < 4 || x > 40 || z > 50, (i, x, z) => { const d = [1, 2, 3].some(j => z - j >= 0 && sol(x, z - j)); m.solid[i] = 1; m.height[i] = d ? 2 : 6; m.ground[i] = m.void!; mur++; }); b.lake(and(lac, not(or(R(6, 28, 12, 4), R(25, 28, 12, 4)))), 'ruine');
  b.level(and(salle, (x, z) => z < 13), 2); b.each(R(20, 47, 3, 4), i => { m.solid[i] = 0; m.height[i] = 1; m.path[i] = 1; }); const allee: Shape = R(20, 6, 3, 44); b.stairs(20, 13, 'n', 3).paint(allee, 'dalles').each(allee, i => { if (!m.ramp[i]) m.path[i] = 1; });
  for (const z of [18, 23, 28, 33, 38, 43]) b.props('colonne', [[17, z], [25, z]], { s: 1.25 }); for (const [x, z] of [[13, 9], [29, 9], [11, 13], [31, 13]] as P[]) b.prop('statue', x + .5, z + .5, { s: 1.15 });
  b.prop('porte_minuit', 21.5, 5.3, { r: 0, rot: 0, show: '!h:nuit' }).prop('porte_minuit_on', 21.5, 5.3, { r: 0, rot: 0, show: 'h:nuit' }); b.each(R(17, 4, 9, 2), i => { m.solid[i] = 1; });
  b.props('borne', [[18, 47], [24, 47], [18, 36], [24, 36], [18, 25], [24, 25], [17, 10], [25, 10]]).prop('gisement2', 8.5, 29.5, { s: .8 }).prop('gisement2', 34.5, 29.5, { s: .8, flip: true }).props('stalagmite', [[7, 31], [35, 31]]);
  for (const z of [22, 32, 42]) for (const x of [9.5, 33.5]) b.light(x, z, 1.4, 0x4a78e8, 7, 8); b.light(21.5, 8, 4, 0x6a9cff, 11, 10);
  b.warp(20, 50.2, 3, .8, 'gouffre', 43.5, 51.6, 's').trigger(19, 6, 5, 1, 'porte_minuit').warp(19, 6, 5, .7, 'jours', 56.5, 115.6, 'n', { cond: 'porte_ouverte & h:nuit' }).sign(16, 12, 'Quatre statues, quatre visages : une feuille, un soleil, une plume, une corne. La dernière est la seule que la poussière n’a pas touchée.');
  b.chest('seu1', 7, 30, 'grelot_clair', 1).chest('seu2', 35, 30, 'elixir_royal', 1); void mur; b.each(R(16, 53, 11, 1), i => { m.height[i] = 2; }); /* le seuil descend jusqu'au jour, sans marche noire */
  return b.spawn(20, 48).done();
};
