// Nappes animées, calculées pixel par pixel : brume épaisse, chute d'eau (vive ou prise en glace), glace d'un étang, courant, lumière d'un guetteur.
import * as THREE from 'three';
import { U, NOISE } from './shared'; import { eauQuiTombe } from './terrain'; import { NIGHT } from './buildings'; import { MapData, groundY, LV } from '../world/types'; import { hash2 } from '../core/rng'; import { Dir, DV } from '../world/dir';
const V = 'attribute vec4 aP; varying vec2 u; varying vec4 g; varying vec3 w; void main(){ u=uv; g=aP; w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }';
const FIN = 'if(a<.02) discard; c=pow(c,vec3(2.2)); gl_FragColor=vec4(mix(c,c*vec3(.34,.42,.72),uNight*NUIT),a); }', TETE = `uniform float uTime,uNight; varying vec2 u; varying vec4 g; varying vec3 w; ${NOISE}\nfloat fb(vec2 p){ return vno(p)*.55+vno(p*2.1+3.7)*.3+vno(p*4.3+9.1)*.15; }\nvoid main(){ vec3 c=vec3(0.); float a=0.;`;
const mats = new Map<string, THREE.ShaderMaterial>(), mat = (k: string, f: string, nuit = .8) => mats.get(k) ?? mats.set(k, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uTime: U.uTime, uNight: NIGHT }, vertexShader: V, fragmentShader: TETE + f + FIN.replace('NUIT', nuit.toFixed(2)) })).get(k)!;
type Case = [number, number];
/** un carré par case, posé sur le sol ou suivant la pente ; aP = quatre nombres propres à la case */
function carres(m: MapData, L: Case[], dy: number, p: (x: number, z: number) => [number, number, number, number], ma: THREE.Material, ordre = 1, plat = true) {
  const P: number[] = [], T: number[] = [], A: number[] = [], I: number[] = []; L.forEach(([x, z], n) => { const e = .001, q = p(x, z), h = m.height[z * m.w + x]; for (const [i, j] of [[0, 0], [0, 1], [1, 1], [1, 0]]) { P.push(x + i, (plat ? h : groundY(m, x + (i ? 1 - e : e), z + (j ? 1 - e : e))) + dy, z + j); T.push(i, j); A.push(...q); } I.push(n * 4, n * 4 + 1, n * 4 + 2, n * 4, n * 4 + 2, n * 4 + 3); });
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2)); G.setAttribute('aP', new THREE.Float32BufferAttribute(A, 4)); G.setIndex(I); const me = new THREE.Mesh(G, ma); me.renderOrder = ordre; return me;
}
const voisins = (L: Case[]) => { const S = new Set(L.map(q => q.join())); return (x: number, z: number): [number, number, number, number] => [+S.has([x - 1, z].join()), +S.has([x + 1, z].join()), +S.has([x, z - 1].join()), +S.has([x, z + 1].join())]; };
const ROUND = 'vec2 d=vec2(min(g.x>.5?1.:p.x,g.y>.5?1.:1.-p.x),min(g.z>.5?1.:p.y,g.w>.5?1.:1.-p.y)); float bord=min(d.x,d.y);';
/** brume : de lourds rouleaux qui se chevauchent et dérivent, sans laisser voir derrière */
const BRUME = `vec2 T=vec2(3.4,2.7),p=(floor(u*T*32.)+.5)/32.,G=floor(g.xy*64.+.5)/64.; float t=uTime*.2+G.x*31., x=p.x-1.7, y=p.y; a=0.;
  for(int i=0;i<9;i++){ float k=float(i), R=h21(vec2(k+3.,G.x*7.)), r=.36+.24*R, ph=t*(.5+.3*h21(vec2(k,2.)))+k*2.1; vec2 o=vec2((k-4.)*.27+sin(ph)*.14,.42+.5*h21(vec2(k+1.,G.y*5.))*(1.-abs(k-4.)/7.)+.06*sin(ph*1.7)+.62*step(.5,fract(k*.5))*(1.-abs(k-4.)/6.)), q=(vec2(x,y)-o)/vec2(r*1.3,r); float n=fb(vec2(x*2.4-t*.8+k,y*2.4+k*1.7)), dd=length(q)+(n-.5)*.8; if(dd<1.){ float l=clamp(.52+.4*(q.y-q.x*.35)+(n-.5)*.9,0.,.99); float s=floor(l*5.); vec3 b=s<1.?vec3(.50,.47,.68):s<2.?vec3(.62,.60,.80):s<3.?vec3(.75,.75,.89):s<4.?vec3(.87,.88,.96):vec3(.96,.97,1.); c=a>0.?mix(c,b,dd<.8?.9:.45):b; a=max(a,dd<.8?.92:.45); } }
  float pied=.10+.42*fb(vec2(x*2.2-t*.6,G.y*9.)); if(y<pied) a*=y<pied-.12?0.:.5;`;
