// Sorties de grotte : le jour (ou la lune) entre par l'ouverture, se répand au sol en rayons et signale le passage de loin.
import * as THREE from 'three';
import type { MapData } from '../world/types'; import { groundY } from '../world/types'; import { U, NOISE } from './shared';
const VERT = 'varying vec2 vP; varying vec2 u; void main(){u=uv; vec4 w=modelMatrix*vec4(position,1.); vP=w.xz; gl_Position=projectionMatrix*viewMatrix*w;}';
/** au sol : éventail de rayons, vif au seuil, qui s'éteint vers l'intérieur ; u.y = 0 au seuil, 1 au plus loin */
const SOL = /* glsl */`uniform float uTime,uL,uP,uD; uniform vec3 uC,uB; varying vec2 u; varying vec2 vP;${NOISE}
void main(){ vec2 s=(floor(u*vec2(uL,uP)*32.)+.5)/32.; float x=s.x-uL*.5, y=s.y-uD, a=atan(x,max(0.,y)+2.6), j=max(0.,y)/(uP-uD);
 float r=.62+.38*smoothstep(.25,.75,vno(vec2(a*9.+uTime*.05,uTime*.07))*.7+vno(vec2(a*23.-uTime*.04,3.))*.3);
 float l=1.-smoothstep(uL*.5-1.5,uL*.5-.3,abs(x)-max(0.,y)*.12), v=pow(1.-j,1.7)*l*mix(1.,r,min(1.,j*3.+.35)); if(uD>1.||y<.1)v*=1.-smoothstep(uL*.5-1.05,uL*.5-.85,abs(x)+(vno(s*5.)-.5)*.25);
 v+=(vno(s*9.+uTime*.2)-.5)*.05; v=floor(clamp(v,0.,1.)*14.+h21(floor(s*32.))*.7)/14.; gl_FragColor=vec4(mix(uB,uC,v)*v*.6,v*.4); }`;
/** ouverture : arche irrégulière taillée dans la roche, pleine de ciel */
const ARCHE = /* glsl */`uniform float uTime,uL,uP; uniform vec3 uC,uB; varying vec2 u; varying vec2 vP;${NOISE}
void main(){ vec2 s=(floor(u*vec2(uL,uP)*32.)+.5)/32.; float x=(s.x-uL*.5)/(uL*.5), n=(vno(vec2(x*4.+7.,s.y*2.2))-.5)*.2+(vno(vec2(x*11.,s.y*6.))-.5)*.08; float d=pow(abs(x),2.6)+pow(s.y/uP,2.6)+n; if(d>.97)discard;
 float y=s.y/uP; vec3 c=mix(uC,uB,smoothstep(.12,.8,y+(vno(s*3.)-.5)*.14)); c=mix(c,vec3(1.),smoothstep(.56,.7,vno(vec2(s.x*1.3+uTime*.03,s.y*3.)))*.55*smoothstep(.25,.5,y)); if(d>.86)c=mix(c,vec3(.10,.07,.16),.9); else if(d>.79)c=mix(c,uB*.45,.75); gl_FragColor=vec4(c*(d>.79?1.:.92),1.); }`;
/** voile de lumière au bord du passage, quand on lui tourne le dos */
const VOILE = /* glsl */`uniform float uTime,uL,uP; uniform vec3 uC,uB; varying vec2 u; varying vec2 vP;${NOISE}
void main(){ vec2 s=(floor(u*vec2(uL,uP)*32.)+.5)/32.; float x=s.x-uL*.5, y=s.y/uP, r=.55+.45*vno(vec2(x*2.6+s.y*.5+uTime*.06,uTime*.08)); float v=pow(1.-y,2.)*smoothstep(0.,.22,y)*r*(1.-smoothstep(uL*.5-1.3,uL*.5,abs(x))); v=floor(v*12.+h21(floor(s*32.))*.7)/12.; gl_FragColor=vec4(mix(uB,uC,v)*v*.5,v*.25); }`;
const JOUR = { value: new THREE.Color() }, FOND = { value: new THREE.Color() };
/** l'heure change la couleur du dehors : rose à l'aube, or pâle à midi, cuivre le soir, bleu la nuit */
export function heureSortie(h: number) { const T: [number, string, string][] = [[0, '#b4c8ff', '#3c50b8'], [4.6, '#c0c8ff', '#4a54b8'], [6.4, '#ffe0cc', '#e08a98'], [9, '#fff6d8', '#8cc0f0'], [15.5, '#fff2c8', '#94c0ec'], [18.8, '#ffd8a0', '#e0784c'], [21, '#c8c0ff', '#5a4ab4'], [24, '#b4c8ff', '#3c50b8']]; let i = T.findIndex(t => t[0] > h); if (i < 1) i = 1; const a = T[i - 1], b = T[i], t = Math.min(1, Math.max(0, (h - a[0]) / (b[0] - a[0]))), c = new THREE.Color(); JOUR.value.set(a[1]).lerp(c.set(b[1]), t); FOND.value.set(a[2]).lerp(c.set(b[2]), t); return JOUR.value; }
export const passages = (m: MapData) => m.dark ? m.warps.filter(w => (w.dir === 's' || w.dir === 'n') && w.w >= 4) : [];
export function sorties(m: MapData) {
  const g = new THREE.Group(); for (const w of passages(m)) {
    const haut = w.z < m.h / 2, cx = w.x + w.w / 2, z = haut ? w.z + w.d : w.z, y = groundY(m, cx, Math.min(m.h - 1.2, haut ? z + .6 : z - .6)), mat = (f: string, L: number, P: number, D: number, plein = false) => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: f, uniforms: { uTime: U.uTime, uC: JOUR, uB: FOND, uL: { value: L }, uP: { value: P }, uD: { value: D } }, transparent: !plein, depthWrite: plein, side: THREE.DoubleSide, ...(plein ? {} : { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, premultipliedAlpha: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }) });
    const L = w.w + 1.6, deh = haut ? .2 : 3, P = 6.2 + deh, sol = new THREE.Mesh(new THREE.PlaneGeometry(L, P), mat(SOL, L, P, deh)); sol.rotation.set(-Math.PI / 2, 0, haut ? Math.PI : 0); sol.position.set(cx, y + .03, haut ? z + 6.2 - P / 2 : z - 6.2 + P / 2); sol.renderOrder = 1; g.add(sol);
    if (haut) { const A = new THREE.Mesh(new THREE.PlaneGeometry(w.w, 2.7), mat(ARCHE, w.w, 2.7, 0, true)); A.position.set(cx, y + 1.35, z - .1); g.add(A); }
    else { const V = new THREE.Mesh(new THREE.PlaneGeometry(w.w, 2.8), mat(VOILE, w.w, 2.8, 0)); V.position.set(cx, y + 1.4, z + .75); V.renderOrder = 6; g.add(V); }
  } return g;
}
