import { G } from '../../core/assets'; import { MB, R, E, or, not, and, ruban, Shape } from '../../world/builder'; import { P, souple, bord, combler, barre, clairiere, sylve } from './outils';
/**
 * Fangeline : un bourg sur pilotis qui tourne autour d'un étang noyé de brume. Au milieu dort une grande lanterne.
 *  - on ne tient dans la brume qu'une flamme à la main, ou près d'un fanal allumé. La flamme se prend à un fanal, et se perd dans l'eau et la vase ;
 *  - trois fanaux se suivent au nord ; de la butte, une passerelle se baisse depuis l'autre rive, que l'on rejoint par la vase, à la seule lueur du fanal ;
 *  - au sud, la sente fait des détours : le chemin court passe par la vase. Le quai de l'est se rejoint par là, et sa passerelle rend le retour court.
 */
export const marais = () => {
  const b = new MB('marais', 'Fangeline', 'marais', 88, 72, { ground: 'boue', side: 'f_terre', music: 'marais', sub: 'On y marche au-dessus, on y parle dessous', seed: 967, amb: 'marais' });
  const H = (x: number, z: number) => b.m.height[b.i(x, z)], v = (x: number, z: number, k: number) => Math.sin(x * .47 + k) * .9 + Math.sin(z * .41 + k * 2) * .9;
  // les planches : le quai du nord, le quai de l'est, le croissant du sud qui rejoint l'îlot
  const nord = ruban([[-3, 30.4, 5], [6, 30, 4.4], [13, 26, 3.6], [21, 21.4, 3.6], [30, 17.4, 3.4], [39, 13.4, 3.4], [47, 12, 3.4], [54, 14, 4]]), place = or(E(19.6, 22.6, 7.2, 4.8, .14), E(10.4, 21, 6.4, 3.6, .1), E(28, 15.6, 5.6, 3.8, .1), E(45, 10.6, 5.4, 3, .1));
  const est = ruban([[59.6, 14, 4], [66.6, 18, 3.6], [72, 26, 3.8], [73, 36, 3.6], [68.6, 45, 3.4], [62, 51, 3.8]]), estP = or(ruban([[71, 25, 4], [77, 22.4, 3.6], [80.6, 16, 3.6], [79.4, 8, 3.6], [82, -3, 5]]), E(66, 14.6, 5.4, 3, .1), E(79, 39.4, 5.4, 2.8, .1), ruban([[73, 38, 3.4], [79, 39.4, 3.4]]));
  const cr1 = ruban([[32.4, 35.6, 4.2], [30.8, 42, 3.6], [33.4, 49, 3.6], [39, 54.4, 3.8]]), cr2 = ruban([[47.4, 57.2, 3.8], [52, 55.4, 3.6], [53.5, 51, 3.4], [53.5, 45, 3.4]]), ilot = E(53.5, 40.4, 7.4, 6, .1), butte = E(23.4, 36, 3.8, 3.2, .12);
  const quais = or(nord, place, est, estP, cr1, cr2, ilot);
  // l'étang, le ruisseau noir qui descend du nord et celui qui repart au sud
  const etang = or(E(50, 41.4, 14.4, 11, .3), ruban([[38, 33, 5], [32, 31, 4], [28.4, 35, 3.4], [28, 39.6, 3]]), E(56.6, 16, 4, 4, .2), E(59, 45, 2, 1.8)), noir = ruban([[36, -2, 3], [34, 7, 3], [35.4, 14, 3], [31, 21, 3], [30.6, 28, 3.2], [34, 32, 4]]), aval = ruban([[43, 49, 5], [43.6, 57, 4.4], [40.4, 64, 4.4], [42, 74, 4.6]]);
  const nw: Shape = (x, z) => z < 10.4 - 9 * (Math.max(0, x) / 32) ** 2.2 + v(x, z, 1), ne: Shape = (x, z) => z < 8.4 - 8 * (Math.max(0, 88 - x) / 31) ** 2 + v(x, z, 2), se: Shape = (x, z) => ((x - 90) / 17) ** 2 + ((z - 68) / 17) ** 2 < 1 + v(x, z, 3) * .06, so: Shape = (x, z) => ((x + 1) / 11) ** 2 + ((z - 75) / 15) ** 2 < 1 + v(x, z, 4) * .07, colline = or(nw, ne, se, so);
  b.level(colline, 2).level((x, z) => nw(x + 3, z + 4) || ne(x - 3, z + 4) || ((x - 91) / 11) ** 2 + ((z - 70) / 11) ** 2 < 1 + v(x, z, 5) * .08, 3).paint(colline, 'foret');
  b.lake(and(or(etang, noir, aval), not(ilot)), 'vase'); b.level(butte, 2).paint(butte, 'foret').each(butte, i => { b.m.water[i] = 0; });
  b.level(quais, 2).paint(quais, 'plancher').side(quais, 'f_pilotis').each(quais, i => { b.m.water[i] = 0; }); b.paint(ilot, 'ruine').side(ilot, 'f_brique');
  // la brume : tout le creux, entre les quais
  const [bx, bz, bX, bZ] = [20, 21, 68, 62], creux: Shape = (x, z) => ((x + .5 - (bx + bX + 1) / 2) / ((bX - bx + 1) / 2)) ** 2 + ((z + .5 - (bz + bZ + 1) / 2) / ((bZ - bz + 1) / 2)) ** 2 < 1;
  b.paint(and(creux, (x, z) => H(x, z) === 1 && !b.m.water[b.i(x, z)]), 'vase');
  // la terre ferme dans le creux : des sentes de tourbe, et rien d'autre
  const sente = (p: P[], w = 2) => b.path(souple(p), w, 'boue'), va = (p: P[], w = 2, g = 'plancher') => b.path(souple(p), w, g);
  sente([[42, 18], [41.6, 22], [38, 25.6], [34.4, 27.4], [31, 29], [27, 29.6], [24, 30.6], [23.6, 32]]); sente([[38, 25.6], [43, 28.6], [47, 27.6]]);
  sente([[35.6, 56], [33.6, 60], [35, 64], [40, 66], [46, 65.4], [50.4, 62.6], [49.6, 59.6]]); sente([[33.6, 60], [28, 58.6], [25.4, 54]]); sente([[50.4, 62.6], [57, 63.4], [61.4, 59.6], [62.4, 54.6]]);
  b.bridge(29, 28, 5, 2).bridge(38, 65, 6, 2);
  // chemins sur les planches
  va([[0, 30.4], [6, 30], [13, 26], [21, 21.4], [30, 17.4], [39, 13.4], [47, 12], [53, 14]]); va([[60, 14], [66.6, 18], [72, 26], [73, 36], [68.6, 45], [62.6, 50.4]]); va([[71.4, 25], [77, 22.4], [80.6, 16], [79.4, 8], [81.6, 0]], 3); va([[73, 38], [79, 40]]);
  va([[32.4, 35.6], [30.8, 42], [33.4, 49], [38, 53.6]]); va([[48.4, 57], [52, 55.4], [53.5, 51], [53.5, 45]]); b.path([[53.5, 47], [53.5, 42]], 3, 'ruine');
  b.stairs(41, 17, 'n', 2).stairs(23, 33, 's', 2).stairs(28, 40, 'e', 2).stairs(23, 40, 'n', 2).stairs(35, 54, 'n', 2).stairs(49, 60, 'n', 2).stairs(62, 54, 'n', 2).stairs(5, 34, 'n', 2).stairs(74, 42, 'n', 2);
  b.levis('fg_l', 'e_fg_p', 27, 35, 3, 3, 2).levis('fg_m', 'e_fg_q', 56, 13, 3, 3, 2);
  b.enigme('voile', 'fg_brume', bx, bz, { vers: [bX, bZ], si: 'mr_leve' });
  // les fanaux : le premier est allumé, les autres attendent leur follet
  b.enigme('fanal', 'fg_f0', 44, 20, { pli: 1, txt: 'Le feu follet sort de sa cage et se pose sur ton épaule. Il ne brûle pas. Il chatouille.' }).enigme('fanal', 'fg_f1', 36, 25).enigme('fanal', 'fg_f2', 25, 37).enigme('fanal', 'fg_f3', 36, 51).enigme('fanal', 'fg_f4', 51, 61).enigme('fanal', 'fg_f5', 47, 26);
  b.enigme('levier', 'fg_p', 30, 38, { aspect: 'treuil', txt: 'Un treuil gluant de vase. Sa chaîne tient la passerelle de la butte.' }).enigme('levier', 'fg_q', 60, 12, { aspect: 'treuil', txt: 'Le treuil du quai de l’est. Il tient la passerelle du bourg.' });
  // l'îlot : une allée, deux rangs de bornes, et la grande lanterne au fond
  b.path([[53.5, 44], [53.5, 41]], 3, 'ruine').prop('grand_fanal', 53.5, 38, { show: '!mr_leve' }).prop('grand_fanal_on', 53.5, 38, { show: 'mr_leve' });
  for (const s of [-1, 1]) b.prop('borne', 53.5 + s * 2.5, 43.5).prop('statue', 53.5 + s * 4.5, 40).prop('colonne_brisee', 53.5 + s * 4.5, 42.8);
  // maisons : toits de joncs, murs de planches
  b.gite(8, 14, 'gite_marais').boutique(25, 9, 'boutique_marais').house({ x: 41, z: 4, w: 6, d: 4, h: 2.4, wall: 'planches', roof: 't_jonc', door: 2.5, chimney: true }, 'maison_bottes', 5.5, 7.6).house({ x: 63, z: 8, w: 6, d: 4, h: 2.4, wall: 'rondins', roof: 't_jonc', door: 2.5, chimney: true }, 'cave_chapeaux', 5.5, 7.6).house({ x: 75, z: 33, w: 6, d: 4, h: 2.4, wall: 'planches', roof: 't_jonc', door: 2.5, chimney: true }, 'maison_passeurs', 5.5, 7.6);
  b.beacon('marais', 18, 23); va([[11.4, 18.4], [11.8, 21], [13, 25]]); va([[28, 13.4], [28.6, 17]]); va([[44, 8.4], [44, 12]]); va([[66, 12.4], [66.4, 17]]); va([[78, 37.4], [78, 39]]);
  // annexes : la saulaie noyée au sud-ouest et son anse, la vasière du nord, la colline du sud-est
  const eau: Shape = (x, z) => !!b.m.water[b.i(x, z)], tous = (s: Shape) => { const L: [number, number][] = []; b.each(s, (i, x, z) => L.push([x, z])); return L; };
  const mare = or(E(12.6, 43.6, 4.6, 2.8, .3), E(6.4, 51, 3, 2.2, .3)), saulaie = or(E(9, 40, 7.6, 6, .2), E(14, 46.4, 6, 4, .2), E(7, 50, 5, 4.4, .2)), crique = E(18.4, 57.4, 3.2, 2.8, .15), passe = ruban([[7, 52, 2.6], [11, 55.4, 2.2], [15.4, 55.6, 2.2], [18.6, 57.4, 2.4]]);
  b.level(or(saulaie, crique, passe), 1).lake(or(mare, E(18, 57.4, 2, 1.8, .2), passe), 'vase');
  const vasiere = or(E(37.6, 5.4, 2.4, 5.4, .2), E(27.4, 4.6, 4.4, 2.6, .2), and(R(30, 3, 4, 4), not(eau))); b.level(and(vasiere, not(quais)), 1).paint(and(vasiere, not(quais)), 'boue').stairs(37, 10, 's', 2);
  const verger = or(E(78, 48, 6.4, 5, .2), E(70, 57, 6, 5, .2)), hutte = E(82, 57.4, 3.8, 3.2, .12); b.level(verger, 1).level(hutte, 2).paint(hutte, 'foret').stairs(77, 55, 'e', 2);
  sente([[74.6, 44], [76, 48], [73, 53], [69, 57], [62, 58]]); sente([[76, 50], [76, 55]]); sente([[5.6, 36], [7, 39], [4.6, 44], [9, 47.6], [14, 48]]);
  clairiere(b, or(saulaie, crique, verger, hutte, creux, vasiere));
  sylve(b, or(quais, creux, saulaie, crique, passe, vasiere, verger, hutte, eau, E(48, 18.6, 11, 4.6, .15), E(26, 28.4, 4.4, 3, .15), E(56, 63, 9, 2.6, .2), E(28.6, 57, 3.4, 3.4, .15), E(35, 60, 4, 3.4, .2)), [['saule_noir', 6], ['mort', 1]], [['buisson', 3], ['fougere', 4], ['champignon', 1]]);
  // herbes hautes : jamais dans la brume, où l'on a déjà assez à faire
  const sec = and(not(creux), not(quais)); b.zone(1, 'marais', and(or(E(6, 41, 3.4, 3.4, .3), E(14, 39, 3, 2.4, .3), E(14, 47.6, 4, 2.4, .3), E(47, 18.6, 3.4, 2, .3), E(53, 18, 2.6, 2.4, .3), E(38, 4, 2, 3, .3), E(26.6, 4.6, 2.4, 2, .3), E(80, 47.6, 3.4, 3, .3), E(75, 45, 2, 1.6, .3), E(68, 58.6, 3.6, 2.4, .3)), sec), ['herbe_marais', 'herbe_marais', 'roseaux']).zone(2, 'marais', and(eau, sec));
  // roseaux au bord, bois mort dans la vase
  const vase: Shape = (x, z) => creux(x, z) && !eau(x, z) && !b.m.path[b.i(x, z)] && b.m.height[b.i(x, z)] === 1;
  for (const [x, z, s] of [[24.6, 44.6, .9], [28.4, 50.4, 1], [40.6, 44.4, .8], [64.4, 33.4, 1], [58.6, 27, .9], [61.6, 45.6, .8], [47.6, 53, .7], [38.6, 38.6, .7], [57.4, 57.4, .9]]) b.prop('mort', x, z, { s });
  b.scatter([['roseaux', 5], ['souche', 1]], .07, vase, { on: ['vase'], gap: 1 }).scatter([['roseaux', 1]], .38, or(bord(eau), and(eau, (x, z) => bord(not(eau))(x, z))), { on: ['herbe', 'boue', 'vase'], edge: true, water: true }).scatter([['nenuphar', 1]], .07, eau, { water: true, on: ['vase'], gap: 1 });
  b.scatter([['herbe2', 3], ['petits_champi', 3], ['fougere', 3]], .16, sec, { on: ['boue', 'herbe', 'foret'] });
  // le bourg vit sur ses planches
  b.deco([['nasse', 15, 26], ['nasse', 25, 22], ['caisse', 15, 18], ['tonneau', 14, 19], ['caisse', 32, 13], ['tonneau', 31, 14], ['sechoir', 50, 11], ['nasse', 40, 9], ['caisse', 48, 10], ['banc', 21, 19], ['nichoir', 9, 23], ['charrette', 7, 22], ['jarre', 70, 12], ['jarre', 70, 14], ['tonneau', 61, 15], ['caisse', 82, 37], ['nasse', 83, 39], ['nasse', 82, 20], ['caisse', 78, 25]]);
  b.props('lampion', [[10, 28], [15, 23], [24, 17], [33, 15], [47, 13], [53, 12], [64, 17], [74, 26], [80, 10], [74, 39], [5, 28], [66, 49]]).props('barque', [[38, 36], [44, 34]], { y: .9, s: .9, rot: -24 }).prop('barque', 58.6, 17.4, { y: .9, s: .9, rot: 20 });
  b.sign(6, 28, 'FANGELINE\nMarchez sur les planches.\nParlez dessous.\nNord-est : Rochelande.').sign(46, 20, 'FANAL DES FOLLETS\nPrenez un follet, rendez un follet.\nIl aime les gens. Il n’aime ni l’eau, ni la vase.\nMerci de ne pas courir : il a le mal de l’air.').sign(39, 57, 'LE RACCOURCI\nPar ici, c’est tout droit.\nPar l’autre côté, c’est sec.').sign(62, 15, 'QUAI DE L’EST\nLe treuil est de ce côté. Les gens du bourg n’ont jamais voulu y croire.');
  // trois recoins fermés d'un bord à l'autre : un tourbillon, un rocher, un feu
  for (const [id, kind, s] of [['mr_t', 'tempete', R(12, 52, 1, 9)], ['mr_r', 'rocher_fele', R(30, 1, 1, 9)], ['mr_f', 'feu', R(80, 52, 1, 9)]] as const) b.block(id, kind, tous((x, z) => s(x, z) && !b.m.solid[b.i(x, z)] && (kind !== 'feu' || b.m.height[b.i(x, z)] === 2)));
  // les escaliers posent une terre claire : ici, tout reste couleur de vase
  b.each(or(butte, hutte, E(78, 56, 3, 3)), i => { if (b.m.ground[i] === G('terre')) b.m.ground[i] = G('boue'); });
  b.warp(0, 27, .8, 7, 'digues', 99.2, 10, 'o').warp(78, 0, 8, .8, 'rochelande', 28, 80, 'n');
  b.npc({ id: 'celestin', look: 'g_venin', x: 53, z: 41, dir: 's', talk: 'celestin' }).npc({ id: 'allumeuse', look: 'sorciere:2', x: 42, z: 19, dir: 'e', talk: 'allumeuse' }).npc({ id: 'pontonnier', look: 'pecheur:3', x: 53, z: 15, dir: 'e', talk: 'pontonnier' }).npc({ id: 'botte', look: 'fermier:3', x: 20, z: 25, dir: 's', talk: 'botte' }).npc({ id: 'gamin_mr', look: 'enfant_b:2', x: 13, z: 20, dir: 'e', talk: 'gamin_marais' }).npc({ id: 'veuve_mr', look: 'ancienne:2', x: 37, z: 14, dir: 'n', talk: 'ecouteuse' }).npc({ id: 'rebouteux', look: 'ancien:3', x: 80, z: 41, dir: 'o', talk: 'guetteur_marais' });
  b.npc({ id: 'fa1', look: 'pecheur:2', x: 30, z: 17, dir: 'n', trainer: 'fa1', sight: 4 }).npc({ id: 'fa2', look: 'bucheronne', x: 10, z: 38, dir: 's', trainer: 'fa2', sight: 4 }).npc({ id: 'fa3', look: 'villageoise:4', x: 32, z: 44, dir: 'o', trainer: 'fa3', sight: 4 }).npc({ id: 'et18', look: 'eteigneur', x: 45, z: 64, dir: 's', trainer: 'et18', sight: 4 }).npc({ id: 'fa4', look: 'mineur:2', x: 54, z: 49, dir: 'o', trainer: 'fa4', sight: 3 }).npc({ id: 'fa5', look: 'garde:2', x: 73, z: 31, dir: 'o', trainer: 'fa5', sight: 4 }).npc({ id: 'fa6', look: 'fauconniere:2', x: 77, z: 47, dir: 'o', trainer: 'fa6', sight: 4 });
  b.chest('mr1', 51, 28, 'racine', 1).chest('mr2', 22, 35, 'elixir_royal', 1).chest('mr3', 25, 55, 'or', 3).chest('mr4', 20, 58, 'coquille', 1).chest('mr5', 25, 4, 'breloque_songe', 1).chest('mr6', 84, 57, 'loupe', 1).chest('mr7', 82, 40, 'fruit_res', 2).chest('mr8', 54, 19, 'antidote', 4).chest('mr9', 66, 57, 'eclat_sagesse', 3).chest('mr10', 10, 50, 'arome_res', 1).chest('mr11', 32, 59, 'perle', 2).chest('mrh1', 26, 28, 'poussiere', 3, true).chest('mrh2', 57, 63, 'nectar', 3, true).chest('mrh3', 16, 40, 'abysse', 2, true).chest('mrh4', 38, 2, 'eveil', 2, true);
  b.trigger(3, 27, 3, 7, 'arrivee_marais', { cond: '!vu_marais' });
  return b.spawn(3, 30).done();
};