export function brume(m: MapData, L: Case[]) {
  const G = new THREE.Group(), ma = mat('brume', BRUME, .62); for (const [x, z] of L) for (const k of [0, 1]) { const g = new THREE.PlaneGeometry(3.4, 2.7), h = hash2(x * 3.1 + k, z * 5.7), q = [h, hash2(z + k, x), 0, 0]; g.setAttribute('aP', new THREE.Float32BufferAttribute([...q, ...q, ...q, ...q], 4)); const me = new THREE.Mesh(g, ma); me.position.set(x + .5 + (h - .5) * .5, groundY(m, x + .5, z + .5) + 1.3 + k * .1, z + .25 + k * .5); me.renderOrder = 5; G.add(me); } return G;
}
/** cascade prise par le gel : des marches de glace */
const GELEE = `vec2 p=(floor(u*vec2(32.))+.5)/32.; float X=floor(w.x*32.)/32., Z=floor(w.z*32.)/32.; ${ROUND}
  float m1=fract(p.y*4.), n=fb(vec2(X*3.4,Z*3.4)), s=.42+.42*(1.-m1)+(n-.5)*.7; float l=floor(clamp(s,0.,.99)*5.); c=l<1.?vec3(.36,.60,.83):l<2.?vec3(.52,.75,.92):l<3.?vec3(.68,.87,.97):l<4.?vec3(.84,.95,1.):vec3(1.); if(m1>.86) c=vec3(.30,.52,.78); float f=abs(vno(vec2(X*5.,Z*2.))-.5); if(f<.018) c=vec3(.95,1.,1.); if(h21(floor(vec2(X,Z)*32.)+floor(uTime*1.5))>.997) c=vec3(1.); a=step(.04+.09*vno(vec2(X*7.,Z*6.)),bord)*.97;`;
