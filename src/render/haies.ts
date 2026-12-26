// Haies taillées : un cœur sombre garni des mêmes bouquets de feuilles que les arbres et les buissons, sans joint entre les cases.
import * as THREE from 'three';
import { MapData, PropInst, LV } from '../world/types';
import { PACK } from '../core/assets'; import { hash2, noise2 } from '../core/rng'; import { cartes, voxelMaterials, Carte } from './voxels';
const HAUT = .84, CH = 6;
export async function buildHaies(map: MapData, list: PropInst[]) {
  const M = await voxelMaterials(), W = map.w, C = new Set(list.map(p => Math.floor(p.z) * W + Math.floor(p.x))), est = (x: number, z: number) => C.has(z * W + x), out = new THREE.Group(), lots = new Map<string, Carte[]>(), P: number[] = [], I: number[] = [];
  const quad = (...q: number[][]) => { const o = P.length / 3; q.forEach(v => P.push(...v)); I.push(o, o + 1, o + 2, o, o + 2, o + 3); };
  for (const k of C) {
    const x = k % W, z = Math.floor(k / W), y = map.height[k] * LV, cx = Math.floor(x / CH), cz = Math.floor(z / CH), key = cx + ',' + cz, L = lots.get(key) ?? lots.set(key, []).get(key)!;
    const o = est(x - 1, z), e = est(x + 1, z), n = est(x, z - 1), s = est(x, z + 1), h = (a: number, b: number) => HAUT + (noise2(a * .8, b * .8, 81) - .5) * .14;
    // cœur : juste assez en retrait pour rester caché par les feuilles
    const m = .3, x0 = x + (o ? 0 : m), x1 = x + 1 - (e ? 0 : m), z0 = z + (n ? 0 : m), z1 = z + 1 - (s ? 0 : m), t = y + HAUT - .46;
    quad([x0, t, z0], [x0, t, z1], [x1, t, z1], [x1, t, z0]); if (!s) quad([x0, y, z1], [x1, y, z1], [x1, t, z1], [x0, t, z1]); if (!n) quad([x1, y, z0], [x0, y, z0], [x0, t, z0], [x1, t, z0]); if (!e) quad([x1, y, z1], [x1, y, z0], [x1, t, z0], [x1, t, z1]); if (!o) quad([x0, y, z0], [x0, y, z1], [x0, t, z1], [x0, t, z0]);
    const pose = (a: number, v: number, b: number, nx: number, ny: number, nz: number, l: number) => { const r = hash2(a * 31.7, b * 47.3 + v * 13.1), q = hash2(b * 19.9 + v, a * 23.3); L.push([a + (r - .5) * .16 - cx * CH, y + v + (q - .5) * .12, b + (q - .5) * .1 - cz * CH, .66 + r * .2, nx + (r - .5) * .3, ny, nz, l * (.93 + q * .1), Math.floor(q * 4) % 4]); };
    // dessus, retenu en deçà du bord : la haie reste taillée et le chemin dégagé
    const N = 3, g = .29; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const u = (i + .5) / N, v = (j + .5) / N, a = Math.max(x + (o ? 0 : g), Math.min(x + 1 - (e ? 0 : g), x + u)), b = Math.max(z + (n ? 0 : g), Math.min(z + 1 - (s ? 0 : g), z + v)), bx = (!e && u > .7 ? 1 : 0) - (!o && u < .3 ? 1 : 0), bz = (!s && v > .7 ? 1 : 0) - (!n && v < .3 ? 1 : 0); pose(a, h(a, b) - .26 - (bx || bz ? .05 : 0), b, bx * .55, .85, .3 + bz * .5, .8 + noise2(a * 2.6, b * 2.6, 84) * .24); }
    // flancs : du sombre au pied vers le clair en haut
    for (const [dx, dz, ici] of [[0, 1, s], [1, 0, e], [-1, 0, o], [0, -1, n]] as [number, number, boolean][]) { if (ici) continue; for (let r = 0; r < 2; r++) for (let i = 0; i < 3; i++) { const u = (i + .5 + r * .3) / 3.3, lim = (w: number, a: boolean, b: boolean) => Math.max(a ? 0 : .29, Math.min(b ? 1 : .71, w)), a = dx ? x + .5 + dx * .24 : x + lim(u, o, e), b = dz ? z + .5 + dz * .24 : z + lim(u, n, s); pose(a, .22 + r * .22, b, dx * .85, .25 + r * .18, dz * .85 + .15, .56 + r * .16); } }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); const c = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: 0x21523f })); c.castShadow = c.receiveShadow = true; out.add(c);
  for (const [key, L] of lots) { const [a, b] = key.split(',').map(Number), F = new THREE.InstancedMesh(cartes(L, PACK.vox.chene.e!), M.f, 1); F.setMatrixAt(0, new THREE.Matrix4().makeTranslation(a * CH, 0, b * CH)); F.computeBoundingSphere(); F.castShadow = F.receiveShadow = true; F.customDepthMaterial = M.fd; out.add(F); }
  return out;
}
