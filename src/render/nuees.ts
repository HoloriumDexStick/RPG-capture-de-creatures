// Nuages en vraie vapeur : la mer de nuages d'où sortent les sommets, le troupeau qui remplit une combe et sur lequel on marche, et ceux qui se tassent au pied des falaises.
// Le volume est calculé d'avance (tools/art/vapeur.py) ; ici on l'éclaire selon l'heure et on le fait dériver.
import * as THREE from 'three';
import { U, NOISE } from './shared'; import { NIGHT } from './buildings'; import { PACK, texture } from '../core/assets'; import { hash2 } from '../core/rng'; import { MapData, LV } from '../world/types';
/** tapis : 40 pas, 1280 pixels ; dessous, six nuages seuls, pris en retrait de deux pixels pour que rien du voisin ne déborde */
const TAPIS = 40, PV = [1280, 1395], SEULS = [[0, 1280, 96, 76], [96, 1280, 96, 70], [192, 1280, 160, 96], [352, 1280, 160, 96], [512, 1280, 224, 108], [736, 1280, 256, 115]].map(([x, y, l, h]) => [x + 2, y + 2, l - 4, h - 4]);
const uVap: { value: THREE.Texture | null } = { value: null }, vapeur = () => { void texture((PACK as any).vapeur).then(t => { uVap.value = t; }); return uVap; };
/** dans l'image, rouge : lumière de l'astre ; vert : lueur du ciel ; bleu : épaisseur. `teinte` les colore : blanc et azur le jour, or et mauve le soir, bleu de lune la nuit */
const LUMIERE = `uniform sampler2D uImg; uniform float uNight; uniform vec4 uSoleil; const vec2 PX=vec2(${PV[0]}.,${PV[1]}.);
vec3 un(vec2 p){ return pow(texelFetch(uImg,ivec2(p.x+.5,PX.y-.5-p.y),0).rgb,vec3(1./2.2)); }
float soir(){ vec3 s=uSoleil.yzw; s/=max(max(s.r,s.g),max(s.b,.01)); return smoothstep(.25,.75,1.-s.b); }
vec3 teinte(vec3 v,float eclat){ float s=soir(); vec3 n=vec3(.020,.027,.105)*v.g+vec3(.215,.285,.60)*pow(v.r,1.35)*eclat+vec3(.0015,.0025,.012)*v.b;
  vec3 j=mix(vec3(.30,.37,.54),vec3(.24,.17,.36),s)*v.g+mix(vec3(1.16,1.08,.96),vec3(1.05,.56,.30),s)*pow(v.r,1.25)*(.45+.55*eclat)+vec3(.05,.065,.13)*v.b; return mix(j,n,uNight); }
vec3 fond(){ return mix(mix(vec3(.20,.36,.64),vec3(.34,.20,.36),soir()),vec3(.0012,.0018,.0085),uNight); }
vec3 brume(){ return mix(mix(vec3(.50,.62,.82),vec3(.52,.32,.42),soir()),vec3(.012,.016,.055),uNight); }`;
const VS = 'attribute float aB; varying vec3 w; varying float vB; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; vB=aB; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }';
const FS = `varying vec3 w; varying float vB; uniform float uTime,uGros,uPlein,uTrou; uniform vec3 uPlayer; ${NOISE} ${LUMIERE}
vec3 vap(vec2 q){ q=q*32.-.5; vec2 i=floor(q), f=q-i; const float N=${TAPIS * 32}.; vec2 a=floor(mod(i+.5,N)), b=floor(mod(i+1.5,N)); return mix(mix(un(a),un(vec2(b.x,a.y)),f.x),mix(un(vec2(a.x,b.y)),un(b),f.x),f.y); }
void main(){ vec2 q=w.xz*vec2(1.,1.22)/uGros+vec2(uTime*.06,uTime*.017); q+=.9*(vec2(vno(w.xz*.045+3.),vno(w.xz*.045+19.))-.5)+.05*vec2(sin(uTime*.23+q.y*.7),cos(uTime*.19+q.x*.6)); vec3 v=vap(q); if(uTrou>.5) for(int i=1;i<4;i++) v+=vap(q+vec2(13.3,7.9)*float(i))*(1.-v.b)*vec3(.86,.8,1.); /* le troupeau n'a pas de trou : d'autres dos, plus bas, entre les premiers */
  vec3 c=teinte(v,.72+.5*vno(w.xz*.06+uTime*.01)); float vide=1.-v.b;
  if(uTrou>.5){ /* le troupeau : plein partout, effiloché au bord, creusé sous les pas */ float a=smoothstep(.10,.62,vB+(v.r-.35)*.5+(vno(w.xz*1.7)-.5)*.35); a*=smoothstep(0.,.3,uPlein*1.3-vno(w.xz*1.3)*.5-(1.-v.r)*.5); if(a<.01) discard; c+=brume()*vide; float d=length((w.xz-uPlayer.xz)*vec2(1.,1.35)); c*=1.-vec3(.34,.27,.14)*smoothstep(.55,.15,d); gl_FragColor=vec4(c,a); return; }
  if(vide>.01){ vec3 f=mix(fond(),brume(),(1.-uNight)*.7*smoothstep(.3,.8,vno(w.xz*.16+uTime*.02)*.6+vno(w.xz*.5+uTime*.03)*.4)); /* le jour, un voile plus bas passe dans les trouées */ if(uNight>.3){ vec3 d=w-cameraPosition; vec2 s=w.xz+d.xz/max(-d.y,.1)*6.; vec2 k=floor(s*vec2(14.,9.)); float n=fract(sin(dot(k,vec2(12.9898,78.233)))*43758.5453), b=fract(n*91.7), e=smoothstep(.3,1.,uNight);
      f+=e*vec3(.010,.006,.026)*smoothstep(.4,.75,vno(s*.3)*.6+vno(s*.9)*.4); if(n>.985) f=mix(f,b>.9?vec3(1.,.74,.48):vec3(.56,.72,1.),e*(.25+.6*b*(.7+.3*sin(uTime*(1.+2.*b)+b*40.)))*(.16+.84*smoothstep(8.5,4.,abs(uPlayer.z-w.z-.5)))); /* le flou des lointains étirerait une étoile trop vive */ }
    /* au pied d'une île, une brume fine remplace le vide */ c+=mix(brume(),f,smoothstep(0.,.55,vB))*vide; }
  gl_FragColor=vec4(c,1.); }`;
