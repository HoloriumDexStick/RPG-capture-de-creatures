// Gestes communs aux cartes : sentiers souples, collines, sous-bois, rives.
import { noise2 } from '../../core/rng'; import { MB, Shape, reach } from '../../world/builder'; import type { Dir } from '../../world/dir';
export type P = [number, number];
/** un sentier souple : les points donnés sont arrondis, jamais reliés par des traits droits */
export const souple = (p: P[]): P[] => { const g = (i: number) => p[Math.max(0, Math.min(p.length - 1, i))], o: P[] = []; for (let i = 0; i < p.length - 1; i++) for (let t = 0; t < 8; t++) { const w = t / 8, [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)], f = (j: 0 | 1) => .5 * (2 * b[j] + (c[j] - a[j]) * w + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * w * w + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * w * w * w); o.push([f(0), f(1)]); } return [...o, p[p.length - 1]]; };
/** étage de colline : large et trapu, aux bords ondulés */
export const etage = (cx: number, cz: number, rx: number, rz: number): Shape => (x, z) => { const u = Math.abs(x + .5 - cx + Math.sin(z * .33 + cx) * .9) / rx, v = Math.abs(z + .5 - cz + Math.sin(x * .27 + rz) * .8 + Math.sin(x * .61) * .4) / rz; return u ** 5 + v ** 5 < 1; };
/** les cases qui touchent une forme sans en faire partie */
export const bord = (s: Shape): Shape => (x, z) => !s(x, z) && [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1]].some(([i, j]) => s(x + i, z + j));
/** la case est au pied d'un talus */
export const pied = (b: MB): Shape => (x, z) => z > 0 && b.m.height[b.i(x, z - 1)] > b.m.height[b.i(x, z)];
/** le bois remplit tout ce qui est loin d'un chemin, d'un talus, de l'eau et des herbes, sans jamais cacher le chemin au sud */
export function boiser(b: MB, L: [string, number][], garde: Shape = () => false, o: { nord?: number; cote?: number; sud?: number } = {}) {
  const { nord = 4, cote = 2, sud = 2 } = o, H = b.m.height, loin: Shape = (x, z) => { const h = H[b.i(x, z)]; for (let j = -nord; j <= sud; j++) for (let i = -cote; i <= cote; i++) if (b.in(x + i, z + j)) { const k = b.i(x + i, z + j); if (b.m.path[k] || b.m.ramp[k] || H[k] !== h) return false; } return true; };
  const S = new Set<number>(); b.each((x, z) => loin(x, z) && !b.m.water[b.i(x, z)] && !b.m.zone[b.i(x, z)] && !b.m.solid[b.i(x, z)] && !garde(x, z), i => { S.add(i); }); return b.mass((x, z) => S.has(b.i(x, z)), L);
}
/**
 * Bois plein : on ne marche que sur les sentiers (élargis d'une case), les escaliers, les herbes hautes et les clairières données. Tout le reste est une masse d'arbres, sans aucun trou.
 * Au sud d'un chemin, au pied d'une falaise et au bord de l'eau, les premiers rangs restent bas (davantage si le bois domine le chemin) : on voit toujours le héros, et le relief. À poser après les chemins, les herbes et les maisons, avant les semis.
 */
