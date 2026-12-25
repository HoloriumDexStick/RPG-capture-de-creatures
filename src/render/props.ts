// Décors en panneaux 2D éclairés : un seul matériau, vent, transparence devant le joueur.
import * as THREE from 'three';
import { MapData, PropInst, groundY } from '../world/types';
import { PACK, prop, texture } from '../core/assets';
import { hash2 } from '../core/rng';
import { bind, HEAD } from './shared'; import { buildVoxels } from './voxels';
export const STRETCH = 1.22;
const SWAY: Record<string, number> = { chene: .05, chene2: .05, automne: .05, bouleau: .07, cerisier: .06, pin: .035, pin_neige: .03, ancien: .03, saule: .09, palmier: .08, onirique: .06, buisson: .03, buisson_baies: .03, herbe: .13, herbe2: .13, herbe_seche: .14, herbe_marais: .12, herbe_neige: .1, herbe_cendre: .1, herbe_reve: .14, roseaux: .13, ble: .13, fleurs: .08, fleurs_b: .08, fleurs_r: .08, fougere: .07, algues: .1 };
export const LOW = new Set(['herbe', 'herbe2', 'herbe_seche', 'herbe_marais', 'herbe_neige', 'herbe_cendre', 'herbe_reve', 'ble', 'fleurs', 'fleurs_b', 'fleurs_r', 'roseaux', 'fougere', 'petits_champi', 'nenuphar', 'coquillage', 'algues']);
let mats: { m: THREE.MeshLambertMaterial; d: THREE.MeshDepthMaterial } | null = null;
const VERT = `attribute vec4 aB; attribute float aW; varying vec3 vB; varying vec4 vC;`, BEG = `
  float w_=aW*uWind_; vec3 b_=aB.xyz; float g_=sin(uTime*1.7+b_.x*.55+b_.z*.35)+.5*sin(uTime*3.1+b_.x*1.3); transformed.x+=g_*w_*.6;
  if(aB.w>.5){ vec3 dp=b_-uPlayer; float q=length(dp.xz); if(q<.95&&abs(dp.y)<.8){ float k=(1.-q/.95)*step(.01,aW); transformed.x+=sign(dp.x+.001)*k*.32; transformed.y-=k*.16; } }`;
export async function propMaterial() {
  if (mats) return mats; const map = await texture(PACK.props); const m = new THREE.MeshLambertMaterial({ map, alphaTest: .5, side: THREE.DoubleSide }); const d = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: .5, side: THREE.DoubleSide });
  const vs = (sh: any) => { bind(sh); sh.uniforms.uWind_ = sh.uniforms.uWind; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime,uWind_; uniform vec3 uPlayer;\n' + VERT).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + BEG); };
  m.onBeforeCompile = sh => { vs(sh); sh.vertexShader = sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvB=aB.xyz; vC=gl_Position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vB; varying vec4 vC;\n' + HEAD).replace('#include <map_fragment>', '#include <map_fragment>\nseeThrough(vB,vC.xy/vC.w); float e_=step(.9,diffuseColor.a)*step(diffuseColor.a,.992); diffuseColor.rgb*=cloudShade(vB);').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*e_*uGlow;').replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;'); };
  d.onBeforeCompile = vs; return mats = { m, d };
}
export async function buildProps(map: MapData, list: PropInst[]) { const g = new THREE.Group(), vol = list.filter(p => PACK.vox[p.id]), plat = list.filter(p => !PACK.vox[p.id]); if (vol.length) g.add(await buildVoxels(map, vol)); if (plat.length) g.add(await buildTufts(map, plat)); return g; }
async function buildTufts(map: MapData, list: PropInst[], CH = 14) {
  const { m, d } = await propMaterial(), [AW, AH] = PACK.meta.props._ as any, g = new THREE.Group(), ch = new Map<string, PropInst[]>();
  for (const p of list) { const k = Math.floor(p.x / CH) + ',' + Math.floor(p.z / CH); (ch.get(k) ?? ch.set(k, []).get(k)!).push(p); }
  for (const L of ch.values()) {
    const n = L.length, P = new Float32Array(n * 12), N = new Float32Array(n * 12), T = new Float32Array(n * 8), B = new Float32Array(n * 16), W = new Float32Array(n * 4), I: number[] = [];
    L.forEach((p, i) => { const r = prop(p.id), s = p.s ?? 1, w = r.w / 32 * s, h = r.h / 32 * s * STRETCH, y = (p.y ?? groundY(map, p.x, p.z)) - r.pad / 32 * s * STRETCH * .8, x0 = p.x - w / 2, sw = (SWAY[p.id] ?? 0) * h * .8, low = LOW.has(p.id) ? 1 : 0, z = p.z + r.pad / 32 * .3, fl = p.flip ?? hash2(p.x * 97, p.z * 89) > .5, u0 = r.x / AW, u1 = (r.x + r.w) / AW, v0 = 1 - r.y / AH, v1 = 1 - (r.y + r.h) / AH;
      const v = [[x0, y, 0], [x0 + w, y, 0], [x0 + w, y + h, sw], [x0, y + h, sw]], uv = [[0, v1], [1, v1], [1, v0], [0, v0]];
      v.forEach((q, j) => { const o = i * 4 + j; P.set([q[0], q[1], z], o * 3); N.set([0, .72, .69], o * 3); T.set([(uv[j][0] ? 1 : 0) !== (fl ? 1 : 0) ? u1 : u0, uv[j][1]], o * 2); B.set([p.x, y, p.z, low], o * 4); W[o] = q[2]; }); I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); });
    const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.BufferAttribute(P, 3)); q.setAttribute('normal', new THREE.BufferAttribute(N, 3)); q.setAttribute('uv', new THREE.BufferAttribute(T, 2)); q.setAttribute('aB', new THREE.BufferAttribute(B, 4)); q.setAttribute('aW', new THREE.BufferAttribute(W, 1)); q.setIndex(I);
    const me = new THREE.Mesh(q, m); me.customDepthMaterial = d; me.castShadow = true; me.receiveShadow = false; g.add(me);
  }
  return g;
}