/** marches de glace : un dessus et un devant par marche, posés juste devant celles du sol */
function marches(m: MapData, L: Case[], ma: THREE.Material) {
  const P: number[] = [], T: number[] = [], A: number[] = [], I: number[] = [], V = voisins(L), quad = (q: number[][], uv: number[][], n: number[]) => { const o = P.length / 3; for (let i = 0; i < 4; i++) { P.push(...q[i]); T.push(...uv[i]); A.push(...n); } I.push(o, o + 1, o + 2, o, o + 2, o + 3); };
  for (const [x, z] of L) { const n = V(x, z), h = m.height[z * m.w + x] * LV; if (!m.ramp[z * m.w + x]) { const y = h + .025; quad([[x, y, z], [x, y, z + 1], [x + 1, y, z + 1], [x + 1, y, z]], [[0, 0], [0, 1], [1, 1], [1, 0]], n); continue; }
    for (let s = 0; s < 4; s++) { const a = s / 4, b = a + .25, y0 = h + a * LV, y1 = h + b * LV + .025, z0 = z + 1 - b, z1 = z + 1 - a + .03, t = [n[0], n[1], 1, 1]; quad([[x, y1, z0], [x, y1, z1], [x + 1, y1, z1], [x + 1, y1, z0]], [[0, .05], [0, .2], [1, .2], [1, .05]], t); quad([[x, y1, z1], [x, y0, z1], [x + 1, y0, z1], [x + 1, y1, z1]], [[0, .2], [0, .247], [1, .247], [1, .2]], t); } }
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2)); G.setAttribute('aP', new THREE.Float32BufferAttribute(A, 4)); G.setIndex(I); const me = new THREE.Mesh(G, ma); me.renderOrder = 1; return me;
}
/** écume posée au pied d'une chute, de xa à xb ; sur la lave, des éclats de feu */
export function ecume(xa: number, xb: number, y: number, z: number, lave = false, noir = false) {
  const E = new THREE.PlaneGeometry(xb - xa + 1, 1.7).rotateX(-Math.PI / 2), q = [xb - xa + 1, hash2(xa, z), +lave, +noir]; E.setAttribute('aP', new THREE.Float32BufferAttribute([...q, ...q, ...q, ...q], 4)); const ec = new THREE.Mesh(E, mat('ecume', ECUME, .6)); ec.position.set((xa + xb) / 2, y, z); ec.renderOrder = 3; return ec;
}
/** écume au pied d'une chute : une frange blanche qui avance et recule, trouée vers le large */
const ECUME = `vec2 q=floor(w.xz*28.)/28.; float t=floor(uTime*9.)/9., W=g.x, x=(u.x-.5)*W, y=(1.-u.y)*1.7, bout=W*.5-abs(x), n=fb(vec2(q.x*2.6,q.y*2.6-t*1.1)), n2=vno(vec2(q.x*7.,q.y*7.-t*2.2)); float L=.62+.75*vno(vec2(q.x*1.9+t*.35,3.))+.3*vno(vec2(q.x*5.,t*.9)); L*=smoothstep(0.,.95,bout); float haut=.16+.3*vno(vec2(q.x*4.+7.,t*1.2)), d=y/max(L,.01);
  if(d<1.&&y>haut*step(.02,bout)*.9){ a=d<.55?1.:step(d-.42,n); c=n2>.62-.2*(1.-d)?vec3(1.):n>.5?vec3(.86,.97,1.):vec3(.66,.89,.95); a*=.96; if(g.z>.5) c=n2>.62-.2*(1.-d)?vec3(1.,.93,.55):n>.5?vec3(1.,.72,.22):vec3(1.,.5,.12); else if(g.w>.5) c*=vec3(.3,.4,.62); }`;
/** cascade vive : une seule nappe, qui part du fil de la source, bascule au bord et plonge dans le bassin */
export function chute(m: MapData, L: Case[], gelee: boolean) {
  const g0 = new THREE.Group(); if (gelee) { g0.add(marches(m, L, mat('gelee', GELEE, .7))); return g0; }
  const X = L.map(q => q[0]), Z = L.map(q => q[1]), xa = Math.min(...X) - .22, xb = Math.max(...X) + 1.22, za = Math.min(...Z), zb = Math.max(...Z), ya = m.height[za * m.w + X[0]] * LV - .19, yb = m.height[zb * m.w + X[0]] * LV - .19, z0 = za + .56, z1 = zb + .42, nx = 8, nz = 22, P: number[] = [], T: number[] = [], B: number[] = [], I: number[] = []; let l = 0, py = ya, pz = z0;
  for (let j = 0; j <= nz; j++) { const t = j / nz, z = z0 + (z1 - z0) * t, u = Math.max(0, (z - za - 1) / (z1 - za - 1)), y = ya - (ya - yb) * Math.min(1, u ** 1.55 * 1.04); l += Math.hypot(y - py, z - pz); py = y; pz = z; for (let i = 0; i <= nx; i++) { /* au bord, la nappe a la largeur de la source ; elle s'ouvre en tombant */ const e = .2 * (1 - Math.min(1, t * 2.2)), A = xa + e, C = xb - e, x = A + (C - A) * i / nx; P.push(x, y, z); T.push(x, z < za + 1 ? (z - za - 1) / 1.1 : .13 * Math.min(1, u * 9) + .87 * u, l + .4); B.push(Math.min(x - A, C - x)); if (i < nx && j < nz) { const o = j * (nx + 1) + i; I.push(o, o + nx + 1, o + nx + 2, o, o + nx + 2, o + 1); } } }
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('aU', new THREE.Float32BufferAttribute(T, 3)); G.setAttribute('aE', new THREE.Float32BufferAttribute(B, 1)); G.setIndex(I); G.computeVertexNormals(); const me = new THREE.Mesh(G, eauQuiTombe(m)); me.renderOrder = 2; g0.add(me);
  // l'écume du pied : elle bouillonne sur le bassin et couvre la ligne où la nappe touche l'eau
g0.add(ecume(xa, xb, yb + .03, z1 + .28)); return g0;
}
/** glace d'un étang : plaques pâles, fêlures blanches, givre sur les bords */
const GLACE = `vec2 p=(floor(u*vec2(32.))+.5)/32., q=floor(w.xz*32.)/32.; ${ROUND} float n=fb(q*.9), n2=fb(q*3.1+5.), s=.52+(n-.5)*1.1+(n2-.5)*.35; float l=floor(clamp(s,0.,.99)*4.); c=l<1.?vec3(.42,.66,.88):l<2.?vec3(.54,.77,.94):l<3.?vec3(.66,.86,.97):vec3(.78,.93,1.);
  float f=min(abs(vno(q*1.3+2.)-.5),abs(vno(q*1.7+vec2(9.,4.))-.52)); if(f<.012) c=vec3(.93,.99,1.); else if(f<.024) c*=.9; float r=fract((q.x+q.y*1.6)*.35+.02*sin(q.x*3.)); if(r>.9&&n>.45) c+=.09; float gi=bord-.22*fb(q*4.); if(gi<.1) c=vec3(.93,.97,1.); if(h21(floor(q*32.)+floor(uTime*1.3))>.998) c=vec3(1.); a=.95;`;
