// Lumière et ambiance selon l'heure et la région.
import * as THREE from 'three';
import { U } from './shared'; import { NIGHT } from './buildings';
interface Key { h: number; sun: string; si: number; sky: string; gr: string; hi: number; fog: string; tint: [number, number, number]; sat: number; el: number; az: number }
const K: Key[] = [
  { h: 0, sun: '#7f9cf0', si: 1.05, sky: '#5a6cc4', gr: '#2c2a5c', hi: 1.25, fog: '#18204a', tint: [.86, .92, 1.14], sat: .92, el: .95, az: -.55 },
  { h: 4.6, sun: '#8ea0ee', si: 1.0, sky: '#6470c4', gr: '#352e62', hi: 1.25, fog: '#2a2c5a', tint: [.9, .93, 1.12], sat: .93, el: .8, az: -.8 },
  { h: 6.2, sun: '#ffc09a', si: 3.0, sky: '#ccb8ec', gr: '#806478', hi: 1.8, fog: '#e8b4b8', tint: [1.06, .98, 1.02], sat: 1.04, el: .42, az: .95 },
  { h: 8.5, sun: '#ffe6bc', si: 3.0, sky: '#bcd8f8', gr: '#7a7868', hi: 1.55, fog: '#c8dcf0', tint: [1.02, 1, .99], sat: 1.06, el: .75, az: .65 },
  { h: 13, sun: '#fff4dc', si: 3.35, sky: '#c4e0ff', gr: '#82805e', hi: 1.6, fog: '#bcd8f4', tint: [1.01, 1.01, .98], sat: 1.08, el: 1.1, az: -.15 },
  { h: 16.6, sun: '#ffe2a8', si: 3.1, sky: '#c4d4f0', gr: '#807050', hi: 1.5, fog: '#d8d4dc', tint: [1.04, 1, .96], sat: 1.08, el: .75, az: -.7 },
  { h: 18.8, sun: '#ff9a5a', si: 2.7, sky: '#b08ccc', gr: '#6a4660', hi: 1.4, fog: '#e89a80', tint: [1.1, .96, .95], sat: 1.1, el: .4, az: -1.0 },
  { h: 20.6, sun: '#a884d8', si: 1.4, sky: '#7a70c4', gr: '#403464', hi: 1.3, fog: '#54407a', tint: [.98, .92, 1.08], sat: 1, el: .5, az: -.9 },
  { h: 22, sun: '#7f9cf0', si: 1.05, sky: '#5a6cc4', gr: '#2c2a5c', hi: 1.25, fog: '#18204a', tint: [.86, .92, 1.14], sat: .92, el: .9, az: -.5 }];
