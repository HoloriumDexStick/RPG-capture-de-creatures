import { BY, Species, EvoCond } from '../data/species';
import { MOVES, UNIQUES, StatusId } from '../data/moves';
import { Rng } from '../core/rng';
import type { Phase } from '../render/env';
import { ITEMS, Tenu } from '../data/items';
export interface Creature { uid: string; sp: string; surnom?: string; lv: number; xp: number; pv: number; iv: number[]; tp: number; moves: string[]; st?: StatusId | null; stN?: number; lien: number; prisme?: boolean; bris: number; lieu: string; lanterne: string; ot?: string; /** rang de capture */ no?: number; /** objet tenu */ tenu?: string; /** Ardeur gagnée par statistique : 252 au plus dans chacune, 510 en tout */ ard?: number[] }
/** Natures, tirées au hasard pour chaque Nimbe : +10 % sur une statistique, −10 % sur une autre (indices 1..5 : Atk Déf Magie Rés Vit). L'ordre est gardé par les sauvegardes : on n'ajoute qu'à la fin */
export const NATURES: [string, number, number][] = [['Équilibré', 0, 0], ['Bagarreur', 1, 3], ['Casse-cou', 1, 2], ['Prudent', 2, 1], ['Têtu', 2, 5], ['Rêveur', 3, 1], ['Studieux', 3, 5], ['Patient', 4, 1], ['Placide', 4, 5], ['Espiègle', 5, 2], ['Étourdi', 5, 4], ['Fougueux', 1, 4], ['Costaud', 1, 5], ['Bourru', 2, 3], ['Fier', 2, 4], ['Curieux', 3, 2], ['Distrait', 3, 4], ['Tendre', 4, 2], ['Loyal', 4, 3], ['Joueur', 5, 1], ['Pressé', 5, 3], ['Tranquille', 0, 0]];
export const STATN = ['PV', 'Attaque', 'Défense', 'Magie', 'Résistance', 'Vitesse'];
export const xpFor = (lv: number) => lv <= 1 ? 0 : Math.floor(.8 * lv ** 3 + 4 * lv);
export const LVMAX = 60;
export const spOf = (c: Creature): Species => BY[c.sp];
export const nomDe = (c: Creature) => c.surnom || c.sp;
export function stats(c: Creature) { const b = BY[c.sp].base, [, up, dn] = NATURES[c.tp]; return b.map((v, i) => { let x = Math.floor((2 * v + c.iv[i] + Math.floor((c.ard?.[i] ?? 0) / 4)) * c.lv / 100) + (i ? 5 : c.lv + 10); if (i && i === up && up !== dn) x = Math.floor(x * 1.1); if (i && i === dn && up !== dn) x = Math.floor(x * .9); return x; }); }
/** limites de l'Ardeur, comme l'entraînement d'un sportif : on ne peut pas être fort partout */
export const ARD_MAX = 252, ARD_TOTAL = 510;
export const ardTotal = (c: Creature) => (c.ard ?? []).reduce((a, b) => a + b, 0);
/** ajoute de l'Ardeur dans une statistique ; renvoie ce qui a vraiment été gagné */
export function gagneArd(c: Creature, i: number, n: number) { const A = c.ard ??= [0, 0, 0, 0, 0, 0], g = Math.max(0, Math.min(n, ARD_MAX - A[i], ARD_TOTAL - ardTotal(c))); if (!g) return 0; const m = pvMax(c); A[i] += g; if (c.pv > 0) c.pv += pvMax(c) - m; return g; }
/** Ardeur que laisse une espèce vaincue : 1 à 3 points selon son stade, dans ses meilleures statistiques */
export function rendement(sp: string): [number, number][] { const s = BY[sp], n = Math.min(3, s.stade), o = s.base.map((v, i) => [i, v] as [number, number]).sort((a, b) => b[1] - a[1]); return n >= 2 && o[1][1] >= o[0][1] * .94 ? [[o[0][0], n - 1], [o[1][0], 1]] : [[o[0][0], n]]; }
/** Ardeur d'un combat gagné, objet tenu compris */
export function entraine(c: Creature, sp: string) { const t = tenuDe(c), L = [...rendement(sp), ...(t.ardeur ? [t.ardeur] : [])]; let g = 0; for (const [i, n] of L) g += gagneArd(c, i, n * (t.ardeurs ?? 1)); return g; }
const RIEN: Tenu = {};
export const tenuDe = (c: Creature): Tenu => (c.tenu && ITEMS[c.tenu]?.tenu) || RIEN;
/** statistiques en combat, objet tenu compris */
export function statsTenu(c: Creature) { const v = stats(c), t = tenuDe(c); if (t.mult && (!t.jeune || BY[c.sp].evo.length)) for (const [i, k] of t.mult) v[i] = Math.floor(v[i] * k); return v; }
export const pvMax = (c: Creature) => stats(c)[0];
let n = 0;
export function make(sp: string, lv: number, o: Partial<Creature> & { rng?: Rng } = {}): Creature {
  const r = o.rng ?? new Rng(), s = BY[sp]; if (!s) throw new Error('Espèce inconnue ' + sp); const c: Creature = { uid: Date.now().toString(36) + (n++).toString(36) + r.int(0, 1e6).toString(36), sp, lv, xp: xpFor(lv), pv: 1, iv: Array.from({ length: 6 }, () => r.int(0, 31)), tp: r.int(0, NATURES.length - 1), moves: movesAt(sp, lv), st: null, stN: 0, lien: 40, bris: 0, lieu: '', lanterne: 'verre', prisme: r.chance(1 / 160) };
  const { rng, ...q } = o; Object.assign(c, q); ensureFree(c); c.pv = pvMax(c); return c;
}
/** les quatre dernières capacités apprises à ce niveau, dont au moins deux qui frappent */
export function movesAt(sp: string, lv: number) { const L = BY[sp].learn.filter(m => m[0] <= lv).map(m => m[1]), k = L.slice(-4), fr = (m: string) => MOVES[m].pow > 0; for (const m of L.slice(0, -4).filter(fr).reverse()) { if (k.filter(fr).length >= 2) break; k[k.findIndex(q => !fr(q))] = m; } const u = UNIQUES.find(m => L.includes(m)); if (u && !k.includes(u)) k[k.findIndex(q => k.filter(fr).length > 2 ? fr(q) : !fr(q))] = u; return k.sort((a, b) => MOVES[a].cost - MOVES[b].cost); }
/** garantit une attaque gratuite pour ne jamais être bloqué */
export function ensureFree(c: Creature) { if (!c.moves.some(m => MOVES[m].cost === 0 && MOVES[m].pow > 0)) { const f = BY[c.sp].learn.find(m => MOVES[m[1]].cost === 0 && MOVES[m[1]].pow > 0)!; if (c.moves.length >= 4) c.moves[0] = f[1]; else c.moves.unshift(f[1]); } return c; }
export interface LvUp { lv: number; learn: string[]; gains: number[] }
export function gainXp(c: Creature, xp: number): LvUp[] { const out: LvUp[] = []; if (c.lv >= LVMAX) return out; c.xp += xp; while (c.lv < LVMAX && c.xp >= xpFor(c.lv + 1)) { const a = stats(c); c.lv++; const b = stats(c); if (c.pv > 0) c.pv += b[0] - a[0]; c.lien = Math.min(255, c.lien + 4); out.push({ lv: c.lv, learn: BY[c.sp].learn.filter(m => m[0] === c.lv && !c.moves.includes(m[1])).map(m => m[1]), gains: b.map((v, i) => v - a[i]) }); } return out; }
export interface EvoCtx { phase: Phase; lieu?: string; item?: string }
export function condOk(c: Creature, q: EvoCond, x: EvoCtx) { return (!q.lv || c.lv >= q.lv) && (!q.phase || x.phase === q.phase) && (!q.lien || c.lien >= q.lien) && (!q.bris || c.bris >= q.bris) && (!q.lieu || x.lieu === q.lieu) && (q.item ? x.item === q.item : !x.item); }
export function evolution(c: Creature, x: EvoCtx): string | null { for (const e of BY[c.sp].evo) if (condOk(c, e.c, x)) return e.to; return null; }
export function evolve(c: Creature, to: string) { const a = pvMax(c), k = c.pv / a; if (c.surnom === c.sp) c.surnom = undefined; c.sp = to; c.pv = Math.max(1, Math.round(pvMax(c) * k)); const nv = BY[to].learn.filter(m => m[0] <= c.lv && !c.moves.includes(m[1])).slice(-1).map(m => m[1]); return nv; }
export function heal(c: Creature) { c.pv = pvMax(c); c.st = null; c.stN = 0; }