export const glace = (m: MapData, L0: Case[]) => { const S = new Set(L0.map(String)), R = L0.flatMap(([x, z]) => Object.values(DV).map(([a, b]) => [x + a, z + b] as Case)).filter(([x, z]) => { const k = z * m.w + x; return x >= 0 && z >= 0 && x < m.w && z < m.h && !S.has(x + ',' + z) && (m.water[k] ? m.solid[k] : !m.ramp[k] && m.height[k] === m.height[L0[0][1] * m.w + L0[0][0]]) && !!S.add(x + ',' + z); } /* la glace passe sous la berge : son bord irrégulier la découpe, jamais un trait droit */), L = [...L0, ...R]; return carres(m, L, -.045, voisins(L), mat('glace', GLACE, .45), 1.5); };
/** courant : une eau plus sombre que les bassins, des traînées d'écume, et des vaguelettes en V dont la pointe montre où l'on part */
const COURANT = `vec2 D=g.xy, N=vec2(-D.y,D.x), q=(floor(w.xz*32.)+.5)/32.; float e=dot(q,N), l=dot(q,D), o=e+.08*sin(l*1.7+uTime*.6), voie=floor(o*13.), f=abs(fract(o*13.)-.5)*2., t=uTime*(2.4+1.6*h21(vec2(voie,3.))), n=vno(vec2(l*.85-t,voie*5.3));
  c=vec3(.07,.30,.60); a=.34+.14*step(.5,vno(vec2(l*.8-uTime*1.6,o*2.4))); if(n>.64+.24*f){ c=vec3(.62,.88,.97); a=.5; }
  float r=floor(e), y=e-r-.5, s=(l+abs(y)*.62-uTime*1.9)/1.7+.5*mod(r,2.), k=fract(s), g1=h21(vec2(r,floor(s))); float ep=.115-.10*abs(y); if(abs(y)<.36&&k<ep*1.25&&vno(q*7.+g1*9.)>.16){ c=k<ep*.55?vec3(1.):vec3(.78,.95,1.); a=.92; }
  /* vers une eau calme, le courant s'effiloche : g.z dit de quels côtés */ vec2 b=fract(q); float B=g.z+.5, r0=mod(floor(B),2.)>.5?b.x:1., r1=mod(floor(B/2.),2.)>.5?1.-b.x:1., r2=mod(floor(B/4.),2.)>.5?b.y:1., r3=mod(floor(B/8.),2.)>.5?1.-b.y:1., bo=min(min(r0,r1),min(r2,r3)), nb=fb(q*vec2(2.3,2.9)+vec2(uTime*.15,0.)); if(bo<.12+.8*nb*nb*1.6) a*=bo<.04+.7*nb*nb*1.2?0.:.45;`;
