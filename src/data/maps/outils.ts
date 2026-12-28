// Gestes communs aux cartes : sentiers souples, collines, sous-bois, rives.
import { MB, Shape, reach } from '../../world/builder';
export type P = [number, number];
/** un sentier souple : les points donnés sont arrondis, jamais reliés par des traits droits */
export const souple = (p: P[]): P[] => { const g = (i: number) => p[Math.max(0, Math.min(p.length - 1, i))], o: P[] = []; for (let i = 0; i < p.length - 1; i++) for (let t = 0; t < 8; t++) { const w = t / 8, [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)], f = (j: 0 | 1) => .5 * (2 * b[j] + (c[j] - a[j]) * w + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * w * w + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * w * w * w); o.push([f(0), f(1)]); } return [...o, p[p.length - 1]]; };
/** étage de colline : large et trapu, aux bords ondulés */
export const etage = (cx: number, cz: number, rx: number, rz: number): Shape => (x, z) => { const u = Math.abs(x + .5 - cx + Math.sin(z * .33 + cx) * .9) / rx, v = Math.abs(z + .5 - cz + Math.sin(x * .27 + rz) * .8 + Math.sin(x * .61) * .4) / rz; return u ** 5 + v ** 5 < 1; };
/** dune en croissant : un étage trapu, creusé au sud ; les deux cornes s'avancent vers le joueur */
export const croissant = (cx: number, cz: number, rx: number, rz: number, dx = 0): Shape => { const a = etage(cx, cz, rx, rz); return (x, z) => a(x, z) && Math.hypot((x + .5 - cx - dx) / (rx * .56), (z + .5 - cz - rz * .95) / (rz * .98)) > 1; };
/** les cases qui touchent une forme sans en faire partie */
export const bord = (s: Shape): Shape => (x, z) => !s(x, z) && [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1]].some(([i, j]) => s(x + i, z + j));
/** la case est au pied d'un talus */
export const pied = (b: MB): Shape => (x, z) => z > 0 && b.m.height[b.i(x, z - 1)] > b.m.height[b.i(x, z)];
/** le bois remplit tout ce qui est loin d'un chemin, d'un talus, de l'eau et des herbes, sans jamais cacher le chemin au sud */
export function boiser(b: MB, L: [string, number][], garde: Shape = () => false, o: { nord?: number; cote?: number; sud?: number } = {}) {
  const { nord = 4, cote = 2, sud = 2 } = o, H = b.m.height, loin: Shape = (x, z) => { const h = H[b.i(x, z)]; for (let j = -nord; j <= sud; j++) for (let i = -cote; i <= cote; i++) if (b.in(x + i, z + j)) { const k = b.i(x + i, z + j); if (b.m.path[k] || b.m.ramp[k] || H[k] !== h) return false; } return true; };
  const S = new Set<number>(); b.each((x, z) => loin(x, z) && !b.m.water[b.i(x, z)] && !b.m.zone[b.i(x, z)] && !b.m.solid[b.i(x, z)] && !garde(x, z), i => { S.add(i); }); return b.mass((x, z) => S.has(b.i(x, z)), L);
}
/** clairière : un coin que ni la lisière ni le bois ne referment (à poser avant eux) */
export const clairiere = (b: MB, s: Shape) => b.each(s, i => { b.m.path[i] ||= 2; b.m.solid[i] = 0; });
/** pente à dévaler le long d'un talus de deux niveaux : un gradin est posé au pied, on descend en deux bonds */
export function devale(b: MB, x: number, z: number) {
  const H = b.m.height, haut = (z: number) => H[b.i(x, z)]; while (haut(z + 1) === haut(z)) z++; const bas = haut(z + 1); b.each((X, Z) => Z > z && ((X + .5 - x - 1) / 4.1) ** 2 + ((Z + .5 - z - 3) / 2.7) ** 2 < 1, i => { if (H[i] === bas) H[i] = bas + 1; }); return b.saut(x, z, 2).saut(x, z + 5, 2);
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
  const m = b.m, sol: Shape = (x, z) => x > 0 && z >= 0 && x < b.W - 1 && L.some(([s]) => s(x, z)); for (const [s, h] of L) b.level((x, z) => sol(x, z) && s(x, z), h);
  // une paroi monte haut derrière et sur les côtés, mais reste basse devant : elle ne cache jamais le héros
  const H = (x: number, z: number) => b.in(x, z) && sol(x, z) ? m.height[b.i(x, z)] : 0; b.each((x, z) => !sol(x, z), (i, x, z) => { const n = Math.max(H(x, z - 1), H(x, z - 2), H(x, z - 3)), s = Math.max(H(x, z + 1), H(x, z + 2)); let c = 0; for (let j = -2; j <= 2; j++) for (let k = -2; k <= 2; k++) c = Math.max(c, H(x + k, z + j)); m.solid[i] = 1; m.height[i] = n ? Math.max(n + 1, s && s + 2) : c ? c + 3 : 4; m.ground[i] = b.void(); }); return sol;
}
/** échelle de grotte : une niche dans la paroi du nord, (x, z) = la niche ; on arrive et on repart par la case juste devant */
export function niche(b: MB, x: number, z: number, sens: 'haut' | 'bas', to: string, tx: number, tz: number) {
  const m = b.m, h = m.height[b.i(x, z + 1)]; b.each((X, Z) => X >= x - 2 && X <= x + 2 && Z >= z - 4 && Z <= z, i => { m.solid[i] = 1; m.height[i] = h + 3; m.ground[i] = b.void(); m.water[i] = 0; }); b.each((X, Z) => X >= x - 1 && X <= x + 1 && Z > z && Z < z + 4 && m.height[b.i(X, Z)] === h, i => { m.path[i] = 1; });
  const k = b.i(x, z); m.solid[k] = 0; m.height[k] = h; m.path[k] = 1; m.ground[k] = m.ground[b.i(x, z + 1)]; return b.prop('escalier_' + sens, x + .5, z + .72, { r: 0, rot: 0 }).props('torche', [[x - 1, z + 1]]).warp(x + .1, z + .2, .8, .7, to, tx, tz, 'n', { sound: 'porte' });
}
/** crevasse de deux cases sur deux : on y tombe à l'étage du dessous, sans retour */
export function crevasse(b: MB, x: number, z: number, to: string, tx: number, tz: number) {
  const m = b.m, h = m.height[b.i(x, z)]; b.each((X, Z) => X >= x && X < x + 2 && Z >= z && Z < z + 2, i => { m.height[i] = Math.max(0, h - 3); m.ground[i] = b.void(); m.path[i] = 0; m.zone[i] = 0; m.solid[i] = 0; }); return b.warp(x - .45, z - .45, 2.9, 2.9, to, tx, tz, 's', { chute: true });
}
