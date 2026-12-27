// Application : rendu, boucle, scènes et transitions.
import * as THREE from 'three';
import { Post } from '../render/post'; import { U } from '../render/shared'; import { CFG } from './state'; import { updateUI, fit } from '../ui/kit'; import { pollPad } from './input'; import type { Env } from '../render/env';
export interface GScene { scene: THREE.Scene; cam: THREE.PerspectiveCamera; env: Env; focus: number; range: number; dof?: number; heat?: number; update(dt: number): void; dispose?(): void }
export const app = { r: null as unknown as THREE.WebGLRenderer, post: null as unknown as Post, cur: null as GScene | null, t: 0, wipe: 0, slow: 1, err: 0, perdu: false };
export function initApp() {
  const r = app.r = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' }); r.domElement.className = 'jeu'; document.body.prepend(r.domElement); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.outputColorSpace = THREE.LinearSRGBColorSpace; app.post = new Post(r); resize(); addEventListener('resize', resize); /* carte graphique interrompue (mise en veille, pilote redémarré) : le jeu attend, puis reprend où il en était */ r.domElement.addEventListener('webglcontextlost', () => { app.perdu = true; document.body.classList.add('perdu'); }); r.domElement.addEventListener('webglcontextrestored', () => { app.perdu = false; document.body.classList.remove('perdu'); resize(); });
  let last = performance.now(); const loop = (now: number) => { requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000); last = now; try { tick(dt); } catch (e) { if (app.err++ < 5) console.error(e); } }; requestAnimationFrame(loop);
}
export function resize() { const w = innerWidth, h = innerHeight, k = Math.min(1, 1920 / w) * CFG.resolution; app.r.setPixelRatio(1); app.r.setSize(Math.round(w * k), Math.round(h * k), false); app.post.size(Math.round(w * k), Math.round(h * k)); U.uAspect.value = w / h; if (app.cur) { app.cur.cam.aspect = w / h; app.cur.cam.updateProjectionMatrix(); } fit(); }
export function tick(dt: number) { pollPad(); dt *= app.slow; app.t += dt; U.uTime.value = app.t % 3600; updateUI(); const s = app.cur; if (!s || app.perdu) return; s.update(dt); const F = app.post.final.uniforms; app.post.quality.bloom = CFG.bloom; app.post.quality.dof = CFG.flou && s.dof !== 0; app.post.tint.copy(s.env.tint); F.focus.value = s.focus; F.rng.value = s.range; F.heat.value = s.heat ?? 0; app.post.render(s.scene, s.cam, s.env.sat); }
export function setScene(s: GScene) { app.cur = s; s.cam.aspect = innerWidth / innerHeight; s.cam.updateProjectionMatrix(); }
export function anim(ms: number, f: (k: number) => void) { return new Promise<void>(ok => { const t0 = performance.now(); const s = () => { const k = Math.min(1, (performance.now() - t0) / ms); f(k); k < 1 ? requestAnimationFrame(s) : ok(); }; s(); }); }
export const ease = (k: number) => k * k * (3 - 2 * k), out3 = (k: number) => 1 - (1 - k) ** 3;
/** transition : 0 iris, 1 spirale d'horloge, 2 fondu */
export async function wipeOut(kind = 0, ms = 450, c = '#0d0a1c') { const F = app.post.final.uniforms; F.kind.value = kind; F.wcol.value.set(c); await anim(ms, k => { F.wipe.value = kind === 0 ? out3(k) : k; }); F.wipe.value = 1; }
export async function wipeIn(kind = 0, ms = 450) { const F = app.post.final.uniforms; F.kind.value = kind; await anim(ms, k => { F.wipe.value = Math.max(.0001, 1 - (kind === 0 ? ease(k) : k)); }); F.wipe.value = 0; }
export const screenFlash = (c: string, a = .8, ms = 300) => { const f = app.post.final.uniforms.flash.value as THREE.Vector4, k = new THREE.Color(c); return anim(ms, t => f.set(k.r, k.g, k.b, a * (1 - t))); };
/** position écran (pixels virtuels d'interface) d'un point du monde */
export function project(v: THREE.Vector3, scale: number) { const p = v.clone().project(app.cur!.cam); return { x: (p.x + 1) / 2 * innerWidth / scale, y: (1 - p.y) / 2 * innerHeight / scale, z: p.z }; }
