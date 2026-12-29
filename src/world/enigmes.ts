// Énigmes du monde : objets que l'on pousse, dalles, leviers, portes, cadrans, miroirs, lucioles. Règles seules, sans aucun affichage : les tests les parcourent.
import type { MapData } from './types'; import { groundY } from './types'; import type { Dir } from './dir'; import { DV, opp } from './dir';
export const SORTES = ['bloc', 'trou', 'dalle', 'levier', 'porte', 'cadran', 'miroir', 'rayon', 'cible', 'nuee', 'foyer', 'geyser', 'gel', 'courant', 'tiede'] as const;
export type Sorte = typeof SORTES[number];
/**
 * L'état tient dans les drapeaux de la partie, sous le nom « e_<id> » :
 * bloc = nom du trou ou de la dalle où il s'est calé (définitif) ; trou, dalle, cible, foyer = 1 une fois servi ; levier = 0 ou 1 ; miroir = 0 ou 1 (penchant) ; nuee = foyer où elle s'est posée.
 * barge = porte flottante : les cases où elle accoste (même `si`) portent un pont au niveau `haut` ; ailleurs il n'y a que l'eau, en contrebas. Un seul bateau par carte, qui glisse d'un quai à l'autre.
 * gel = tout l'étang où il est posé prend en glace quand `si` est vrai ; courant = le rectangle qui va de sa case à `vers` emporte le nageur vers `dir` (sens inverse quand `si` est vrai) ; tiede = croûte de lave : elle ne porte qu'un passage, et la première de la carte vaut 1 une fois toutes les plaques foulées d'une seule traite.
 * Un bloc qui n'est pas calé reprend sa place quand on quitte la carte.
 */
