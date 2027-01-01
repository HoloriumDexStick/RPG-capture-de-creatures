// Nuages sur lesquels on marche : le troupeau qui remplit une combe, et la mer de nuages d'où sortent les sommets. Les cumulus sont peints d'avance (tools/art/nuages.mjs) ; ici ils dérivent, et des nuages debout se tassent au pied des falaises.
import * as THREE from 'three';
import { U, NOISE } from './shared'; import { NIGHT } from './buildings'; import { PACK, texture } from '../core/assets'; import { hash2 } from '../core/rng'; import { MapData, LV } from '../world/types';
/** tapis : 24 pas, 768 pixels ; planche : 768 × 864 */
const TAPIS = 24, PL = [768, 864], DEBOUT = [[0, 768, 64, 64], [64, 768, 64, 64], [128, 768, 112, 96], [240, 768, 112, 96], [352, 768, 192, 96], [544, 768, 224, 96]];
const uImg: { value: THREE.Texture | null } = { value: null }, prete = () => { void texture((PACK as any).nuages).then(t => { uImg.value = t; }); return uImg; };
const NUIT = 'vec3 so=uSoleil.yzw; so/=max(max(so.r,so.g),max(so.b,.01)); c*=mix(vec3(1.),so,(1.-uNight)*(.07+.5*smoothstep(.45,.95,1.-so.b))*smoothstep(.45,.9,c.r)*(1.-.45*smoothstep(.95,1.,c.r))); c=pow(c,vec3(2.2)); gl_FragColor=vec4(mix(c*.94,c*vec3(.24,.30,.58),uNight*.85),1.);', COUL = 'vec3 lu(vec2 p){ return pow(textureLod(uImg,p,0.).rgb,vec3(1./2.2)); }';
const VS = 'attribute float aB; varying vec3 w; varying float vB; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; vB=aB; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }';
const FS = `varying vec3 w; varying float vB; uniform sampler2D uImg; uniform float uTime,uNight,uPlein,uTrou,uGros; uniform vec3 uPlayer; uniform vec4 uSoleil; ${NOISE} ${COUL}
void main(){ vec2 q=w.xz/uGros+vec2(uTime*.05,uTime*.014); q+=.07*vec2(sin(uTime*.31+q.y*.9),cos(uTime*.27+q.x*.8)); q=mod(q,${TAPIS}.); vec2 p=(floor(q*32.)+.5)/vec2(${PL[0]}.,${PL[1]}.); p.y=1.-p.y; vec3 c=lu(p); float h=c.r;
  if(uTrou>.5&&vB+(h-.8)*.85+(vno(w.xz*1.7)-.5)*.3<.36) discard; if(uPlein<.999&&vno(w.xz*1.3)*.5+h*.5>uPlein*1.15) discard;
  if(uTrou>.5){ float d=length((w.xz-uPlayer.xz)*vec2(1.,1.35)); c*=1.-vec3(.20,.16,.07)*(floor(smoothstep(.5,.18,d)*3.)/3.); }
  ${NUIT} }`;
