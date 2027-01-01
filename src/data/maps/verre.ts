import { MB, R, E, or, and, not, ruban, Shape } from '../../world/builder'; import { P, souple, bord, pied, sylve } from './outils'; import { noise2 } from '../../core/rng'; import { PINEDE, SOUSBOIS } from './neige';
const L = (p: [number, number, number][]) => { const q = souple(p.map(([x, z]): P => [x, z])); return ruban(q.map(([x, z]): [number, number, number] => { let w = 0, s = 0; for (const [a, c, v] of p) { const k = 1 / (1 + Math.hypot(a - x, c - z) ** 3); w += k * v; s += k; } return [x, z, w / s]; })); };
/**
 * Un jardin clos : des carrés de deux cases entre des haies en espalier, et des passages. `plan` liste les passages ouverts d'un carré à l'autre (« 0010 » = du carré 0,0 au carré 1,0) ;
 * « 0010:14-22 » y pose un rang de fleurs de verre, ouvert du quatorzième au vingt-deuxième pas. On entre par le bas, colonne `en`, et l'on sort par le haut, colonne `so`.
 */
export function clos(b: MB, id: string, ox: number, oz: number, C: number, K: number, en: number, so: number, plan: string, o: { txt?: string; txt2?: string } = {}) {
  const W = C * 3 + 1, H = K * 3 + 3, g = new Set<string>(), k = (x: number, z: number) => x + ',' + z; for (let z = 1; z < H - 1; z++) for (let x = 0; x < W; x++) if (x % 3 === 0 || (z - 1) % 3 === 0) g.add(k(x, z)); for (const d of [1, 2]) { g.delete(k(so * 3 + d, 1)); g.delete(k(en * 3 + d, H - 2)); }
  b.each(R(ox, oz, W, H), i => { b.m.path[i] = 2; }); let n = 0;
  for (const q of plan.split(' ')) { const [e, w] = q.split(':'), [x, y, X, Y] = [...e].map(Number), L: P[] = x !== X ? [[X * 3, y * 3 + 2], [X * 3, y * 3 + 3]] : [[x * 3 + 1, Y * 3 + 1], [x * 3 + 2, Y * 3 + 1]]; for (const [a, c] of L) { g.delete(k(a, c)); if (w) b.enigme('porte', `${id}_${n++}`, ox + a, oz + c, { aspect: 'givrine', air: id, si: 'e_' + id, quand: w.split('-').map(Number) as [number, number] }); } }
  for (const q of g) { const [x, z] = q.split(',').map(Number), seul = (a: number, c: number) => !g.has(k(x + a, z + c)), rot = x % 3 === 0 && (z - 1) % 3 && !(seul(0, 1) && seul(0, -1)) ? 90 : 0; b.m.solid[b.i(ox + x, oz + z)] = 1; for (const [v, c] of [['haie_verre', '!e_' + id], ['haie_aube', 'e_' + id]]) b.prop(v, ox + x + .5, oz + z + .5, { r: .46, rot, flip: false, tag: 'salle', show: c }); }
  // la haie du bas file jusqu'au vide, des deux côtés : on ne contourne pas un jardin
  for (const [x0, pas] of [...(id === 'vv_a1' ? [] : [[ox - 1, -1]]), [ox + W, 1]]) for (let x = x0, z = oz + H - 2; b.in(x, z) && !b.m.water[b.i(x, z)] && !(b.m.solid[b.i(x, z)] && b.m.height[b.i(x, z)] < 2); x += pas) { b.m.solid[b.i(x, z)] = 1; for (const [v, c] of [['haie_verre', '!e_' + id], ['haie_aube', 'e_' + id]]) b.prop(v, x + .5, z + .5, { r: .46, rot: 0, flip: false, tag: 'salle', show: c }); }
  for (let x = 0; x < C; x++) for (let z = 0; z < K; z++) for (let n = 0; n < 3; n++) { const q = (a: number) => noise2(ox + x * 7.3 + n * 3.1, oz + z * 5.7 + a * 9.3, 12 + a); b.prop(['fleurs', 'fleurs_b', 'etoile_neige'][Math.floor(q(1) * 3)], ox + x * 3 + 1.25 + (n % 2) * .9 + q(2) * .55, oz + z * 3 + 2.25 + (n ? .9 : 0) + q(3) * .55, { r: 0, flip: false, tag: 'salle', show: 'e_' + id }); }
  b.enigme('aurore', id, ox + en * 3, oz + H - 1, { vers: [ox + so * 3 + 1, oz], ...o }); return { dans: R(ox - 1, oz - 1, W + 2, H + 2), W, H };
}
/**
 * Le Verger de Verre, où dort Aubelyre : un verger entier pris dans la glace, au bord du vide.
 *  - on arrive du nord par le haut, d'où l'on voit déjà le grand pommier, de l'autre côté du gouffre de mer ; on descend à l'ouest, et l'on remonte à l'est, de terrasse en terrasse ;
 *  - trois jardins clos : la pierre d'aube lâche la lumière, qui marche au pas du Veilleur. Les fleurs s'ouvrent devant lui et se referment derrière ;
 *  - de moins en moins de monde : deux dresseurs en haut, une cabane en bas, puis plus personne ;
 *  - chaque jardin traversé reste en fleurs : le verger revient à la vie derrière soi.
 */