export * from '../core/heure';
const BIO: Record<string, { fog?: string; fk?: number; near?: number; far?: number; tint?: [number, number, number]; cloud?: number }> = { foret: { tint: [.98, 1.03, .98], cloud: .38 }, marais: { fog: '#8aa080', fk: .6, near: 14, far: 44, tint: [.97, 1.03, .92] }, volcan: { fog: '#7a3a34', fk: .6, near: 16, far: 50, tint: [1.08, .96, .92], cloud: .4 }, neige: { fog: '#dcecfa', fk: .4, near: 16, far: 56, tint: [.97, 1, 1.06] }, desert: { fog: '#f0d4a0', fk: .5, tint: [1.05, 1.01, .93], cloud: .1 }, reve: { fog: '#9a78e0', fk: .7, near: 14, far: 48, tint: [1.02, .95, 1.1] }, montagne: { tint: [.99, 1, 1.03] } };
const c1 = new THREE.Color(), c2 = new THREE.Color();
export class Env {
  sun = new THREE.DirectionalLight('#fff', 3); hemi = new THREE.HemisphereLight('#fff', '#888', 1.5); fog = new THREE.Fog('#bcd', 20, 70); tint = new THREE.Vector3(1, 1, 1); sat = 1; dark = 0;
  constructor(public scene: THREE.Scene, sh = 2048, range = 17) { const s = this.sun; s.castShadow = true; s.shadow.mapSize.set(sh, sh); const c = s.shadow.camera; c.left = -range; c.right = range; c.top = range; c.bottom = -range; c.near = 1; c.far = 70; s.shadow.bias = -.0006; s.shadow.normalBias = .035; s.shadow.radius = 2; scene.add(s, s.target, this.hemi); scene.fog = this.fog; }
  /** demi-largeur couverte par les ombres portées */
  portee(r: number) { const c = this.sun.shadow.camera; if (Math.abs(c.right - r) < .05) return; c.left = c.bottom = -r; c.right = c.top = r; c.far = 70 + (r - 18) * 2; c.updateProjectionMatrix(); }
  set(hour: number, biome: string, focus: THREE.Vector3, o: { indoor?: boolean; dark?: number; fond?: number } = {}) {
    let i = K.findIndex(k => k.h > hour); const a = K[i <= 0 ? K.length - 1 : i - 1], b = K[i < 0 ? 0 : i], ah = a.h, bh = b.h <= ah ? b.h + 24 : b.h, t = Math.max(0, Math.min(1, ((hour < ah ? hour + 24 : hour) - ah) / (bh - ah))), L = (x: number, y: number) => x + (y - x) * t, C = (o2: THREE.Color, x: string, y: string) => o2.copy(c1.set(x)).lerp(c2.set(y), t);
    C(this.sun.color, a.sun, b.sun); this.sun.intensity = L(a.si, b.si); C(this.hemi.color, a.sky, b.sky); C(this.hemi.groundColor, a.gr, b.gr); this.hemi.intensity = L(a.hi, b.hi); C(this.fog.color, a.fog, b.fog); this.tint.set(L(a.tint[0], b.tint[0]), L(a.tint[1], b.tint[1]), L(a.tint[2], b.tint[2])); this.sat = L(a.sat, b.sat);
    let el = L(a.el, b.el), az = L(a.az, b.az); const night = Math.max(0, Math.min(1, hour < 12 ? (6.4 - hour) / 1.6 : (hour - 18.2) / 2)); NIGHT.value = night; U.uGlow.value = .75 + night * .9; U.uCloud.value = (BIO[biome]?.cloud ?? .26) * (1 - night * .6);
    const B = BIO[biome]; this.fog.near = (B?.near ?? 22) + 11; this.fog.far = (B?.far ?? 68) + 12; if (B) { if (B.fog) this.fog.color.lerp(c1.set(B.fog).multiplyScalar(1 - night * .72), B.fk ?? .5); if (B.tint) this.tint.multiply(new THREE.Vector3(...B.tint)); }
    if (o.indoor) { U.uCloud.value = 0; if (o.dark) { this.sun.intensity = .5 * (1 - o.dark * .75); this.sun.color.set('#8a90e0'); this.hemi.color.set('#6a70c0'); this.hemi.groundColor.set('#2a2448'); this.hemi.intensity = 1.25 * (1 - o.dark * .62); this.fog.color.set('#0c0a1e'); this.fog.near = 24; this.fog.far = 40; this.tint.set(.96, .97, 1.08); this.sat = 1; el = 1.1; az = .2; U.uGlow.value = 1.6; NIGHT.value = 1; } else { this.sun.intensity = 1.3 + (1 - night) * .7; this.hemi.intensity = 1.35; this.hemi.color.set('#ffe8cc'); this.hemi.groundColor.set('#7a5a50'); this.sun.color.set('#ffd8a4'); this.fog.color.set('#150f22'); this.fog.near = 40; this.fog.far = 80; this.tint.set(1.05, 1, .95); el = 1; az = -.5; } }
    if (!o.indoor && o.dark) { /* sous-bois noir : on ne voit que ce que l'on éclaire */ const k = 1 - o.dark; this.sun.intensity *= .25 + .5 * k; this.hemi.intensity *= .3 + .6 * k; this.fog.color.lerp(c1.set('#0a1024'), .7 * o.dark); this.fog.near = 26; this.fog.far = 48; U.uCloud.value = 0; U.uGlow.value = 1.7; NIGHT.value = 1; }
    U.uAbime.value.set(focus.y - .6, o.fond === undefined ? 0 : 3.4 - o.fond * 1.2); if (o.fond !== undefined) { /* un gouffre : on y perd le jour à mesure que l'on descend */ const f = o.fond; this.fog.color.lerp(c1.set('#0b1030'), .86 + .1 * f); this.fog.near = 33; this.fog.far = 76 - 20 * f; this.sun.intensity *= 1 - .62 * f; this.hemi.intensity *= 1 - .42 * f; this.sun.color.lerp(c1.set('#8aa0ff'), .5 * f); this.tint.multiply(new THREE.Vector3(1 - .06 * f, 1, 1 + .1 * f)); U.uCloud.value *= 1 - f; U.uGlow.value = Math.max(U.uGlow.value, .75 + f * .95); NIGHT.value = Math.max(night, f); }
    const d = 32; this.sun.position.set(focus.x + Math.sin(az) * Math.cos(el) * d, focus.y + Math.sin(el) * d, focus.z + Math.cos(az) * Math.cos(el) * d); this.sun.target.position.copy(focus); { const f = Math.min(.55, this.sun.intensity * .15); U.uSoleil.value.set(Math.sin(az), this.sun.color.r * f, this.sun.color.g * f, this.sun.color.b * f); } this.dark = night;
  }
}