/** nuages seuls : face à nous, ils montent et glissent à peine, chacun à son pas ; leur pied se dissout */
const VD = 'attribute vec4 aM; attribute float aH; varying vec2 u; varying float vN,vH; uniform float uTime,uPlein; void main(){ u=uv; vN=aM.w; vH=aH; vec3 w=(modelMatrix*vec4(position,1.)).xyz; w.x+=sin(uTime*aM.y+aM.x)*aM.z; w.y+=sin(uTime*aM.y*1.7+aM.x*2.)*.05-(1.-uPlein)*1.6; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }';
const LU = 'vec3 lu(){ vec2 q=vec2(u.x,1.-u.y)*PX-.5, i=floor(q), f=q-i; return mix(mix(un(i),un(i+vec2(1.,0.)),f.x),mix(un(i+vec2(0.,1.)),un(i+1.),f.x),f.y); }';
const FD = `varying vec2 u; varying float vN,vH; uniform float uPlein; ${LUMIERE} ${LU} void main(){ vec3 v=lu(); float a=v.b*smoothstep(.02,.6,vH)*smoothstep(vN*.8-.1,vN*.8+.1,uPlein); if(a<.01) discard; gl_FragColor=vec4(teinte(v,.8+.3*vN)/v.b,a); }`;
interface Debout { x: number; y: number; z: number; n: number; s: number; amp: number; v: number }
function debout(L: Debout[], plein: { value: number }) {
  L.sort((a, b) => a.z - b.z); /* du fond vers l'avant : la vapeur est translucide */ const P: number[] = [], V: number[] = [], M: number[] = [], Y: number[] = [], I: number[] = [], K = 1 / Math.cos(39 * Math.PI / 180);
  L.forEach((d, i) => { const [x, y, l, h] = SEULS[d.n], W = l / 32 * d.s, H = h / 32 * d.s * K, k = i * 4, f = hash2(Math.round(d.x * 9), Math.round(d.z * 9), 5); for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { P.push(d.x + (a - .5) * W, d.y + b * H + .06, d.z); Y.push(b * Math.max(H, 1.5)); V.push((x + (i % 2 ? 1 - a : a) * l) / PV[0], 1 - (y + (1 - b) * h) / PV[1]); M.push(f * 6.28, d.v * (.8 + f * .5), d.amp, f); } I.push(k, k + 1, k + 2, k, k + 2, k + 3); });
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(V, 2)); G.setAttribute('aM', new THREE.Float32BufferAttribute(M, 4)); G.setAttribute('aH', new THREE.Float32BufferAttribute(Y, 1)); G.setIndex(I);
  const me = new THREE.Mesh(G, new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, depthWrite: false, uniforms: { uTime: U.uTime, uNight: NIGHT, uSoleil: U.uSoleil, uImg: vapeur(), uPlein: plein }, vertexShader: VD, fragmentShader: FD })); me.frustumCulled = false; me.renderOrder = 1; return me;
}
/** nappe de nuages sur les cases données, au niveau y ; elle passe d'une case sous les bords. `trou` : le troupeau, au bord effiloché ; sinon `loin` dit à quelle distance est la terre */
function nappe(w: number, h: number, L: number[], y: number, o: { gros: number; loin?: (x: number, z: number) => number }) {
  const S = new Set(L), T = new Set(L), P: number[] = [], B: number[] = [], I: number[] = [], V = new Map<number, number>(); for (const k of L) for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const x = k % w + i, z = Math.floor(k / w) + j; if (x >= 0 && z >= 0 && x < w && z < h) T.add(z * w + x); }
  const pt = (x: number, z: number) => { const c = z * (w + 1) + x, v = V.get(c); if (v !== undefined) return v; let n = 0; for (const [i, j] of [[0, 0], [-1, 0], [0, -1], [-1, -1]]) if (x + i >= 0 && x + i < w && S.has((z + j) * w + x + i)) n++; V.set(c, B.length); P.push(x, y, z); B.push(o.loin ? o.loin(x, z) : n / 4); return B.length - 1; };
  for (const k of T) { const x = k % w, z = Math.floor(k / w), a = pt(x, z), b = pt(x, z + 1), c = pt(x + 1, z + 1), d = pt(x + 1, z); I.push(a, b, c, a, c, d); }
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('aB', new THREE.Float32BufferAttribute(B, 1)); G.setIndex(I);
  const plein = { value: 1 }, me = new THREE.Mesh(G, new THREE.ShaderMaterial({ transparent: !o.loin, depthWrite: !!o.loin, uniforms: { uTime: U.uTime, uPlayer: U.uPlayer, uNight: NIGHT, uSoleil: U.uSoleil, uImg: vapeur(), uGros: { value: o.gros }, uTrou: { value: +!o.loin }, uPlein: plein }, vertexShader: VS, fragmentShader: FS })); me.frustumCulled = false; const g = new THREE.Group(); g.add(me); g.userData.plein = plein; return g;
}
/** le troupeau, tassé dans une combe : on lui marche sur le dos, et quelques petits dépassent */
export function troupeau(m: MapData, L: number[], haut: number) {
  const y = haut * LV + .03, g = nappe(m.w, m.h, L, y, { gros: .42 }), S = new Set(L), D: Debout[] = []; for (const k of L) { const x = k % m.w, z = Math.floor(k / m.w), b = !S.has(k - 1) || !S.has(k + 1) || !S.has(k - m.w) || !S.has(k + m.w), r = hash2(x, z, 31); if (r < (b ? .42 : .07) && S.has(k - m.w)) D.push({ x: x + .2 + .6 * hash2(x, z, 32), y: y - .1, z: z + .3 + .5 * hash2(x, z, 33), n: r * 1000 % 4 | 0, s: (b ? .36 : .26) + .16 * hash2(x, z, 34), amp: .08, v: .4 }); }
  if (D.length) g.add(debout(D, g.userData.plein)); return g;
}
/** mer de nuages : toutes les cases au sol « nuee » ; la vapeur se tasse au pied des falaises, assez étroite pour ne jamais être tranchée par un chemin, assez basse pour ne pas le cacher */
export function merDeNuages(m: MapData, sol: number) {
  const L: number[] = []; for (let k = 0; k < m.ground.length; k++) if (m.ground[k] === sol) L.push(k); if (!L.length) return null; const y = (m.height[L[0]] ?? 0) * LV + .75, S = new Set(L), D: Debout[] = [], n = (x: number, z: number) => x < 0 || z < 0 || x >= m.w || z >= m.h || S.has(z * m.w + x);
  /* distance à la terre, en deux passes */ const R = new Float32Array(m.w * m.h); for (const k of L) R[k] = 99; const v = (k: number, x: number, z: number, d: number) => { if (x >= 0 && z >= 0 && x < m.w && z < m.h) R[k] = Math.min(R[k], R[z * m.w + x] + d); };
  for (let k = 0; k < R.length; k++) { const x = k % m.w, z = Math.floor(k / m.w); v(k, x - 1, z, 1); v(k, x, z - 1, 1); v(k, x - 1, z - 1, 1.4); v(k, x + 1, z - 1, 1.4); } for (let k = R.length - 1; k >= 0; k--) { const x = k % m.w, z = Math.floor(k / m.w); v(k, x + 1, z, 1); v(k, x, z + 1, 1); v(k, x + 1, z + 1, 1.4); v(k, x - 1, z + 1, 1.4); }
  const g = nappe(m.w, m.h, L, y, { gros: 1, loin: (x, z) => Math.max(0, Math.min(1, (R[Math.min(z, m.h - 1) * m.w + Math.min(x, m.w - 1)] - 1.6) / 4)) });
  for (const k of L) { const x = k % m.w, z = Math.floor(k / m.w), nord = !n(x, z - 1), cote = !n(x - 1, z) || !n(x + 1, z); if (!nord && !cote) continue; for (let t = 0; t < (nord ? 2 : 1); t++) { const r = hash2(x, z, 41 + t * 7), e = hash2(x, z, 42 + t * 7); if (r > (nord ? .8 : .5)) continue; const X = x + e, Z = z + (nord ? .18 + .5 * r : e); let a = 0; while (a < 3.5 && n(Math.floor(X - a - .25), Math.floor(Z)) && n(Math.floor(X + a + .25), Math.floor(Z))) a += .25; const q = e > .45 ? 2 + (e * 97 | 0) % 4 : (e * 89 | 0) % 2, s = Math.min((q > 1 ? .5 : .7) + .3 * r, a * 64 / SEULS[q][2]); if (s > .28) D.push({ x: X, y: y - .04, z: Z, n: q, s, amp: .06, v: .2 }); } }
  if (D.length) g.add(debout(D, { value: 1 })); return g;
}
/** le nuage que personne n'a vu bouger : des cumulus violets serrés en un seul long corps, ourlés de braise sur le dessus */
export function nuageDuSoir(x: number, y: number, z: number, s: number) {
  const D: Debout[] = [], I: [number, number, number, number, number][] = [[-3.4, .9, -.5, 3, .8], [3.3, 1, -.5, 2, .8], [-1.7, 1.5, -.3, 5, .95], [1.6, 1.55, -.25, 4, 1], [0, .5, 0, 5, 1.2], [-2.9, .1, .2, 4, .75], [2.8, .15, .25, 5, .7], [-.7, -.2, .45, 2, .8], [1.1, -.25, .5, 3, .75], [-4.9, .5, .1, 1, .9], [4.8, .55, .1, 0, .9]]; for (const [a, b, c, n, k] of I) D.push({ x: x + a * s, y: y + b * s, z: z + c * s, n, s: k * s, amp: .12, v: .16 });
  const m = debout(D, { value: 1 }), M = m.material as THREE.ShaderMaterial; M.fragmentShader = `varying vec2 u; varying float vN,vH; uniform float uTime; ${LUMIERE} ${LU} void main(){ vec3 v=lu(); float a=v.b*smoothstep(0.,.25,vH); if(a<.01) discard; vec3 c=vec3(.095,.040,.17)*v.g+vec3(.012,.005,.03)*v.b+vec3(.62,.17,.20)*pow(v.r,1.9)+vec3(.35,.20,.10)*pow(v.r,6.); float e=step(.985,fract(sin(floor(uTime*7.)*12.9+vN*31.)*437.)); c+=vec3(.5,.36,.8)*e*.28*v.g; gl_FragColor=vec4(c/v.b,a); }`; m.renderOrder = 2; return m;
}
/** rideau de cumulus derrière une arène au-dessus du ciel : trois rangs, du plus lointain au plus proche, qui montent vers les bords */
export function rideau(w: number, y: number) {
  const D: Debout[] = []; for (const [z, pas, s, bas] of [[-3.5, 3.1, 1.8, .9], [-.6, 2.5, 1.45, .1], [3.3, 1.5, .6, 2]]) for (let x = -6; x < w + 6; x += pas) { const r = hash2(Math.round(x * 7), Math.round(z * 7), 61), c = Math.abs(x - w / 2) / (w / 2); D.push({ x: x + r * pas * .6, y: y + bas + c * c * .8 + r * .5, z: z + r * .8 + (z > 0 ? c * c * 3.6 : 0), n: 2 + (r * 97 | 0) % 4, s: s * (.8 + r * .5), amp: .35, v: .12 }); } return debout(D, { value: 1 });
}