export const verger_verre = () => {
  const b = new MB('verger_verre', 'Le Verger de Verre', 'neige', 77, 82, { ground: 'neige', side: 'f_neve', music: 'reve', sub: 'Un printemps mis de côté', seed: 1409, amb: 'neige' }), M = b.m, va = (p: P[], w = 2, g = 'neige_tassee') => b.path(souple(p), w, g); M.domaine = 'verger_verre';
  const nord = L([[15, -3, 11], [15, 5, 13], [12, 12, 15], [15, 19, 11]]), milieu = or(L([[17, 23, 13], [14, 30, 15], [18, 38, 15], [13, 45, 12]]), L([[14, 30, 10], [6, 36, 8], [5, 42, 6]]), R(5, 34, 12, 8)), anse: Shape = (x, z) => z < 59 && z > 44 && x > 20 + Math.sin(z * .7) && x < 27 + Math.sin(z * 1.1) * .9, bas = and(or(L([[14, 48, 13], [17, 57, 15], [24, 66, 15], [32, 70, 12]]), E(31, 64, 13, 9.6, .14), L([[36, 70, 12], [44, 71, 8]])), not(anse), (x, z) => z > 44);
  const t2 = or(E(42, 46.5, 14.6, 9.4, .1), L([[30, 50, 8], [40, 52, 9]])), t3 = or(E(53, 27, 15.6, 11.4, .1), L([[46, 33, 9], [56, 34, 8]])), cime = or(E(56, 8.6, 14.4, 8, .08), R(50, 10, 12, 6));
  for (const [s, h] of [[() => true, 1], [nord, 7], [milieu, 5], [bas, 3], [t2, 5], [t3, 7], [cime, 9]] as [Shape, number][]) b.level(s, h);
  // les terres des escaliers
  for (const [x, z, w, d, h] of [[13, 16, 6, 5, 7], [13, 21, 6, 5, 5], [10, 42, 6, 5, 5], [10, 47, 6, 5, 3], [32, 52, 8, 4, 5], [32, 56, 8, 4, 3], [42, 35, 8, 3, 7], [42, 38, 8, 4, 5], [52, 14, 8, 3, 9], [52, 17, 8, 4, 7]] as number[][]) b.level(R(x, z, w, d), h);
  const terres = or(R(13, 16, 6, 10), R(10, 42, 6, 10), R(32, 52, 8, 8), R(42, 35, 8, 7), R(52, 14, 8, 7)), sol = or(nord, milieu, bas, t2, t3, cime, terres), mer = not(sol);
  b.stairs(14, 21, 'n', 3).stairs(11, 47, 'n', 3).stairs(35, 56, 'n', 2).stairs(45, 38, 'n', 2).stairs(55, 17, 'n', 2); b.lake(mer, 'glace_bleue');
  va([[16, -1], [16, 5], [12, 10], [13, 15], [15.5, 20]], 3); va([[15.5, 23], [17, 28], [13, 33], [17, 38], [15, 42], [12.5, 46]], 3); va([[13, 50], [14, 55], [19, 60], [23, 66], [27, 68]], 3); va([[14, 31], [8, 36], [6, 41]]);
  const a = clos(b, 'vv_a1', 22, 58, 5, 2, 1, 4, '1011:16-24 1020 1121:18-26 2021 2030:9-19 2131:3-11 3031:12-22 3040:6-14 3141:14-24 4041:16-26 0111:1-8 0001 0010:3-13', { txt: 'La pierre se réchauffe. À tes pieds, une lueur rose attend, comme un chien qui attend qu’on sorte. Elle avancera quand tu avanceras, et du même pas.', txt2: 'Le premier jardin s’ouvre d’un coup, des haies jusqu’aux branches. Derrière toi, il fait printemps.' });
  const c = clos(b, 'vv_a2', 32, 40, 6, 3, 1, 4, '1011 1020:28-36 1112:17-25 1121 1222:30-38 2021:23-31 2030 2122:9-19 2131:27-35 2232:11-21 3031 3040:13-21 3132:14-24 3141 3242:7-15 4041:3-11 4050:28-38 4142:19-29 4151:5-13 4252 5051:26-36 5152:23-33 0212:1-8 0102 0111:3-13 0001 0010', { txt2: 'Deux jardins. En bas, sur la mer, la glace a pris la couleur des pêches.' });
  const d = clos(b, 'vv_a3', 42, 19, 7, 4, 2, 4, '1011 1020:15-25 1112:30-38 1121:35-43 1213:22-30 1222 1323:1-8 2021:18-28 2030:43-51 2122:31-39 2131:20-30 2223:19-27 2232:39-47 2333:35-43 3031 3040:5-13 3132:40-48 3141 3233 3242 3343 4041:5-13 4050:48-58 4142:2-10 4151:26-36 4243:27-35 4252 4353 5051:18-26 5060 5152:30-40 5161:11-19 5253:33-43 5262:3-11 5363:35-45 6061:43-53 6162 6263:37-47 0313 0203:4-14 0102:7-17 0001:10-20 0010 0212 0111:33-41', { txt2: 'Tout le verger est en fleurs. Il ne reste qu’un arbre de verre, tout en haut. Le plus grand.' });
  va([[26, 67], [30, 68.4], [36, 69], [42, 71]]);
  // la cabane : la dernière personne avant le verger
  b.house({ x: 13, z: 62, w: 6, d: 4, h: 2.4, wall: 'planches', roof: 't_neige', door: 2.5, chimney: true }, 'cabane_verre', 5.5, 7.6); va([[16, 66.4], [18, 68], [23, 67]]);
  // l'éperon de l'ouest, derrière son rocher
  const F: P[] = []; b.each((x, z) => z === 37 && x < 11 && sol(x, z), (i, x, z) => { if ([-1, 0, 1].some(a => M.path[i + a] === 1)) F.push([x, z]); }); b.block('vv_r', 'rocher_fele', F);
  // le haut : une allée, deux rangs de pommiers, et le grand arbre
  va([[56, 15.5], [56, 11]], 3); const deux = (v: string, f: string, si: string, Q: P[], o: any = {}) => { for (const [x, z] of Q) for (const s of [-1, 1]) for (const [id, k] of [[v, '!' + si], [f, si]]) b.prop(id, 56 + s * x, z, { flip: false, tag: 'salle', show: k, ...o }); };
  for (const [id, k] of [['grand_pommier', '!vv_grand'], ['grand_pommier_aube', 'vv_grand']]) b.prop(id, 56, 5.6, { r: 1.1, flip: false, tag: 'salle', show: k });
  deux('pommier_verre', 'pommier_aube', 'vv_grand', [[7.4, 12], [10.4, 8.4], [10, 4.4]]); for (const [id, k] of [['arche_verre', '!e_vv_a3'], ['arche_aube', 'e_vv_a3']]) b.prop(id, 56, 14.4, { rot: 0, flip: false, tag: 'salle', show: k });
  for (const s of [-1, 1]) b.prop('lanterne_neige', 56 + s * 4.5, 15, { rot: 0 });
  // les pommiers des bords : chacun suit son jardin
  const semis = (jar: { dans: Shape }, s: Shape, id: string, Q: P[]) => { for (const [x, z] of Q) if (s(Math.floor(x), Math.floor(z)) && !jar.dans(Math.floor(x), Math.floor(z))) for (const [v, k] of [['pommier_verre', '!e_' + id], ['pommier_aube', 'e_' + id]]) b.prop(v, x, z, { flip: false, tag: 'salle', show: k, s: .9 + noise2(x * 3, z * 3, 5) * .35 }); };
  semis(a, bas, 'vv_a1', [[20.4, 61], [41, 60.6], [42.6, 64.4], [30, 57], [25.4, 56.6]]); semis(c, t2, 'vv_a2', [[30.4, 46], [53.4, 43.6], [54.4, 48], [38.6, 38.6], [52.4, 52.4]]); semis(d, t3, 'vv_a3', [[40.4, 24], [39.6, 28.4], [66.4, 22.4], [67, 28], [47.4, 17.6], [65.4, 33]]);
  // le bois de l'ouest
  const allee: Shape = (x, z) => [-1, 0, 1].some(i => [-1, 0, 1].some(j => b.in(x + i, z + j) && M.path[b.i(x + i, z + j)] === 1)); b.zone(1, 'neige', and(or(and(milieu, (x, z) => z > 25 && z < 41 && x > (z > 35 ? 13 : 9)), and(nord, (_x, z) => z > 3 && z < 15)), not(allee)), ['herbe_neige'], .5);
  const clair = or(E(5, 41.6, 2.6, 2, .1), E(22, 23.5, 2.6, 2, .2), E(43, 71, 3, 1.8, .2)); sylve(b, or(clair, (x, z) => x > 21 && z < 72 || x > 26 && z < 60), PINEDE, SOUSBOIS); b.each((x, z) => z === 37 && x < 12 && sol(x, z), (i, x, z) => { if (M.solid[i] || F.some(f => f[0] === x)) return; M.solid[i] = 1; b.prop(x % 2 ? 'houx_neige' : 'rocher_neige', x + .5, z + .5, { r: .44, tag: 'salle' }); });
  b.scatter([['congere', 3], ['houx_neige', 3], ['pin_enfoui', 2]], .2, and(or(pied(b), bord(mer)), sol, not(or(cime, a.dans, c.dans, d.dans))), { edge: true, on: ['neige'] }).scatter([['etoile_neige', 2], ['herbe_neige', 2]], .07, and(sol, not(E(56, 11, 7, 5.4, 0))), { on: ['neige'], gap: 0 });
  // des glaces à la dérive, serrées contre les falaises, rares au large
  for (const [x, z, n] of [[27, 20, 5], [30.5, 33, 4], [64, 41, 6], [58, 54, 4], [50, 76, 3], [7, 56, 4], [3, 22, 3], [33, 9, 4], [72, 31, 3], [69, 62, 3]]) for (let k = 0; k < n; k++) { const a = k * 2.4 + x, r = .5 + k * .62, X = x + Math.cos(a) * r, Z = z + Math.sin(a) * r * .8; if (b.in(Math.floor(X), Math.floor(Z)) && M.water[b.i(Math.floor(X), Math.floor(Z))]) b.prop(k ? 'serac_bas' : 'serac', X, Z, { r: .4, s: k ? .5 + noise2(x + k * 4, z, 3) * .55 : .95, rot: Math.round(a * 60) % 360, tag: 'salle' }); }
  b.sign(18, 3, 'LE VERGER DE VERRE\nGelé en une nuit, il y a trois cents nuits.\nNe cueillez rien. Rien ne se laisse cueillir.').sign(29, 69, 'LA PIERRE D’AUBE\nElle ne s’allume qu’au matin.\nSa lumière marche au pas. Le tien.').sign(20, 67, 'CABANE DU VERGER\nFrapper avant l’aube.\nAprès aussi, du coup.');
  b.beacon('verger_verre', 30, 71);
  b.warp(10, 0, 12, .8, 'aubegivre', 53.5, 75.8, 'n');
  b.npc({ id: 'vv1', look: 'fauconniere:3', x: 9, z: 12, dir: 'e', trainer: 'vv1', sight: 5 }).npc({ id: 'vv2', look: 'nomade:2', x: 19, z: 35, dir: 'o', trainer: 'vv2', sight: 5 });
  b.npc({ id: 'aubelyre', look: 'ancien', x: 55.5, z: 10.6, dir: 's', talk: 'aubelyre', creature: 'Aubelyre', size: 1.5, show: 'vv_grand & !aubel_pris' } as any);
  b.chest('vv1', 5, 42, 'prisme_pur', 1).chest('vv2', 43, 71, 'elixir', 2).chest('vv3', 33, 42, 'astrale', 1).chest('vv4', 46, 27, 'brasier', 1).chest('vvh1', 30, 43, 'poussiere', 5, true);
  b.trigger(10, 3, 12, 2, 'arrivee_verre', { cond: '!vu_verre' }).trigger(50, 12, 12, 1, 'eveil_pommier', { cond: 'e_vv_a3 & !vv_grand' });
  return b.spawn(16, 2.4).done();
};
