import { lueur, MB, R, E, or, not, and, Shape } from '../../world/builder'; import { P, souple, boiser, bord, pied, clairiere, combler } from './outils';
/**
 * Forêt enchantée : la taille d'un arbre dépend de ce qu'il cacherait. Des géants là où l'épaisseur du bois le permet, le plus souvent juste derrière une clairière, le tronc bien en vue ;
 * de vieilles glycines et de grands arbres ensuite ; de jeunes pousses, puis des buissons, au sud des sentiers. Le héros reste toujours visible.
 */
function enchante(b: MB) {
  const m = b.m, ARBRES = ['onirique', 'glycine', 'arbre_lune'], libre = (x: number, z: number) => b.in(x, z) && !m.solid[b.i(x, z)] && !m.water[b.i(x, z)], h = (x: number, z: number) => m.height[b.i(Math.max(0, Math.min(m.w - 1, x)), Math.max(0, Math.min(m.h - 1, z)))];
  /** premier rang praticable au nord, dans la largeur l ; un arbre perché cache plus loin */
  const recul = (p: { x: number; z: number }, l: number, d0 = 1, d1 = 13) => { const X = Math.floor(p.x), Z = Math.floor(p.z), a = h(X, Z); for (let d = d0; d <= d1; d++) for (let i = -l; i <= l; i++) if (libre(X + i, Z - d)) return d - Math.max(0, a - h(X + i, Z - d)) * .6; return d1 + 1; }, vu = (p: { x: number; z: number }) => { const X = Math.floor(p.x), Z = Math.floor(p.z); for (let d = 1; d <= 3; d++) if (libre(X, Z + d)) return d; return 9; };
  const T = m.props.filter(p => ARBRES.includes(p.id)), geants: { x: number; z: number }[] = m.props.filter(p => p.id === 'geant_songe'), deja = geants.length, ote = new Set<unknown>();
  for (const p of T.filter(p => recul(p, 4, 5, 11) > 11 && vu(p) >= 2 && vu(p) < 9).sort((a, c) => vu(a) - vu(c) || a.x - c.x)) { if (geants.some(g => Math.hypot(g.x - p.x, g.z - p.z) < 8) || [...m.signs, ...m.chests, ...m.npcs].some(q => Math.hypot(q.x - p.x, q.z - p.z) < 3.4)) continue; geants.push(p); p.id = 'geant_songe'; p.r = 1.2; p.s = .92 + (geants.length % 3) * .07; for (const q of T) if (q !== p && Math.abs(q.x - p.x) < 2.6 && q.z > p.z - 1.6 && q.z < p.z + 3) ote.add(q); }
  for (const p of T) { if (p.id === 'geant_songe') continue; const d = recul(p, 1); if (d < 2.6) { p.id = 'buisson_reve'; p.r = .36; p.s = 1 + (p.s ?? 1) * .15; } else if (d < 6.6) { if (p.id === 'glycine') p.id = 'onirique'; p.s = Math.max(.6, d / 6.4) * (p.s ?? 1); } }
  // au milieu des fourrés, on ne voit que les cimes : un fût léger suffit
  for (const p of T) if (ARBRES.includes(p.id) && vu(p) > 3 && !libre(Math.floor(p.x) - 1, Math.floor(p.z)) && !libre(Math.floor(p.x) + 1, Math.floor(p.z))) p.id = p.id === 'arbre_lune' ? 'lune_cime' : 'onirique_cime';
  m.props = m.props.filter(p => !ote.has(p)); m.lights.push(...geants.slice(deja).map(g => lueur('geant_songe', g.x, g.z)!).filter(Boolean));
}
/**
 * Bois des Songes : quelqu'un y dort si fort que l'heure elle-même s'assoupit. Le cadran du milieu change l'heure du bois, et les racines s'écartent à la leur.
 *  - l'aube ouvre l'ouest : une racine, une heure, pour comprendre ;
 *  - midi ouvre le sud, où attend un second cadran ; la brune, réglée depuis là-bas, ouvre le vallon du couchant ;
 *  - la nuit ouvre le nord, et le cœur du bois. Au levant, une boucle de sentiers se promène à toute heure.
 */
