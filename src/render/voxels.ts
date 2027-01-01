// Décors en volume : maillages voxel (1/32 u) instanciés, et houppiers en bouquets de feuilles.
import * as THREE from 'three';
import { PACK, Vox, texture } from '../core/assets';
import { MapData, PropInst, groundY } from '../world/types';
import { hash2 } from '../core/rng';
import { bind, HEAD } from './shared';
const raw = (s: string) => Uint8Array.from(atob(s), c => c.charCodeAt(0)), geos = new Map<string, Promise<THREE.BufferGeometry>>();
/** coins de chaque face, dans l'ordre : 1 = grand x, 2 = grand y, 4 = grand z */
const COINS = [[0, 4, 5, 1], [0, 1, 3, 2], [0, 2, 6, 4], [0, 4, 6, 2], [1, 0, 2, 3]];
/** feuille de brouillon commune, toujours rendue vide */
const GRILLE = new Uint8Array(1024 * 1024);
export async function decode(v: Vox) {
  const b = new Uint8Array(await new Response(new Blob([raw(v.d)]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()), pal = raw(v.p), n = v.n, P = new Float32Array(n * 12), N = new Int8Array(n * 16), C = new Uint8Array(n * 16), A = new Uint8Array(n * 4), I = new Uint32Array(n * 6), u = 1 / v.r, at = (c: number, i: number) => b[c * n + i];
  // écrit directement dans les tableaux : une carte en décode plus d'un million, pas question de créer un objet par sommet
  for (let i = 0; i < n; i++) {
    const f = at(0, i), hi = at(4, i), x = (at(1, i) | (hi & 3) << 8) + v.o[0], y = at(2, i) | (hi >> 2 & 3) << 8, z = (at(3, i) | (hi >> 4 & 3) << 8) + v.o[2], w = at(5, i), h = at(6, i), k = (at(7, i) | at(8, i) << 8) * 4; let a = at(9, i) / 15 - 1, c = at(10, i) / 15 - 1; const ny = 1 - Math.abs(a) - Math.abs(c); if (ny < 0) { const t = (1 - Math.abs(c)) * (a < 0 ? -1 : 1); c = (1 - Math.abs(a)) * (c < 0 ? -1 : 1); a = t; } const l = Math.hypot(a, ny, c) || 1;
    // chaque face déborde d'un cheveu sur ses voisines : sinon un trou d'un pixel scintille entre deux faces de tailles différentes
    const E = .02, xy = f === 1 || f === 4, x0 = f === 2 ? x + 1 : f === 3 ? x : x - E, x1 = f === 2 ? x + 1 : f === 3 ? x : x + w + E, y0 = f ? y - E : y + 1, y1 = f ? y + h + E : y + 1, z0 = f === 1 ? z + 1 : f === 4 ? z : z - E, z1 = f === 1 ? z + 1 : f === 4 ? z : z + (xy ? 0 : f ? w : h) + E, nx = a / l * 127, my = ny / l * 127, nz = c / l * 127, o1 = at(11, i) * 17, m = COINS[f];
    for (let j = 0; j < 4; j++) { const o = i * 4 + j, q = m[j], p = o * 3, r = o * 4; P[p] = (q & 1 ? x1 : x0) * u; P[p + 1] = (q & 2 ? y1 : y0) * u; P[p + 2] = (q & 4 ? z1 : z0) * u; N[r] = nx; N[r + 1] = my; N[r + 2] = nz; C[r] = pal[k]; C[r + 1] = pal[k + 1]; C[r + 2] = pal[k + 2]; C[r + 3] = pal[k + 3]; A[o] = o1; }
    const e = i * 4, t = i * 6; I[t] = e; I[t + 1] = e + 1; I[t + 2] = e + 2; I[t + 3] = e; I[t + 4] = e + 2; I[t + 5] = e + 3;
  }
  // silhouette d'ombre : mêmes faces, fusionnées sans tenir compte de la couleur (environ dix fois moins de triangles)
  const plans = new Map<number, number[]>(); for (let i = 0; i < n; i++) { const f = at(0, i), hi = at(4, i), x = at(1, i) | (hi & 3) << 8, y = at(2, i) | (hi >> 2 & 3) << 8, z = at(3, i) | (hi >> 4 & 3) << 8, xy = f === 1 || f === 4, key = f * 4096 + (f === 0 ? y : xy ? z : x); let L = plans.get(key); if (!L) plans.set(key, L = []); L.push(f === 0 || xy ? x : z, f === 0 ? z : y, at(5, i), at(6, i)); }
  const SP: number[] = [], G = GRILLE; for (const [key, L] of plans) { const f = key >> 12, k = key & 4095; let a0 = 1e9, a1 = 0, c0 = 1e9, c1 = 0; for (let i = 0; i < L.length; i += 4) { const [a, c, w, h] = [L[i], L[i + 1], L[i + 2], L[i + 3]]; a0 = Math.min(a0, a); a1 = Math.max(a1, a + w); c0 = Math.min(c0, c); c1 = Math.max(c1, c + h); for (let q = c; q < c + h; q++) G.fill(1, q * 1024 + a, q * 1024 + a + w); }
    for (let c = c0; c < c1; c++) for (let a = a0; a < a1; a++) { if (!G[c * 1024 + a]) continue; let w = 1, h = 1; while (a + w < a1 && G[c * 1024 + a + w]) w++; grow: while (c + h < c1) { for (let t = 0; t < w; t++) if (!G[(c + h) * 1024 + a + t]) break grow; h++; } for (let q = c; q < c + h; q++) G.fill(0, q * 1024 + a, q * 1024 + a + w); const ox = v.o[0], oz = v.o[2]; for (let t = 0; t < 4; t++) { const p = t === 1 || t === 2 ? w : 0, r = t > 1 ? h : 0; if (f === 0) SP.push((a + p + ox) * u, (k + 1) * u, (c + r + oz) * u); else if (f === 1 || f === 4) SP.push((a + p + ox) * u, (c + r) * u, (k + (f === 1 ? 1 : 0) + oz) * u); else SP.push((k + (f === 2 ? 1 : 0) + ox) * u, (c + r) * u, (a + p + oz) * u); } } }
  const sn = SP.length / 12, cat = <T extends Float32Array | Int8Array | Uint8Array | Uint32Array>(A: T, add: number) => { const r = new (A.constructor as any)(A.length + add) as T; r.set(A as any); return r; }, P2 = cat(P, SP.length), I2 = cat(I, sn * 6); P2.set(SP, P.length); for (let i = n; i < n + sn; i++) { const e = i * 4, t = i * 6; I2[t] = e; I2[t + 1] = e + 1; I2[t + 2] = e + 2; I2[t + 3] = e; I2[t + 4] = e + 2; I2[t + 5] = e + 3; }
  const g = new THREE.BufferGeometry(); g.userData = { plein: n * 6, ombre: sn * 6 }; g.setDrawRange(0, n * 6); g.setAttribute('position', new THREE.BufferAttribute(P2, 3)); g.setAttribute('normal', new THREE.BufferAttribute(cat(N, sn * 16), 4, true)); g.setAttribute('aC', new THREE.BufferAttribute(cat(C, sn * 16), 4, true)); g.setAttribute('aO', new THREE.BufferAttribute(cat(A, sn * 4), 1, true)); g.setIndex(new THREE.BufferAttribute(I2, 1)); g.computeBoundingSphere(); return g;
}
/** dernier passage où chaque décor a servi, et sa taille en octets : au-delà d'un budget, les plus anciens sont oubliés puis redécodés au besoin */
const servi = new Map<string, number>(), poids = new Map<string, number>(); let passage = 0;
const pese = (g: THREE.BufferGeometry) => Object.values(g.attributes).reduce((n, a) => n + (a.array as Float32Array).byteLength, g.index?.array.byteLength ?? 0);
const BUDGET = 160e6;
/** à appeler une fois la carte quittée retirée de la scène, avant de bâtir la suivante */
export function allege() {
  let n = 0; for (const v of poids.values()) n += v; for (const [k] of [...servi].sort((a, b) => a[1] - b[1])) { if (n < BUDGET || servi.get(k)! >= passage - 1) break; const id = k.slice(1), P = poids.get(k); if (P === undefined) continue; n -= P; servi.delete(k); poids.delete(k); if (k[0] === 'c') { cards.get(id)?.dispose(); cards.delete(id); } else { void geos.get(id)?.then(g => g.dispose()); geos.delete(id); } }
  passage++;
}
export const geoOf = (id: string) => { const k = 'v' + id; servi.set(k, passage); let g = geos.get(id); if (!g) { geos.set(id, g = decode(PACK.vox[id])); void g.then(q => poids.set(k, pese(q)), () => 0); } return g; };
/** végétation basse modelée : elle ondule au vent et s'écarte devant le Veilleur */
export const SOUPLE = new Set(['linaigrette', 'roseaux', 'algues', 'fougere', 'fleurs', 'fleurs_b', 'fleurs_r']);
/** ce qui flotte dans l'air monte et descend doucement, chacun à son heure */
const FLOTTE = new Set(['cristal_flottant', 'cristal_flottant_r']);
/** la nature n'a pas de face avant : chaque rocher ou touffe est tourné au hasard (toujours le même) */
const LIBRE: Record<string, number> = { roseaux: 180, algues: 180, fougere: 180, fleurs: 180, fleurs_b: 180, fleurs_r: 180, petits_champi: 180, coquillage: 180, nenuphar: 180, linaigrette: 180, coussin: 180, souche_noyee: 180, tas_tourbe: 40 };
for (const n of ['rocher', 'rocher2', 'rocher_t', 'rocher2_t', 'rocher_g', 'rocher2_g', 'rocher_c', 'rocher2_c', 'rocher_gres', 'rocher_craie', 'blocs_tailles', 'rocher_neige', 'rocher_lave', 'stalagmite', 'cristaux', 'cristaux_r', 'bloc_cristal', 'bloc_cristal_r', 'corail', 'ossements', 'souche', 'jarre', 'sac', 'meule']) LIBRE[n] = 62;
/** arbres et buissons sont dessinés pour être vus de face : jamais de biais, seulement retournés vers la gauche ou vers la droite */
const MIROIR = new Set(['mort', 'charbon', 'palmier', 'cactus', 'cactus2', 'champignon', 'champi_bleu', 'buisson_sec']);
/** un rocher est un morceau de la falaise voisine : brun dans les collines de terre, violet dans les grottes, gris ailleurs */
export const roche = (m: MapData, p: PropInst) => { if (p.id !== 'rocher' && p.id !== 'rocher2') return p.id; const s = PACK.meta.ground[m.side[Math.max(0, Math.min(m.h - 1, Math.floor(p.z))) * m.w + Math.max(0, Math.min(m.w - 1, Math.floor(p.x)))]]; return p.id + (s === 'f_terre' ? '_t' : s === 'f_grotte' ? '_g' : s === 'f_cime' ? '_c' : ''); };
let mats: { v: THREE.MeshLambertMaterial; vs: THREE.MeshLambertMaterial; vf: THREE.MeshLambertMaterial; f: THREE.MeshLambertMaterial; fd: THREE.MeshDepthMaterial } | null = null;
const FLAT = 'vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;';
const UP = [0, Math.cos(39 * Math.PI / 180), -Math.sin(39 * Math.PI / 180)];
/** les bouquets de feuilles restent tournés vers la caméra même quand l'arbre pivote */
const FACE = `{ mat3 m_=mat3(instanceMatrix); transformed=aK.xyz+transpose(m_)*(position-aK.xyz)/length(m_[0]); }\n`;
const SWAY = FACE + `vec3 b0_=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vec3 c_=aK.xyz; float t_=uTime*1.25+b0_.x*.5+b0_.z*.4; float y_=min(c_.y,5.5), h_=y_*y_*.011*uWind; vec3 off_=vec3(sin(t_)*h_+sin(t_*2.3+c_.x*2.7+c_.y*3.1)*.028*uWind, sin(t_*1.9+c_.x*3.)*.018*uWind, 0.);`;
export async function voxelMaterials() {
  if (mats) return mats; const map = await texture(PACK.feuilles); essences = (map.image as { height: number }).height / 48 - PALMES; const v = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide });
  v.onBeforeCompile = sh => { bind(sh); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aC; attribute float aO; varying vec4 vCol; varying vec3 vB; varying vec4 vC; varying float vA; varying float vH;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvCol=aC; vA=aO; vH=position.y;\n#ifdef USE_INSTANCING\nvB=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;\n#else\nvB=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;\n#endif').replace('#include <project_vertex>', '#include <project_vertex>\nvC=gl_Position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vCol; varying vec3 vB; varying vec4 vC; varying float vA; varying float vH;\n' + HEAD).replace('#include <map_fragment>', 'vec3 al=pow(vCol.rgb,vec3(2.2)); diffuseColor.rgb*=al*mix(vec3(.62,.55,.78)*vA,vec3(1.),vA)*cloudShade(vB)*(1.-.93*step(.5,vCol.a)*step(vCol.a,.9));').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=al*step(.5,vCol.a)*mix(1.1,uGlow,step(.9,vCol.a));').replace('#include <normal_fragment_begin>', FLAT); };
  const vs = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), base = v.onBeforeCompile; vs.customProgramCacheKey = () => 'souple';
  vs.onBeforeCompile = (sh, r) => { base.call(vs, sh, r); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime,uWind; uniform vec3 uPlayer;').replace('#include <begin_vertex>', `#include <begin_vertex>
  { vec3 b_=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz; float h_=min(position.y,1.2); h_*=h_; vec3 d_=vec3((sin(uTime*1.7+b_.x*.55+b_.z*.35)+.5*sin(uTime*3.1+b_.x*1.3+position.x*2.))*.07*uWind*h_,0.,0.); vec3 dp=b_-uPlayer; float q_=length(dp.xz); if(q_<.95&&abs(dp.y)<.8){ float k_=(1.-q_/.95)*min(1.,position.y*2.5); d_.xz+=normalize(dp.xz+vec2(.001))*k_*.3; d_.y-=k_*.16; } mat3 m_=mat3(instanceMatrix); transformed+=transpose(m_)*d_/dot(m_[0],m_[0]); }`); };
  const vf = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }); vf.customProgramCacheKey = () => 'flotte'; vf.onBeforeCompile = (sh, r) => { base.call(vf, sh, r); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;').replace('#include <begin_vertex>', `#include <begin_vertex>\n{ vec3 b_=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz; float t_=uTime*1.1+b_.x*1.7+b_.z*2.3; transformed.y+=.09*sin(t_)+(abs(position.x)>.24?.05*sin(t_*1.6+position.x*9.):0.); }`); };
  const f = new THREE.MeshLambertMaterial({ map, alphaTest: .5, side: THREE.DoubleSide });
  f.onBeforeCompile = sh => { bind(sh); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime,uWind; attribute vec4 aK; varying vec3 vB; varying vec4 vC; varying float vA;').replace('#include <begin_vertex>', '#include <begin_vertex>\n' + SWAY + 'transformed+=off_; vA=aK.w; vB=(modelMatrix*vec4(b0_,1.)).xyz;').replace('#include <project_vertex>', '#include <project_vertex>\nvC=gl_Position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vB; varying vec4 vC; varying float vA;\n' + HEAD).replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb*=mix(vec3(.72,.74,.95),vec3(1.1,1.06,.96),vA)*(.42+.66*vA)*cloudShade(vB);').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*.16*vA;').replace('#include <normal_fragment_begin>', FLAT); };
  const fd = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: .5, side: THREE.DoubleSide }); fd.onBeforeCompile = sh => { bind(sh); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime,uWind; attribute vec4 aK;').replace('#include <begin_vertex>', '#include <begin_vertex>\n' + SWAY + 'transformed+=off_;'); };
  return mats = { v, vs, vf, f, fd };
}
const cards = new Map<string, THREE.BufferGeometry>();
/** rangées de 48 px : une par essence (comptées sur l'image, jamais à la main), puis celles des palmes */
const PALMES = 22.5; let essences = 0;
/** bouquet : place, taille, normale, clarté, dessin, et l'essence si elle diffère de celle de l'arbre */
export type Carte = number[];
function cardGeo(id: string) { const k = 'c' + id; servi.set(k, passage); let g = cards.get(id); if (!g) { const v = PACK.vox[id]; cards.set(id, g = cartes(v.c!, v.e!)); poids.set(k, pese(g)); } return g; }
/** des bouquets d'une même essence (rangée `e` de l'image des feuillages) en un seul maillage */
export function cartes(L: Carte[], e: number) {
  const n = L.length, rows = essences + PALMES, P = new Float32Array(n * 12), N = new Float32Array(n * 12), T = new Float32Array(n * 8), K = new Float32Array(n * 16), I: number[] = [];
  [...L].sort((a, b) => b[2] * .78 + b[1] * .63 - a[2] * .78 - a[1] * .63).forEach(([x, y, z, s, a, b, c, l, k, e2 = e], i) => { const h = s / 2, H = k >= 100 ? h * 1.25 : h; [[-h, -H], [h, -H], [h, H], [-h, H]].forEach(([p, q], j) => { const o = i * 4 + j; P.set([x + p, y + q * UP[1], z + q * UP[2]], o * 3); const nx = a + p * .55, ny = b + q * .5, m = Math.hypot(nx, ny, c) || 1; N.set([nx / m, ny / m, c / m], o * 3); const E = .02, d = j === 1 || j === 2 ? 1 - E : E, w = j < 2 ? 1 - E : E, G = k - 100; /* les bouquets, puis les palmes (96 x 120 px), deux par rangée */ T.set(G >= 0 ? [(G % 2 + d) / 2, 1 - (essences + ((G >> 1) + w) * 2.5) / rows] : [(k + d) / 4, 1 - (e2 + w) / rows], o * 2); K.set([x, y, z, l], o * 4); }); I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.BufferAttribute(T, 2)); g.setAttribute('aK', new THREE.BufferAttribute(K, 4)); g.setIndex(I); g.computeBoundingSphere(); return g;
}
/** regroupe les décors identiques d'un même secteur en un seul lot */
/** objets très détaillés : rangés par petits carrés, pour ne jamais dessiner ceux qui sont hors de l'image */
const lourd = (id: string) => { const v = PACK.vox[id]; return v.n > 900 || !!v.c; };
export async function buildVoxels(map: MapData, list: PropInst[], CH = 8) {
  const g = new THREE.Group(), M = await voxelMaterials(), lots = new Map<string, PropInst[]>(); for (let p of list) { const id = roche(map, p); if (id !== p.id) p = { ...p, id }; const D = lourd(p.id) ? CH / 2 : CH, k = p.id + '|' + Math.floor(p.x / D) + ',' + Math.floor(p.z / D); (lots.get(k) ?? lots.set(k, []).get(k)!).push(p); }
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0);
  for (const L of lots.values()) { const id = L[0].id, v = PACK.vox[id], G: [THREE.BufferGeometry, THREE.Material, THREE.Material | null][] = []; if (v.n) G.push([await geoOf(id), SOUPLE.has(id) ? M.vs : FLOTTE.has(id) ? M.vf : M.v, null]); if (v.c) G.push([cardGeo(id), M.f, M.fd]);
    for (const [geo, mat, dep] of G) { const I = new THREE.InstancedMesh(geo, mat, L.length); L.forEach((p, i) => { const s = p.s ?? 1, fl = (p.flip ?? (v.c || MIROIR.has(id) ? hash2(p.x * 97, p.z * 89) > .5 : false)) ? -1 : 1; m.compose(new THREE.Vector3(p.x, p.y ?? groundY(map, p.x, p.z), p.z), q.setFromAxisAngle(Y, (p.rot ?? (hash2(p.x * 53, p.z * 71) * 2 - 1) * (LIBRE[id] ?? 0)) * Math.PI / 180), new THREE.Vector3(s * fl, s, s)); I.setMatrixAt(i, m); }); I.computeBoundingSphere(); I.castShadow = !SOUPLE.has(id) || id === 'roseaux'; I.receiveShadow = true; if (!dep) { const { plein, ombre } = geo.userData; I.onBeforeShadow = () => geo.setDrawRange(plein, ombre); I.onAfterShadow = () => geo.setDrawRange(0, plein); } if (dep) I.customDepthMaterial = dep as THREE.Material; (I as any).keep = 1; g.add(I); } }
  return g;
}