export function sylve(b: MB, sol: Shape, L: [string, number][], bas: [string, number][] = [['buisson', 4], ['fougere', 3], ['buisson_baies', 1]]) {
  const m = b.m, eau = (x: number, z: number) => b.in(x, z) && m.water[b.i(x, z)] > 0, pas = (x: number, z: number) => b.in(x, z) && (m.path[b.i(x, z)] === 1 || m.ramp[b.i(x, z)] > 0), bati = new Uint8Array(b.W * b.H), S = new Uint8Array(b.W * b.H);
  for (const h of m.buildings) b.each((x, z) => x >= h.x - 1 && x <= h.x + h.w && z >= h.z - 2 && z <= h.z + h.d, i => { bati[i] = 1; });
  // la lisière déjà plantée recule elle aussi : jamais un grand arbre juste devant un chemin
  const rangs = L.some(([id]) => ['pin', 'pin_neige', 'palmier', 'sapin'].includes(id)) ? 3 : 2, ouverte = (x: number, z: number) => b.in(x, z) && !m.solid[b.i(x, z)] && !m.water[b.i(x, z)] && (pas(x, z) || pas(x - 1, z) || pas(x + 1, z)), pres = (x: number, z: number, ok: Shape) => [1, 2, 3, 4, 5, 6].some(j => b.in(x, z - j) && j <= rangs + Math.ceil((m.height[b.i(x, z)] - m.height[b.i(x, z - j)]) * 1.2) && ok(x, z - j)), devant = (x: number, z: number) => pres(x, z, ouverte), grands = new Set(L.map(([id]) => id));
  m.props = m.props.filter(p => { const x = Math.floor(p.x), z = Math.floor(p.z); if (!grands.has(p.id) || !b.in(x, z) || !m.solid[b.i(x, z)] || !devant(x, z)) return true; m.solid[b.i(x, z)] = 0; return false; });
  const pose = m.props.filter(p => (p.r ?? 0) > .2), pris: Shape = (x, z) => pose.some(p => Math.abs(p.x - x - .5) < 1.1 && Math.abs(p.z - z - .5) < 1.1);
  const libre: Shape = (x, z) => { const i = b.i(x, z); if (m.path[i] || m.ramp[i] || m.water[i] || m.zone[i] || sol(x, z)) return true; for (let j = -1; j < 2; j++) for (let k = -1; k < 2; k++) if (pas(x + k, z + j)) return true; return false; };
  b.each((x, z) => !libre(x, z) && !m.solid[b.i(x, z)], i => { S[i] = 1; });
  b.each((x, z) => S[b.i(x, z)] > 0, (i, x, z) => { m.solid[i] = 1; m.zone[i] = 0; if (bati[i] || pris(x, z)) return; const vu = pres(x, z, (a, c) => !S[b.i(a, c)] && !m.solid[b.i(a, c)]) || [1, 2].some(j => b.in(x, z - j) && m.height[b.i(x, z - j)] > m.height[i]) || eau(x + 1, z) || eau(x - 1, z) || eau(x, z - 1) || eau(x, z + 1); if (vu ? !b.r.chance(.95) : (x + z * 2) % 2 && !b.r.chance(.2)) return; const T = vu ? bas : L, e = vu ? .85 : .5; const id = b.r.weighted(T.map(([id, w]) => ({ id, w }))).id, /* un bouleau monte plus haut que les autres : il lui faut un rang de recul de plus */ gene = !vu && id === 'bouleau' && [-1, 0, 1].some(k => [3, 4].some(j => b.in(x + k, z - j) && !m.solid[b.i(x + k, z - j)] && !S[b.i(x + k, z - j)])); b.prop(gene ? bas[0][0] : id, x + .5 + (b.r.next() - .5) * e, z + .5 + (b.r.next() - .5) * e, { s: (vu ? .9 : .95) + b.r.next() * .25 }); }); return b;
}
/** haie taillée : un mur de buis, case par case, comme dans le labyrinthe */
export const haie = (b: MB, s: Shape) => b.each((x, z) => s(x, z) && !b.m.ramp[b.i(x, z)] && !b.m.solid[b.i(x, z)], (i, x, z) => { b.m.path[i] = 2; b.m.solid[i] = 1; b.m.zone[i] = 0; b.prop('haie', x + .5, z + .5, { r: .3 }); });
/** clairière : un coin que ni la lisière ni le bois ne referment (à poser avant eux) */
export const clairiere = (b: MB, s: Shape) => b.each(s, i => { b.m.path[i] ||= 2; b.m.solid[i] = 0; });
/** pente à dévaler le long d'un talus de deux niveaux : un gradin est posé au pied, on descend en deux bonds */
export function devale(b: MB, x: number, z: number, w = 2) {
  const H = b.m.height, haut = (z: number) => H[b.i(x, z)]; while (haut(z + 1) === haut(z)) z++; const bas = haut(z + 1); b.each((X, Z) => Z > z && ((X + .5 - x - w / 2) / (3.1 + w / 2)) ** 2 + ((Z + .5 - z - 3) / 2.7) ** 2 < 1, i => { if (H[i] === bas) H[i] = bas + 1; }); return b.saut(x, z, w).saut(x, z + 5, w);
}
/** dernier passage : un bout de terrain que personne ne peut atteindre est rendu au bois, plutôt que de laisser croire qu'on y va */
export function combler(b: MB, x: number, z: number, L: [string, number][], ...autres: [number, number][]) {
  const m = b.m, at = reach(m, x, z, { open: true, water: true }), pris = new Set<number>(); for (const p of m.props) if ((p.r ?? 0) > .2) for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) pris.add(b.i(Math.floor(p.x) + i, Math.floor(p.z) + j));
  for (const [a, c] of autres) reach(m, a, c, { open: true, water: true }).forEach((v, i) => { if (v) at[i] = 1; }); // un semis encore serré peut couper un passage : on repart aussi de l'autre côté
  return b.mass((X, Z) => { const i = b.i(X, Z); return !at[i] && !m.solid[i] && !m.path[i] && !pris.has(i) && !m.glisse?.[i]; }, L, .7);
}
/** alcôve au mur du fond : deux cloisons, un passage fermé par un rideau ou une grille ; on n'y entre que par devant */
export const alcove = (b: MB, x: number, id?: string, si?: string, aspect = 'rideau') => { for (const X of [x - 1, x + 1]) if (X > 0 && X < b.W - 1) b.m.solid[b.i(X, 3)] = 1; b.m.path[b.i(x, 3)] = b.m.path[b.i(x, 4)] = 1; for (const X of [x - .22, x + 1.22]) b.prop('cloison', X, 3.7, { r: 0, rot: 0 }); return id ? b.porte(id, si!, aspect, [[x, 4]]) : b; };
/** rangée de rochers qui ferme pour de bon : seules les cases `sauf` restent ouvertes, pour l'obstacle ; elle ne sort pas de la terrasse de niveau `h` */
export const barre = (b: MB, s: Shape, sauf: [number, number][], L: [string, number][], h?: number) => { const f: Shape = (x, z) => s(x, z) && (h === undefined || b.m.height[b.i(x, z)] === h) && !sauf.some(([a, c]) => a === x && c === z); b.each(f, i => { if (!b.m.ramp[i]) b.m.path[i] = 0; }); return b.mass(f, L, .9); };
/** escalier d'intérieur au mur du fond, vers un autre étage */
export const escalier = (b: MB, x: number, sens: 'haut' | 'bas', to: string, tx: number, tz: number) => { alcove(b, x); return b.prop('escalier_' + sens, x + .5, 3.72, { r: 0, rot: 0 }).warp(x + .1, 3.2, .8, .7, to, tx, tz, 'n', { sound: 'porte' }); };
/** grotte à plusieurs étages : chaque forme est une terrasse à son niveau (la dernière l'emporte) ; la paroi suit le niveau du sol voisin */
export function strates(b: MB, L: [Shape, number][]): Shape {
  const m = b.m, sol = fige(b, (x, z) => x > 0 && z >= 0 && x < b.W - 1 && L.some(([s]) => s(x, z))); for (const [s, h] of L) b.level((x, z) => sol(x, z) && s(x, z), h);
  // une paroi monte haut derrière et sur les côtés, mais reste basse devant : elle ne cache jamais le héros
  const H = (x: number, z: number) => b.in(x, z) && sol(x, z) ? m.height[b.i(x, z)] : 0; b.each((x, z) => !sol(x, z), (i, x, z) => { const n = Math.max(H(x, z - 1), H(x, z - 2), H(x, z - 3)), s = Math.max(H(x, z + 1), H(x, z + 2)); let c = 0; for (let j = -2; j <= 2; j++) for (let k = -2; k <= 2; k++) c = Math.max(c, H(x + k, z + j)); m.solid[i] = 1; m.height[i] = n ? Math.max(n + 1, s && s + 2) : c ? c + 3 : 4; m.ground[i] = b.void(); }); return sol;
}
/**
 * Carte taillée dans la roche, à ciel ouvert : on ne marche que dans les couloirs et les cirques donnés, chacun à son niveau (le dernier l'emporte). Tout le reste est falaise pleine.
 * Le rebord du sud reste bas, pour ne jamais cacher le héros ; le plateau, au-dessus, porte des rochers et des arbres.
 */