/** nuages debout : face à nous, ils montent et glissent à peine, chacun à son pas */
const VD = 'attribute vec4 aM; varying vec2 u; varying float vN; uniform float uTime,uPlein; void main(){ u=uv; vN=aM.w; vec3 w=(modelMatrix*vec4(position,1.)).xyz; w.x+=sin(uTime*aM.y+aM.x)*aM.z; w.y+=sin(uTime*aM.y*1.7+aM.x*2.)*.05-(1.-uPlein)*1.6; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }';
const FD = `varying vec2 u; varying float vN; uniform sampler2D uImg; uniform float uNight,uPlein; uniform vec4 uSoleil; ${COUL} void main(){ if(textureLod(uImg,u,0.).a<.5||uPlein<vN*.8) discard; vec3 c=lu(u); ${NUIT} }`;
interface Debout { x: number; y: number; z: number; n: number; s: number; amp: number; v: number }
function debout(L: Debout[], plein: { value: number }) {
  const P: number[] = [], V: number[] = [], M: number[] = [], I: number[] = [], K = 1 / Math.cos(39 * Math.PI / 180); L.forEach((d, i) => { const [x, y, l, h] = DEBOUT[d.n], W = l / 32 * d.s, H = h / 32 * d.s * K, k = i * 4, f = hash2(Math.round(d.x * 9), Math.round(d.z * 9), 5); for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { P.push(d.x + (a - .5) * W, d.y + b * H + .06, d.z); V.push((x + (i % 2 ? 1 - a : a) * l) / PL[0], 1 - (y + (1 - b) * h) / PL[1]); M.push(f * 6.28, d.v * (.8 + f * .5), d.amp, f); } I.push(k, k + 1, k + 2, k, k + 2, k + 3); });
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(V, 2)); G.setAttribute('aM', new THREE.Float32BufferAttribute(M, 4)); G.setIndex(I);
  const me = new THREE.Mesh(G, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uTime: U.uTime, uNight: NIGHT, uSoleil: U.uSoleil, uImg: prete(), uPlein: plein }, vertexShader: VD, fragmentShader: FD })); me.frustumCulled = false; return me;
}
/** nappe de nuages sur les cases données, au niveau y ; elle passe d'une case sous les bords. `trou` : un bord de nuages entiers, sans ligne droite */
function nappe(w: number, h: number, L: number[], y: number, o: { gros: number; trou: boolean }) {
  const S = new Set(L), T = new Set(L), P: number[] = [], B: number[] = [], I: number[] = [], V = new Map<number, number>(); for (const k of L) for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const x = k % w + i, z = Math.floor(k / w) + j; if (x >= 0 && z >= 0 && x < w && z < h) T.add(z * w + x); }
  const pt = (x: number, z: number) => { const c = z * (w + 1) + x, v = V.get(c); if (v !== undefined) return v; let n = 0; for (const [i, j] of [[0, 0], [-1, 0], [0, -1], [-1, -1]]) if (x + i >= 0 && x + i < w && S.has((z + j) * w + x + i)) n++; V.set(c, B.length); P.push(x, y, z); B.push(n / 4); return B.length - 1; };
  for (const k of T) { const x = k % w, z = Math.floor(k / w), a = pt(x, z), b = pt(x, z + 1), c = pt(x + 1, z + 1), d = pt(x + 1, z); I.push(a, b, c, a, c, d); }
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('aB', new THREE.Float32BufferAttribute(B, 1)); G.setIndex(I);
  const plein = { value: 1 }, me = new THREE.Mesh(G, new THREE.ShaderMaterial({ uniforms: { uTime: U.uTime, uPlayer: U.uPlayer, uNight: NIGHT, uSoleil: U.uSoleil, uImg: prete(), uGros: { value: o.gros }, uTrou: { value: +o.trou }, uPlein: plein }, vertexShader: VS, fragmentShader: FS })); me.frustumCulled = false; const g = new THREE.Group(); g.add(me); g.userData.plein = plein; return g;
}
/** le troupeau, tassé dans une combe : on lui marche sur le dos, et quelques petits dépassent */
export function troupeau(m: MapData, L: number[], haut: number) {
  const y = haut * LV + .03, g = nappe(m.w, m.h, L, y, { gros: .5, trou: true }), S = new Set(L), D: Debout[] = []; for (const k of L) { const x = k % m.w, z = Math.floor(k / m.w), b = !S.has(k - 1) || !S.has(k + 1) || !S.has(k - m.w) || !S.has(k + m.w), r = hash2(x, z, 31); if (r < (b ? .42 : .09) && S.has(k - m.w)) D.push({ x: x + .2 + .6 * hash2(x, z, 32), y, z: z + .3 + .5 * hash2(x, z, 33), n: r * 1000 % 2 | 0, s: b ? .5 + .3 * hash2(x, z, 34) : .38 + .2 * hash2(x, z, 34), amp: .1, v: .5 }); }
  if (D.length) g.add(debout(D, g.userData.plein)); return g;
}
/** mer de nuages : toutes les cases au sol « nuee » ; des bancs se tassent au pied des falaises, d'autres passent au large */
export function merDeNuages(m: MapData, sol: number) {
  const L: number[] = []; for (let k = 0; k < m.ground.length; k++) if (m.ground[k] === sol) L.push(k); if (!L.length) return null; const y = (m.height[L[0]] ?? 0) * LV + .75, g = nappe(m.w, m.h, L, y, { gros: 1.25, trou: false }), S = new Set(L), D: Debout[] = [], n = (x: number, z: number) => x < 0 || z < 0 || x >= m.w || z >= m.h || S.has(z * m.w + x);
  for (const k of L) { const x = k % m.w, z = Math.floor(k / m.w), nord = !n(x, z - 1), cote = !n(x - 1, z) || !n(x + 1, z), r = hash2(x, z, 41), e = hash2(x, z, 42); if (nord && r < .62) { const gros = e > .62; D.push({ x: x + e, y, z: z + .25 + .4 * r, n: gros ? 2 + (e * 97 | 0) % 4 : (e * 89 | 0) % 2, s: gros ? .75 + .4 * r : .8 + .6 * r, amp: .22, v: .22 }); } else if (cote && r < .3) D.push({ x: x + .5, y, z: z + e, n: (e * 89 | 0) % 2, s: .8 + r, amp: .16, v: .25 });
    else if (r > .972) { let libre = true; for (let j = -3; j < 3 && libre; j++) for (let i = -4; i < 5; i++) if (!n(x + i, z + j)) { libre = false; break; } if (libre) D.push({ x: x + .5, y, z: z + .5, n: 2 + (e * 97 | 0) % 4, s: .9 + e * .7, amp: 1.1, v: .07 }); } }
  if (D.length) g.add(debout(D, { value: 1 })); return g;
}
/** le nuage que personne n'a vu bouger : des cumulus violets serrés en un seul long corps, ourlés de braise par-dessous */
export function nuageDuSoir(x: number, y: number, z: number, s: number) {
  const D: Debout[] = [], I: [number, number, number, number, number][] = [[-3.4, .9, -.5, 3, .95], [3.3, 1, -.5, 2, .95], [-1.7, 1.5, -.3, 5, 1.05], [1.6, 1.55, -.25, 4, 1.05], [0, .5, 0, 5, 1.35], [-2.9, .1, .2, 4, .8], [2.8, .15, .25, 5, .8], [-.7, -.2, .45, 2, .95], [1.1, -.25, .5, 3, .8], [-4.9, .5, .1, 1, 1], [4.8, .55, .1, 0, 1]]; for (const [a, b, c, n, k] of I) D.push({ x: x + a * s, y: y + b * s, z: z + c * s, n, s: k * s, amp: .12, v: .16 });
  const m = debout(D, { value: 1 }), M = m.material as THREE.ShaderMaterial; M.fragmentShader = `varying vec2 u; varying float vN; uniform sampler2D uImg; uniform float uTime; ${COUL} void main(){ if(textureLod(uImg,u,0.).a<.5) discard; float w1=textureLod(uImg,u+vec2(0.,6./864.),0.).a; /* ourlet de braise, sur le dessus */ float h=lu(u).r; vec3 c=h>.97?vec3(.46,.28,.52):h>.90?vec3(.37,.22,.47):h>.80?vec3(.28,.16,.40):vec3(.20,.11,.33); c=mix(c,vec3(.82,.42,.46),step(.97,h)*step(w1,.16)); float e=step(.985,fract(sin(floor(uTime*7.)*12.9+vN*31.)*437.)); c=mix(c,vec3(.95,.86,1.),e*.55); c=pow(c,vec3(2.2)); gl_FragColor=vec4(c,1.); }`; m.renderOrder = 2; return m;
}
/** rideau de cumulus derrière une arène au-dessus du ciel : trois rangs, du plus lointain au plus proche, qui montent vers les bords */
export function rideau(w: number, y: number) {
  const D: Debout[] = []; for (const [z, pas, s, bas] of [[-3.5, 3.4, 2.3, .9], [-.6, 2.9, 1.8, .1], [3.3, 1.7, .72, 2]]) for (let x = -6; x < w + 6; x += pas) { const r = hash2(Math.round(x * 7), Math.round(z * 7), 61), c = Math.abs(x - w / 2) / (w / 2); D.push({ x: x + r * pas * .6, y: y + bas + c * c * .8 + r * .5, z: z + r * .8 + (z > 0 ? c * c * 3.6 : 0), n: 2 + (r * 97 | 0) % 4, s: s * (.8 + r * .5), amp: .35, v: .12 }); } return debout(D, { value: 1 });
}
