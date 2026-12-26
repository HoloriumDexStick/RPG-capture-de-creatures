// Haies taillées : un seul massif continu, bords feuillus et arrondis, sans joint entre les cases.
import * as THREE from 'three';
import { MapData, PropInst, LV } from '../world/types';
import { noise2 } from '../core/rng'; import { HEAD, bind } from './shared';
const HAUT = .92, N = 8;
export function buildHaies(map: MapData, list: PropInst[]) {
  const W = map.w, C = new Set(list.map(p => Math.floor(p.z) * W + Math.floor(p.x))), est = (x: number, z: number) => C.has(z * W + x), P: number[] = [], Q: number[] = [], I: number[] = [];
  for (const k of C) {
    const x = k % W, z = Math.floor(k / W), y0 = map.height[k] * LV;
    // distance au bord du massif : le dessus s'arrondit en approchant, puis se bosselle comme une haie taillée à la main
    const bord = (a: number, b: number) => { let d = 1; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (!est(x + i, z + j)) d = Math.min(d, Math.hypot(Math.max(0, x + i - a, a - x - i - 1), Math.max(0, z + j - b, b - z - j - 1))); return d; };
    const dessus = (a: number, b: number) => { const e = 1 - Math.min(1, bord(a, b) / .3); return y0 + HAUT + (noise2(a * 1.9, b * 1.9, 81) - .5) * .2 + (noise2(a * 5.5, b * 5.5, 82) - .5) * .12 - e * e * .17; };
    let o = P.length / 3; const n = N;
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const a = x + i / n, b = z + j / n; P.push(a, dessus(a, b), b); Q.push(0, 1, 0, 1); }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const c = o + j * (n + 1) + i; I.push(c, c + n + 1, c + n + 2, c, c + n + 2, c + 1); }
    for (const [dx, dz] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) { if (est(x + dx, z + dz)) continue;
      const [tx, tz] = dz ? [dz, 0] : [0, -dx], bx = x + (dx > 0 ? 1 : 0) + (dz < 0 ? 1 : 0), bz = z + (dz > 0 ? 1 : 0) + (dx > 0 ? 1 : 0), R = 5; o = P.length / 3;
      for (let r = 0; r <= R; r++) for (let i = 0; i <= n; i++) { const u = i / n, v = r / R, a = bx + tx * u, b = bz + tz * u, h = dessus(a, b), al = dx ? b : a, coin = Math.min(1, (est(x - tx, z - tz) ? 1 : u * 4), (est(x + tx, z + tz) ? 1 : (1 - u) * 4)); const g = Math.sin(Math.PI * Math.min(1, v * 1.15)) * (.03 + .13 * noise2(al * 3.3, v * 3 + k % 7 * 0, 83)) * coin - (v > .85 ? .05 * coin : 0); P.push(a + dx * g, h + (y0 - h) * v, b + dz * g); Q.push(dx, 0, dz, 1 - v); }
      for (let r = 0; r < R; r++) for (let i = 0; i < n; i++) { const c = o + r * (n + 1) + i; I.push(c, c + n + 1, c + n + 2, c, c + n + 2, c + 1); } }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aQ', new THREE.Float32BufferAttribute(Q, 4)); g.setIndex(I); g.computeVertexNormals();
  const mat = new THREE.MeshLambertMaterial();
  mat.onBeforeCompile = sh => { bind(sh);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aQ; varying vec4 vQ; varying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvQ=aQ; vW=position;');
    // feuillage au pixel : petites touffes éclairées d'en haut à gauche, creux sombres entre elles, quelques fleurs roses
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vQ; varying vec3 vW;\n' + HEAD).replace('#include <map_fragment>', `
  vec2 p=vQ.y>.5?vW.xz:vec2(abs(vQ.x)>.5?vW.z+17.:vW.x,-vW.y*1.15+vW.z*0.); p=(floor(p*32.)+.5)/32.; vec2 q=p*6.5,c=floor(q); float m=9.; vec2 dd=vec2(0),id=c;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 k=c+vec2(i,j),o=k+.2+.6*vec2(h21(k),h21(k+7.3))-q; float d=dot(o,o)*(.8+.5*h21(k+2.1)); if(d<m){m=d;dd=-o;id=k;} }
  float l=.5-dot(dd,vec2(.45,.62))-smoothstep(.22,.55,m)*.55+(h21(id)-.5)*.3+(h21(floor(p*32.))-.5)*.16+(vno(p*.9)-.5)*.35; if(vQ.y<.5) l-=.16+.3*(1.-vQ.w);
  vec3 f=l>.78?vec3(.47,.74,.33):l>.58?vec3(.34,.63,.29):l>.36?vec3(.24,.52,.27):l>.14?vec3(.17,.41,.25):vec3(.11,.29,.22);
  if(h21(id+5.7)>.955&&m<.1) f=m<.022?vec3(1.,.93,.72):vec3(1.,.72,.84); diffuseColor.rgb=f*f*1.02*cloudShade(vW);`); };
  const me = new THREE.Mesh(g, mat); me.castShadow = me.receiveShadow = true; return me;
}