export const bois_songes = () => {
  const b = new MB('bois_songes', 'Bois des Songes', 'foret', 64, 60, { ground: 'reve', side: 'f_reve', music: 'reve', sub: 'Marcher en dormant, ou l’inverse', seed: 621, amb: 'foret' }); b.m.domaine = 'songes'; b.m.heure = 18.6; b.m.ombre = .3;
  const milieu = E(31, 31, 6, 4.6, .06), ouest = E(9, 31, 5, 5, .1), sud = E(31, 50, 6, 4, .08), couchant = E(10, 51, 5, 4, .1), coeur = E(31, 10.8, 10.4, 5.8, .06), mare: Shape = (x, z) => (Math.abs(x + .5 - 51.5) / 7.2) ** 2.6 + (Math.abs(z + .5 - 17.6) / 5.3) ** 2.6 < 1, alcove = or(R(54, 9, 4, 3), R(55, 12, 2, 1)), va = (p: P[], w = 2) => b.path(souple(p), w, 'sente_reve');
  b.level(or(coeur, R(28, 14, 7, 3)), 2).level(E(52, 47, 6, 4.6, .12), 2); b.lake(mare, 'galets', 'sente_reve');
  va([[63, 30], [57, 31.6], [51, 29.4], [44, 32], [37, 31]], 3); va([[51, 29.4], [51, 24]], 3); va([[51, 25], [45, 24.6], [41, 21], [40, 27], [37, 30]]); va([[51, 25], [57, 24.4], [58, 27], [55, 30]]); va([[51, 29.4], [53, 36], [49, 41], [43, 42], [40, 37], [36, 33]]); va([[53, 36], [58, 38], [59, 44], [57, 52], [50, 54], [45, 51], [43, 42]]); va([[51, 50], [52, 46]]);
  va([[27, 31], [21, 30.6], [14, 31]], 3); va([[31, 35], [30.6, 41], [31, 47]], 3); va([[26, 50.6], [20, 51.4], [14, 51]], 3); va([[10, 47], [9, 41], [9.4, 35]], 3); va([[31, 27], [31, 21], [31, 12]], 3);
  b.stairs(30, 17, 'n', 3).stairs(51, 51, 'n', 2);
  for (const s of [milieu, ouest, sud, couchant, coeur, E(52, 46.6, 4.4, 3), alcove, E(60, 45, 2, 2)]) clairiere(b, s);
  // les murs de bois où s'ouvrent les racines
  const bois: [string, number][] = [['onirique', 6], ['glycine', 2], ['arbre_lune', 1]], ferme = (x: number, z: number, w: number, d: number, trou: Shape) => b.mass(and(R(x, z, w, d), not(trou)), bois);
  ferme(18, 22, 5, 18, R(18, 29, 5, 3)); ferme(22, 40, 19, 4, R(29, 40, 3, 4)); ferme(18, 44, 5, 14, R(18, 50, 5, 3)); ferme(2, 39, 16, 4, R(8, 39, 3, 4)); ferme(20, 19, 22, 4, R(30, 19, 3, 4));
  b.porte('so_p1', 'h:aube', 'racines', [[20, 29], [20, 30], [20, 31]]).porte('so_p2', 'h:zenith', 'racines', [[29, 41], [30, 41], [31, 41]]).porte('so_p3', 'h:crepuscule', 'racines', [[20, 50], [20, 51], [20, 52]]).porte('so_p4', 'h:aube', 'racines', [[8, 41], [9, 41], [10, 41]]).porte('so_p5', 'h:nuit', 'racines', [[30, 21], [31, 21], [32, 21]]);
  b.enigme('cadran', 'so_c0', 31, 30, { txt: 'Un cadran de pierre, tiède comme un oreiller. Quelle heure le bois doit-il rêver ?' }).enigme('cadran', 'so_c1', 34, 50, { txt: 'Le même cadran, ou son reflet. Quelle heure le bois doit-il rêver ?' });
  b.zone(1, 'bois_songes', and(or(E(45, 28, 4, 1.8, .3), E(41, 23, 2.4, 2, .3), E(57, 25.4, 3, 1.4, .3), E(47, 38, 3, 3, .3), E(57, 48, 2.4, 4, .3), E(47, 53, 3, 2, .3), E(28, 34, 2.4, 1.6, .2), E(6, 34, 2.4, 2, .3), E(27, 52, 2.4, 1.6, .2), E(8, 53, 2.6, 1.6, .2)), not(mare)), ['herbe_reve']).zone(2, 'mare2', mare);
  // l'étang gelé : une rive au sud, une alcôve au nord, le bois partout ailleurs ; les rochers arrêtent la glissade
  const berge: Shape = (x, z) => { if (mare(x, z) || alcove(x, z) || z > 22 && x > 49 && x < 53) return false; for (let j = -2; j < 3; j++) for (let i = -2; i < 3; i++) if (mare(x + i, z + j)) return true; return x > 52 && x < 60 && z > 6 && z < 13; };
  b.each(berge, i => { b.m.path[i] = 0; b.m.zone[i] = 0; }).mass(and(berge, (x, z) => z > 17), [['buisson_reve', 1]], 1).mass(and(berge, (x, z) => z < 18), bois, .9);
  b.ecueils([[46, 16], [49, 15], [50, 19], [51, 20], [52, 18], [53, 21], [54, 18], [56, 16]]).enigme('gel', 'so_etang', 51, 17, { si: 'h:nuit' });
  b.border(bois, 4); boiser(b, bois, () => false, { nord: 2, cote: 2, sud: 2 });
  b.prop('arbre_reve', 31.5, 5, { r: 1.5, rot: 0, flip: false }); for (const [x, z] of [[24.6, 10.4], [38.4, 10.4], [26.6, 14], [36.4, 14], [6, 27.6], [13, 34], [35.6, 47.6], [6.6, 49], [48.6, 45.4], [55, 44.6]] as P[]) b.prop('champi_bleu', x, z, { s: .9 }); for (const [x, z] of [[27.6, 28.6], [35.4, 28.6], [27.4, 33.6], [35.6, 33.8]] as P[]) b.prop('menhir', x, z, { s: .85 });
  b.props('souche_lampe', [[41, 34], [55, 27], [45, 44], [57, 35]]).deco([['lit', 8, 29], ['tabouret', 28, 49], ['banc', 55, 47.4], ['lampe', 9.6, 28.6], ['horloge', 12, 54]]);
  b.scatter([['herbe_reve', 6], ['petits_champi', 2], ['fleurs_b', 3]], .22).scatter([['champi_bleu', 2], ['souche', 1]], .02, undefined, { gap: 1 }).scatter([['roseaux', 1]], .4, bord(mare)).scatter([['rocher2', 1], ['buisson_reve', 2]], .2, pied(b), { edge: true });
  b.sign(60, 28, 'BOIS DES SONGES\nLe bois s’ouvre à l’heure qu’il est.\nSi l’heure ne convient pas, en changer.').sign(27, 26.6, 'Aube : ouest. Midi : sud. Nuit : nord.\nPour la brune, il faut déjà être de l’autre côté.').sign(48, 26, 'L’ÉTANG QUI DORT\nIl ne prend que la nuit. Qui s’y lance file tout droit\njusqu’au premier rocher.');
  b.warp(63.2, 28, .8, 5, 'saules', 2.4, 40.5, 'e');
  b.npc({ id: 'reve_fosco', look: 'fermier:3', x: 8, z: 32, dir: 'e', talk: 'reve_fosco', show: '!so_fosco' }).npc({ id: 'reve_lin', look: 'enfant_a:2', x: 31, z: 51, dir: 'n', talk: 'reve_lin', show: '!so_lin' }).npc({ id: 'reve_sel', look: 'ancien:3', x: 9, z: 52, dir: 'e', talk: 'reve_sel', show: '!so_sel' }).npc({ id: 'promeneuse_so', look: 'ancienne', x: 56, z: 33, dir: 'n', talk: 'promeneuse_songes' });
  b.npc({ id: 'bs1', look: 'sorciere', x: 57, z: 26, dir: 'o', trainer: 'bs1', sight: 3, move: 'guet' }).npc({ id: 'bs2', look: 'nomade:2', x: 51, z: 40, dir: 'n', trainer: 'bs2', sight: 3, move: 'guet' }).npc({ id: 'somnours', look: '', creature: 'Somnours', size: 1.3, x: 31, z: 8, dir: 's', talk: 'somnours', show: '!somnours_vu' });
  b.block('bs_f', 'feu', [[51, 52], [52, 52]]).chest('bs1', 57, 10, 'reserve', 1).chest('bs7', 54, 10, 'poussiere', 4).chest('bs2', 52, 45, 'sangle_res', 1).chest('bs3', 5, 30, 'echo', 3).chest('bs4', 36, 10, 'or', 2).chest('bs5', 11, 49, 'eveil', 3).chest('bs6', 27, 48, 'heures', 2).chest('bsh1', 60, 45, 'perle', 1, true).chest('bsh2', 42, 23, 'miel', 2, true);
  b.trigger(29, 24, 5, 1.4, 'barrage_songes', { cond: 'q:songes<3' });
  b.trigger(29, 13.4, 5, 1.2, 'arbre_reve', { cond: '!vu_arbre' });
  combler(b, 58, 30.6, bois);
  // au cœur des fourrés, les cimes se touchent déjà : un arbre sur deux suffit, et la carte reste légère à afficher
  { const m = b.m, bord = (x: number, z: number) => { for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const X = Math.floor(x) + i, Z = Math.floor(z) + j; if (X >= 0 && Z >= 0 && X < m.w && Z < m.h && !m.solid[Z * m.w + X]) return true; } return false; }; let q = 0; const ote = new Set(m.props.filter(p => bois.some(([id]) => id === p.id) && !bord(p.x, p.z) && q++ % 2 === 1)), eteints = new Set([...ote].map(p => JSON.stringify(lueur(p.id, p.x, p.z)))); m.props = m.props.filter(p => !ote.has(p)); m.lights = m.lights.filter(l => !eteints.has(JSON.stringify(l))); }
  enchante(b); return b.spawn(58, 30.6).pli([[18, 38, 20, 22, 40]], [21, 4, 41, 20]).done();
};
