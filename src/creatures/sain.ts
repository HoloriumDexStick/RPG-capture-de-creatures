// Remet un Nimbe lu dans un fichier dans les limites du jeu.
import { ARD_MAX, ARD_TOTAL, Creature, LVMAX, movesAt, NATURES, pvMax, xpFor } from './creature';
import { MOVES, STATUS } from '../data/moves'; import { ITEMS } from '../data/items';
export const own = (o: object, k: unknown): k is string => typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k);
/** nombre borné ; `d` si ce n'est pas un nombre */
export const nb = (v: unknown, a: number, b: number, d: number) => typeof v === 'number' && Number.isFinite(v) ? Math.max(a, Math.min(b, v)) : d;
/** texte court, sans caractère de contrôle */
export const txt = (v: unknown, n: number) => typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, '').slice(0, n) : '';
/** l'espèce a déjà été reconnue (voir `migrate`) */
export function saine(c: any): Creature {
  const e = (v: unknown, a: number, b: number, d: number) => Math.floor(nb(v, a, b, d)), lv = e(c.lv, 1, LVMAX, 5), moves = Array.isArray(c.moves) ? [...new Set<string>(c.moves.filter((m: unknown) => own(MOVES, m)))].slice(0, 4) : [];
  const q: Creature = { uid: txt(c.uid, 40) || 'n' + Math.random().toString(36).slice(2), sp: c.sp, lv, xp: e(c.xp, xpFor(lv), lv >= LVMAX ? 1e9 : xpFor(lv + 1) - 1, xpFor(lv)), pv: 0, iv: Array.from({ length: 6 }, (_, i) => e(c.iv?.[i], 0, 31, 15)), tp: e(c.tp, 0, NATURES.length - 1, 0), moves: moves.length ? moves : movesAt(c.sp, lv), st: null, stN: 0, lien: e(c.lien, 0, 255, 40), bris: e(c.bris, 0, 1e6, 0), lieu: txt(c.lieu, 60), lanterne: own(ITEMS, c.lanterne) ? c.lanterne : 'verre' };
  const nom = txt(c.surnom, 12).trim(); if (nom) q.surnom = nom; if (c.prisme === true) q.prisme = true; if (typeof c.ot === 'string') q.ot = txt(c.ot, 20); if (Number.isFinite(c.no) && c.no > 0) q.no = Math.floor(c.no); if (own(ITEMS, c.tenu) && ITEMS[c.tenu].tenu) q.tenu = c.tenu;
  if (Array.isArray(c.ard)) { let r = ARD_TOTAL; q.ard = Array.from({ length: 6 }, (_, i) => { const n = Math.min(r, e(c.ard[i], 0, ARD_MAX, 0)); r -= n; return n; }); }
  q.pv = e(c.pv, 0, pvMax(q), pvMax(q)); if (q.pv > 0 && own(STATUS, c.st)) { q.st = c.st as any; q.stN = e(c.stN, 0, 99, 0); } return q;
}