export const courant = (m: MapData, L: [number, number, Dir][]) => { const S = new Map(L.map(q => [q[0] + ',' + q[1], DV[q[2]]])); return carres(m, L.map(q => [q[0], q[1]] as Case), -.17, (x, z) => { const [a, b] = S.get(x + ',' + z)!; const nu = (i: number, j: number, v: number) => { const k = (z + j) * m.w + x + i; return !S.has((x + i) + ',' + (z + j)) && m.water[k] && !m.solid[k] ? v : 0; }; return [a, b, nu(-1, 0, 1) + nu(1, 0, 2) + nu(0, -1, 4) + nu(0, 1, 8), 0]; }, mat('courant', COURANT, .6), 1.5 /* après l'eau, sinon elle le couvre */); };
/** couloir de vent : l'herbe pâlit et se couche par vagues, de longs traits d'air filent au-dessus */
const VENT = `vec2 D=g.xy, N=vec2(-D.y,D.x), q=(floor(w.xz*32.)+.5)/32.; float e=dot(q,N), l=dot(q,D), t=uTime*5.2, o=e+.10*sin(l*.8-uTime*1.4), v=floor(o*9.), r=h21(vec2(v,7.)), s=(l-t*(.75+.5*r))/(4.+3.*r)+r*9., k=fract(s), p=h21(vec2(v,floor(s)));
  float on=vno(vec2(l*.55-uTime*2.6,e*1.3)); if(on>.56){ c=vec3(.90,.97,.80); a=on>.70?.30:.18; }
  if(p>.52&&k>.42){ float m=(k-.42)/.58; c=vec3(1.,1.,.97); a=max(a,m>.93?.95:m>.55?.62:.28); }
  vec2 b=fract(q); float B=g.z+.5, r0=mod(floor(B),2.)>.5?b.x:1., r1=mod(floor(B/2.),2.)>.5?1.-b.x:1., r2=mod(floor(B/4.),2.)>.5?b.y:1., r3=mod(floor(B/8.),2.)>.5?1.-b.y:1., bo=min(min(r0,r1),min(r2,r3)); if(bo<.5*vno(q*vec2(2.7,3.1)+uTime*.4)) a*=.25;`;
export const vent = (m: MapData, L: [number, number, Dir][]) => { const S = new Map(L.map(q => [q[0] + ',' + q[1], DV[q[2]]])); return carres(m, L.map(q => [q[0], q[1]] as Case), .07, (x, z) => { const [a, b] = S.get(x + ',' + z)!, nu = (i: number, j: number, v: number) => S.has((x + i) + ',' + (z + j)) ? 0 : v; return [a, b, nu(-1, 0, 1) + nu(1, 0, 2) + nu(0, -1, 4) + nu(0, 1, 8), 0]; }, mat('vent', VENT, .5), 1.5); };
/** lumière d'un guetteur, couchée au sol : on voit jusqu'où porte son regard */
const LUEUR = `float l=u.x, e=abs(u.y-.5)*2., L=.42+.58*l; vec2 q=floor(w.xz*32.)/32.; float k=1.-e/L; a=k>0.?(.34*smoothstep(0.,.35,k)+.12)*(1.-.55*l):0.; a=floor(a*12.+h21(q*32.)*.5)/12.; c=vec3(1.,.86,.48);`;
export function lueurAuSol(portee: number) { const g = new THREE.PlaneGeometry(portee, 1.7).rotateX(-Math.PI / 2).translate(portee / 2, 0, 0); g.setAttribute('aP', new THREE.Float32BufferAttribute(new Float32Array(16), 4)); const me = new THREE.Mesh(g, mat('lueur', LUEUR, 0)); me.renderOrder = 2; return me; }

/**
 * Brume d'un creux entier : trois nappes couchées l'une au-dessus de l'autre, percées autour des fanaux et de celui qui porte un feu follet.
 * Ce qui est plus haut qu'elles (arbres morts, grande lanterne) en dépasse.
 */