export function tailler(b: MB, L: [Shape, number][], toit: (x: number, z: number) => string, semis: (x: number, z: number) => [string, number][], /** niveau du plateau au sud : sans lui, le dernier rang se prolonge et y creuse des tranchées toutes droites */ rase = 0): Shape {
  const m = b.m, sol: Shape = (x, z) => b.in(x, z) && L.some(([s]) => s(x, z)), H0 = new Uint8Array(b.W * b.H); for (const [s, h] of L) b.level(s, h).each(s, i => { H0[i] = h; });
  const at = (x: number, z: number) => b.in(x, z) ? H0[b.i(x, z)] : 0, haut = new Uint8Array(b.W * b.H), q: number[] = [];
  b.each((x, z) => !H0[b.i(x, z)], (i, x, z) => { const n = Math.max(at(x, z - 1), at(x, z - 2)), s = Math.max(at(x, z + 1), at(x, z + 2)); let c = 0; for (let j = -2; j <= 2; j++) for (let k = -2; k <= 2; k++) c = Math.max(c, at(x + k, z + j)); if (n) haut[i] = Math.max(n + 1, s && s + 2); else if (c) haut[i] = c + 2; if (haut[i]) q.push(i); });
  for (let k = 0; k < q.length; k++) { const i = q[k], x = i % b.W, z = i / b.W | 0; for (const [a, c] of [[0, -1], [1, 0], [-1, 0], [0, 1]]) { if (!b.in(x + a, z + c)) continue; const j = b.i(x + a, z + c); if (H0[j] || haut[j]) continue; haut[j] = Math.max(haut[i], Math.min(6, at(x, z - 2) + 3)); q.push(j); } }
  // loin des chemins, les plateaux ondulent : une falaise ne file jamais en ligne droite jusqu'au bord de la carte
  const loin = new Uint8Array(b.W * b.H).fill(9), f: number[] = []; H0.forEach((h, i) => { if (h) { loin[i] = 0; f.push(i); } }); for (let k = 0; k < f.length; k++) { const i = f[k], x = i % b.W, z = i / b.W | 0; if (loin[i] < 8) for (const [a, c] of [[0, -1], [1, 0], [-1, 0], [0, 1]]) if (b.in(x + a, z + c)) { const j = b.i(x + a, z + c); if (loin[j] > loin[i] + 1) { loin[j] = loin[i] + 1; f.push(j); } } }
  { const v = haut.slice(), o = (x: number, z: number, g: number, d: number) => Math.round((noise2(x * .23, z * .23, g) - .5) * Math.min(d - 2, 5) * 2.6); b.each((x, z) => loin[b.i(x, z)] > 2, (i, x, z) => { const X = Math.max(0, Math.min(b.W - 1, x + o(x, z, 61, loin[i]))), Z = Math.max(0, Math.min(b.H - 1, z + o(x, z, 62, loin[i]))); haut[i] = v[b.i(X, Z)] || v[i]; }); }
  if (rase) b.each((x, z) => !H0[b.i(x, z)] && loin[b.i(x, z)] > 2 && z > b.H - 7 + Math.sin(x * .31) * 1.6 + Math.sin(x * .83) * .9, i => { haut[i] = rase; });
  // les parois se lissent entre voisines : pas d'éclats de roche isolés au milieu d'un plateau
  m.taillee = true; for (let n = 0; n < 3; n++) { const v = haut.slice(); b.each((x, z) => !H0[b.i(x, z)], (i, x, z) => { const V: number[] = []; let sol = 0; for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) if (b.in(x + k, z + j)) { const h = v[b.i(x + k, z + j)]; if (h) V.push(h); else sol = Math.max(sol, at(x + k, z + j)); } V.sort((p, q) => p - q); haut[i] = Math.max(sol && sol + 1, V[V.length >> 1]); }); }
  b.each((x, z) => !H0[b.i(x, z)], (i, x, z) => { m.height[i] = haut[i] || 4; m.solid[i] = 1; m.path[i] = 0; m.zone[i] = 0; b.paint((X, Z) => X === x && Z === z, toit(x, z)); });
  b.each((x, z) => !H0[b.i(x, z)], (i, x, z) => { for (let j = -3; j <= 1; j++) for (let k = -1; k <= 1; k++) if (at(x + k, z + j)) return; const bord = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, c]) => b.in(x + a, z + c) && m.height[b.i(x + a, z + c)] < m.height[i]); if (!bord && b.r.chance(.3)) b.prop(b.r.weighted(semis(x, z).map(([id, w]) => ({ id, w }))).id, x + .5 + (b.r.next() - .5) * .5, z + .5 + (b.r.next() - .5) * .5, { s: .95 + b.r.next() * .3 }); });
  return sol;
}
/** une forme calculée une fois pour toutes, case par case : indispensable quand on la relit souvent */
export const fige = (b: MB, s: Shape): Shape => { const V = new Uint8Array(b.W * b.H); b.each(s, i => { V[i] = 1; }); return (x, z) => b.in(x, z) ? !!V[b.i(x, z)] : s(x, z); };
/** échelle de grotte : une niche dans la paroi du nord, (x, z) = la niche ; on arrive et on repart par la case juste devant */
export function niche(b: MB, x: number, z: number, sens: 'haut' | 'bas', to: string, tx: number, tz: number) {
  const m = b.m, h = m.height[b.i(x, z + 1)]; b.each((X, Z) => X >= x - 2 && X <= x + 2 && Z >= z - 4 && Z <= z, i => { m.solid[i] = 1; m.height[i] = h + 3; m.ground[i] = b.void(); m.water[i] = 0; }); b.each((X, Z) => X >= x - 1 && X <= x + 1 && Z > z && Z < z + 4 && m.height[b.i(X, Z)] === h, i => { m.path[i] = 1; });
  const k = b.i(x, z); m.solid[k] = 0; m.height[k] = h; m.path[k] = 1; m.ground[k] = m.ground[b.i(x, z + 1)]; return b.prop('puits_' + sens, x + .5, z + .72, { r: 0, rot: 0 }).props('torche', [[x - 1, z + 1]]).warp(x + .1, z + .2, .8, .7, to, tx, tz, 'n', { sound: 'porte' });
}
/** crevasse de deux cases sur deux : on y tombe à l'étage du dessous, sans retour */
export function crevasse(b: MB, x: number, z: number, to: string, tx: number, tz: number) {
  const m = b.m, h = m.height[b.i(x, z)]; b.each((X, Z) => X >= x && X < x + 2 && Z >= z && Z < z + 2, i => { m.height[i] = Math.max(0, h - 3); m.ground[i] = b.void(); m.path[i] = 0; m.zone[i] = 0; m.solid[i] = 0; }); return b.warp(x - .45, z - .45, 2.9, 2.9, to, tx, tz, 's', { chute: true });
}
/**
 * Remous : des bassins calmes [x, z, rayon] reliés par des courants à sens unique [de, vers]. Tout le reste de la zone est récif.
 * Un courant part droit, se décale au milieu du trajet si les deux bassins ne sont pas en face, et dépose dans le bassin suivant. `lit` : cases d'eau gardées calmes (îlot du centre, abords).
 */
