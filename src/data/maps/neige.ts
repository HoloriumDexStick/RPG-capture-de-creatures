import { MB, R, E, or, not, and, ruban, Shape } from '../../world/builder'; import { P, souple, bord, pied, combler, devale, sylve } from './outils'; import { noise2 } from '../../core/rng'; import { G } from '../../core/assets'; import { L } from './nuages';
/** neige sous le bois : des pins chargés, des rochers givrés ; près des chemins, seulement du bas */
export const PINEDE: [string, number][] = [['pin_neige', 6], ['rocher_neige', 1]], SOUSBOIS: [string, number][] = [['pin_enfoui', 5], ['houx_neige', 3], ['rocher_neige', 2]];
/** sous une ligne [x, z] qui court d'ouest en est */
const sous = (p: P[]): Shape => (x, z) => { let i = 0; while (i < p.length - 2 && p[i + 1][0] < x) i++; const [a, b] = p[i], [c, d] = p[i + 1]; return z > b + (d - b) * (x - a) / (c - a) + (noise2(x * .21, z * .21, 77) - .5) * 5 + Math.sin(x * .7) * .6; };
/** crevasse : une fente bleue qui barre tout ; seule la case `g` est assez étroite pour qu'une grosse boule la bouche. `dir` = sens du passage */
export function faille(b: MB, id: string, p: [number, number, number][], g: P, dir: 'e' | 's' = 'e', txt?: string) {
  const s = ruban(p), m = b.m, [gx, gz] = g, h = m.height[b.i(gx, gz)], H = m.height.slice(), pres: Shape = (x, z) => Math.abs(x - gx) < 3 && Math.abs(z - gz) < 3;
  const fente: Shape = (x, z) => { if (x === gx && z === gz) return false; const [u, v] = dir === 'e' ? [x - gx, z - gz] : [z - gz, x - gx]; return pres(x, z) ? Math.abs(v) === 1 ? u === 0 : Math.abs(v) === 2 && (Math.abs(u) < 2 || s(x, z) || s(x - 1, z) || s(x + 1, z) || s(x, z - 1) || s(x, z + 1)) : s(x, z); };
  b.each(fente, (i) => { m.height[i] = Math.max(0, H[i] - 2); m.ground[i] = G('glace_bleue'); m.side[i] = G('f_glace'); m.solid[i] = 1; m.path[i] = 2; m.zone[i] = 0; m.ramp[i] = 0; });
  m.height[b.i(gx, gz)] = h; m.path[b.i(gx, gz)] = 1; m.solid[b.i(gx, gz)] = 0; return b.enigme('trou', id, gx, gz, { aspect: 'faille', dir, ...(txt && { txt }) });
}
/** blocs et plaques dures d'une salle, posés en dernier : le hasard du décor autour n'en dépend pas */
export function finirSalle(b: MB, dur: Shape, zone: Shape, blocs: P[]) {
  const m = b.m; b.each(and(dur, zone), i => { if (m.ground[i] === G('poudreuse')) m.ground[i] = G('neige_tassee'); });
  for (const [x, z] of blocs) { const i = b.i(x, z); m.solid[i] = 1; m.path[i] = 2; m.props = m.props.filter(p => Math.hypot(p.x - x - .5, p.z - z - .5) > .6); b.prop('serac_bas', x + .5, z + .5, { s: .78 + (x * 7 + z * 3) % 3 * .07, r: .44, rot: (x * 5 + z) % 4 * 25 - 40, tag: 'salle' }); }
}
/** salle à boule : de la neige fraîche partout, des plaques de neige tassée où la boule ne grossit pas, des blocs qui l'arrêtent. Tout autour, rien ne s'ouvre que les chemins */
export function salle(b: MB, s: Shape, dur: Shape, boule: [string, number, number]) {
  const m = b.m; b.each(s, i => { m.ground[i] = G('poudreuse'); m.path[i] = 1; m.solid[i] = 0; m.zone[i] = 0; }).each(and(s, dur), i => { m.ground[i] = G('neige_tassee'); });
  b.enigme('boule', boule[0], boule[1], boule[2]); m.ground[b.i(boule[1], boule[2])] = G('neige_tassee'); return b.prop('sillon_rond', boule[1] + .5, boule[2] + .5, { r: 0 });
}
/** plaques de neige tassée [x, z, demi-largeur, demi-hauteur] */
const plaques = (L: [number, number, number, number][]): Shape => (x, z) => L.some(([a, c, u, v]) => ((x - a) / u) ** 2 + ((z - c) / v) ** 2 < 1);
/**
 * Névé d'Aubegivre : un grand champ de neige qui descend vers le sud-est, fendu en biais par trois crevasses.
 *  - une boule de neige roule jusqu'au premier obstacle et grossit sur la neige fraîche ; assez grosse, elle bouche une crevasse. La première montre la règle, les deux autres demandent de faire des détours ;
 *  - deux arrivées : la Porte des Neiges (nord-ouest, en haut) et le col des Crêtes (ouest) ; celle du col évite la première crevasse ;
 *  - entre la deuxième et la troisième crevasse, deux descentes : par l'étang gelé ou par la corniche de l'est.
 */
