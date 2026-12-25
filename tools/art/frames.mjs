// Définition des vues et cadrage automatique des créatures.
import fs from 'node:fs'; import { Sculpt, render, bounds } from './sculpt.mjs'; import { pose } from './kit.mjs';
export const BF = 128, WF = 64;
export async function loadCreatures() { const dir = new URL('./creatures/', import.meta.url), o = {}; for (const f of fs.readdirSync(dir).sort()) if (f.endsWith('.mjs')) Object.assign(o, (await import(new URL(f, dir))).default); return o; }
export const VIEWS = { front: { yaw: -32, pitch: 14, n: 6 }, back: { yaw: 148, pitch: 18, n: 6 }, atk: { yaw: -32, pitch: 14, n: 3 }, batk: { yaw: 148, pitch: 18, n: 3 }, wd: { yaw: 0, pitch: 28, n: 4 }, wu: { yaw: 180, pitch: 28, n: 4 }, ws: { yaw: 90, pitch: 24, n: 4 } };
const build = (c, a) => { const b = new Sculpt(); c.draw(b, a); return b; };
export function fit(c, view) {
  c.fit ??= {}; if (c.fit[view]) return c.fit[view]; const small = view[0] === 'w', v = VIEWS[view], F = small ? WF : BF, fr = c.fill ?? .8;
  const key = small ? ['wd', 'wu', 'ws'] : ['front', 'back'], bb = key.map(k => bounds(build(c, pose({ walk: small ? 1 : 0 })), VIEWS[k].yaw, VIEWS[k].pitch));
  const ext = Math.max(...bb.map(q => Math.max(q[2] - q[0], q[3] - q[1]))), m = small ? 4 : 10, scale = (F - m) * (small ? .5 + .5 * fr : fr) / ext;
  const q = bounds(build(c, pose({ walk: small ? 1 : 0 })), v.yaw, v.pitch);
  return c.fit[view] = { scale, cx: F / 2 - (q[0] + q[2]) / 2 * scale, base: small ? F - 3 + Math.min(0, q[1]) * scale : F - 6 + Math.min(0, q[1]) * scale };
}
export function frame(c, view, i) {
  const v = VIEWS[view], F = view[0] === 'w' ? WF : BF, a = view[0] === 'w' ? pose({ t: i / 4, walk: 1 }) : view.endsWith('atk') ? pose({ t: .1 + i * .08, atk: [.4, 1, .6][i] }) : pose({ t: i / 6, blink: 0 });
  const g = fit(c, view.endsWith('atk') ? (view === 'atk' ? 'front' : 'back') : view); return render(build(c, a), { w: F, h: F, yaw: v.yaw, pitch: v.pitch, ...g });
}
