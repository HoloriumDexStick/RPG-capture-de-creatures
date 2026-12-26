// Panneau animé pour personnages et créatures (éclairé, ombré, effets de teinte).
import * as THREE from 'three';
import { PACK, texture } from '../core/assets';
import { STRETCH } from './props';
import { bind, HEAD } from './shared';
import { modeleDe, varier } from './variantes'; import { NIGHT } from './buildings'; import { BY } from '../data/species';
export class Sprite {
  mesh: THREE.Mesh; mat: THREE.MeshLambertMaterial; geo: THREE.PlaneGeometry; shadow: THREE.Mesh; group = new THREE.Group();
  u = { uFlash: { value: new THREE.Vector4(1, 1, 1, 0) }, uDis: { value: 0 }, uSink: { value: -99 }, uHue: { value: 0 }, uLit: { value: 0 }, /** la lumière propre devient multicolore dans le noir : 1 tête à droite, -1 tête à gauche, 0 non */ uArc: { value: 0 } };
  tw = 1; th = 1; flip = false; private f = [-1, 0, 0, 0, 0] as any;
  constructor(public tex: THREE.Texture, public w: number, public h: number, o: { stretch?: number; shadow?: number; pad?: number; /** pixels par unité */ ppu?: number } = {}) {
    const im: any = tex.image; this.tw = im.width; this.th = im.height; const st = o.stretch ?? STRETCH, P = o.ppu ?? 32;
    this.mat = new THREE.MeshLambertMaterial({ map: tex, alphaTest: .5, side: THREE.DoubleSide }); const u = this.u;
    this.mat.onBeforeCompile = sh => { bind(sh); Object.assign(sh.uniforms, u, { uNuit: NIGHT }); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying float vPied; varying vec2 vLieu;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPied=position.y; vLieu=position.xy; vW=(modelMatrix*vec4(position,1.)).xyz; { vec4 o_=modelViewMatrix*vec4(0.,0.,0.,1.); transformed.x-=transformed.y*length(modelMatrix[1].xyz)/length(modelMatrix[0].xyz)*(o_.x/-o_.z)*viewMatrix[1].z; } /* reste d\'aplomb aux bords de l\'écran */');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying float vPied; varying vec2 vLieu; uniform vec4 uFlash, uSoleil; uniform float uDis,uSink,uHue,uLit,uArc,uNuit;\n' + HEAD + 'vec3 hue(vec3 c,float a){vec3 k=vec3(.57735);float q=cos(a);return c*q+cross(k,c)*sin(a)+k*dot(k,c)*(1.-q);}')
        .replace('#include <map_fragment>', '#include <map_fragment>\nif(vW.y<uSink)discard; float e_=step(.9,diffuseColor.a)*step(diffuseColor.a,.992); if(uDis>0.){ float n=h21(floor(vMapUv*vec2(textureSize(map,0)))); if(n<uDis)discard; if(n<uDis+.12)e_=2.; } if(uHue!=0.)diffuseColor.rgb=max(vec3(0),hue(diffuseColor.rgb,uHue)); if(uArc*e_!=0.){ // cristaux : dans le noir, chaque endroit du corps prend sa couleur de l\'arc-en-ciel, qui glisse lentement ; facettes et reflets du dessin restent\n float l_=dot(diffuseColor.rgb,vec3(.3,.5,.2)), t_=vLieu.x*.34*uArc+vLieu.y*.17+l_*.14-uTime*.035; vec3 a_=clamp(abs(fract(t_+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.); a_=pow(a_,vec3(1.6)); diffuseColor.rgb=mix(diffuseColor.rgb,mix(a_*(.08+l_*1.2),vec3(1.),smoothstep(.62,1.,l_)*.6),uNuit); } { // lumière du monde sur le dessin : liseré du côté du soleil, joue d\'ombre de l\'autre, pieds ancrés au sol\n ivec2 p_=ivec2(vMapUv*vec2(textureSize(map,0))); int s_=(uSoleil.x>0.?1:-1)*(dFdx(vMapUv.x)<0.?-1:1); float k_=smoothstep(.06,.5,abs(uSoleil.x));\nfloat b1=step(.5,texelFetch(map,p_+ivec2(s_,0),0).a), b2=step(.5,texelFetch(map,p_+ivec2(s_*2,0),0).a), h1=step(.5,texelFetch(map,p_+ivec2(0,1),0).a), h2=step(.5,texelFetch(map,p_+ivec2(0,2),0).a), o2=step(.5,texelFetch(map,p_+ivec2(-s_*2,0),0).a)*step(.5,texelFetch(map,p_+ivec2(-s_*3,0),0).a);\n float li=max((1.-b1)*.45,b1*(1.-b2))*k_+max((1.-h1)*.3,h1*(1.-h2)*.55); diffuseColor.rgb+=(diffuseColor.rgb*1.1+.05)*uSoleil.yzw*li*(1.-e_*.8);\n diffuseColor.rgb*=1.-(1.-o2)*vec3(.24,.2,.1)*k_*(1.-e_); diffuseColor.rgb*=mix(vec3(.66,.64,.74),vec3(1.),smoothstep(-.02,.42,vPied)); }\n diffuseColor.rgb*=cloudShade(vW);')
        .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*(e_*uGlow*mix(1.,uNuit*.8,abs(uArc))+uLit); ')
        .replace('#include <opaque_fragment>', 'outgoingLight=mix(outgoingLight,uFlash.rgb,uFlash.a);\n#include <opaque_fragment>').replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;'); };
    this.geo = new THREE.PlaneGeometry(w / P, h / P * st); this.geo.translate(0, h / P / 2 * st - (o.pad ?? 4) / P * st, 0); const n = this.geo.attributes.normal as THREE.BufferAttribute; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, .72, .69);
    this.mesh = new THREE.Mesh(this.geo, this.mat); this.mesh.castShadow = true; this.group.add(this.mesh);
    const sr = o.shadow ?? w / P * .3; this.shadow = new THREE.Mesh(new THREE.CircleGeometry(1, 18), new THREE.MeshBasicMaterial({ color: 0x140c28, transparent: true, opacity: .32, depthWrite: false })); this.shadow.rotation.x = -Math.PI / 2; this.shadow.scale.set(sr, sr * .6, 1); this.shadow.position.y = .05; this.shadow.renderOrder = 2; { const c = new THREE.Mesh(this.shadow.geometry, this.shadow.material); c.scale.set(.62, .55, 1); c.position.z = .004; c.renderOrder = 2; this.shadow.add(c); } this.group.add(this.shadow); this.frame(0, 0);
  }
  /** cellule en pixels (x,y) dans la planche */
  frame(x: number, y: number, w = this.w, h = this.h, flip = this.flip) { const f = this.f; if (f[0] === x && f[1] === y && f[2] === flip && f[3] === w) return; this.f = [x, y, flip, w]; const uv = this.geo.attributes.uv as THREE.BufferAttribute, e = .01, a = (x + e) / this.tw, b = (x + w - e) / this.tw, t = 1 - (y + e) / this.th, d = 1 - (y + h - e) / this.th, [l, r] = flip ? [b, a] : [a, b]; uv.setXY(0, l, t); uv.setXY(1, r, t); uv.setXY(2, l, d); uv.setXY(3, r, d); uv.needsUpdate = true; }
  /** cellule rognée : rectangle [x, y, l, h, ox, oy] d'une cellule L×(sol) ; ppu = pixels par unité */
  cell(r: number[], L: number, sol: number, ppu: number) { if (this.f[0] === r) return; this.f = [r, 0, 0, 0, 0]; const [x, y, w, h, ox, oy] = r, uv = this.geo.attributes.uv as THREE.BufferAttribute, po = this.geo.attributes.position as THREE.BufferAttribute, a = x / this.tw, b = (x + w) / this.tw, t = 1 - y / this.th, d = 1 - (y + h) / this.th, l = (ox - L / 2) / ppu, R = l + w / ppu, T = (sol - oy) / ppu, B = T - h / ppu; uv.setXY(0, a, t); uv.setXY(1, b, t); uv.setXY(2, a, d); uv.setXY(3, b, d); uv.needsUpdate = true; po.setXY(0, l, T); po.setXY(1, R, T); po.setXY(2, l, B); po.setXY(3, R, B); po.needsUpdate = true; }
  flash(c: number | string, a: number) { const k = new THREE.Color(c); this.u.uFlash.value.set(k.r, k.g, k.b, a); }
  dispose() { this.geo.dispose(); this.mat.dispose(); this.shadow.geometry.dispose(); (this.shadow.material as any).dispose(); this.group.removeFromParent(); }
}
/** cellule d'exploration : accordée à tools/art/frames.mjs ; les Nimbes en grain fin (tools/art/fin/nimbe.py) ont des cellules doubles, à 64 px par unité */
const MW = 88, MH = 80;
import { Dir, DV, dirOf } from '../world/dir';
/** planche humaine : colonnes 0-3 repos, 4-11 marche, 12-19 course, 20-21 geste, 22 clignement ; lignes face, dos, profil (voir tools/art/pnj.mjs) */
export const HW = 64, HH = 84, HN = 23;
/** planche fine (64 px par unité), 8 directions : lignes face, 3/4 face, profil, 3/4 dos, dos (droite ; la gauche est en miroir), sol à y = HDS */
export const DW = 96, DH = 120, DS = 112;
export async function humanSprite(look: string) { await varier(look); if (!PACK.hd[look]) look = modeleDe(look); if (PACK.hd[look]) { const t = await texture(PACK.hd[look]), im: any = t.image, s = new Sprite(t, im.width / 23, im.height / 5, { pad: DH - DS, shadow: .36, ppu: 64 }); (s as any).hd = 1; return s; } return new Sprite(await texture(PACK.human[look] ?? PACK.human.fermier), HW, HH, { pad: 8, shadow: .34 }); }
export function humanFrame(s: Sprite, dir: Dir, walk: boolean, t: number, o: { run?: boolean; main?: number; /** direction exacte du regard */ v?: [number, number] } = {}) {
  const v = dir === 's' ? 0 : dir === 'n' ? 1 : 2, q = s as any; s.flip = dir === 'o'; let c: number;
  if (walk) { if (!q.pas) { q.pas = 1; q.t0 = t - .16; } q.fin = t + .1; c = o.run ? 12 + (Math.floor((t - q.t0) * 13) & 7) : 4 + (Math.floor((t - q.t0) * 9.5) & 7); }
  else if (q.pas && t < q.fin) c = 6; // les pieds se rejoignent avant l'arrêt
  else { q.pas = 0; c = o.main ? o.main > .5 ? 21 : 20 : (t + s.w * (q.ph ??= Math.random())) % 3.9 < .13 ? 22 : Math.floor(t * 2.4) & 3; }
  if (q.hd) { const [x, z] = o.v && dirOf(o.v[0], o.v[1]) === dir ? o.v : DV[dir]; s.flip = x < -.01; const r = Math.round(Math.atan2(Math.abs(x), z) / (Math.PI / 4)); return s.frame((c * s.w) % s.tw, r * s.h); }
  s.frame(c * HW, v * HH);
}
export async function walkSprite(name: string) { const m = PACK.marche[name], t = m && await texture(m), k = t ? (t.image as any).width / 24 / MW : 1, s = t ? new Sprite(t, MW * k, MH * k, { pad: 10 * k, shadow: .5, ppu: 32 * k }) : new Sprite(await texture(PACK.creature[name]), 64, 64, { pad: 3, shadow: .5 }); (s as any).acteur = !!m; if (BY[name]?.arc) s.u.uArc.value = 1; return s; }
/** les Nimbes sont dessinés de profil tournés vers la gauche, les humains vers la droite */
export function walkFrame(s: Sprite, dir: Dir, walk: boolean, t: number, sp = 7) { const v = dir === 's' ? 0 : dir === 'n' ? 1 : 2; s.flip = dir === 'e'; if (s.u.uArc.value) s.u.uArc.value = s.flip ? 1 : -1; if ((s as any).acteur) return s.frame((walk ? (Math.floor(t * sp * 1.5) & 7) + (sp > 9 ? 8 : 0) : 16 + (Math.floor(t * 4.2) & 7)) * s.w, v * s.h); s.frame((v * 4 + (walk ? Math.floor(t * sp) & 3 : (Math.floor(t * 2.2) & 1) * 2)) * 64, 256); }