export interface Enigme { id: string; sorte: Sorte; x: number; z: number; /** bloc, porte : dessin */ aspect?: string; /** porte : condition d'ouverture (voir `cond`) */ si?: string; /** rayon : sens de la lumière */ dir?: Dir; /** geyser : case où il dépose celui qui marche dessus ; courant : coin opposé du rectangle */ vers?: [number, number]; /** barge : niveau du pont, plus haut que l'eau */ haut?: number; /** miroir : penchant de départ, 0 = « / », 1 = « \ » */ pli?: 0 | 1; /** dalle, trou, foyer, cible : phrase dite quand il sert ; levier, cadran : phrase dite quand on s'en approche */ txt?: string }
export const ASPECTS = { bloc: ['tronc', 'pierre', 'chariot'], porte: ['grille', 'gravats', 'racines', 'rideau', 'tenture', 'vanne', 'coulee', 'barge', 'nid'], levier: ['levier', 'sablier', 'treuil'], geyser: ['event', 'souffle'] };
export const caseDe = (m: { w: number }, x: number, z: number) => Math.floor(z) * m.w + Math.floor(x);
/** dessin d'une pièce à son état de départ, pour l'éditeur */
export const dessinDe = (e: Enigme): string => e.sorte === 'bloc' ? 'bloc_' + (e.aspect ?? 'pierre') : e.sorte === 'porte' ? 'porte_' + (e.aspect ?? 'grille') : e.sorte === 'cadran' ? 'cadran_pied' : e.sorte === 'rayon' ? 'oculus' : e.sorte === 'levier' ? e.aspect ?? 'levier' : e.sorte === 'geyser' ? e.aspect === 'souffle' ? 'souffle' : 'event' : e.sorte === 'nuee' ? 'champi_bleu' : e.sorte === 'gel' ? 'cristaux' : e.sorte === 'courant' ? 'fleche_eau' : e.sorte === 'tiede' ? 'croute' : e.sorte;
type Drapeaux = Record<string, any>;
/** ce qui occupe une case, au moment présent */
export const occupe = (m: MapData, f: Drapeaux, pos: Map<string, [number, number]>, x: number, z: number, ouverte: (e: Enigme) => boolean) => m.enigmes!.find(e => { const [a, b] = pos.get(e.id) ?? [Math.floor(e.x), Math.floor(e.z)]; if (a !== x || b !== z) return false; switch (e.sorte) { case 'trou': case 'dalle': case 'nuee': case 'geyser': case 'gel': case 'courant': case 'tiede': return false; case 'bloc': return !f['e_' + e.id]; case 'porte': return !ouverte(e); default: return true; } });
/** un gros décor tient-il dans cette case ? */
const encombre = (m: MapData, x: number, z: number) => m.props.some(p => (p.r ?? 0) > .15 && Math.hypot(Math.max(x, Math.min(x + 1, p.x)) - p.x, Math.max(z, Math.min(z + 1, p.z)) - p.z) < p.r! - .06) || m.chests.some(c => !c.hidden && Math.floor(c.x) === x && Math.floor(c.z) === z);
/** où arrive un bloc poussé d'une case : la case, et le logement où il se cale. null = il ne bouge pas */
export function pousse(m: MapData, f: Drapeaux, pos: Map<string, [number, number]>, b: Enigme, d: Dir, ouverte: (e: Enigme) => boolean): { x: number; z: number; dans?: Enigme } | null {
  const [x0, z0] = pos.get(b.id) ?? [Math.floor(b.x), Math.floor(b.z)], x = x0 + DV[d][0], z = z0 + DV[d][1]; if (x < 0 || z < 0 || x >= m.w || z >= m.h) return null; const k = z * m.w + x, k0 = z0 * m.w + x0;
  const creux = m.enigmes!.find(e => (e.sorte === 'trou' || e.sorte === 'dalle') && !f['e_' + e.id] && Math.floor(e.x) === x && Math.floor(e.z) === z);
  if (occupe(m, f, pos, x, z, ouverte)) return null; if (creux?.sorte === 'trou' && m.height[k] <= m.height[k0]) return { x, z, dans: creux };
  if (m.solid[k] || m.water[k] || m.ramp[k] || m.glisse?.[k] || m.pont?.[k] || m.height[k] !== m.height[k0] || encombre(m, x, z) || m.warps.some(w => x + 1 > w.x && x < w.x + w.w && z + 1 > w.z && z < w.z + w.d)) return null; return { x, z, dans: creux };
}
/** chemin d'un rayon de lumière, de miroir en miroir ; `cible` = la fleur de verre qu'il touche */
export function trace(m: MapData, f: Drapeaux, pos: Map<string, [number, number]>, r: Enigme, ouverte: (e: Enigme) => boolean): { pts: [number, number][]; cible?: Enigme } {
  let x = Math.floor(r.x), z = Math.floor(r.z), d = r.dir ?? 'e'; const h = m.height[z * m.w + x], pts: [number, number][] = [[x + .5, z + .5]];
  for (let n = 0; n < 200; n++) { const X = x + DV[d][0], Z = z + DV[d][1], k = Z * m.w + X; if (X < 0 || Z < 0 || X >= m.w || Z >= m.h || m.height[k] > h) break; const e = occupe(m, f, pos, X, Z, ouverte); if (!e && m.solid[k]) break; if (e && e.sorte !== 'miroir' && e.sorte !== 'cible') break; x = X; z = Z; if (!e) continue; pts.push([x + .5, z + .5]); if (e.sorte === 'cible') return { pts, cible: e }; d = tourne(d, f['e_' + e.id] ?? e.pli ?? 0); }
  const [a, b] = pts[pts.length - 1]; if (a !== x + .5 || b !== z + .5) pts.push([x + .5, z + .5]); return { pts };
}
/** un miroir « / » renvoie vers le haut ce qui vient de la gauche ; un miroir « \ », vers le bas */
export const tourne = (d: Dir, pli: number): Dir => { const a = ({ e: 'n', n: 'e', o: 's', s: 'o' } as Record<Dir, Dir>)[d]; return pli ? opp[a] : a; };
/** toutes les cases d'eau libres d'un même étang */
export function nappe(m: MapData, x: number, z: number): [number, number][] { const h = m.height[z * m.w + x], vu = new Set<number>(), q: [number, number][] = [[x, z]], L: [number, number][] = []; while (q.length) { const [a, b] = q.pop()!, k = b * m.w + a; if (a < 0 || b < 0 || a >= m.w || b >= m.h || vu.has(k) || !m.water[k] || m.solid[k] || m.height[k] !== h) continue; vu.add(k); L.push([a, b]); for (const [i, j] of Object.values(DV)) q.push([a + i, b + j]); } return L; }
/** cases où l'on ne s'arrête pas : '*' = glace, on file tout droit ; une direction = le courant décide */
export type Pistes = Map<number, Dir | '*'>;
export function pistes(m: MapData, ouverte: (e: Enigme) => boolean): Pistes {
  const P: Pistes = new Map(); for (const e of m.enigmes ?? []) { const x = Math.floor(e.x), z = Math.floor(e.z); if (e.sorte === 'gel') { if (ouverte(e)) for (const [a, b] of nappe(m, x, z)) P.set(b * m.w + a, '*'); } else if (e.sorte === 'courant') { const [X, Z] = e.vers ?? [x, z], d = e.dir ?? 's', D = e.si && ouverte(e) ? opp[d] : d; for (let b = Math.min(z, Z); b <= Math.max(z, Z); b++) for (let a = Math.min(x, X); a <= Math.max(x, X); a++) if (m.water[b * m.w + a] && !m.solid[b * m.w + a]) P.set(b * m.w + a, D); } } return P;
}
/** trajet de celui qui entre sur une piste par la case (x, z) en allant vers d : il ne s'arrête qu'à la première case ferme, ou contre un obstacle */
export function derive(w: number, P: Pistes, x: number, z: number, d: Dir, libre: (x: number, z: number, deX: number, deZ: number) => boolean): [number, number][] { const L: [number, number][] = [[x, z]]; for (let n = 0; n < 300; n++) { const p = P.get(z * w + x); if (p === undefined) break; if (p !== '*') d = p; const X = x + DV[d][0], Z = z + DV[d][1]; if (!libre(X, Z, x, z)) break; x = X; z = Z; L.push([x, z]); } return L; }
/** croûte tiède : un chemin qui foule chaque plaque une seule fois, depuis l'une des plaques de départ ; null s'il n'y en a pas */
export function dUneTraite(L: [number, number][], de: [number, number][]): [number, number][] | null { const S = new Set(L.map(q => q.join())), va = (x: number, z: number, C: [number, number][]): [number, number][] | null => { S.delete(x + ',' + z); C.push([x, z]); if (!S.size) return C; for (const [a, b] of Object.values(DV)) if (S.has([x + a, z + b].join())) { const r = va(x + a, z + b, C); if (r) return r; } S.add(x + ',' + z); C.pop(); return null; }; for (const [x, z] of de) { const r = va(x, z, []); if (r) return r; } return null; }
/** les blocs peuvent-ils tous servir ? Renvoie les trous et les dalles qu'aucun bloc n'atteint. `libre` : cases où l'on peut marcher sans aucun bloc. */
export function insolubles(m: MapData, libre: Uint8Array): Enigme[] {
  const E = m.enigmes ?? [], f: Drapeaux = {}, pos = new Map<string, [number, number]>(), oui = () => true, H = (x: number, z: number) => groundY(m, x + .5, z + .5); let buts = E.filter(e => e.sorte === 'trou' || e.sorte === 'dalle'), blocs = E.filter(e => e.sorte === 'bloc');
  const marche = (x0: number, z0: number, ox: number, oz: number, b: Enigme) => { const vu = new Set<number>(), q = [[x0, z0]]; while (q.length) { const [x, z] = q.pop()!, k = z * m.w + x; if (vu.has(k) || x < 0 || z < 0 || x >= m.w || z >= m.h || Math.abs(x - ox) > 12 || Math.abs(z - oz) > 12 || !libre[k] || x === ox && z === oz || E.some(e => e.sorte === 'trou' && !f['e_' + e.id] && Math.floor(e.x) === x && Math.floor(e.z) === z) || blocs.some(c => c !== b && !f['e_' + c.id] && Math.floor(c.x) === x && Math.floor(c.z) === z)) continue; vu.add(k); for (const [a, c] of Object.values(DV)) if (Math.abs(H(x + a, z + c) - H(x, z)) < .6) q.push([x + a, z + c]); } return vu; };
  const tente = (b: Enigme): Enigme | null => { const X = Math.floor(b.x), Z = Math.floor(b.z), vus = new Set<string>(), q: [number, number, number, number][] = []; for (const [a, c] of Object.values(DV)) if (libre[(Z + c) * m.w + X + a]) q.push([X, Z, X + a, Z + c]);
    while (q.length) { const [x, z, px, pz] = q.shift()!, R = marche(px, pz, x, z, b); if (!R.size) continue; const cle = x + ',' + z + ',' + Math.min(...R); if (vus.has(cle)) continue; vus.add(cle); pos.set(b.id, [x, z]); for (const d of Object.keys(DV) as Dir[]) { if (!R.has((z - DV[d][1]) * m.w + x - DV[d][0])) continue; pos.set(b.id, [x, z]); const r = pousse(m, f, pos, b, d, oui); if (!r) continue; if (r.dans) return r.dans; q.push([r.x, r.z, x, z]); } } pos.delete(b.id); return null; };
  for (let bouge = true; bouge && buts.length;) { bouge = false; for (const b of blocs) if (!f['e_' + b.id]) { const c = tente(b); if (c) { f['e_' + b.id] = c.id; f['e_' + c.id] = 1; buts = buts.filter(e => e !== c); bouge = true; } } } return buts;
}
/** la carte vivante d'une partie : une copie où les blocs calés, les trous comblés et les portes ont leur place */
export function vivante(m: MapData): MapData { return { ...m, height: new Uint8Array(m.height), solid: new Uint8Array(m.solid), water: new Uint8Array(m.water), lights: [...m.lights] }; }