export const neige = () => {
  const b = new MB('neige', 'Névé d’Aubegivre', 'neige', 116, 88, { ground: 'neige', side: 'f_neve', music: 'neige', sub: 'Ici, même les pas hésitent', seed: 1301, amb: 'neige', base: 7 }), M = b.m, h = (x: number, z: number) => M.height[b.i(x, z)];
  b.level(sous([[0, 32], [16, 33], [30, 31], [42, 29], [50, 23], [60, 15], [70, 6], [78, -4], [116, -30]]), 5).level(sous([[0, 86], [14, 78], [28, 68], [42, 62], [56, 58], [70, 50], [82, 41], [96, 33], [116, 26]]), 3);
  const va = (p: P[], w = 2) => b.path(souple(p), w, 'neige_tassee');
  // de la Porte des Neiges à la première crevasse, puis au champ du milieu
  va([[-1, 15], [6, 15], [13, 18], [18, 20]], 3); va([[38, 20], [42, 20], [47, 17], [51, 15]], 3); va([[13, 18], [12, 22]]); va([[47, 17], [44, 12], [45, 7]]);
  // l'arrivée par le col, à l'ouest
  va([[-1, 41], [7, 41], [16, 44], [26, 41], [36, 43], [44, 40], [50, 38]], 3); va([[20, 43], [19, 50], [13, 55], [10, 61]]); va([[51, 24], [53, 28], [55, 32]], 3);
  // le haut du cirque, au nord-est
  va([[62, 31], [68, 26], [72, 19], [79, 15], [87, 15]]); va([[72, 19], [75, 12], [73, 8]]);
  // au-delà de la deuxième crevasse : l'étang par l'ouest, la corniche par l'est
  va([[62, 47], [61, 51], [55, 52], [48, 55], [43, 58]], 3); va([[61, 51], [69, 46], [77, 40], [86, 34], [93, 31]], 3); va([[43, 64], [42, 69], [47, 74], [55, 75], [62, 71], [69, 67]], 3); va([[95, 36], [98, 43], [95, 50], [88, 54], [82, 59]], 3); va([[98, 43], [104, 46], [106, 52]]); va([[42, 69], [34, 72], [27, 77]]);
  // après la troisième : Aubegivre, en bas
  va([[91, 67], [97, 70], [99, 76], [95, 82], [95, 89]], 3); va([[97, 70], [105, 68], [109, 63]]);
  va([[61, 51], [63, 55]]); va([[50, 18], [51, 21]], 3); va([[47, 13], [44, 9]]); va([[94, 6], [95, 4], [99, 3]]);
  const etang = or(E(52, 69.4, 7.6, 3.4, .2), E(46.6, 67.4, 3, 2.2, .2)), S1 = or(E(25.6, 20.4, 8.4, 3, .14), R(20, 20, 16, 1)), S2 = E(58, 37, 9, 6.4, .16), S3 = E(77, 65, 9, 6.6, .16), S4 = E(94, 15, 8, 5, .16);
  b.paint(etang, 'glace').each(etang, i => { M.path[i] = 1; });
  // chaque salle a été cherchée puis vérifiée : 1, 5, 5 et 8 poussées au moins
  salle(b, or(S1, R(33, 20, 4, 1)), plaques([[21, 18, 2, 1.6]]), ['ng_b1', 24, 20]);
  salle(b, or(S2, R(62, 42, 1, 4)), plaques([]), ['ng_b2', 54, 36]);
  salle(b, or(S3, R(82, 67, 7, 1)), plaques([]), ['ng_b3', 73, 65]);
  salle(b, or(S4, R(94, 9, 1, 3)), plaques([]), ['ng_b4', 91, 16]);
  b.stairs(50, 22, 'n', 3).stairs(43, 60, 'n', 3).stairs(94, 34, 'n', 3); devale(b, 63, 55);
  faille(b, 'ng_f1', [[-3, 31, 2.9], [10, 29, 3.5], [22, 27, 3.8], [31, 24, 3.2], [37, 20, 3.2], [41, 13, 3.8], [40, 5, 3.2], [43, -3, 4.3]], [37, 20], 'e', 'La boule se coince entre les deux lèvres. La neige se tasse. Ça tient.');
  faille(b, 'ng_f2', [[-3, 75, 3.5], [12, 70, 4.1], [24, 61, 3.5], [36, 52, 4.3], [50, 48, 3.5], [62, 46, 3.2], [71, 39, 3.8], [80, 32, 4.3], [88, 26, 3.8], [102, 24, 4.3], [119, 17, 4.3]], [62, 46], 's');
  faille(b, 'ng_f3', [[64, 91, 4.3], [72, 80, 3.8], [82, 75, 4.3], [89, 67, 3.2], [93, 59, 4.1], [102, 57, 3.5], [110, 54, 4.3], [119, 52, 4.3]], [89, 67], 'e');
  faille(b, 'ng_f4', [[84, 11, 2.9], [89, 9, 3.5], [94, 8, 3.2], [100, 9, 3.5], [106, 12, 3.5], [110, 18, 3.2]], [94, 8], 's', 'De l’autre côté, quelque chose brille sous le givre. Personne n’y a posé le pied depuis longtemps.');
  // le refuge, après la dernière crevasse
  b.house({ x: 104, z: 57, w: 6, d: 4, h: 2.4, wall: 'planches', roof: 't_neige', door: 2.5, chimney: true }, 'refuge_neve', 5.5, 7.6); va([[107, 62], [106, 66], [101, 69]]);
  // herbes gelées, loin des salles à boule
  const sur = (k: number, f: Shape): Shape => (x, z) => f(x, z) && h(x, z) === k && !M.solid[b.i(x, z)] && M.path[b.i(x, z)] !== 1 && !M.ramp[b.i(x, z)], pre = or(sur(7, or(E(8, 19, 4, 2, .2), E(43, 22.4, 3.4, 2, .2), E(13, 13, 3, 2, .2), E(51, 12, 3, 2, .2))), sur(5, or(E(30, 38.6, 5, 2, .25), E(24, 45.6, 4, 2, .2), E(9, 44.6, 3, 2, .2), E(66, 24, 2.6, 3, .2), E(77, 18.6, 4, 2, .2), E(53, 55, 4, 2, .2), E(81, 34, 4, 2.4, .2), E(72, 47, 3, 2, .2))), sur(3, or(E(100, 47, 3, 3, .2), E(91, 55, 3.4, 2, .2), E(51, 77.4, 5, 2, .25), E(62, 74, 3, 2, .2), E(36, 74, 3, 2, .2), E(101, 73, 3, 2.4, .2), E(92, 79, 2.4, 3, .2))));
  b.zone(1, 'neige', pre, 'herbe_neige');
  const coins = or(sur(7, or(E(12.6, 23, 2.6, 1.8, .1), E(44.6, 7, 3, 2.2, .1), E(5, 13, 3, 2.4, .1))), sur(5, or(E(10, 61, 3, 2.4, .1), E(73, 8, 3, 2.2, .1), E(99, 3.4, 3, 1.8, .1), E(5, 38.6, 3, 1.6, .1), E(93, 30, 2.6, 2, .1))), sur(3, or(E(106.6, 52, 2.6, 2, .1), E(27, 77, 3, 2.4, .1), E(97, 78, 3, 3, .1), E(107, 64, 3, 1.6, .1))));
  sylve(b, or(coins, etang), PINEDE, SOUSBOIS);
  // au bord des crevasses, rien de haut : on doit voir la fente venir ; ailleurs, le bois laisse place à des barres de roche et de glace
  const fond = G('glace_bleue'), bas = (x: number, z: number) => { for (let j = -3; j < 4; j++) for (let i = -2; i < 3; i++) if (b.in(x + i, z + j) && M.ground[b.i(x + i, z + j)] === fond) return true; return false; };
  M.props = M.props.filter(p => { if (p.id !== 'pin_neige') return true; if (bas(Math.floor(p.x), Math.floor(p.z))) { const u = noise2(p.x * 1.7, p.z * 1.9, 31); p.id = u > .62 ? 'serac_bas' : u > .5 ? 'serac' : u > .3 ? 'congere' : 'pin_enfoui'; p.r = .5; return u > .2; } const n = noise2(p.x * .1, p.z * .13, 33); if (n < .64) return true; const u = noise2(p.x * 2.3, p.z * 1.3, 35); p.id = u > .6 ? 'serac' : u > .34 ? 'rocher_neige' : 'pin_enfoui'; p.r = .5; p.s = .9 + u * .5; return u > .24; });
  // trois culs-de-sac scellés
  const ferme = (id: string, kind: 'rocher_fele' | 'feu' | 'brume', f: Shape) => { const Q: P[] = []; b.each(f, (i, x, z) => { if (!M.solid[i] && !M.ramp[i]) Q.push([x, z]); }); b.block(id, kind, Q); };
  ferme('ng_r', 'rocher_fele', and(R(41, 9, 8, 1), (x, z) => h(x, z) === 7)); ferme('ng_u', 'brume', R(8, 56, 12, 1)); ferme('ng_e', 'feu', R(102, 48, 9, 1));
  b.props('lanterne_neige', [[10, 12], [34, 18], [48, 20], [64, 48], [41, 62], [92, 65], [98, 85], [92, 85]]).props('cloche_neve', [[5, 12], [91, 69], [8, 62]]).props('manchotte_neige', [[29, 17], [61, 30]]).props('trou_peche', [[50, 68], [55, 70]]).props('luge', [[46, 57]]).props('serac', [[66, 41], [85, 35], [88, 63], [39, 16], [30, 50], [106, 7]]).props('bucher_neige', [[103, 62]]).props('glacon', [[97, 31], [64, 53], [41, 23]]).props('congere', [[17, 15], [54, 45], [57, 78], [101, 40]]);
  b.scatter([['herbe_neige', 4], ['etoile_neige', 1]], .05, undefined, { on: ['neige'], gap: 0 }).scatter([['congere', 2], ['houx_neige', 3], ['serac_bas', 1]], .16, pied(b), { edge: true, on: ['neige'] }).scatter([['congere', 1]], .08, bord(etang), { on: ['neige'] });
  b.sign(5, 18, 'NÉVÉ D’AUBEGIVRE\nOuest : Nid-du-Vent.\nSud-est : Aubegivre. Trois crevasses.').sign(21, 23, 'POUR PASSER\nPoussez la boule. Elle roule toute seule.\nSur la neige fraîche, elle grossit.\nAux piquets rouges, elle doit être aussi haute qu’eux.').sign(5, 44, 'COL DES CRÊTES\nOuest : Crêtes d’Ardoise.\nEst : le grand champ de neige.').sign(50, 42, 'DEUXIÈME CREVASSE\nTout droit, la boule est trop petite.\nFaites-lui faire un détour.').sign(86, 62, 'DERNIÈRE CREVASSE\nUne trace ne redonne pas de neige.\nEst : Aubegivre.').sign(99, 81, 'Sud : Aubegivre.\nFermez la porte derrière vous. Quelle porte ? Justement.');
  b.warp(0, 12, .8, 6, 'nid', 69.4, 24.5, 'o').warp(0, 38, .8, 6, 'cretes', 89.4, 20.5, 'o').warp(92, 87.2, 6, .8, 'aubegivre', 44.5, 2.6, 's');
  b.npc({ id: 'fondeuse_ng', look: 'enfant_b:3', x: 23, z: 17, dir: 's', talk: 'fondeuse_ng' }).npc({ id: 'pecheur_ng', look: 'pecheur:4', x: 51, z: 67, dir: 's', talk: 'pecheur_ng' }).npc({ id: 'guide_ng', look: 'montagnard:4', x: 66, z: 51, dir: 'o', talk: 'guide_ng' });
  b.npc({ id: 'ng1', look: 'montagnard:2', x: 11, z: 15, dir: 's', trainer: 'ng1', sight: 5 }).npc({ id: 'ng2', look: 'garde:3', x: 45, z: 20, dir: 'n', trainer: 'ng2', sight: 5 }).npc({ id: 'ng3', look: 'nomade:3', x: 28, z: 42, dir: 's', trainer: 'ng3', sight: 5 }).npc({ id: 'ng4', look: 'fauconniere:2', x: 73, z: 16, dir: 'o', trainer: 'ng4', sight: 5 }).npc({ id: 'ng5', look: 'enfant_a:3', x: 74, z: 44, dir: 's', trainer: 'ng5', sight: 5 }).npc({ id: 'ng6', look: 'archiviste', x: 97, z: 46, dir: 'n', trainer: 'ng6', sight: 5, move: 'guet' }).npc({ id: 'ng7', look: 'pecheur:2', x: 48, z: 73, dir: 'n', trainer: 'ng7', sight: 5 }).npc({ id: 'ng8', look: 'eteigneur', x: 98, z: 73, dir: 'n', trainer: 'ng8', sight: 6 });
  b.chest('ng1', 12, 23, 'baume', 3).chest('ng2', 45, 6, 'prisme_pur', 1).chest('ng3', 10, 62, 'eclat_sagesse', 3).chest('ng4', 73, 7, 'plume_or', 1).chest('ng5', 100, 3, 'breloque_givre', 1).chest('ng6', 107, 51, 'elixir_royal', 1).chest('ng7', 26, 78, 'medaille', 1).chest('ng8', 94, 29, 'astrale', 1).chest('ng9', 110, 64, 'or', 2).chest('ngh1', 55, 67, 'perle', 1, true).chest('ngh2', 53, 11, 'poussiere', 3, true);
  b.trigger(1, 11, 5, 8, 'arrivee_neige', { cond: '!vu_neige' }).trigger(1, 37, 5, 8, 'arrivee_neige', { cond: '!vu_neige' });
  b.trigger(3, 12, 5, 3, 'cloche1', { cond: 'q:cloches==1 & !nc1' }).trigger(89, 69, 6, 3, 'cloche2', { cond: 'q:cloches==1 & !nc2' }).trigger(7, 60, 6, 4, 'cloche3', { cond: 'q:cloches==1 & !nc3' });
  const vus: [number, number][] = [...(M.enigmes ?? []).filter(e => e.sorte !== 'porte'), ...M.chests, ...M.signs, ...M.npcs].map(e => [e.x, e.z]); M.props = M.props.filter(p => p.id !== 'pin_neige' || !vus.some(([x, z]) => Math.abs(p.x - x) < 2 && p.z > z - .5 && p.z < z + 4));
  combler(b, 4, 15, PINEDE, [42, 20], [6, 41], [57, 36], [61, 51], [45, 74], [97, 70], [94, 15], [95, 5], [107, 64], [73, 9], [98, 44] , [12, 22], [10, 60], [45, 7], [106, 52]);
  const fini = b.spawn(4, 15).done();
  finirSalle(b, plaques([[61, 35, 3, 2.4], [50, 31, 3, 1.8]]), R(49, 31, 19, 13), [[54, 34], [61, 41], [59, 33]]);
  finirSalle(b, plaques([[76, 65, 3, 2.5], [81, 70, 2, 2.3]]), R(68, 59, 19, 13), [[73, 66], [72, 69], [83, 65]]);
  finirSalle(b, plaques([[90, 14, 2, 1.7], [94, 11, 3, 2]]), R(86, 10, 17, 11), [[93, 11], [100, 17], [99, 12], [89, 13]]);
  return fini;
};
