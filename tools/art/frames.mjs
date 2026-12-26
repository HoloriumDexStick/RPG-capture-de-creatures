// Définition des vues et cadrage automatique des créatures.
import fs from 'node:fs'; import { Sculpt, render, bounds } from './sculpt.mjs'; import { pose } from './kit.mjs'; import { Sculpt2, render2 } from './sculpt2.mjs'; import { GESTES } from './gestes.mjs';
export const BF = 128, WF = 64;
import { ACTEURS } from './acteurs.mjs'; import { poses, duree, REPOS } from './anime.mjs';
export async function loadCreatures() { const dir = new URL('./creatures/', import.meta.url), o = {}; for (const f of fs.readdirSync(dir).sort()) if (f.endsWith('.mjs')) Object.assign(o, (await import(new URL(f, dir))).default); for (const n in ACTEURS) o[n] = { ...o[n], ...ACTEURS[n] };
  const d2 = new URL('./especes/', import.meta.url); for (const f of fs.readdirSync(d2).sort()) { const E = (await import(new URL(f, d2))).default; for (const n in E) o[n] = { ...o[n], ...E[n], clips: GESTES[n], v2: 1, fichier: f }; }
  // espèces nées directement en grain fin : pas de sculpture, leurs planches viennent de tools/art/fin/nimbe.py
  for (const f of fs.readdirSync(new URL('../../assets/acteur/', import.meta.url)).sort()) if (f.endsWith('.meta')) o[f.slice(0, -5).normalize('NFC')] ??= { fin: 1 }; return o; }
const rendu = (c, a, o) => (c.v2 ? render2 : render)(build(c, a), o);
export const VIEWS = { front: { yaw: 38, pitch: 13 }, back: { yaw: -122, pitch: 17 }, wd: { yaw: 0, pitch: 28, n: 4 }, wu: { yaw: 180, pitch: 28, n: 4 }, ws: { yaw: 90, pitch: 24, n: 4 } };
// Orientation déduite de la scène de combat (positions des deux Nimbes et caméra) : chacun regarde l'autre.
const build = (c, a) => { const b = c.v2 ? new Sculpt2() : new Sculpt(); if (c.v2) a = { ...REPOS, ...a }; b.ey = a.ey ?? 0; b.jaw = a.jaw ?? 0; if (a.jy || a.R || a.Ry || a.Rp || a.rz) b.at([a.rx ?? 0, a.jy ?? 0, a.rz ?? 0], [a.Rp ?? 0, a.Ry ?? 0, 0], q => a.R ? q.at([0, .22, 0], [0, 0, a.R], e => e.at([0, -.22 + (a.R ? Math.min(0, 0) : 0), 0], null, x => c.draw(x, a))) : c.draw(q, a)); else c.draw(b, a); return b; };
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
  return rendu(c, a, { w: F, h: F, yaw: v.yaw, pitch: v.pitch, ...fit(c, view) });
}
// ---- acteurs : cellules rognées, rangées par étagères ; une planche par vue
export const AW = 320, AH = 296, SOL = 44, CLIPS = ['idle', 'tic', 'tic2', 'atk', 'mag', 'hit', 'ko', 'win', 'faible'];
export const listePoses = c => CLIPS.flatMap(k => poses({ ...c.clips[k], nom: k }));
/** position de la tête au repos (px depuis l'axe et depuis le sol), déduite des yeux : l'auréole s'y pose */
const tete = (c, view) => { const v = VIEWS[view], b = build(c, listePoses(c)[0]), E = b.bouches, d = Math.PI / 180, sy = Math.sin(v.yaw * d), cy = Math.cos(v.yaw * d), sp = Math.sin(v.pitch * d), cp = Math.cos(v.pitch * d), m = [0, 1, 2].map(i => E.reduce((s, e) => s + e.c[i], 0) / E.length); return [Math.round((m[0] * cy - m[2] * sy) * c.ech), Math.round((-m[0] * sy * sp + m[1] * cp - m[2] * cy * sp) * c.ech)]; };
/** vignette 32x32 de trois quarts : tête et épaules pour les espèces redessinées, corps entier sinon */
export function vignette(c) { const v = VIEWS.front; if (!c.v2) { const g = fit(c, 'front'), k = 30 / 110; return render(build(c, pose({})), { w: 32, h: 32, yaw: v.yaw, pitch: v.pitch, scale: g.scale * k, cx: 16, base: 31 }); } const [x, y] = tete(c, 'front'), k = c.vig ?? .46; return render2(build(c, pose({})), { w: 32, h: 32, yaw: v.yaw, pitch: v.pitch, scale: c.ech * k, cx: 17 - x * k, base: 17 + y * k }); }
export const metaActeur = c => { let s = 0; const T = { tf: tete(c, 'front'), td: tete(c, 'back') }; return Object.assign(T, Object.fromEntries(CLIPS.map(k => { const q = c.clips[k], r = { s, d: Array.from({ length: q.n }, (_, i) => duree(q, i)), ...(q.hit !== undefined && { hit: q.hit }) }; s += q.n; return [k, r]; }))); };
export function acte(c, view, a) { const v = VIEWS[view]; return render2(build(c, a), { w: AW, h: AH, yaw: v.yaw, pitch: v.pitch, scale: c.ech, base: AH - SOL }); }
/** rogne et range : { im, r: [[x, y, w, h, ox, oy]…] } (ox, oy = position dans la cellule AW×AH) */
export function ranger(L, noms = []) {
  const B = L.map((im, idx) => { let a = im.w, b = im.h, c = -1, d = -1; for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) if (im.d[(y * im.w + x) * 4 + 3]) { if (x < a) a = x; if (x > c) c = x; if (y < b) b = y; if (y > d) d = y; } if (a === 0 || b === 0 || c === im.w - 1 || d === im.h - 1) throw new Error('Image coupée par le bord de la cellule : ' + (noms[idx] ?? idx)); return [a, b, c - a + 1, d - b + 1]; });
  const vu = new Map(), r = [], W = 2048, pos = []; let x = 0, y = 0, hh = 0; const ord = L.map((_, i) => i).sort((i, j) => B[j][3] - B[i][3]);
  for (const i of ord) { const k = Buffer.from(L[i].d.buffer, L[i].d.byteOffset, L[i].d.byteLength).toString('latin1'); if (vu.has(k)) { r[i] = r[vu.get(k)]; continue; } vu.set(k, i); const [a, b, w, h] = B[i]; if (x + w > W) { x = 0; y += hh + 1; hh = 0; } r[i] = [x, y, w, h, a, b]; pos.push(i); x += w + 1; hh = Math.max(hh, h); }
  return { r, pos, w: W, h: y + hh, B };
}
export const echMonde = c => c.ech * .4;
/** planche d'exploration : 3 vues × (8 pas, 8 foulées de course, 8 poses de repos) */
export function marche(c, view, i) { const v = VIEWS[view], a = i < 16 ? { ...REPOS, t: (i % 8) / 8, walk: 1, run: i >= 8 } : poses({ ...c.clips.idle, nom: 'idle' })[Math.floor((i - 16) / 8 * c.clips.idle.n)]; return render2(build(c, pose(a)), { w: MW, h: MH, yaw: v.yaw, pitch: v.pitch, scale: echMonde(c), base: MH - 10 }); }
export const MW = 88, MH = 80;
