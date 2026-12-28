import { MB, R, E, or, not, and } from '../../world/builder'; import { P, souple, boiser, pied, clairiere, combler } from './outils';
/** les quatre quartiers et l'heure qu'ils gardent : [centre x, centre z, rayon, heure] */
const QUARTIERS: [number, number, number, number][] = [[15, 34, 15, 6.4], [31, 11, 13.4, 12.5], [66, 12, 14, 18.9], [79, 36, 14, 23.5]];
/**
 * Grand-Midi : la grande ville marchande s'ouvre en éventail autour de sa place. Chaque quartier garde son heure et sa lumière ; seule la place vit à l'heure du monde.
 *  - à l'ouest l'Aube, sur sa terrasse ; au nord-ouest le Zénith, tout en haut ; au nord-est le Couchant ; à l'est la Nuit, en contrebas ;
 *  - au milieu les Grands Magasins, au sud le marché, le gîte et la boutique ;
 *  - la porte de Sylvombre n'ouvre qu'à celui qui sait quelle horloge est juste.
 */
export const grandmidi = () => {
  const b = new MB('grandmidi', 'Grand-Midi', 'plaine', 96, 76, { ground: 'herbe', side: 'f_brique', music: 'village', sub: 'Cinq quartiers, cinq heures', seed: 467, amb: '' });
  const aube = E(14, 32, 13, 10, .06), zenith = E(31, 9, 14, 11, .06), couchant = E(66, 10, 15, 10.4, .06), va = (p: P[], w = 3, g = 'paves') => b.path(souple(p), w, g);
  b.level(or(aube, couchant), 2).level(or(zenith, R(17, 0, 28, 8)), 3).side(() => true, 'f_brique');
  b.paint(E(47, 44, 10, 7.4, .05), 'paves').each(E(47, 44, 10, 7.4, .05), i => { b.m.path[i] = 1; });
  // cinq avenues en éventail
  va([[0, 50], [8, 48.5], [15, 51], [24, 48], [32, 50], [39, 46]]); va([[38, 43], [31, 40], [27, 35], [21, 33]]); va([[41, 38], [34, 32], [31, 25], [31, 17]]); va([[54, 39], [61, 33], [64, 26], [66, 17]]); va([[56, 44], [64, 42], [70, 38], [77, 37]]);
  va([[52, 50], [58, 55], [67, 54], [76, 58], [84, 55]]); va([[43, 61], [38, 65], [41, 70], [36.5, 75]]); va([[44, 51], [40, 57], [45, 62], [53, 61], [58, 56]]); va([[40, 57], [32, 60], [24, 57], [24, 50]], 2); va([[79, 42], [82, 48], [81, 55]], 2);
  // les rues de chaque quartier
  va([[6, 34], [10, 36.5], [17, 35], [22, 32], [18, 28], [10, 28], [6, 31]], 2); va([[22, 13], [28, 15], [34, 14.6], [40, 13]], 2); va([[56, 14], [62, 16], [70, 15], [76, 13]], 2); va([[70, 38], [72, 43], [80, 43], [86, 40], [86, 34], [78, 34]], 2);
  b.stairs(26, 34, 'o', 3).stairs(30, 20, 'n', 3).stairs(65, 20, 'n', 3);
  // les Grands Magasins, au fond de la place
  b.house({ x: 40, z: 29, w: 14, d: 6, h: 6.6, wall: 'chaux', roof: 't_ardoise', style: 'plat', door: 6.5, doorK: 1 }, 'magasin0', 7.5, 11.6); b.path([[47, 35], [47, 40]], 3, 'paves');
  b.gite(28, 52, 'gite_midi').boutique(60, 46, 'boutique_midi'); b.path([[31, 56], [31, 59]], 2, 'paves').path([[63, 50], [63, 53]], 2, 'paves');
  const clos = (h: Parameters<MB['house']>[0], msg: string) => { b.house(h); b.warp(h.x + h.door! + .1, h.z + h.d - .05, .8, .42, 'grandmidi', h.x + h.door! + .5, h.z + h.d + 1.4, 's', { cond: 'jamais', msg }); };
  // Aube : le pain ; Zénith : les horlogers ; Couchant : les cafés ; Nuit : ceux qui dorment
  b.house({ x: 7, z: 23, w: 5, d: 4, h: 2.4, wall: 'colombage', roof: 't_rouge', door: 2, chimney: true }, 'fournil', 4.5, 7.6); clos({ x: 15, z: 23, w: 5, d: 4, h: 2.4, wall: 'chaux', roof: 't_bleu', door: 2, chimney: true }, 'Volets clos. À l’aube, on dort encore un peu.');
  b.house({ x: 27, z: 9, w: 7, d: 4, h: 3.6, wall: 'pierre', roof: 't_bleu', door: 3, doorK: 1 }, 'horlogerie', 6.5, 8.6); clos({ x: 20, z: 8, w: 5, d: 4, h: 2.4, wall: 'chaux', roof: 't_rouge', door: 2 }, '« Fermé de midi à midi. »'); clos({ x: 37, z: 8, w: 4, d: 4, h: 3.6, wall: 'colombage', roof: 't_bleu', door: 1.5, style: 'pignon' }, 'Ça sent la soupe. On ne dérange pas quelqu’un qui déjeune.');
  b.house({ x: 68, z: 9, w: 6, d: 4, h: 2.6, wall: 'colombage', roof: 't_rouge', door: 2.5, chimney: true }, 'cafe', 5.5, 7.6); clos({ x: 58, z: 9, w: 5, d: 4, h: 3.6, wall: 'chaux', roof: 't_ardoise', door: 2 }, 'Une affichette : « Je ferme. Comme tous les soirs, tout le temps. »');
  b.house({ x: 77, z: 28, w: 5, d: 4, h: 2.4, wall: 'pierre', roof: 't_violet', door: 2, chimney: true }, 'dortoir', 4.5, 7.6); clos({ x: 85, z: 28, w: 4, d: 4, h: 2.4, wall: 'colombage', roof: 't_violet', door: 1.5, style: 'pignon' }, 'On ronfle derrière la porte. En rythme.'); b.path([[79, 32], [79, 35]], 2, 'paves').path([[86, 32], [86, 35]], 2, 'paves');
  for (const [x, z, t] of [[9, 27, 29], [17, 27, 29], [30, 13, 16], [22, 12, 14], [38, 12, 14], [70, 13, 16], [60, 13, 16]]) b.path([[x + .5, z], [x + .5, t]], 2, 'paves');
  b.prop('fontaine', 47.5, 40.6).beacon('grandmidi', 47, 45).props('horloge_rue', [[12.5, 33], [28, 17.4], [62, 18.6], [75, 40.6], [52.4, 39.4]]);
  clairiere(b, or(E(7, 60, 3.4, 2.6), R(9, 51, 4, 9), E(88, 66, 3.4, 2.6), R(84, 56, 4, 10), E(52, 67, 5, 2.6)));
  b.border([['chene', 3], ['cerisier', 2], ['bouleau', 2]], 3); boiser(b, [['cerisier', 3], ['chene', 3], ['bouleau', 2]]);
  b.props('etal', [[40.5, 42], [40.5, 47.6], [54.6, 46.4], [36, 55.6]]).props('lanterne', [[42, 38], [53, 51], [37, 48], [80, 45], [73, 36]]).props('lampion', [[25, 38], [34, 28], [61, 28], [68, 44], [20, 47], [47, 59], [72, 57], [83, 58], [35, 66]]).props('jardiniere', [[43.4, 36], [51.6, 36]]);
  b.deco([['banc', 44, 48.4], ['banc', 51, 48.4], ['banc', 11, 31.4], ['banc', 73, 17.4], ['banc', 82, 38.6], ['jardiniere', 38, 35.6], ['jardiniere', 25, 14], ['jardiniere', 67, 18], ['charrette', 12, 46], ['charrette', 68, 51], ['tonneau', 57, 47], ['caisse', 57, 48.6], ['caisse', 34, 54], ['puits', 20, 62], ['meule', 11, 45], ['carillon', 44, 15], ['nichoir', 26, 44], ['oriflamme', 42, 52], ['oriflamme', 35, 71], ['oriflamme', 41.6, 73], ['statue', 47, 57]]);
  b.scatter([['fleurs', 3], ['fleurs_b', 3], ['fleurs_r', 3], ['herbe2', 3]], .16, undefined, { on: ['herbe'] }).scatter([['cerisier', 2], ['bouleau', 2], ['chene', 1]], .04, undefined, { gap: 1, sep: 3 }).scatter([['buisson', 3], ['buisson_baies', 1]], .035, undefined, { gap: 1, on: ['herbe'] }).scatter([['buisson', 3], ['fougere', 3], ['rocher2', 1]], .24, pied(b), { edge: true });
  b.sign(4, 47, 'GRAND-MIDI\n« Quelle heure est-il ? Cela dépend de la rue. »\nOuest : Route des Pétales.').sign(43, 53, 'Au centre, l’heure du monde.\nOuest : l’Aube. Nord : le Zénith et le Couchant. Est : la Nuit.').sign(56, 36.0 | 0, 'GRANDS MAGASINS — Quatre étages. Les rayons ouvrent à leur heure.').sign(43, 68, 'Sud : Route de la Gorge, puis Sylvombre.\nPrésenter l’heure juste au portier.');
  for (const [x, z, r, h] of QUARTIERS) (b.m.heures ??= []).push({ x, z, r, h });
  b.warp(0, 48, .8, 5, 'petales', 89.4, 71.5, 'o').warp(34, 75.2, 5, .8, 'gorge', 6.5, 2.4, 's');
  b.npc({ id: 'h_aube', look: 'ancienne:2', x: 13, z: 34, talk: 'horloge_aube' }).npc({ id: 'h_zenith', look: 'marchand:4', x: 27, z: 18, talk: 'horloge_zenith' }).npc({ id: 'h_couchant', look: 'fauconniere:2', x: 61, z: 19, talk: 'horloge_couchant' }).npc({ id: 'h_nuit', look: 'garde:2', x: 74, z: 41, talk: 'horloge_nuit' });
  b.npc({ id: 'portier', look: 'garde:3', x: 40, z: 70, dir: 'o', talk: 'portier' }).npc({ id: 'badaud1', look: 'villageoise:4', x: 44, z: 40, talk: 'badaud_midi', move: 'flane' }).npc({ id: 'badaud2', look: 'enfant_b:2', x: 50, z: 53, talk: 'enfant_midi', move: 'flane' }).npc({ id: 'crieur', look: 'marchand:2', x: 40, z: 43, dir: 'e', talk: 'crieur_midi' }).npc({ id: 'touriste', look: 'nomade:2', x: 34, z: 47, talk: 'touriste_midi' }).npc({ id: 'gm1', look: 'enfant_a:3', x: 22, z: 30, dir: 'o', trainer: 'gm1', sight: 4 }).npc({ id: 'gm2', look: 'montagnard:3', x: 58, z: 14, dir: 'e', trainer: 'gm2', sight: 3 });
  b.chest('gm1', 7, 60, 'argent', 4).chest('gm2', 88, 66, 'eclat_sagesse', 2).chest('gm3', 42, 14, 'heures', 2).chest('gm4', 88, 37, 'eveil', 1).chest('gmh1', 5, 32, 'poussiere', 2, true).chest('gmh2', 86, 57, 'perle', 1, true).chest('gmh3', 77, 9, 'nectar', 2, true).chest('gmh4', 54, 68, 'baie', 5, true);
  b.trigger(33, 72, 9, 1, 'barrage_midi', { cond: 'q:heure<3 & !i:sceau_seve' });
  combler(b, 4, 50, [['chene', 3], ['cerisier', 2]]);
  return b.spawn(4, 50).done();
};
