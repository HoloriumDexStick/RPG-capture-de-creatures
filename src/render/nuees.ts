// Nuages sur lesquels on marche : le troupeau qui remplit une combe, et la mer de nuages d'où sortent les sommets. Un relief de boules, éclairé pixel par pixel.
import * as THREE from 'three';
import { U, NOISE } from './shared'; import { NIGHT } from './buildings'; import { MapData, LV } from '../world/types';
/** relief des nuages, préparé une fois : hauteur et pente d'un tapis de boules qui se répète tous les 20 pas (le calculer à chaque image coûterait trop cher à la carte graphique) */
const PAS = 20, NT = 640; let TAPIS: THREE.DataTexture | null = null;
function tapis() {
  if (TAPIS) return TAPIS; const H = new Float32Array(NT * NT), h = (x: number, y: number, k: number) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
  for (const [f, poids, g] of [[.8, .62, 0], [1.9, .28, 40], [4.1, .1, 80]]) { const n = Math.round(PAS * f), c = NT / n, L = new Float32Array(NT * NT);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = (i + h(i, j, g) * .8 + .1) * c, y = (j + h(i, j, g + 1) * .8 + .1) * c, r = (.58 + .36 * h(i, j, g + 2)) * c; for (let v = Math.ceil(y - r); v <= y + r; v++) for (let u = Math.ceil(x - r); u <= x + r; u++) { const q = r * r - (u - x) ** 2 - (v - y) ** 2; if (q <= 0) continue; const k = ((v % NT) + NT) % NT * NT + ((u % NT) + NT) % NT, a = Math.sqrt(q) / c; if (a > L[k]) L[k] = a; } }
    for (let k = 0; k < H.length; k++) H[k] += L[k] * poids; }
  const D = new Uint8Array(NT * NT * 4), E = 2, u = NT / PAS, enc = (v: number) => Math.max(0, Math.min(255, Math.round((v / 6 + .5) * 255))); for (let y = 0; y < NT; y++) for (let x = 0; x < NT; x++) { const k = y * NT + x, a = H[k]; D[k * 4] = Math.min(255, Math.round(a * 255)); D[k * 4 + 1] = enc((H[y * NT + (x + E) % NT] - a) / E * u); D[k * 4 + 2] = enc((H[(y + E) % NT * NT + x] - a) / E * u); D[k * 4 + 3] = 255; }
  const t = TAPIS = new THREE.DataTexture(D, NT, NT, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}
const BULLES = `${NOISE}
uniform float uTime,uGros,uHaut; uniform sampler2D uTapis;
/* le tapis glisse et respire : hauteur, puis pente */
vec3 relief(vec2 p){ p=p/uGros+vec2(uTime*.035,uTime*.012); p+=.09*vec2(sin(uTime*.45+p.y*1.7),cos(uTime*.38+p.x*1.5)); vec3 t=textureLod(uTapis,p/20.,0.).xyz; return vec3(t.x,(t.yz-.5)*6.); }`;
const VS = `attribute float aB; varying vec3 w; varying float vB; ${BULLES} void main(){ w=(modelMatrix*vec4(position,1.)).xyz; vB=aB; w.y+=(relief(w.xz).x-.55)*uHaut-(1.-aB)*.12; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`;
const FS = `varying vec3 w; varying float vB; uniform float uNight,uPlein,uTrou; uniform vec3 uPlayer; ${BULLES}
void main(){ vec2 q=(floor(w.xz*32.)+.5)/32.; float n=vno(q*2.3+uTime*.05)*.6+vno(q*6.1)*.4; if(uTrou>.5&&vB+(n-.5)*.75<.34) discard; if(uPlein<.999&&vno(q*1.3)*.6+n*.4>uPlein*1.25) discard;
  vec3 R=relief(q), N=normalize(vec3(-R.y*.62,1.,-R.z*.62)); float h=R.x, l=dot(N,normalize(vec3(-.55,.72,-.25)))*.62+h*.62+(vno(q*9.)-.5)*.07;
  float d=length((w.xz-uPlayer.xz)*vec2(1.,1.35)); if(uTrou>.5) l-=.26*smoothstep(.46,.16,d);
  float s=floor(clamp((l-.43)*1.62,0.,.99)*6.); vec3 c=s<1.?vec3(.53,.55,.77):s<2.?vec3(.66,.69,.87):s<3.?vec3(.78,.82,.94):s<4.?vec3(.88,.91,.98):s<5.?vec3(.96,.97,1.):vec3(1.,.99,.95);
  c=pow(c,vec3(2.2)); gl_FragColor=vec4(mix(c*.93,c*vec3(.26,.32,.60),uNight*.85),1.); }`;
/** nappe de nuages sur les cases données, au niveau y ; `trou` : elle déborde un peu sur les bords, sans ligne droite */
function nappe(w: number, h: number, L: number[], y: number, o: { gros: number; haut: number; trou: boolean; n: number }) {
  const S = new Set(L), T = new Set(L), P: number[] = [], B: number[] = [], I: number[] = [], n = o.n, V = new Map<string, number>(); if (o.trou) for (const k of L) for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const x = k % w + i, z = Math.floor(k / w) + j; if (x >= 0 && z >= 0 && x < w && z < h) T.add(z * w + x); }
  const coin = (x: number, z: number) => { let c = 0; for (const [i, j] of [[0, 0], [-1, 0], [0, -1], [-1, -1]]) if (S.has((z + j) * w + x + i)) c++; return c / 4; }, pt = (x: number, z: number, i: number, j: number) => { const X = x + i / n, Z = z + j / n, c = X + ',' + Z, v = V.get(c); if (v !== undefined) return v; const u = i / n, t = j / n, b = (coin(x, z) * (1 - u) + coin(x + 1, z) * u) * (1 - t) + (coin(x, z + 1) * (1 - u) + coin(x + 1, z + 1) * u) * t; V.set(c, B.length); P.push(X, y, Z); B.push(o.trou ? b : 1); return B.length - 1; };
  for (const k of T) { const x = k % w, z = Math.floor(k / w); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = pt(x, z, i, j), b = pt(x, z, i, j + 1), c = pt(x, z, i + 1, j + 1), d = pt(x, z, i + 1, j); I.push(a, b, c, a, c, d); } }
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('aB', new THREE.Float32BufferAttribute(B, 1)); G.setIndex(I);
  const plein = { value: 1 }, me = new THREE.Mesh(G, new THREE.ShaderMaterial({ uniforms: { uTime: U.uTime, uPlayer: U.uPlayer, uNight: NIGHT, uGros: { value: o.gros }, uHaut: { value: o.haut }, uTrou: { value: +o.trou }, uTapis: { value: tapis() }, uPlein: plein }, vertexShader: VS, fragmentShader: FS })); me.frustumCulled = false; me.userData.plein = plein; return me;
}
/** le troupeau, tassé dans une combe : on lui marche sur le dos */
export const troupeau = (m: MapData, L: number[], haut: number) => nappe(m.w, m.h, L, haut * LV + .02, { gros: 1, haut: .34, trou: true, n: 6 });
/** mer de nuages : toutes les cases au sol « nuee » ; elle bat le pied des falaises */
export function merDeNuages(m: MapData, sol: number) { const L: number[] = []; for (let k = 0; k < m.ground.length; k++) if (m.ground[k] === sol) L.push(k); return L.length ? nappe(m.w, m.h, L, (m.height[L[0]] ?? 0) * LV + .75, { gros: 2.6, haut: 1.5, trou: false, n: 3 }) : null; }
