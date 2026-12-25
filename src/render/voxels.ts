// Décors en volume : maillages voxel (1/32 u) instanciés, et houppiers en bouquets de feuilles.
import * as THREE from 'three';
import { PACK, Vox, texture } from '../core/assets';
import { MapData, PropInst, groundY } from '../world/types';
import { hash2 } from '../core/rng';
import { bind, HEAD } from './shared';
const raw = (s: string) => Uint8Array.from(atob(s), c => c.charCodeAt(0)), geos = new Map<string, Promise<THREE.BufferGeometry>>();
async function decode(v: Vox) {
  const b = new Uint8Array(await new Response(new Blob([raw(v.d)]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()), pal = raw(v.p), n = v.n, P = new Float32Array(n * 12), N = new Int8Array(n * 16), C = new Uint8Array(n * 16), A = new Uint8Array(n * 4), I = new Uint32Array(n * 6), u = 1 / v.r, at = (c: number, i: number) => b[c * n + i];
  for (let i = 0; i < n; i++) {
    const f = at(0, i), hi = at(4, i), x = (at(1, i) | (hi & 3) << 8) + v.o[0], y = at(2, i) | (hi >> 2 & 3) << 8, z = (at(3, i) | (hi >> 4 & 3) << 8) + v.o[2], w = at(5, i), h = at(6, i), k = (at(7, i) | at(8, i) << 8) * 4; let a = at(9, i) / 15 - 1, c = at(10, i) / 15 - 1; const ny = 1 - Math.abs(a) - Math.abs(c); if (ny < 0) [a, c] = [(1 - Math.abs(c)) * (a < 0 ? -1 : 1), (1 - Math.abs(a)) * (c < 0 ? -1 : 1)]; const l = Math.hypot(a, ny, c) || 1;
    const q = f === 0 ? [[x, y + 1, z], [x, y + 1, z + h], [x + w, y + 1, z + h], [x + w, y + 1, z]] : f === 1 ? [[x, y, z + 1], [x + w, y, z + 1], [x + w, y + h, z + 1], [x, y + h, z + 1]] : f === 2 ? [[x + 1, y, z], [x + 1, y + h, z], [x + 1, y + h, z + w], [x + 1, y, z + w]] : [[x, y, z], [x, y, z + w], [x, y + h, z + w], [x, y + h, z]];
    for (let j = 0; j < 4; j++) { const o = i * 4 + j; P.set([q[j][0] * u, q[j][1] * u, q[j][2] * u], o * 3); N.set([a / l * 127, ny / l * 127, c / l * 127, 0], o * 4); C.set([pal[k], pal[k + 1], pal[k + 2], pal[k + 3]], o * 4); A[o] = at(11, i) * 17; } I.set([0, 1, 2, 0, 2, 3].map(e => e + i * 4), i * 6);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 4, true)); g.setAttribute('aC', new THREE.BufferAttribute(C, 4, true)); g.setAttribute('aO', new THREE.BufferAttribute(A, 1, true)); g.setIndex(new THREE.BufferAttribute(I, 1)); g.computeBoundingSphere(); return g;
}
export const geoOf = (id: string) => { let g = geos.get(id); if (!g) geos.set(id, g = decode(PACK.vox[id])); return g; };
let mats: { v: THREE.MeshLambertMaterial; f: THREE.MeshLambertMaterial; fd: THREE.MeshDepthMaterial } | null = null;
const FLAT = 'vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;';
const UP = [0, Math.cos(39 * Math.PI / 180), -Math.sin(39 * Math.PI / 180)];
const SWAY = `vec3 b0_=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vec3 c_=aK.xyz; float t_=uTime*1.25+b0_.x*.5+b0_.z*.4; float h_=c_.y*c_.y*.011*uWind; vec3 off_=vec3(sin(t_)*h_+sin(t_*2.3+c_.x*2.7+c_.y*3.1)*.028*uWind, sin(t_*1.9+c_.x*3.)*.018*uWind, 0.);`;
export async function voxelMaterials() {
  if (mats) return mats; const map = await texture(PACK.feuilles), v = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide });
  v.onBeforeCompile = sh => { bind(sh); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aC; attribute float aO; varying vec4 vCol; varying vec3 vB; varying vec4 vC; varying float vA; varying float vH;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvCol=aC; vA=aO; vH=position.y;\n#ifdef USE_INSTANCING\nvB=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;\n#else\nvB=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;\n#endif').replace('#include <project_vertex>', '#include <project_vertex>\nvC=gl_Position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vCol; varying vec3 vB; varying vec4 vC; varying float vA; varying float vH;\n' + HEAD).replace('#include <map_fragment>', 'if(vH>1.1)seeThrough(vB,vC.xy/vC.w); vec3 al=pow(vCol.rgb,vec3(2.2)); diffuseColor.rgb*=al*mix(vec3(.62,.55,.78)*vA,vec3(1.),vA)*cloudShade(vB);').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=al*step(.5,vCol.a)*uGlow;').replace('#include <normal_fragment_begin>', FLAT); };
  const f = new THREE.MeshLambertMaterial({ map, alphaTest: .5, side: THREE.DoubleSide });
  f.onBeforeCompile = sh => { bind(sh); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime,uWind; attribute vec4 aK; varying vec3 vB; varying vec4 vC; varying float vA;').replace('#include <begin_vertex>', '#include <begin_vertex>\n' + SWAY + 'transformed+=off_; vA=aK.w; vB=(modelMatrix*vec4(b0_,1.)).xyz;').replace('#include <project_vertex>', '#include <project_vertex>\nvC=gl_Position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vB; varying vec4 vC; varying float vA;\n' + HEAD).replace('#include <map_fragment>', '#include <map_fragment>\nseeThrough(vB,vC.xy/vC.w); diffuseColor.rgb*=mix(vec3(.72,.74,.95),vec3(1.1,1.06,.96),vA)*(.42+.66*vA)*cloudShade(vB);').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*.16*vA;').replace('#include <normal_fragment_begin>', FLAT); };
  const fd = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: .5, side: THREE.DoubleSide }); fd.onBeforeCompile = sh => { bind(sh); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime,uWind; attribute vec4 aK;').replace('#include <begin_vertex>', '#include <begin_vertex>\n' + SWAY + 'transformed+=off_;'); };
  return mats = { v, f, fd };
}
const cards = new Map<string, THREE.BufferGeometry>();
function cardGeo(id: string) {
  let g = cards.get(id); if (g) return g; const v = PACK.vox[id], L = v.c!, n = L.length, rows = 11, P = new Float32Array(n * 12), N = new Float32Array(n * 12), T = new Float32Array(n * 8), K = new Float32Array(n * 16), I: number[] = [];
  [...L].sort((a, b) => b[2] * .78 + b[1] * .63 - a[2] * .78 - a[1] * .63).forEach(([x, y, z, s, a, b, c, l, k], i) => { const h = s / 2; [[-h, -h], [h, -h], [h, h], [-h, h]].forEach(([p, q], j) => { const o = i * 4 + j; P.set([x + p, y + q * UP[1], z + q * UP[2]], o * 3); const nx = a + p * .55, ny = b + q * .5, m = Math.hypot(nx, ny, c) || 1; N.set([nx / m, ny / m, c / m], o * 3); const e = .02; T.set([(k + (j === 1 || j === 2 ? 1 - e : e)) / 4, 1 - (v.e! + (j < 2 ? 1 - e : e)) / rows], o * 2); K.set([x, y, z, l], o * 4); }); I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); });
  g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.BufferAttribute(T, 2)); g.setAttribute('aK', new THREE.BufferAttribute(K, 4)); g.setIndex(I); g.computeBoundingSphere(); cards.set(id, g); return g;
}
/** regroupe les décors identiques d'un même secteur en un seul lot */
export async function buildVoxels(map: MapData, list: PropInst[], CH = 16) {
  const g = new THREE.Group(), M = await voxelMaterials(), lots = new Map<string, PropInst[]>(); for (const p of list) { const k = p.id + '|' + Math.floor(p.x / CH) + ',' + Math.floor(p.z / CH); (lots.get(k) ?? lots.set(k, []).get(k)!).push(p); }
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0);
  for (const L of lots.values()) { const id = L[0].id, v = PACK.vox[id], G: [THREE.BufferGeometry, THREE.Material, THREE.Material | null][] = []; if (v.n) G.push([await geoOf(id), M.v, null]); if (v.c) G.push([cardGeo(id), M.f, M.fd]);
    for (const [geo, mat, dep] of G) { const I = new THREE.InstancedMesh(geo, mat, L.length); L.forEach((p, i) => { const s = p.s ?? 1, fl = (p.flip ?? (v.c ? hash2(p.x * 97, p.z * 89) > .5 : false)) ? -1 : 1; m.compose(new THREE.Vector3(p.x, p.y ?? groundY(map, p.x, p.z), p.z), q.setFromAxisAngle(Y, 0), new THREE.Vector3(s * fl, s, s)); I.setMatrixAt(i, m); }); I.computeBoundingSphere(); I.castShadow = I.receiveShadow = true; if (dep) I.customDepthMaterial = dep as THREE.Material; (I as any).keep = 1; g.add(I); } }
  return g;
}
