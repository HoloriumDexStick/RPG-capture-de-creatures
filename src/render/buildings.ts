// Bâtiments 3D : murs, toits, portes et fenêtres (éclairées la nuit).
import * as THREE from 'three';
import { Building, MapData, groundY } from '../world/types';
import { PACK, layers, texture } from '../core/assets';
import { hash2 } from '../core/rng';
import { bind, HEAD, U } from './shared';
let mats: any = null;
export const NIGHT = { value: 0 };
export async function buildMaterials() {
  if (mats) return mats; const tex = await layers(PACK.build, PACK.meta.build.length), det = await texture(PACK.details);
  const wall = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide });
  wall.onBeforeCompile = sh => { bind(sh); sh.uniforms.uG = { value: tex }; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aT; varying vec4 vT; varying vec3 vW; varying vec4 vC;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvT=aT; vW=position;').replace('#include <project_vertex>', '#include <project_vertex>\nvC=gl_Position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nprecision highp sampler2DArray; uniform sampler2DArray uG; varying vec4 vT; varying vec3 vW; varying vec4 vC;\n' + HEAD).replace('#include <map_fragment>', 'seeThrough(vec3(vW.x,vW.y,vW.z),vC.xy/vC.w); diffuseColor.rgb*=texture(uG,vec3((floor(vT.xy*32.)+.5)/64.,vT.z)).rgb*vT.w*cloudShade(vW);'); };
  const dm = new THREE.MeshLambertMaterial({ map: det, alphaTest: .5 });
  dm.onBeforeCompile = sh => { bind(sh); sh.uniforms.uNight = NIGHT; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aL; varying float vL; varying vec3 vW; varying vec4 vC;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvL=aL; vW=position;').replace('#include <project_vertex>', '#include <project_vertex>\nvC=gl_Position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vL; varying vec3 vW; varying vec4 vC; uniform float uNight;\n' + HEAD).replace('#include <map_fragment>', 'seeThrough(vW,vC.xy/vC.w); vec4 tx=texture2D(map,vMapUv+vec2(vL>0.&&uNight>vL?32./192.:0.,0.)); diffuseColor*=tx;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=tx.rgb*step(.9,tx.a)*step(tx.a,.992)*(vL>0.?1.5:.5+uNight);'); };
  return mats = { wall, dm };
}
export const LAY = (n: string) => { const i = PACK.meta.build.indexOf(n); if (i < 0) throw new Error('Texture bâtiment ? ' + n); return i; };
export async function buildBuildings(m: MapData, list: Building[]) {
  if (!list.length) return new THREE.Group(); const M = await buildMaterials(), P: number[] = [], T: number[] = [], I: number[] = [], DP: number[] = [], DU: number[] = [], DL: number[] = [], DI: number[] = [];
  const poly = (v: number[][], uv: number[][], lay: number, sh = 1) => { const b = P.length / 3; v.forEach((q, i) => { P.push(...q); T.push(uv[i][0], uv[i][1], lay, Array.isArray(sh) ? (sh as any)[i] : sh); }); for (let i = 1; i < v.length - 1; i++) I.push(b, b + i, b + i + 1); };
  const det = (x: number, y: number, z: number, w: number, h: number, px: number, pw: number, ph: number, lit = 0) => { const b = DP.length / 3; DP.push(x, y, z, x + w, y, z, x + w, y + h, z, x, y + h, z); const u0 = px / 192, u1 = (px + pw) / 192, v1 = 1 - ph / 48; DU.push(u0, v1, u1, v1, u1, 1, u0, 1); DL.push(lit, lit, lit, lit); DI.push(b, b + 1, b + 2, b, b + 2, b + 3); };
  const box = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, lay: number, top = lay, s = 1) => { const h = y1 - y0; poly([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [[0, h], [x1 - x0, h], [x1 - x0, 0], [0, 0]], lay, [.72, .72, 1, 1].map(q => q * s) as any); poly([[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], [[0, h], [z1 - z0, h], [z1 - z0, 0], [0, 0]], lay, .85 * s); poly([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], [[0, h], [z1 - z0, h], [z1 - z0, 0], [0, 0]], lay, .85 * s); poly([[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], [[0, h], [x1 - x0, h], [x1 - x0, 0], [0, 0]], lay, .8 * s); poly([[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], [[0, z1 - z0], [x1 - x0, z1 - z0], [x1 - x0, 0], [0, 0]], top, s); };
  for (const b of list) {
    const y = groundY(m, b.x + b.w / 2, b.z + b.d / 2), W = LAY(b.wall), R = LAY(b.roof), x0 = b.x + .1, x1 = b.x + b.w - .1, z0 = b.z + .1, z1 = b.z + b.d - .1, y1 = y + b.h, o = .32, beam = LAY('planches'), sd = b.x * 13 + b.z * 7;
    if (b.stone !== false) box(x0 - .06, y, z0 - .06, x1 + .06, y + .28, z1 + .06, LAY('pierre'));
    box(x0, y, z0, x1, y1, z1, W, W);
    if (b.style === 'plat') { box(x0 - .1, y1 - .12, z0 - .1, x1 + .1, y1 + .22, z1 + .1, W, R); for (let i = .5; i < b.w - .3; i += .9) box(b.x + i, y1 - .42, z1, b.x + i + .14, y1 - .28, z1 + .22, beam); }
    else if (b.style === 'pignon') { // faîtage nord-sud, pignon face caméra
      const xm = (x0 + x1) / 2, rh = (x1 - x0) * .55, yt = y1 + rh, sl = Math.hypot(xm - x0 + o, rh), yo = y1 - o * rh / (xm - x0); poly([[x0, y1, z1], [x1, y1, z1], [xm, yt, z1]], [[0, 0], [x1 - x0, 0], [(x1 - x0) / 2, -rh]], W, .95); poly([[x1, y1, z0], [x0, y1, z0], [xm, yt, z0]], [[0, 0], [x1 - x0, 0], [(x1 - x0) / 2, -rh]], W, .8);
      for (const s of [-1, 1]) { const xe = s < 0 ? x0 - o : x1 + o; const dz = z1 - z0 + 2 * o; poly([[xe, yo + .1, z1 + o], [xe, yo + .1, z0 - o], [xm, yt + .12, z0 - o], [xm, yt + .12, z1 + o]], [[0, sl], [dz, sl], [dz, 0], [0, 0]], R, s < 0 ? 1.04 : .9); poly([[xe, yo - .08, z1 + o], [xe, yo + .1, z1 + o], [xm, yt + .12, z1 + o], [xm, yt - .08, z1 + o]], [[0, .2], [0, 0], [sl, 0], [sl, .2]], beam, 1); }
      det(xm - .4, y1 + .12, z1 + .02, .8, .8, b.round === false ? 64 : 128, 32, 32, .3 + hash2(sd, 9) * .3);
    } else { // faîtage est-ouest, grand pan visible
      const zm = (z0 + z1) / 2, rh = (z1 - z0) * .5, yt = y1 + rh, sl = Math.hypot(zm - z0 + o, rh), yo = y1 - o * rh / (zm - z0), L = x1 - x0 + 2 * o; for (const x of [x0, x1]) poly([[x, y1, z0], [x, y1, z1], [x, yt, zm]], [[0, 0], [z1 - z0, 0], [(z1 - z0) / 2, -rh]], W, .85);
      poly([[x0 - o, yo + .1, z1 + o], [x1 + o, yo + .1, z1 + o], [x1 + o, yt + .12, zm], [x0 - o, yt + .12, zm]], [[0, sl], [L, sl], [L, 0], [0, 0]], R, [.92, .92, 1.06, 1.06] as any); poly([[x1 + o, yo + .1, z0 - o], [x0 - o, yo + .1, z0 - o], [x0 - o, yt + .12, zm], [x1 + o, yt + .12, zm]], [[0, sl], [L, sl], [L, 0], [0, 0]], R, .8);
      poly([[x0 - o, yo - .06, z1 + o], [x1 + o, yo - .06, z1 + o], [x1 + o, yo + .1, z1 + o], [x0 - o, yo + .1, z1 + o]], [[0, .2], [L, .2], [L, 0], [0, 0]], beam, .9); for (const x of [x0 - o, x1 + o]) poly([[x, yo - .06, z1 + o], [x, yo + .1, z1 + o], [x, yt + .12, zm], [x, yt - .08, zm]], [[0, .2], [0, 0], [sl, 0], [sl, .2]], beam, 1); box(x0 - o, yt + .04, zm - .09, x1 + o, yt + .2, zm + .09, beam);
    }
    if (b.chimney) { const cx = x1 - .9, cz = (z0 + z1) / 2 - .2; box(cx, y1, cz - .25, cx + .5, y1 + (z1 - z0) * .5 + .75, cz + .25, LAY('pierre')); }
    const dx = b.door ?? Math.floor(b.w / 2); if (dx >= 0) { det(b.x + dx, y, z1 + .085, 1, 1.5, (b.doorK ?? 0) * 32, 32, 48); box(b.x + dx - .1, y, z1, b.x + dx + 1.1, y + .07, z1 + .5, LAY('pierre')); }
    for (let i = 0; i < b.w - .5; i++) { const wx = b.x + i + .1; if (dx >= 0 && Math.abs(i - dx) < 1) continue; if (b.w > 4 && (i + (dx & 1)) % 2 && b.w % 2) continue; const t = .25 + hash2(sd, i) * .35; if (wx + .8 < x1) det(wx, y + .75, z1 + .06, .8, .8, 64, 32, 32, t); if (b.h > 3.2) det(wx, y + 2.35, z1 + .06, .8, .8, 64, 32, 32, t + .1); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aT', new THREE.Float32BufferAttribute(T, 4)); g.setIndex(I); const flat = g.toNonIndexed(); flat.computeVertexNormals(); const a = new THREE.Mesh(flat, M.wall); a.castShadow = a.receiveShadow = true;
  const d = new THREE.BufferGeometry(); d.setAttribute('position', new THREE.Float32BufferAttribute(DP, 3)); d.setAttribute('uv', new THREE.Float32BufferAttribute(DU, 2)); d.setAttribute('aL', new THREE.Float32BufferAttribute(DL, 1)); d.setIndex(DI); d.computeVertexNormals(); const e = new THREE.Mesh(d, M.dm); e.receiveShadow = true;
  const o = new THREE.Group(); o.add(a, e); return o;
}
