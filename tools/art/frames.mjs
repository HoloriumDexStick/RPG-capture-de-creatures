// Définition des vues et cadrage automatique des créatures.
import fs from 'node:fs'; import { Sculpt, render, bounds } from './sculpt.mjs'; import { pose } from './kit.mjs';
export const BF = 128, WF = 64;
import { ACTEURS } from './acteurs.mjs'; import { poses, duree } from './anime.mjs';
export async function loadCreatures() { const dir = new URL('./creatures/', import.meta.url), o = {}; for (const f of fs.readdirSync(dir).sort()) if (f.endsWith('.mjs')) Object.assign(o, (await import(new URL(f, dir))).default); for (const n in ACTEURS) o[n] = { ...o[n], ...ACTEURS[n] }; return o; }
export const VIEWS = { front: { yaw: 38, pitch: 13 }, back: { yaw: -122, pitch: 17 }, wd: { yaw: 0, pitch: 28, n: 4 }, wu: { yaw: 180, pitch: 28, n: 4 }, ws: { yaw: 90, pitch: 24, n: 4 } };
// Orientation déduite de la scène de combat (positions des deux Nimbes et caméra) : chacun regarde l'autre.
const build = (c, a) => { const b = new Sculpt(); b.ey = a.ey ?? 0; b.jaw = a.jaw ?? 0; if (a.jy || a.R || a.Ry || a.Rp || a.rz) b.at([a.rx ?? 0, a.jy ?? 0, a.rz ?? 0], [a.Rp ?? 0, a.Ry ?? 0, 0], q => a.R ? q.at([0, .22, 0], [0, 0, a.R], e => e.at([0, -.22 + (a.R ? Math.min(0, 0) : 0), 0], null, x => c.draw(x, a))) : c.draw(q, a)); else c.draw(b, a); return b; };
export function fit(c, view) {
  c.fit ??= {}; if (c.fit[view]) return c.fit[view]; const small = view[0] === 'w', v = VIEWS[view], F = small ? WF : BF, fr = c.fill ?? .8;
  const key = small ? ['wd', 'wu', 'ws'] : ['front', 'back'], bb = key.map(k => bounds(build(c, pose({ walk: small ? 1 : 0 })), VIEWS[k].yaw, VIEWS[k].pitch));
  const ext = Math.max(...bb.map(q => Math.max(q[2] - q[0], q[3] - q[1]))), m = small ? 4 : 10, scale = (F - m) * (small ? .5 + .5 * fr : fr) / ext;
  const q = bounds(build(c, pose({ walk: small ? 1 : 0 })), v.yaw, v.pitch);
  return c.fit[view] = { scale, cx: F / 2 - (q[0] + q[2]) / 2 * scale, base: small ? F - 3 + Math.min(0, q[1]) * scale : F - 6 + Math.min(0, q[1]) * scale };
}
/** gestes communs des espèces sans jeu propre : la sculpture entière bascule, les yeux et la gueule jouent */
const COMMUN = [
  ...Array.from({ length: 6 }, (_, i) => ({ t: i / 6 })), { t: 0, ey: 1 }, // repos, clignement
  { t: .05, atk: -.35, Rp: -7, rz: -.05 }, { t: .15, atk: 1, Rp: 13, rz: .07, jaw: .7 }, { t: .3, atk: .5, Rp: 5, rz: .03 }, // élan, frappe, retour
  { t: .1, ey: 2, jaw: .6, Rp: -15, rz: -.06 }, { t: .2, ey: 2, Rp: 6 }, // touché
  { t: 0, ey: 1, Rp: 10, atk: .8 }, { t: 0, ey: 1, Rp: 17, atk: 1.3, rz: .03 }, // à terre
  { t: 0, ey: 3, jaw: .6, Rp: -6, jy: .1 }, { t: .5, ey: 3, jaw: .4, Rp: 3 }]; // victoire
export const NC = COMMUN.length;
export function frame(c, view, i) {
  const v = VIEWS[view], F = view[0] === 'w' ? WF : BF, a = view[0] === 'w' ? pose({ t: i / 4, walk: 1 }) : pose(COMMUN[i]);
  return render(build(c, a), { w: F, h: F, yaw: v.yaw, pitch: v.pitch, ...fit(c, view) });
}
// ---- acteurs : planches larges, une rangée de clips
export const AW = 168, AH = 152, AC = 12, CLIPS = ['idle', 'tic', 'atk', 'mag', 'hit', 'ko', 'win'];
export const listePoses = c => CLIPS.flatMap(k => poses({ ...c.clips[k], nom: k }));
export const metaActeur = c => { let s = 0; return Object.fromEntries(CLIPS.map(k => { const q = c.clips[k], r = { s, d: Array.from({ length: q.n }, (_, i) => duree(q, i)), ...(q.hit !== undefined && { hit: q.hit }) }; s += q.n; return [k, r]; })); };
export function acte(c, view, a) { const v = VIEWS[view], g = fit(c, view); return render(build(c, a), { w: AW, h: AH, yaw: v.yaw, pitch: v.pitch, scale: g.scale, cx: AW / 2 + g.cx - BF / 2, base: AH - (BF - g.base) - 8 }); }
export function marche(c, view, i) { const v = VIEWS[view], a = i < 8 ? { t: i / 8, walk: 1 } : poses({ ...c.clips.idle, nom: 'idle' })[Math.floor((i - 8) / 8 * c.clips.idle.n)]; return render(build(c, pose(a)), { w: WF, h: WF, yaw: v.yaw, pitch: v.pitch, ...fit(c, view) }); }
