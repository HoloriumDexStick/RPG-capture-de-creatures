import type { Dir } from './dir';
export interface PropInst { id: string; x: number; z: number; s?: number; r?: number; flip?: boolean; tag?: string; y?: number; /** pivot autour de la verticale, en degrés */ rot?: number }
export interface Building { x: number; z: number; w: number; d: number; h: number; wall: string; roof: string; door?: number; doorK?: number; style?: 'pignon' | 'plat' | 'tour'; round?: boolean; stone?: boolean; chimney?: boolean; /** enseigne commune : mêmes murs, même toit et même lune (ou bourse) partout */ sign?: 'gite' | 'boutique' }
export interface Warp { x: number; z: number; w: number; d: number; to: string; tx: number; tz: number; dir?: Dir; cond?: string; msg?: string; sound?: string }
export interface NpcDef { id: string; look: string; x: number; z: number; dir?: Dir; move?: 'fixe' | 'flane'; talk?: string; trainer?: string; sight?: number; show?: string; name?: string; creature?: string; size?: number }
export interface Chest { id: string; x: number; z: number; item: string; n?: number; hidden?: boolean }
export interface Obstacle { id: string; kind: 'ronces' | 'rocher_fele' | 'feu'; x: number; z: number }
export interface Sign { x: number; z: number; text: string }
export interface Light { x: number; z: number; y: number; c: number; i: number; r: number; night?: boolean; jour?: boolean }
export interface MapData {
  id: string; name: string; sub?: string; biome: string; w: number; h: number; indoor?: boolean; dark?: number; music: string; amb?: string;
  height: Uint8Array; ground: Uint8Array; side: Uint8Array; water: Uint8Array; ramp: Uint8Array; solid: Uint8Array; zone: Uint8Array; path: Uint8Array;
  props: PropInst[]; buildings: Building[]; warps: Warp[]; npcs: NpcDef[]; chests: Chest[]; obstacles: Obstacle[]; signs: Sign[]; lights: Light[]; beacons: { x: number; z: number; id: string }[];
  spawn: { x: number; z: number }; zones: Record<number, string>; triggers: { x: number; z: number; w: number; d: number; run: string; cond?: string; once?: string }[]; void?: number; ponts?: Pont[]; sauts?: Saut[]; /** cases couvertes par une pente à dévaler : 1..4 = descend vers N,E,S,O */ toits?: number[]; glisse?: Uint8Array; pont?: Uint8Array; flow?: Float32Array;
}
/** profil d'une pente à dévaler : t = 0 au bord du haut, 1 au pied */
export const pente = (t: number) => 1 - t * t * (3 - 2 * t);
/** pente glissante : on la dévale depuis la case haute (x, z) vers dir, sans pouvoir remonter */
export interface Saut { x: number; z: number; dir: Dir }
export interface Pont { x: number; z: number; w: number; d: number; axe: 'ns' | 'eo' }
/** touche-t-on le garde-corps d'un pont ? On n'y entre et n'en sort que par ses deux bouts. */
export const rambarde = (m: MapData, x: number, z: number, r: number) => !!m.ponts?.some(p => { const [u, v, L] = p.axe === 'ns' ? [x - p.x, z - p.z, p.d] : [z - p.z, x - p.x, p.w]; return v > -.15 - r * .7 && v < L + .15 + r * .7 && (Math.abs(u - .1) < r + .07 || Math.abs(u - 2.9) < r + .07); });
/** cambrure du tablier d'un pont */
export const cambre = (t: number) => .42 * Math.sin(Math.PI * Math.max(0, Math.min(1, t))) ** .8;
export const LV = 1; // hauteur d'un niveau
/** ramp : 0 = aucune, sinon 1..4 = monte vers N,E,S,O (la case est au niveau bas) */
export function groundY(m: MapData, x: number, z: number) {
  const i = Math.max(0, Math.min(m.w - 1, Math.floor(x))), j = Math.max(0, Math.min(m.h - 1, Math.floor(z))), k = j * m.w + i, h = m.height[k], r = m.ramp[k], u = x - i, v = z - j;
  if (m.pont?.[k]) for (const p of m.ponts!) if (x >= p.x && x < p.x + p.w && z >= p.z && z < p.z + p.d) return h * LV + cambre(p.axe === 'ns' ? (z - p.z) / p.d : (x - p.x) / p.w);
  const gl = m.glisse?.[k]; if (gl) return (h + pente(gl === 1 ? 1 - v : gl === 2 ? u : gl === 3 ? v : 1 - u)) * LV;
  if (!r) return h * LV - (m.water[k] ? .28 : 0); return (h + Math.max(0, Math.min(1, r === 1 ? 1 - v : r === 2 ? u : r === 3 ? v : 1 - u))) * LV;
}
