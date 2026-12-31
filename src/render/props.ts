// Décors en panneaux 2D éclairés : un seul matériau, vent, transparence devant le joueur.
import { buildHaies } from './haies';
import * as THREE from 'three';
import { tornades } from './tornade';
import { MapData, PropInst, groundY } from '../world/types';
import { PACK, prop, texture } from '../core/assets';
import { hash2 } from '../core/rng';
import { bind, HEAD } from './shared'; import { buildVoxels } from './voxels';
export const STRETCH = 1.22;
const SWAY: Record<string, number> = { chene: .05, chene2: .05, automne: .05, bouleau: .07, cerisier: .06, pin: .035, pin_neige: .03, ancien: .03, saule: .09, saule_noir: .09, palmier: .08, onirique: .06, glycine: .08, arbre_lune: .06, onirique_cime: .06, lune_cime: .06, geant_songe: .03, arbre_reve: .03, buisson_reve: .03, buisson: .03, buisson_baies: .03, herbe: .13, herbe2: .13, herbe_seche: .14, herbe_marais: .12, herbe_neige: .1, herbe_cendre: .1, herbe_reve: .14, roseaux: .13, linaigrette: .15, ble: .13, fleurs: .08, fleurs_b: .08, fleurs_r: .08, fougere: .07, fougere_arbre: .035, arolle: .02, genevrier: .015, etoile_neige: .05, cerf_volant: .06, cerf_volant_b: .06, etendoir_laine: .02, bananier: .04, monstera: .03, heliconia: .04, orchidee: .06, orchidee_or: .06, algues: .1 };
export const LOW = new Set(['herbe', 'herbe2', 'herbe_seche', 'herbe_marais', 'herbe_neige', 'herbe_cendre', 'herbe_reve', 'ble', 'fleurs', 'fleurs_b', 'fleurs_r', 'roseaux', 'fougere', 'petits_champi', 'nenuphar', 'coquillage', 'algues', 'linaigrette', 'coussin']);
let mats: { m: THREE.MeshLambertMaterial; d: THREE.MeshDepthMaterial } | null = null;
const VERT = `attribute vec4 aB; attribute float aW; varying vec3 vB; varying vec4 vC;`, BEG = `
  float w_=aW*uWind_; vec3 b_=aB.xyz; float g_=sin(uTime*1.7+b_.x*.55+b_.z*.35)+.5*sin(uTime*3.1+b_.x*1.3); transformed.x+=g_*w_*.6;
  if(aB.w>.5){ vec3 dp=b_-uPlayer; float q=length(dp.xz); if(q<.95&&abs(dp.y)<.8){ float k=(1.-q/.95)*step(.01,aW); transformed.x+=sign(dp.x+.001)*k*.32; transformed.y-=k*.16; } }`;
