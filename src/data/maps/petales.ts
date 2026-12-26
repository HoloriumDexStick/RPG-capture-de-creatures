import { MB, R, E, or, not, and, ruban, Shape } from '../../world/builder';
/**
 * Route des Pétales, entre les Vergers et Sylvombre : une grosse colline à trois étages, qu'un torrent descend en cascades. Rien n'y va droit.
 *  - les lacets : ils montent la colline d'un bord à l'autre, passent deux ponts, la source du sommet, puis redescendent par l'est ;
 *  - le bois du nord : il contourne la colline par le bas, en serpentant dans les hautes herbes ;
 *  - les planches du lac, au sud, en zigzag jusqu'à l'île ;
 *  - le Passage des Racines, sous la colline, d'une gueule à l'autre.
 * Les talus se dévalent d'étage en étage. À rouvrir plus tard : l'escalier de l'ouest (rocher fêlé), le clos aux ronces, l'îlot du lac.
 */
type P = [number, number];
/** un sentier souple : les points donnés sont arrondis, jamais reliés par des traits droits */
const souple = (p: P[]): P[] => { const g = (i: number) => p[Math.max(0, Math.min(p.length - 1, i))], o: P[] = []; for (let i = 0; i < p.length - 1; i++) for (let t = 0; t < 8; t++) { const w = t / 8, [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)], f = (j: 0 | 1) => .5 * (2 * b[j] + (c[j] - a[j]) * w + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * w * w + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * w * w * w); o.push([f(0), f(1)]); } return [...o, p[p.length - 1]]; };
/** étage de colline : large et trapu, aux bords ondulés */
const etage = (cx: number, cz: number, rx: number, rz: number): Shape => (x, z) => { const u = Math.abs(x + .5 - cx + Math.sin(z * .33 + cx) * .9) / rx, v = Math.abs(z + .5 - cz + Math.sin(x * .27 + rz) * .8 + Math.sin(x * .61) * .4) / rz; return u ** 5 + v ** 5 < 1; };
export const petales = () => {
  const b = new MB('petales', 'Route des Pétales', 'plaine', 92, 84, { ground: 'herbe', side: 'f_terre', music: 'plaine', sub: 'La colline aux mille détours', seed: 163, amb: 'oiseaux' });
  const e2 = etage(46, 37, 31, 21), e3 = etage(47, 34.5, 21.5, 12), e4 = etage(48, 29.5, 11.5, 5), clos = E(12, 73, 7, 5.4, .12);
  b.level(clos, 2).level(or(e2, R(29, 54, 9, 5), R(60, 54, 9, 5)), 3).level(e3, 5).level(e4, 7);
  // sous chaque raccourci, un gradin : on dévale la colline en deux bonds
  const haut = (x: number, z: number) => b.m.height[b.i(x, z)], gradins = [[35, 42], [54, 30], [40, 53], [70, 53]].map(([x, z]) => { while (haut(x, z + 1) === haut(x, z)) z++; const bas = haut(x, z + 1); b.each(E(x + 1, z + 3, 4.1, 2.7, .1), (i, _, c) => { if (c > z && b.m.height[i] === bas) b.m.height[i] = bas + 1; }); return [x, z]; });
  const source = E(48, 29, 3.2, 1.9, .1), lac = E(50, 71, 17, 7.4, .12), ile = E(50, 72, 3.8, 2.8, .08), ilot = E(63.6, 75.4, 2.2, 1.7, .06);
  const torrent: [number, number, number][] = [[48, 30, 2.4], [48, 36, 2.6], [49.5, 41, 2.8], [48, 46.5, 2.8], [46.5, 52.5, 3], [47.6, 59, 3], [48, 66, 4]], aval: [number, number, number][] = [[53, 76, 4], [55, 80, 3.6], [54, 84, 4]];
  const eau = and(or(source, lac, ruban(torrent), ruban(aval)), not(ile), not(ilot));
  b.lake(and(lac, not(ile), not(ilot)), 'galets', 'sable').lake(source, 'galets').river(torrent).river(aval); b.each(or(ile, ilot), i => { b.m.water[i] = 0; b.m.height[i] = 1; b.m.solid[i] = 0; }); b.paint(or(ile, ilot), 'herbe');
  // les lacets : ouest, plein est, retour à l'ouest, sommet, puis la descente
  const va = (p: P[], w = 2) => b.path(souple(p), w);
  va([[0, 24], [6, 24], [11, 29], [7, 35], [11, 42], [7, 49], [12, 56], [20, 61.5], [26, 61], [26, 57]], 3);
  va([[26, 55], [30, 50], [36, 53.5], [43, 52.5], [51, 52.5], [57, 55], [65, 54.5], [70, 51], [66, 48.5], [62, 47.5]], 3);
  va([[62, 44], [64, 41], [59, 37.5], [53, 40.5], [46, 40.5], [40, 43], [33, 42.5], [31, 38], [36, 36], [40, 35.5]]);
  va([[40, 33], [41, 29], [45, 26], [51, 26], [55, 28], [58, 30]]); va([[61, 30], [65, 27], [65, 31], [67, 32]]);
  va([[71, 32], [73, 37], [71, 42], [74, 46]]); va([[79, 46], [84, 50], [81, 56], [86, 62], [82, 67], [86, 71], [91, 71]], 3);
  // le bois du nord, les planches du lac, les deux gueules, la terrasse de l'ouest et le dos de la colline
  va([[8, 26], [11, 19], [15, 13], [22, 11], [29, 6.5], [38, 7], [46, 12], [54, 6.5], [62, 7], [69, 12], [77, 8.5], [84, 14], [80, 22], [85, 30], [81, 38], [83, 45]]);
  va([[20, 62], [22, 67], [27, 72], [32, 73]]); va([[69, 69], [73, 73], [78, 68], [82, 67]]);
  va([[26, 61.5], [30, 62.5], [33, 61]]); va([[64, 61], [69, 63], [75, 61], [82, 60]]);
  va([[16, 36], [20, 41], [19, 47], [25, 53]]); va([[17, 36], [21, 29], [20, 23], [28, 19.5], [38, 20.5], [48, 18.5], [58, 20], [68, 19], [73, 25], [72, 32]]);
  b.pont(46, 39, 'eo').pont(43, 51, 'eo');
  b.bridge(31, 72, 8, 2).bridge(37, 67, 2, 7).bridge(37, 67, 8, 2).bridge(43, 67, 2, 7).bridge(43, 72, 4, 2).bridge(53, 72, 8, 2).bridge(59, 68, 2, 6).bridge(59, 68, 10, 2);
  b.stairs(26, 57, 'n', 2).stairs(62, 46, 'n', 2).stairs(40, 34, 'n', 2).stairs(60, 30, 'o', 2).stairs(69, 32, 'o', 2).stairs(77, 46, 'o', 2).stairs(14, 36, 'e', 2).stairs(19, 73, 'o', 2);
  for (const [x, z] of gradins) b.saut(x, z, 2).saut(x, z + 5, 2);
  b.antre(33, 59, 'terrier', 9.5, 24.2).antre(64, 59, 'terrier', 36.5, 24.2);
  b.block('pe_n', 'rocher_fele', [[13, 36], [13, 37]]).block('pe_s', 'ronces', [[20, 73], [20, 74]]);
  b.zone(1, 'petales', and(or(E(10, 36, 5, 5, .3), E(9, 52, 5, 4, .3), E(82, 53, 5, 5, .3), E(84, 65, 5, 4, .3), E(30, 55, 5, 2.6, .2), E(63, 52, 5, 2.4, .2), E(74, 65, 4, 3, .3)), not(eau)), ['herbe', 'herbe2']);
  b.zone(2, 'plateau', and(or(E(38, 39.5, 5, 2.6, .3), E(58, 41, 4, 2.8, .3), E(44, 19.5, 9, 1.8, .3), E(20, 33, 3, 6, .3), E(73, 38, 3, 5, .3), E(66, 20, 6, 2, .3), E(54, 30, 3, 2.4, .3)), not(eau)), ['herbe', 'herbe2']);
  b.zone(3, 'mare', and(eau, R(0, 60, 92, 24))).zone(4, 'petales', and(or(E(17, 11, 5, 4, .3), E(33, 7, 6, 3, .3), E(51, 9, 5, 3.4, .3), E(70, 9, 6, 3.4, .3), E(82, 24, 4, 5, .3), E(25, 70, 4, 2.6, .3)), not(eau)), ['herbe', 'fleurs_r']);
  b.border([['chene', 4], ['cerisier', 3], ['bouleau', 2]], 3);
  // le bois remplit le bas de la colline et serre le sentier, sans jamais le cacher au sud
  const secret = or(E(32, 80, 4, 2, .1), R(28, 74, 2, 6), E(88, 40, 2.6, 2.4, .1)), loin: Shape = (x, z) => { for (let j = -4; j <= 2; j++) for (let i = -2; i <= 2; i++) if (b.in(x + i, z + j) && (b.m.path[b.i(x + i, z + j)] || b.m.height[b.i(x + i, z + j)] !== 1 || b.m.ramp[b.i(x + i, z + j)])) return false; return true; };
  const bois = new Set<number>(); b.each((x, z) => loin(x, z) && !eau(x, z) && !b.m.zone[b.i(x, z)] && !secret(x, z) && !R(24, 59, 46, 5)(x, z) && !R(44, 67, 13, 9)(x, z), i => { bois.add(i); });
  b.each(secret, i => { b.m.solid[i] = 0; b.m.path[i] ||= 2; }); b.mass((x, z) => bois.has(b.i(x, z)), [['chene', 3], ['cerisier', 4], ['bouleau', 2], ['chene2', 2]]);
  // cerisiers plantés dans les creux des lacets
  for (const [x, z] of [[28, 47], [22, 52], [34, 50], [41, 56], [56, 50], [61, 57], [72, 55], [28, 40], [36, 40], [56, 43], [66, 37], [29, 31], [32, 27], [62, 26], [43, 28], [56, 26.6], [75, 41], [19, 28], [24, 23], [35, 18], [53, 18], [62, 18.4], [75, 30], [20, 57.5], [5, 28], [13, 34], [87, 57], [79, 52], [80, 63]] as P[]) if (b.free(Math.floor(x), Math.floor(z), 0) && !eau(Math.floor(x), Math.floor(z))) b.prop('cerisier', x + .5, z + .5, { s: .92 + (x % 4) * .05 });
  b.props('lampion', [[5, 22], [24, 60], [60, 48.6], [83, 69]]).props('souche_lampe', [[13, 15], [58, 9], [82, 34], [69, 29]]).props('borne', [[23, 63], [38, 36], [78, 44]]).props('torche', [[45, 38], [42, 50]]).props('flotteurs', [[30, 70], [68, 67]]);
  b.prop('barque', 71, 66).prop('saule', 30, 67).prop('saule', 47.6, 70.6).prop('ancien', 11, 71.4, { s: .8 });
  b.deco([['tente', 72, 23], ['brasero', 74, 27], ['buches', 69, 23], ['charrette', 15, 58], ['banc', 44, 23.2], ['banc', 55, 50], ['nichoir', 14, 46], ['nichoir', 35, 9], ['nichoir', 86, 47], ['carillon', 55.4, 22.2], ['cairn', 37, 31], ['cairn', 24, 26], ['cairn', 66, 24], ['ruche', 29, 58.6], ['oriflamme', 38, 33], ['epouvantail', 4, 44]]);
  b.props('menhir', [[43, 32], [53, 32], [57, 26]], { s: .9 }).prop('champi_bleu', 30.4, 80.6).prop('champi_bleu', 34.4, 80.4).prop('champi_bleu', 89, 40.6);
  // les trois fleurs de lune de l'herboriste
  for (const [x, z] of [[48.2, 25.4], [51.8, 71]]) b.prop('fleurs_r', x, z, { s: 1.7 }).light(x, z + .2, b.m.height[b.i(Math.floor(x), Math.floor(z))], 0xff9ad0, 5, 3.4);
  const bord = (s: Shape) => (x: number, z: number) => !s(x, z) && [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1]].some(([i, j]) => s(x + i, z + j));
  b.scatter([['roseaux', 1]], .36, and(bord(eau), R(0, 60, 92, 24)), { on: ['herbe', 'sable'] }).scatter([['rocher2', 4], ['rocher', 1]], .13, bord(eau), { edge: true, gap: 1 }).scatter([['nenuphar', 1]], .13, and(lac, eau), { water: true });
  const pied = (x: number, z: number) => z > 0 && b.m.height[b.i(x, z - 1)] > b.m.height[b.i(x, z)]; b.scatter([['rocher2', 3], ['buisson', 3], ['fougere', 4]], .34, pied, { edge: true });
  b.scatter([['fleurs_r', 6], ['fleurs', 3], ['fleurs_b', 2], ['herbe2', 3]], .17, undefined, { on: ['herbe'] }).scatter([['cerisier', 3], ['chene', 1], ['bouleau', 2]], .03, e2, { gap: 1, sep: 3 }).scatter([['buisson', 3], ['buisson_baies', 3], ['souche', 1]], .022, undefined, { gap: 1, on: ['herbe'] });
  b.sign(5, 26, 'ROUTE DES PÉTALES\nOuest : Vergers de Rosépine. Est : Sylvombre.\nPar où l’on veut, mais jamais tout droit.').sign(14, 18, 'Nord : le bois. Plus long, à l’ombre, herbes hautes.').sign(23, 59, 'Escalier : les lacets et la source.\nSud : les planches du lac. À droite : le Passage des Racines.').sign(60, 50, 'Encore un étage ! La source est tout en haut.').sign(88, 69, 'Est : Sylvombre. Ouest : la colline, le lac, le bois.');
  b.warp(0, 22, .8, 5, 'verger', 75.6, 29.5, 'o').warp(91.2, 69, .8, 5, 'foret', 2.4, 42.5, 'e');
  b.npc({ id: 'herboriste', look: 'villageoise:2', x: 9, z: 22, talk: 'herboriste' }).npc({ id: 'pecheur_pe', look: 'pecheur', x: 28, z: 70, dir: 'e', talk: 'pecheur_petales' }).npc({ id: 'promeneur_pe', look: 'nomade', x: 80, z: 65, talk: 'promeneur_petales' });
  b.npc({ id: 'rp1', look: 'fermier:3', x: 39, z: 51, dir: 's', trainer: 'rp1', sight: 3 }).npc({ id: 'rp2', look: 'enfant_b:4', x: 79, z: 24, dir: 'e', trainer: 'rp2', sight: 4 }).npc({ id: 'rp3', look: 'enfant_a:2', x: 38, z: 44, dir: 'n', trainer: 'rp3', sight: 3 }).npc({ id: 'rp4', look: 'pecheur:3', x: 49, z: 70, dir: 's', trainer: 'rp4', sight: 3 }).npc({ id: 'rp5', look: 'villageoise:3', x: 81, z: 59, dir: 'e', trainer: 'rp5', sight: 4 });
  b.chest('pet1', 48, 21, 'verre', 4).chest('pet2', 73, 50, 'infusion', 2).chest('pet3', 45, 31, 'eclat_sagesse', 1).chest('pet4', 27, 29, 'plume_or', 1).chest('pet5', 9, 74, 'gourde', 1).chest('pet6', 63, 75, 'perle', 1).chest('pet7', 32, 80, 'argent', 3).chest('pet8', 88, 40, 'eveil', 1).chest('peth1', 29, 44, 'baie', 3, true).chest('peth2', 75, 14, 'miel', 1, true).chest('peth3', 58, 61, 'poussiere', 1, true);
  b.trigger(46, 24, 4, 3, 'fleur_crete', { cond: 'q:petales==1 & !fl_crete' }).trigger(50, 71, 3, 3, 'fleur_ile', { cond: 'q:petales==1 & !fl_ile' });
  return b.spawn(3, 24).done();
};
/** Passage des Racines : les galeries courent sous le plateau, d'une gueule à l'autre ; au fond, la salle où les racines du verger se rejoignent. */
export const terrier = () => {
  const b = new MB('terrier', 'Passage des Racines', 'grotte', 46, 27, { ground: 'grotte', side: 'f_grotte', music: 'grotte', sub: 'Au-dessus, quelqu’un marche', seed: 227, base: 4, dark: .56, indoor: true, amb: 'grotte' });
  const mare = E(22, 18.6, 3.6, 1.8, .2), haut = or(E(24, 7, 9, 3.6, .18), R(23, 8, 4, 4)), sol = or(R(7, 18, 5, 9), R(34, 18, 5, 9), E(9.5, 16, 6, 4.6, .2), E(36.5, 15, 6, 5, .2), E(23, 15.6, 9, 4.6, .2), R(12, 14, 22, 3), haut, R(31, 6, 7, 5), E(38, 8, 4.4, 3.4, .2), E(7, 7, 4, 3, .2), R(6, 8, 3, 6));
  b.each((x, z) => !sol(x, z), i => { b.m.solid[i] = 1; }).level(sol, 1); b.level(haut, 2); b.each(not(sol), i => { b.m.height[i] = 4; b.m.ground[i] = b.void(); });
  b.lake(and(mare, sol), 'galets', 'pierre').path([[9, 26], [9, 16], [16, 14.6], [30, 14.6], [36, 16], [36, 26]], 2, 'pierre').path([[7, 14], [7, 8]], 2, 'pierre').path([[24, 14], [24, 7], [30, 7]], 2, 'pierre').path([[37, 14], [37, 8]], 2, 'pierre'); b.stairs(24, 11, 'n', 2);
  for (const [x, z, s] of [[13, 19, .9], [5, 15, 1], [31, 18.4, 1.1], [41, 13, 1], [17, 6, 1.1], [28, 19, .8]] as [number, number, number][]) b.prop('cristaux', x + .5, z + .5, { s });
  b.props('torche', [[6, 21], [39, 21]]).prop('fleurs_r', 20.5, 5.6, { s: 1.7 }).light(20.5, 5.8, 1, 0xff9ad0, 6, 4);
  b.zone(1, 'racines', and(sol, not(or(mare, R(6, 21, 7, 6), R(33, 21, 7, 6))))).scatter([['stalagmite', 3], ['rocher2', 3], ['souche', 2]], .07, sol, { gap: 1, sep: 1 }).scatter([['petits_champi', 5], ['champi_bleu', 2], ['fougere', 2]], .1, sol, { gap: 1 });
  b.npc({ id: 'rp6', look: 'mineur_h', x: 27, z: 13, dir: 's', trainer: 'rp6', sight: 3 }).chest('ter1', 7, 6, 'verre', 3).chest('ter2', 39, 7, 'argent', 2).chest('ter3', 29, 6, 'poussiere', 1);
  b.trigger(19, 5, 3, 3, 'fleur_racines', { cond: 'q:petales==1 & !fl_racines' });
  b.warp(7, 26.2, 5, .8, 'petales', 33.5, 60.2, 's').warp(34, 26.2, 5, .8, 'petales', 64.5, 60.2, 's');
  return b.spawn(9, 24).done();
};