export interface Nuage { g: THREE.Group; /** le voile est levé : il s'en va */ leve: boolean; fini: boolean; trous(L: [number, number][], net: boolean): void; suit(dt: number, moi: [number, number] | null): void }
const MAXT = 8, VOILE = `uniform float uTime,uNight,uFin,uH; uniform vec3 uT[${MAXT}]; uniform vec3 uMoi; uniform vec4 uB; varying vec3 w; ${NOISE}
float fb(vec2 p){ return vno(p)*.5+vno(p*2.03+3.7)*.3+vno(p*4.1+9.1)*.2; }
void main(){ vec2 q=(floor(w.xz*20.)+.5)/20.; float t=uTime*.16; vec2 e=(q-uB.xy)/uB.zw; float g=atan(e.y,e.x), n=fb(q*vec2(.42,.62)+vec2(-t*1.1+uH*4.,t*.35+uH*9.)), n2=fb(q*vec2(.95,1.5)+vec2(t*.9,-t*.5+uH*3.));
  float bord=(1.+.035*sin(g*5.+1.)+.025*sin(g*9.)-length(e))*min(uB.z,uB.w); float d=smoothstep(-1.1,1.6,bord+(n-.5)*3.2-uH*.9);
  for(int i=0;i<${MAXT};i++) if(uT[i].z>.05){ float r=uT[i].z; d*=smoothstep(r-1.5,r+.8,length(q-uT[i].xy)+(n2-.5)*2.2-uH*.35); }
  if(uMoi.z>.05) d*=smoothstep(uMoi.z-1.2,uMoi.z+.9,length((q-uMoi.xy)*vec2(1.,1.12))+(n2-.5)*1.3);
  d*=1.-smoothstep(0.,1.,uFin*1.6-n*.6); float k=clamp(d*(.5+n*.62)-(1.-d)*.25,0.,1.); if(k<.05) discard;
  float l=clamp(.18+n2*.62+(n-.5)*.9+uH*.16,0.,.99), s=floor(l*5.); vec3 c=s<1.?vec3(.47,.53,.55):s<2.?vec3(.58,.65,.65):s<3.?vec3(.70,.76,.74):s<4.?vec3(.81,.86,.83):vec3(.91,.95,.92);
  float a=floor(k*7.+h21(q*20.)*.6)/7.; a=min(.8,a*1.02); c=pow(c,vec3(2.2)); gl_FragColor=vec4(mix(c,c*vec3(.30,.38,.55),uNight*.75),a); }`;
export function nuage(m: MapData, e: { x: number; z: number; vers?: [number, number] }): Nuage {
  const [X, Z] = e.vers ?? [Math.floor(e.x), Math.floor(e.z)], a = Math.min(Math.floor(e.x), X), b = Math.max(Math.floor(e.x), X) + 1, c = Math.min(Math.floor(e.z), Z), d = Math.max(Math.floor(e.z), Z) + 1, g = new THREE.Group(), T = Array.from({ length: MAXT }, () => new THREE.Vector3()), but = new Array(MAXT).fill(0), moi = new THREE.Vector3(), fin = { value: 0 };
  let bas = 99; for (let z = c; z < d; z++) for (let x = a; x < b; x++) bas = Math.min(bas, m.height[z * m.w + x] ?? 99);
  const vs = 'varying vec3 w; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }';
  [.32, .95, 1.6].forEach((y, i) => { const ma = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uTime: U.uTime, uNight: NIGHT, uFin: fin, uH: { value: i }, uT: { value: T }, uMoi: { value: moi }, uB: { value: new THREE.Vector4((a + b) / 2, (c + d) / 2, (b - a) / 2, (d - c) / 2) } }, vertexShader: vs, fragmentShader: VOILE }), me = new THREE.Mesh(new THREE.PlaneGeometry(b - a + 5, d - c + 5).rotateX(-Math.PI / 2), ma); me.position.set((a + b) / 2, bas * LV + y, (c + d) / 2); me.renderOrder = 5 + i; g.add(me); });
  const N: Nuage = { g, leve: false, fini: false, trous(L, net) { L.slice(0, MAXT).forEach(([x, z], i) => { T[i].x = x; T[i].y = z; but[i] = 6.9; if (net) T[i].z = 6.9; }); for (let i = L.length; i < MAXT; i++) but[i] = 0; }, suit(dt, p) { T.forEach((t, i) => { t.z += (but[i] - t.z) * (1 - Math.exp(-dt * 1.7)); }); if (p) { moi.x = p[0]; moi.y = p[1]; } moi.z += ((p ? 3.3 : 0) - moi.z) * (1 - Math.exp(-dt * 3)); if (N.leve) { fin.value = Math.min(1.05, fin.value + dt / 4); if (fin.value > 1) N.fini = true; } } }; return N;
}