export function remous(b: MB, id: string, zone: Shape, N: [number, number, number][], V: [number, number][], lit: Shape = () => false) {
  const m = b.m, bassin: Shape = (x, z) => lit(x, z) || N.some(([a, c, r]) => ((x + .5 - a) / r) ** 2 + ((z + .5 - c) / (r * .92)) ** 2 < 1), D = new Map<number, Dir>(), pose = (x0: number, z0: number, x1: number, z1: number, d: Dir) => { for (let z = Math.min(z0, z1) - 1; z <= Math.max(z0, z1) + 1; z++) for (let x = Math.min(x0, x1) - 1; x <= Math.max(x0, x1) + 1; x++) if (b.in(x, z)) D.set(b.i(x, z), d); };
  for (const [i, j] of V) { const [xa, za] = N[i].map(Math.floor), [xb, zb] = N[j].map(Math.floor), h = Math.abs(xb - xa) > Math.abs(zb - za), dx: Dir = xb > xa ? 'e' : 'o', dz: Dir = zb > za ? 's' : 'n', mx = (xa + xb) >> 1, mz = (za + zb) >> 1; if (h) { pose(xa, za, mx, za, dx); if (za !== zb) pose(mx, za, mx, zb, dz); pose(mx + (za !== zb ? Math.sign(xb - xa) * 2 : 0), zb, xb, zb, dx); } else { pose(xa, za, xa, mz, dz); if (xa !== xb) pose(xa, mz, xb, mz, dx); pose(xb, mz + (xa !== xb ? Math.sign(zb - za) * 2 : 0), xb, zb, dz); } }
  b.each((x, z) => zone(x, z) && !!m.water[b.i(x, z)], (i, x, z) => { if (bassin(x, z)) D.delete(i); else if (!D.has(i)) m.solid[i] = 1; });
  // les cases de même sens sont réunies en rectangles : autant de courants
  let n = 0; const vu = new Set<number>(), est = (x: number, z: number, d: Dir) => b.in(x, z) && !vu.has(b.i(x, z)) && D.get(b.i(x, z)) === d; b.each((x, z) => D.has(b.i(x, z)), (i, x, z) => { if (vu.has(i)) return; const d = D.get(i)!; let w = 1, h = 1; while (est(x + w, z, d)) w++; while (Array.from({ length: w }, (_, k) => est(x + k, z + h, d)).every(Boolean)) h++; for (let a = 0; a < w; a++) for (let c = 0; c < h; c++) vu.add(b.i(x + a, z + c)); b.enigme('courant', `${id}_${n++}`, x, z, { dir: d, vers: [x + w - 1, z + h - 1] }); }); return b;
}