export async function propMaterial() {
  if (mats) return mats; const map = await texture(PACK.props); const m = new THREE.MeshLambertMaterial({ map, alphaTest: .5, side: THREE.DoubleSide }); const d = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: .5, side: THREE.DoubleSide });
  const vs = (sh: any) => { bind(sh); sh.uniforms.uWind_ = sh.uniforms.uWind; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime,uWind_; uniform vec3 uPlayer;\n' + VERT).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + BEG); };
  m.onBeforeCompile = sh => { vs(sh); sh.vertexShader = sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvB=aB.xyz; vC=gl_Position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vB; varying vec4 vC;\n' + HEAD).replace('#include <map_fragment>', '#include <map_fragment>\n float e_=step(.9,diffuseColor.a)*step(diffuseColor.a,.992); diffuseColor.rgb*=cloudShade(vB);').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*e_*uGlow;').replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;'); };
  d.onBeforeCompile = vs; return mats = { m, d };
}
export async function buildProps(map: MapData, list: PropInst[]) { const g = new THREE.Group(), vents = list.filter(p => p.id === 'tourbillon'); if (vents.length) { g.add(tornades(map, vents)); list = list.filter(p => p.id !== 'tourbillon'); } for (const p of list.filter(p => p.id === 'roue_eau')) { /* la roue du moulin tourne autour de son moyeu */ const R = 2.3 * (p.s ?? 1), r = new THREE.Group(), t = await buildVoxels(map, [{ ...p, x: 0, z: 0, y: 0 }]); t.position.y = -R; r.add(t); r.position.set(p.x, (p.y ?? groundY(map, p.x, p.z)) + R, p.z); r.userData.roue = true; g.add(r); } list = list.filter(p => p.id !== 'roue_eau'); for (const p of list.filter(p => p.id === 'manche_air')) { /* une manche à air pivote sur son mât : le vent la commande (mecanismes.ts) */ const r = new THREE.Group(); r.add(await buildVoxels(map, [{ ...p, x: 0, z: 0, y: 0, rot: 0, flip: false }])); r.position.set(p.x, p.y ?? groundY(map, p.x, p.z), p.z); r.rotation.y = (p.rot ?? 0) / 57.3; r.userData.manche = true; g.add(r); } list = list.filter(p => p.id !== 'manche_air'); const haies = list.filter(p => p.id === 'haie'), vol = list.filter(p => PACK.vox[p.id] && p.id !== 'haie').map(p => p.id === 'limon' && map.biome === 'carriere' ? { ...p, id: 'limon_craie' } : p), plat = list.filter(p => !PACK.vox[p.id] && p.id !== 'bloc' && p.id !== 'haie'); if (haies.length) g.add(await buildHaies(map, haies)); if (vol.length) g.add(await buildVoxels(map, vol)); if (plat.length) g.add(await buildTufts(map, plat)); return g; }
async function buildTufts(map: MapData, list: PropInst[], CH = 14) {
  const { m, d } = await propMaterial(), [AW, AH] = PACK.meta.props._ as any, g = new THREE.Group(), ch = new Map<string, PropInst[]>();
  // chaque touffe devient un vrai petit massif : cinq gerbes posées à des profondeurs différentes, chacune un peu tournée
  list = list.flatMap(p => { const s = p.s ?? 1, q = hash2(p.x * 31, p.z * 47) * 6.28; return [0, 1, 2, 3, 4].map(k => { const a = q + k * 1.257, r = (k ? .3 : 0) * s, h = hash2(p.x * 11 + k * 3.7, p.z * 13 + k); return { ...p, x: p.x + Math.cos(a) * r * 1.15, z: p.z + Math.sin(a) * r * .8, s: s * (.78 + h * .42), flip: h > .5, rot: (hash2(p.z * 17 + k, p.x * 19) - .5) * 80 }; }); });
  for (const p of list) { const k = Math.floor(p.x / CH) + ',' + Math.floor(p.z / CH); (ch.get(k) ?? ch.set(k, []).get(k)!).push(p); }
  for (const L of ch.values()) {
    const n = L.length, P = new Float32Array(n * 12), N = new Float32Array(n * 12), T = new Float32Array(n * 8), B = new Float32Array(n * 16), W = new Float32Array(n * 4), I: number[] = [];
    L.forEach((p, i) => { const r = prop(p.id), s = p.s ?? 1, w = r.w / 32 * s, h = r.h / 32 * s * STRETCH, y = (p.y ?? groundY(map, p.x, p.z)) - r.pad / 32 * s * STRETCH * .8, x0 = p.x - w / 2, sw = (SWAY[p.id] ?? 0) * h * .8, low = LOW.has(p.id) ? 1 : 0, z = p.z + r.pad / 32 * .3, fl = p.flip ?? hash2(p.x * 97, p.z * 89) > .5, u0 = r.x / AW, u1 = (r.x + r.w) / AW, v0 = 1 - r.y / AH, v1 = 1 - (r.y + r.h) / AH;
      const v = [[x0, y, 0], [x0 + w, y, 0], [x0 + w, y + h, sw], [x0, y + h, sw]], uv = [[0, v1], [1, v1], [1, v0], [0, v0]];
      const ca = Math.cos((p.rot ?? 0) / 57.3), sa = Math.sin((p.rot ?? 0) / 57.3); v.forEach((q, j) => { const o = i * 4 + j, dx = q[0] - p.x; P.set([p.x + dx * ca, q[1], z - dx * sa], o * 3); N.set([0, .72, .69], o * 3); T.set([(uv[j][0] ? 1 : 0) !== (fl ? 1 : 0) ? u1 : u0, uv[j][1]], o * 2); B.set([p.x, y, p.z, low], o * 4); W[o] = q[2]; }); I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); });
    const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.BufferAttribute(P, 3)); q.setAttribute('normal', new THREE.BufferAttribute(N, 3)); q.setAttribute('uv', new THREE.BufferAttribute(T, 2)); q.setAttribute('aB', new THREE.BufferAttribute(B, 4)); q.setAttribute('aW', new THREE.BufferAttribute(W, 1)); q.setIndex(I);
    const me = new THREE.Mesh(q, m); me.customDepthMaterial = d; me.castShadow = true; me.receiveShadow = false; g.add(me);
  }
  return g;
}
