import { MB, R, E, or, not, and } from '../../world/builder'; import { barre, sylve, souple, P } from './outils';
const BOIS: [string, number][] = [['pin', 5], ['chene2', 3], ['chene', 2]];
/** Sylvombre : une forêt profonde, un ruisseau, et la clairière de l'Ancien. */
export const foret = () => {
  const b = new MB('foret', 'Sylvombre', 'foret', 88, 78, { ground: 'foret', side: 'f_terre', music: 'foret', sub: 'Le chemin tourne quand on ne regarde pas', seed: 211, amb: 'foret' });
  const coeur = E(24, 17, 17, 11, .2), riv = or(E(51.6, 31, 2.8, 8.4, .16), E(49.4, 38.4, 4.6, 3.2, .16), E(45.4, 45, 3.2, 8, .16), E(41.6, 52.6, 5.4, 3.8, .16), E(37, 60, 11, 7.4, .16), R(33, 64, 9, 14), E(54, 24, 6, 4, .16));
  b.level(or(coeur, R(58, 0, 14, 12)), 2).level(E(70, 14, 15, 9, .25), 2).level(E(74, 11, 8, 5, .25), 3).level(E(69, 54, 13, 10, .3), 2); b.lake(riv, 'galets', 'terre');
  const va = (p: P[], w = 2) => b.path(souple(p), w);
  va([[0, 42], [14, 42], [24, 45], [34, 42], [48, 44]], 3); va([[48, 44], [55, 43], [58, 38], [55.6, 32], [58, 27.6], [62, 31], [66, 34], [66, 24]], 3); va([[66, 24], [61, 20], [66, 15], [64, 9], [64, 0]], 3); // la grand-route, en lacets dans la futaie
  va([[24, 45], [26, 36], [22, 28], [24, 17]]); va([[26, 35], [32, 32], [36, 28]]); va([[29, 16], [36, 14], [45, 14], [50, 12], [54, 16], [63, 19]]); va([[30, 18], [35, 20], [38, 22]]); va([[29, 15], [31, 12], [31, 10]], 1); // chez l'Ancien
  va([[58, 40], [64, 46], [64, 54]]); va([[64, 54], [69, 56], [74, 59]]); va([[24, 45], [16, 52], [19, 60], [15, 66], [28, 67]]); va([[19, 60], [11, 60]]); b.path([[37, 60], [37, 77]], 5); va([[28, 67], [47, 67], [55, 66], [61, 60], [64, 54]]); va([[47, 67], [46, 70]]);
  va([[66, 30], [76, 31], [80, 35], [80, 40]]); va([[66, 21], [71, 20], [74, 18], [74, 14], [77, 10]]);
  b.bridge(43, 42, 6, 4).bridge(28, 66, 18, 2); b.stairs(21, 28, 'n', 2).stairs(65, 24, 'n', 3).stairs(63, 46, 's', 2).stairs(56, 16, 'e', 2).stairs(74, 17, 'n', 2);
  b.paint(E(24, 17, 6, 4.4, .2), 'herbe').paint(E(12, 41, 5, 4, .3), 'herbe').paint(E(70, 43, 6, 4, .3), 'herbe');
  // clairière de l'Ancien
  b.prop('ancien', 24.5, 12.6, { s: 1.35 }); for (let k = 0; k < 7; k++) { const a = Math.PI * (.04 + k / 6 * .92), x = 24.5 + Math.cos(a) * 7.4, z = 15 + Math.sin(a) * 5.4; if (Math.abs(x - 23) > 1.6 || z < 18) b.prop('champi_bleu', x, z, { s: .8 + (k * 2 % 3) * .16 }); }
  b.props('borne', [[20, 17], [28, 17]]).props('menhir', [[17, 12], [31, 12]], { s: 1.1 });
  // sentier des champignons bleus : il mène à Ysaure
  for (const [x, z] of [[27.8, 43.4], [23.6, 40.4], [26, 36.6], [23.4, 33.6], [20.4, 30.6], [24.8, 25.4], [21.2, 22]]) b.prop('champi_bleu', x, z, { s: .7 });
  // hameau de Sylvombre
  b.house({ x: 7, z: 34, w: 5, d: 4, h: 2.3, wall: 'planches', roof: 't_vert', door: 2, chimney: true }, 'cabane_mousse', 5.5, 7.6); b.house({ x: 15, z: 34, w: 4, d: 4, h: 2.2, wall: 'colombage', roof: 't_vert', style: 'pignon', door: 1.5, doorK: 1 }, 'tisserande', 4.5, 7.6);
  b.path([[9, 39], [9, 42]], 2).path([[16, 39], [16, 42]], 2); b.prop('puits', 12.5, 46.4).props('tonneau', [[13, 36], [20, 37]]).prop('banc', 19.4, 41).props('lanterne', [[4, 40], [13, 40]]).props('souche_lampe', [[21, 47], [36, 45], [63, 22], [66, 47]]).props('torche', [[66, 9]]);
  b.deco([['nichoir', 10, 44], ['nichoir', 30, 44], ['carillon', 18, 39], ['charrette', 8, 43], ['cairn', 24, 21], ['cairn', 58, 24], ['cairn', 64, 12], ['jardiniere', 15, 38]]);
  b.gite(27, 36, 'gite_foret').boutique(35, 36, 'boutique_foret').path([[30, 40], [30, 42]], 2).path([[38, 40], [38, 42]], 2);
  const creux = E(14, 71.4, 5, 1.7); b.path([[15, 66], [15, 71]], 1); b.block('fo_b', 'brume', [[14, 69], [15, 69], [16, 69]]);
  b.border(BOIS, 4);
  b.mass(or(R(4, 5, 80, 4), R(74, 27, 6, 3), R(78, 29, 8, 4), R(73, 33, 4, 13), R(73, 45, 13, 2)), BOIS);
  b.saut(39, 13, 2, 'e');
  b.zone(1, 'foret', and(or(E(36, 29, 4, 3, .3), E(58, 28, 3.6, 2.6, .3), E(80, 37, 3, 3, .3), E(13, 58, 5, 3.4, .3), E(18, 53, 3, 2.4, .3), E(56, 63, 4, 3, .3), E(60, 47, 4, 2.4, .3)), not(riv)), ['fougere', 'herbe', 'fougere']);
  b.zone(2, 'coeur', and(or(E(15, 16, 4, 4, .3), E(35, 18, 4, 3, .3), E(77, 11, 4, 3, .3), E(71, 57, 5, 3, .3)), not(riv)), ['fougere', 'herbe2']).zone(3, 'mare', riv);
  b.each(creux, i => { b.m.solid[i] = 0; b.m.path[i] ||= 2; });
  sylve(b, or(creux, E(24, 16, 9.4, 6.6), R(3, 38, 40, 8), E(24, 44, 6, 4), E(50, 12, 3, 2), E(31, 9, 2, 1.6)), BOIS, [['fougere', 4], ['buisson', 4], ['petits_champi', 2], ['champignon', 1]]);
  barre(b, R(10, 68, 11, 2), [[14, 68], [15, 68], [16, 68], [14, 69], [15, 69], [16, 69]], [['buisson', 3], ['fougere', 2]]);
  b.scatter([['pin', 4], ['chene2', 3], ['chene', 2]], .02, not(or(creux, E(24, 17, 9, 7), E(12, 41, 7, 5))), { gap: 1, sep: 1 }).scatter([['champignon', 3], ['souche', 3], ['buisson', 3], ['rocher2', 2], ['champi_bleu', 1]], .035, undefined, { gap: 1 }).scatter([['fougere', 6], ['petits_champi', 3], ['herbe', 2], ['fleurs_b', 1]], .24).scatter([['roseaux', 1]], .3, and(E(37, 60, 13, 10), not(riv))).scatter([['nenuphar', 1]], .12, riv, { water: true });
  b.beacon('foret', 24, 45).sign(9, 45, 'SYLVOMBRE\nHameau, gîte et boutique droit devant.').sign(29, 47, 'Nord : la clairière. Suis les champignons bleus.\nEst : la Grotte des Échos.').sign(68, 34, 'Nord : Grotte des Échos. (Un mur de ronces a poussé cette nuit.)').sign(38, 17, 'Raccourci : ce talus descend vers l’est, sans retour.').sign(25, 64, 'Est : passerelle du lac. Sud : le marais de Fangeline. L’eau a mangé le chemin.');
  b.block('fo_n', 'ronces', [[62, 7], [63, 7], [64, 7], [65, 7]]); b.block('fo_e', 'ronces', [[76, 30], [76, 31], [76, 32]]);
  b.warp(0, 40, .8, 4, 'gorge', 101.4, 53.5, 'o').warp(62, 0, 5, .8, 'grotte', 32.5, 55.4, 'n').warp(34.2, 77.2, 5.6, .8, 'carrefour', 28, 3, 's', { cond: 'i:sceau_onde' });
  b.npc({ id: 'ysaure', look: 'g_seve', x: 24, z: 15, talk: 'ysaure' }).npc({ id: 'bucheron', look: 'bucheronne', x: 17, z: 45, talk: 'bucheron', move: 'flane' }).npc({ id: 'petite_foret', look: 'enfant_b:2', x: 13, z: 44, talk: 'petite_foret', move: 'flane' });
  b.npc({ id: 'fo1', look: 'enfant_a:4', x: 31, z: 45, dir: 'o', trainer: 'fo1', sight: 4, move: 'guet' }).npc({ id: 'fo2', look: 'sorciere', x: 25, z: 35, dir: 's', trainer: 'fo2', sight: 4 }).npc({ id: 'fo3', look: 'pecheur:3', x: 53, z: 44, dir: 'o', trainer: 'fo3', sight: 4 }).npc({ id: 'fo4', look: 'garde:2', x: 67, z: 32, dir: 'n', trainer: 'fo4', sight: 4 }).npc({ id: 'et3', look: 'eteigneur', x: 21, z: 25, dir: 's', trainer: 'et3', sight: 4, show: '!t_et3' });
  b.npc({ id: 'sacha2', look: 'rival', x: 62, z: 11, dir: 'e', trainer: 'sa2', sight: 6, show: 'i:sceau_seve & !t_sa2' }).npc({ id: 'cerf', look: '', creature: 'Mousselin', x: 73, z: 57, talk: 'cerf', show: 'q:faon==1' });
  b.chest('fo1', 77, 9, 'argent', 3).chest('fo2', 10, 60, 'ecorce', 1).chest('fo3', 57, 64, 'racine', 1).chest('fo4', 80, 42, 'prisme_pur').chest('fo5', 74, 60, 'eveil', 2).chest('fo6', 38, 22, 'miel', 2).chest('fo7', 50, 13, 'argent', 4).chest('fo8', 11, 71, 'arome_vit', 1).chest('fo9', 17, 71, 'or', 3).chest('foh1', 31, 9, 'poussiere', 2, true).chest('foh2', 46, 70, 'perle', 1, true);
  b.trigger(4, 39, 2, 6, 'arrivee_foret', { cond: 'q:cadran==4' });
  return b.spawn(3, 42).pli([[44, 38, 46, 42, 40]], [18, 8, 30, 20]).done();
};
