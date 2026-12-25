import { Creature, pvMax, spOf } from '../creatures/creature';
import { ITEMS, LanternCtx } from '../data/items';
import { TYPES } from '../data/types';
import type { Phase } from '../render/env';
export interface CapCtx { phase: Phase; tour: number; connu: boolean; brise: boolean; dark: boolean }
/** probabilité (0..1) d'accueil d'un Nimbe */
export function chance(c: Creature, lantern: string, x: CapCtx) {
  const s = spOf(c), L: LanternCtx = { ...x, typePhase: s.types.some(t => TYPES[t].phase === x.phase), types: s.types, lv: c.lv, stat: !!c.st }, b = ITEMS[lantern].bonus!(L); if (b >= 900) return 1;
  const hp = c.pv / pvMax(c), st = c.st === 'torpeur' ? 1.8 : c.st === 'engourdi' || c.st === 'racines' ? 1.5 : c.st ? 1.3 : 1, br = x.brise ? 2.4 : 1, lv = Math.max(.55, 1.15 - c.lv * .011);
  return Math.max(.003, Math.min(1, s.capt / 255 * (1 - .72 * hp) * b * st * br * lv * 1.25));
}
export function roll(p: number, rnd: () => number) { if (p >= 1) return { ok: true, shakes: 3 }; const q = Math.pow(p, 1 / 3); let n = 0; while (n < 3 && rnd() < q) n++; return { ok: n === 3, shakes: n }; }
