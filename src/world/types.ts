import type { Dir } from './dir';
import type { Bassin, Enigme } from './enigmes';
import type { Trainer } from '../data/trainers'; import type { Enc } from '../data/encounters';
import { noise2 } from '../core/rng';
export interface PropInst { id: string; x: number; z: number; s?: number; r?: number; flip?: boolean; tag?: string; y?: number; /** pivot autour de la verticale, en degrés */ rot?: number; /** n'existe que si la condition est vraie à l'arrivée sur la carte */ show?: string }
export interface Building { x: number; z: number; w: number; d: number; h: number; wall: string; roof: string; door?: number; doorK?: number; style?: 'pignon' | 'plat' | 'tour' | 'grec' | 'romain'; /** style antique : portique à colonnes, coupole */ porche?: boolean; dome?: boolean; round?: boolean; stone?: boolean; chimney?: boolean; /** enseigne commune : mêmes murs, même toit partout */ sign?: 'gite' | 'boutique'; /** allumée même dans un village éteint (`eteint`) */ lampe?: boolean }
export interface Warp { x: number; z: number; w: number; d: number; to: string; tx: number; tz: number; dir?: Dir; cond?: string; msg?: string; sound?: string; /** crevasse : on tombe à l'étage du dessous, sans retour par là */ chute?: boolean }
export interface NpcDef { id: string; look: string; x: number; z: number; dir?: Dir; /** ronde : fait les cent pas entre les points de `ronde` ; guet : reste sur place et tourne la tête */ move?: 'fixe' | 'flane' | 'ronde' | 'guet'; ronde?: [number, number][]; talk?: string; trainer?: string; sight?: number; show?: string; name?: string; creature?: string; size?: number; /** suspendu en l'air, à cette hauteur */ vol?: number; /** dort debout : des « z » montent de sa tête */ dort?: boolean; /** personnage écrit dans l'éditeur : ce qu'il dit et ce qu'il fait */ dit?: Dit }
export interface Dit { nom: string; phrases: string[]; /** ce qu'il répète une fois son cadeau remis */ apres?: string[]; role?: 'parle' | 'soigne' | 'vend'; don?: [string, number]; vend?: string[] }
export interface Chest { id: string; x: number; z: number; item: string; n?: number; hidden?: boolean }
export type Barrage = 'ronces' | 'rocher_fele' | 'feu' | 'tempete' | 'brume' | 'cascade';
/** ce qui barre la route : le Sceau qui l'ouvre, son nom, le geste proposé */
export const BARRAGES: Record<Barrage, { sceau: string; nom: string; du: string; geste: string; decor: string }> = {
  ronces: { sceau: 'seve', nom: 'Ronces', du: 'de la Sève', geste: 'Trancher', decor: 'ronces' }, rocher_fele: { sceau: 'roche', nom: 'Rocher fêlé', du: 'de la Roche', geste: 'Briser', decor: 'rocher_fele' }, tempete: { sceau: 'sable', nom: 'Tourbillon', du: 'du Sable', geste: 'Calmer', decor: 'tourbillon' },
  brume: { sceau: 'brume', nom: 'Nappe de brume', du: 'de la Brume', geste: 'Dissiper', decor: 'nappe_brume' }, feu: { sceau: 'braise', nom: 'Feu', du: 'de la Braise', geste: 'Éteindre', decor: 'brasero' }, cascade: { sceau: 'givre', nom: 'Cascade', du: 'du Givre', geste: 'Geler', decor: 'cascade_vive' },
};
export interface Obstacle { id: string; kind: Barrage; x: number; z: number }
export interface Sign { x: number; z: number; text: string; /** dans l'éditeur, le poteau de bois est rangé avec son texte */ bois?: string; rot?: number; flip?: boolean }
export interface Light { x: number; z: number; y: number; c: number; i: number; r: number; night?: boolean; jour?: boolean; show?: string }
export interface MapData {
  id: string; name: string; sub?: string; biome: string; w: number; h: number; indoor?: boolean; dark?: number; /** couleurs [profonde, claire] des cristaux pris dans la roche à facettes (`f_quartz`) ; bleu électrique sinon */ veine?: [string, string]; /** toit de verre : l'ombre de la charpente au sol, et le jour d'un seul côté */ verriere?: boolean; /** pièce : style du pays (voir pays.ts) et pans de mur qui en découpent la forme [x, z, largeur, profondeur] */ pays?: string; pans?: [number, number, number, number][]; music: string; amb?: string;
  height: Uint8Array; ground: Uint8Array; side: Uint8Array; water: Uint8Array; ramp: Uint8Array; solid: Uint8Array; zone: Uint8Array; path: Uint8Array;
  props: PropInst[]; buildings: Building[]; warps: Warp[]; npcs: NpcDef[]; chests: Chest[]; obstacles: Obstacle[]; signs: Sign[]; lights: Light[]; beacons: { x: number; z: number; id: string }[];
  /** village vide : aucune fenêtre allumée la nuit, sauf celles marquées `lampe` */ eteint?: boolean;
  /** lieu en contrebas : la lumière baisse avec l'altitude du héros, de `haut` à `bas` */ profond?: { haut: number; bas: number; noir: number }; /** objets à pousser, dalles, leviers, portes, cadrans, miroirs, lucioles */ enigmes?: Enigme[]; /** relevé des casiers à sec (voir `bassins`) */ bassins?: Bassin[]; /** heure propre au lieu */ heure?: number; /** le soleil tombe d'un cratère, même au fond de la roche */ soleil?: boolean; /** ici, le liquide est de la lave : jamais franchissable, et elle éclaire */ lave?: boolean; /** carte taillée dans la roche : ses plateaux, où l'on ne va pas, portent aussi leur crête */ taillee?: boolean; /** nom du cadran qui règle l'heure de plusieurs cartes à la fois */ domaine?: string; /** quartiers qui vivent chacun à leur heure */ heures?: { x: number; z: number; r: number; h: number }[]; /** nuit épaisse en plein air, 0..1 : on ne voit que ce que l'on éclaire */ ombre?: number;
  /** dresseurs et rencontres propres à une carte de l'éditeur */ dresseurs?: Record<string, Trainer>; tables?: Record<string, Enc[]>;
  spawn: { x: number; z: number }; zones: Record<number, string>; triggers: { x: number; z: number; w: number; d: number; run: string; cond?: string; once?: string }[]; void?: number; ponts?: Pont[]; /** décors demandés à deco() mais jamais posés, faute de place : le test « cartes » les refuse */ oublis?: string[]; sauts?: Saut[]; /** cases couvertes par une pente à dévaler : 1..4 = descend vers N,E,S,O */ toits?: number[]; glisse?: Uint8Array; pont?: Uint8Array; flow?: Float32Array;
}
/** case du bord que prolonge une case située hors de la carte : le prolongement ondule de plus en plus, jamais une falaise ni une route tirée au cordeau */
export function prolonge(m: MapData, x: number, z: number) {
  const dx = x < 0 ? -x : x >= m.w ? x - m.w + 1 : 0, dz = z < 0 ? -z : z >= m.h ? z - m.h + 1 : 0, o = (d: number, s: number) => d ? Math.round((noise2(d * .3, s, 91) - .5) * Math.min(d, 5) * 1.5) : 0, B = (v: number, n: number) => Math.max(0, Math.min(n - 1, v));
  return B(z + (dz ? 0 : o(dx, x < 0 ? 3 : 7)), m.h) * m.w + B(x + (dx ? 0 : o(dz, z < 0 ? 11 : 15)), m.w);
}
/** lisière : au-delà du bord, les arbres et les rochers du pourtour se répètent, déplacés et de taille changée pour qu'aucun rang ne se lise, sauf dans l'axe des routes */
export function lisiere(m: MapData, P: number): PropInst[] {
  const S = (v: number, n: number) => [v, ...(v < P ? [-v] : []), ...(v > n - P ? [2 * n - v] : [])], L: PropInst[] = [], k = (x: number, z: number) => prolonge(m, Math.floor(x), Math.floor(z)), G = (v: number, n: number) => v < 0 ? Math.min(-.3, v) : v > n ? Math.max(n + .3, v) : v;
  for (const p of m.props) if ((p.r ?? 0) > .2 && BORDURE.has(p.id)) for (const x0 of S(p.x, m.w)) for (const z0 of S(p.z, m.h)) { if (x0 === p.x && z0 === p.z) continue; const u = noise2(x0 * 3.1, z0 * 2.7, 92) - .5, v = noise2(x0 * 2.3, z0 * 3.7, 93) - .5, dehors = x0 !== p.x, x = dehors ? G(x0 + u * 2, m.w) : x0 + u * 3, z = z0 !== p.z ? G(z0 + v * 2, m.h) : z0 + v * 3, i = k(x, z); if (m.water[i] || [-1.2, 0, 1.2].some(d => m.path[k(x + d, z)] === 1 || m.path[k(x, z + d)] === 1)) continue; L.push({ ...p, id: p.id === 'geant_songe' ? 'onirique_cime' : p.id, s: (p.s ?? 1) * (1 + u * .4), x, z, y: m.height[i] * LV, r: 0 }); }
  return L;
}
const BORDURE = new Set(['chene', 'chene2', 'automne', 'bouleau', 'cerisier', 'pin', 'pin_neige', 'saule', 'saule_noir', 'mort', 'charbon', 'palmier', 'onirique', 'glycine', 'arbre_lune', 'geant_songe', 'onirique_cime', 'lune_cime', 'buisson_reve', 'buisson', 'buisson_baies', 'ajonc', 'buisson_sec', 'rocher', 'rocher2', 'rocher_gres', 'rocher_craie', 'rocher_neige', 'rocher_lave', 'pin_enfoui', 'houx_neige']);
/** profil d'une pente à dévaler : t = 0 au bord du haut, 1 au pied */
export const pente = (t: number) => 1 - t * t * (3 - 2 * t);
/** pente glissante : on la dévale depuis la case haute (x, z) vers dir, sans pouvoir remonter */
export interface Saut { x: number; z: number; dir: Dir }
export interface Pont { x: number; z: number; w: number; d: number; axe: 'ns' | 'eo' }
/** touche-t-on le garde-corps d'un pont ? On n'y entre et n'en sort que par ses deux bouts. */
export const rambarde = (m: MapData, x: number, z: number, r: number) => !!m.ponts?.some(p => { const [u, v, L] = p.axe === 'ns' ? [x - p.x, z - p.z, p.d] : [z - p.z, x - p.x, p.w]; return v > -.15 - r * .7 && v < L + .15 + r * .7 && (Math.abs(u - .1) < r + .07 || Math.abs(u - 2.9) < r + .07); });
/** cambrure du tablier d'un pont */
export const cambre = (t: number, L = 7) => .06 * L * Math.sin(Math.PI * Math.max(0, Math.min(1, t))) ** .8;
export const LV = 1; // hauteur d'un niveau
/** ramp : 0 = aucune, sinon 1..4 = monte vers N,E,S,O (la case est au niveau bas) */
export function groundY(m: MapData, x: number, z: number) {
  const i = Math.max(0, Math.min(m.w - 1, Math.floor(x))), j = Math.max(0, Math.min(m.h - 1, Math.floor(z))), k = j * m.w + i, h = m.height[k], r = m.ramp[k], u = x - i, v = z - j;
  if (m.pont?.[k]) for (const p of m.ponts!) if (x >= p.x && x < p.x + p.w && z >= p.z && z < p.z + p.d) return h * LV + (p.axe === 'ns' ? cambre((z - p.z) / p.d, p.d) : cambre((x - p.x) / p.w, p.w));
  const gl = m.glisse?.[k]; if (gl) return (h + pente(gl === 1 ? 1 - v : gl === 2 ? u : gl === 3 ? v : 1 - u)) * LV;
  if (!r) return h * LV - (m.water[k] ? .28 : 0); return (h + Math.max(0, Math.min(1, r === 1 ? 1 - v : r === 2 ? u : r === 3 ? v : 1 - u))) * LV;
}
const COTES: [number, number][] = [[-1, 0], [1, 0], [0, -1], [0, 1]];
/** flanc d'escalier : on ne monte ni ne descend une marche que par ses deux bouts */
export function flanc(m: MapData, a: number, b: number) { if (a === b || a < 0 || b < 0) return false; const dx = Math.abs(a % m.w - b % m.w); return [a, b].some(k => m.ramp[k] && (m.ramp[k] % 2 ? dx > 0 : dx === 0) && m.ramp[a] !== m.ramp[b]); }
/** place des pieds : la roche d'un talus déborde de sa case et un escalier a deux murets ; renvoie le pas à faire pour ne pas marcher dedans. Entre deux parois serrées, on passe au milieu. */
export function recul(m: MapData, x: number, z: number): [number, number] {
  if (m.indoor && !m.dark) return [0, 0]; const i = Math.floor(x), j = Math.floor(z), k = j * m.w + i; if (i < 0 || j < 0 || i >= m.w || j >= m.h || m.glisse?.[k] || m.pont?.[k]) return [0, 0];
  const porche = m.toits?.some((t, n) => n % 2 === 0 && t === k), [o, e, n, s] = COTES.map(([a, b], c) => { const X = i + a, Z = j + b, q = Z * m.w + X; if (X < 0 || Z < 0 || X >= m.w || Z >= m.h || m.glisse?.[q] || m.pont?.[q]) return 0; if (flanc(m, k, q)) return .37; if (m.ramp[k] || m.ramp[q] || porche && c === 2) return 0; const d = m.height[q] - m.height[k]; return d > 0 ? [m.indoor || m.dark ? .66 : .82, m.indoor || m.dark ? .66 : .82, .6, .35][c] : d < 0 ? [.3, .3, .42, .3][c] : 0; });
  const pas = (u: number, a: number, b: number) => { let lo = a, hi = 1 - b; if (lo > hi) lo = hi = Math.max(.32, Math.min(.68, a / (a + b))); return u < lo ? lo - u : u > hi ? hi - u : 0; }; return [pas(x - i, o, e), pas(z - j, n, s)];
}
