// Terrain en 3D à partir d'une MapData : sols fondus au pixel, falaises, escaliers, eau.
import * as THREE from 'three';
import { MapData, LV } from '../world/types';
import { layers, PACK, G } from '../core/assets';
import { noise2 } from '../core/rng'; import { U, HEAD, bind } from './shared'; import { buildRoom } from './rooms';
let groundTex: Promise<THREE.DataArrayTexture>;
const PRIO: Record<string, number> = { galets: 0, lave: 0, terre: 1, boue: 2, paves: 3, sable: 2, pierre: 3, grotte: 2, cendre: 4, glace: 1, labour: 1, ruine: 3, plancher: 1, tapis: 2, laiton: 2, neige: 6, herbe: 5, foret: 6, savane: 4, reve: 5 };
export async function buildTerrain(m: MapData) {
  const names = PACK.meta.ground, n = names.length, tex = await (groundTex ??= layers(PACK.ground, n)), W = m.w, H = m.h;
  const at = (a: Uint8Array, x: number, z: number, d = 0) => x < 0 || z < 0 || x >= W || z >= H ? d : a[z * W + x], hAt = (x: number, z: number) => at(m.height, Math.max(0, Math.min(W - 1, x)), Math.max(0, Math.min(H - 1, z)));
  const id = new THREE.DataTexture(new Uint8Array(m.ground), W, H, THREE.RedFormat); id.needsUpdate = true;
  const pr = new Float32Array(40); names.forEach((k, i) => pr[i] = PRIO[k] ?? 0);
  const mat = new THREE.MeshLambertMaterial({ side: THREE.FrontSide }); (mat as any).defines = { NIM: 1 };
  mat.onBeforeCompile = sh => {
    bind(sh); sh.uniforms.uG = { value: tex }; sh.uniforms.uId = { value: id }; sh.uniforms.uSz = { value: new THREE.Vector2(W, H) }; sh.uniforms.uPr = { value: pr }; sh.uniforms.uNat = { value: Array.from({ length: 40 }, (_, i) => +NAT.has(names[i])) }; sh.uniforms.uIn = { value: m.indoor ? 1 : 0 }; sh.uniforms.uPl = { value: PLK }; sh.uniforms.uLava = { value: names.indexOf('lave') };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aT; varying vec4 vT; varying vec3 vW; varying vec3 vN2;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvT=aT; vW=position; vN2=normal;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nprecision highp sampler2DArray; varying vec4 vT; varying vec3 vW; varying vec3 vN2; uniform sampler2DArray uG; uniform sampler2D uId; uniform vec2 uSz; uniform float uPr[40]; uniform float uNat[40]; uniform float uIn,uLava,uPl;\n' + HEAD + `
float tid(vec2 q){ return floor(texelFetch(uId,ivec2(clamp(floor(q),vec2(0),uSz-1.)),0).r*255.+.5); }
vec2 wob(vec2 p){ return uIn>.5?vec2(0):(vec2(vno(p*1.7),vno(p*1.7+31.))-.5)*.75+(vec2(vno(p*6.),vno(p*6.+13.))-.5)*.32; }`)
      .replace('#include <map_fragment>', `
  seeThrough(vec3(vW.x,vW.y,vT.x>.5?vW.z:-99.),gl_FragCoord.xy/vec2(textureSize(uId,0))*0.+vT.zz*0.+uPScr.xy*0.+9.);
  vec4 tc; float lit=0.;
  if(vT.x>2.5){ vec2 p=(floor(vW.xz*32.)+.5)/32.; tc=texture(uG,vec3(p*.5,vT.y)); }
  else if(vT.x<.5){ vec2 p=(floor(vW.xz*32.)+.5)/32.; vec2 q=p+wob(p); float i0=tid(q); if(i0==uPl||tid(p)==uPl){q=p;i0=tid(p);} vec2 uvp=p; if(i0==uLava){uvp+=vec2(sin(uTime*.25+p.y)*.12,uTime*.035);uvp=floor(uvp*32.)/32.;}
    if(uNat[int(i0)]>.5){ vec2 ce=floor(p*.5+vec2(vno(p*1.9),vno(p*1.9+7.))*.7); uvp+=floor(vec2(h21(ce),h21(ce+3.7))*64.)/32.; } // brise la répétition des sols naturels
    tc=texture(uG,vec3(uvp*.5,i0)); float pa=uPr[int(i0)];
    float n1=uPr[int(tid(q+vec2(0.,-.07)))], n2=uPr[int(tid(q+vec2(-.05,0.)))], n3=uPr[int(tid(q+vec2(0.,.05)))];
    if(uIn<.5){ if(max(n1,n2)>pa) tc.rgb*=.66; else if(n3<pa) tc.rgb*=1.1; tc.rgb*=.86+.28*vno(p*.19); float mv=vno(p*.075+11.); tc.rgb*=mix(vec3(.9,1.02,1.06),vec3(1.12,1.02,.82),floor(smoothstep(.25,.75,mv+(vno(p*2.6)-.5)*.16)*5.)/5.); }
    if(i0==uLava) lit=1.; }
  else { bool xs=vT.x>1.1||(vT.x<1.05&&abs(vN2.x)>.5); float along=xs?vW.z:vW.x; vec2 p=(floor(vec2(along,vW.y)*32.)+.5)/32.; float d=vT.z-p.y; tc=texture(uG,vec3(p.x*.5,-p.y*.5,vT.y));
    if(uIn<.5){ float lip=.09+.2*vno(vec2(along*5.,vT.z*3.))+.12*vno(vec2(along*17.,1.)); lip=floor(lip*32.)/32.; vec2 b=vW.xz-vN2.xz*.2; if(d<lip) tc=texture(uG,vec3(p*.5,tid(b))); else if(d<lip+.07) tc.rgb*=.5; else { tc.rgb*=.86+.2*vno(vec2(along*.4,p.y*.5)); float mo=vno(vec2(along*1.3,p.y*1.6+5.)); if(mo>.66) tc.rgb=mix(tc.rgb,vec3(.2,.34,.12),.55); } } }
  diffuseColor.rgb*=tc.rgb*vT.w*cloudShade(vW); float emi=step(.9,tc.a)*step(tc.a,.992);`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=tc.rgb*emi*1.5;');
    sh.fragmentShader = sh.fragmentShader.replace(/\n\s*seeThrough\(vec3\(vW\.x[^\n]*/, '');
  };
  const group = new THREE.Group(), CH = 16, PLK = G('plancher');
  for (let cz = 0; cz < H; cz += CH) for (let cx = 0; cx < W; cx += CH) {
    const P: number[] = [], Nn: number[] = [], T: number[] = [], I: number[] = [];
    const quad = (v: number[][], nx: number, ny: number, nz: number, k: number, layer: number, top: number, ao: number[]) => { const b = P.length / 3; v.forEach((q, i) => { P.push(...q); Nn.push(nx, ny, nz); T.push(k, layer, top, ao[i]); }); if (Math.abs(ao[0] + ao[2] - ao[1] - ao[3]) > 0 && ao[0] + ao[2] < ao[1] + ao[3]) I.push(b + 1, b + 2, b + 3, b + 1, b + 3, b); else I.push(b, b + 1, b + 2, b, b + 2, b + 3); };
    // paroi rocheuse : surface déplacée (blocs, creux, pied évasé), nulle aux arêtes saillantes pour rester étanche
    const relief = (x: number, z: number, dx: number, dz: number, top: number, lo: number) => {
      const k = z * W + x, h0 = m.height[k], [tx, tz] = dz ? [dz, 0] : [0, -dx], bx = x + (dx > 0 ? 1 : 0) + (dz < 0 ? 1 : 0), bz = z + (dz > 0 ? 1 : 0) + (dx > 0 ? 1 : 0), n = 6, ny = Math.max(4, Math.round((top - lo) * 6)); const co = (s: number) => { const a = x + tx * s, c = z + tz * s; return a >= 0 && c >= 0 && a < W && c < H && m.height[c * W + a] === h0 && !m.ramp[c * W + a] && !m.water[c * W + a] && hAt(a + dx, c + dz) < h0; }, L = co(-1), Rr = co(1);
      const D = (i: number, j: number) => { const u = i / n, v = j / ny, wx = bx + tx * u, wz = bz + tz * u, y = top + (lo - top) * v, al = dx ? wz : wx; let e = 1; if (!L) e = Math.min(e, u * 2.2); if (!Rr) e = Math.min(e, (1 - u) * 2.2); const q = noise2(al * 1.15 + 40, y * 1.5 + h0 * 3.1, 61), r2 = noise2(al * 3.1, y * 3.4, 62), bl = Math.floor(q * 5) / 5; return (.04 + bl * .3 + r2 * .1 + v * v * .1) * e * Math.min(1, v * 5) - (1 - Math.min(1, v * 5)) * .0; };
      for (let j = 0; j < ny; j++) for (let i = 0; i < n; i++) { const pt = (a: number, b: number) => { const d = D(a, b), u = a / n; return [bx + tx * u + dx * d, top + (lo - top) * b / ny, bz + tz * u + dz * d]; }, a = pt(i, j), b = pt(i, j + 1), c = pt(i + 1, j + 1), d = pt(i + 1, j), e1 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], e2 = [b[0] - d[0], b[1] - d[1], b[2] - d[2]]; let N = [e2[1] * e1[2] - e2[2] * e1[1], e2[2] * e1[0] - e2[0] * e1[2], e2[0] * e1[1] - e2[1] * e1[0]]; const l = Math.hypot(...N) || 1; N = N.map(q => q / l); if (N[0] * dx + N[2] * dz < 0) N = N.map(q => -q); const dm = (D(i, j) + D(i + 1, j + 1)) / 2, s = (.66 + dm * 1.35) * (1 - .3 * Math.max(0, (j + 1) / ny - .75)), o = P.length / 3; for (const p of [a, b, c, d]) { P.push(...p); Nn.push(N[0] * .85 + dx * .3, N[1] + .12, N[2] * .85 + dz * .3); T.push(1 + (dx ? .25 : 0), m.side[k], top, Math.min(1.15, s)); } I.push(o, o + 1, o + 2, o, o + 2, o + 3); }
    };
    for (let z = cz; z < Math.min(H, cz + CH); z++) for (let x = cx; x < Math.min(W, cx + CH); x++) {
      if (m.indoor && !m.dark && m.void !== undefined && z >= H - 2) continue; const k = z * W + x, h0 = m.height[k], w = m.water[k] || (m.pont?.[k] === 2 ? 1 : 0), r = m.ramp[k], y = h0 * LV - (w ? .7 : 0), side = m.side[k];
      const ao = (vx: number, vz: number) => { let c = 0; for (const [a, b] of [[vx - 1, vz - 1], [vx, vz - 1], [vx - 1, vz], [vx, vz]]) if (hAt(a, b) > h0 && !at(m.ramp, a, b)) c++; return w ? .8 : 1 - c * .13; };
      if (r) { const S = 4; for (let s = 0; s < S; s++) { const a = s / S, b = (s + 1) / S, yy = (h0 + (s + 1) / S) * LV, y0 = (h0 + s / S) * LV; let v: number[][], f: number[][], nn: number[]; const sg = G(m.indoor ? 'plancher' : 'paves');
          if (r === 1) { v = [[x, yy, z + 1 - b], [x, yy, z + 1 - a], [x + 1, yy, z + 1 - a], [x + 1, yy, z + 1 - b]]; f = [[x, yy, z + 1 - a], [x, y0, z + 1 - a], [x + 1, y0, z + 1 - a], [x + 1, yy, z + 1 - a]]; nn = [0, 0, 1]; }
          else if (r === 3) { v = [[x, yy, z + a], [x, yy, z + b], [x + 1, yy, z + b], [x + 1, yy, z + a]]; f = [[x + 1, yy, z + a], [x + 1, y0, z + a], [x, y0, z + a], [x, yy, z + a]]; nn = [0, 0, -1]; }
          else if (r === 2) { v = [[x + a, yy, z], [x + a, yy, z + 1], [x + b, yy, z + 1], [x + b, yy, z]]; f = [[x + a, yy, z], [x + a, y0, z], [x + a, y0, z + 1], [x + a, yy, z + 1]]; nn = [-1, 0, 0]; }
          else { v = [[x + 1 - b, yy, z], [x + 1 - b, yy, z + 1], [x + 1 - a, yy, z + 1], [x + 1 - a, yy, z]]; f = [[x + 1 - a, yy, z + 1], [x + 1 - a, y0, z + 1], [x + 1 - a, y0, z], [x + 1 - a, yy, z]]; nn = [1, 0, 0]; }
          const e = s % 2 ? 1.04 : .94; quad(v, 0, 1, 0, 3, sg, yy, [e, e, e, e]); quad(f, nn[0], 0, nn[2], 1, sg, yy + 9, [.7, .55, .55, .7]);
          // flancs
          const base = h0 * LV; if (r === 1 || r === 3) { const z0 = r === 1 ? z + 1 - b : z + a, z1 = r === 1 ? z + 1 - a : z + b; quad([[x + 1, yy, z1], [x + 1, base, z1], [x + 1, base, z0], [x + 1, yy, z0]], 1, 0, 0, 1, side, yy + 9, [.8, .6, .6, .8]); quad([[x, yy, z0], [x, base, z0], [x, base, z1], [x, yy, z1]], -1, 0, 0, 1, side, yy + 9, [.8, .6, .6, .8]); } else { const x0 = r === 2 ? x + a : x + 1 - b, x1 = r === 2 ? x + b : x + 1 - a; quad([[x0, yy, z + 1], [x0, base, z + 1], [x1, base, z + 1], [x1, yy, z + 1]], 0, 0, 1, 1, side, yy + 9, [.9, .7, .7, .9]); } } }
      else if (m.indoor && m.void !== undefined && m.ground[z * W + x] === m.void) { /* sommet de mur : laissé dans le noir */ if (!m.dark) continue; }
      else { const bed = (vx: number, vz: number) => { if (!w) return y; for (const [a, b] of [[vx - 1, vz - 1], [vx, vz - 1], [vx - 1, vz], [vx, vz]]) if (a >= 0 && b >= 0 && a < W && b < H && !m.water[b * W + a] && m.pont?.[b * W + a] !== 2 && m.ground[b * W + a] !== PLK) return h0 * LV - .02; return y; };
        quad([[x, bed(x, z), z], [x, bed(x, z + 1), z + 1], [x + 1, bed(x + 1, z + 1), z + 1], [x + 1, bed(x + 1, z), z]], 0, 1, 0, 0, 0, y, [ao(x, z), ao(x, z + 1), ao(x + 1, z + 1), ao(x + 1, z)]); }
      const nb = (dx: number, dz: number) => { const a = x + dx, b = z + dz; if (a < 0 || b < 0 || a >= W || b >= H) return m.indoor ? y : Math.min(y, -1); return m.height[b * W + a] * LV - (m.water[b * W + a] || m.pont?.[b * W + a] === 2 ? .7 : 0); };
      const top = r ? h0 * LV : y; for (const [dx, dz] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) { const lo = nb(dx, dz); if (lo >= top - .001) continue; if (!m.indoor && !w && !r && top - lo > .75) { relief(x, z, dx, dz, top, lo); continue; } for (let a = top; a > lo + .001;) { const b = Math.max(lo, Math.ceil(a - 1.001)); const A = .62 + .38 * Math.min(1, (a - lo)), B = b <= lo + .001 ? .52 : .62 + .38 * Math.min(1, (b - lo)); const v = dz === 1 ? [[x, a, z + 1], [x, b, z + 1], [x + 1, b, z + 1], [x + 1, a, z + 1]] : dz === -1 ? [[x + 1, a, z], [x + 1, b, z], [x, b, z], [x, a, z]] : dx === 1 ? [[x + 1, a, z + 1], [x + 1, b, z + 1], [x + 1, b, z], [x + 1, a, z]] : [[x, a, z], [x, b, z], [x, b, z + 1], [x, a, z + 1]]; quad(v, dx, 0, dz, 1, side, w ? 99 : top, [A, B, B, A]); a = b; } }
    }
    if (!P.length) continue; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); g.setAttribute('aT', new THREE.Float32BufferAttribute(T, 4)); g.setIndex(I); const me = new THREE.Mesh(g, mat); me.receiveShadow = true; me.castShadow = true; group.add(me);
  }
  if (m.indoor && !m.dark && m.void !== undefined) group.add(await buildRoom(m)); const wm = buildWater(m); if (wm) group.add(wm); return group;
}
const WATER: Record<string, [string, string, string]> = { defaut: ['#2f7fc0', '#58c0d8', '#f0fbff'], marais: ['#3f6a50', '#6f9a5c', '#c8dc9a'], lagune: ['#1f86b8', '#5fe0d4', '#ffffff'], reve: ['#5a4ac0', '#b48cf0', '#fff0ff'], grotte: ['#22407a', '#3f7ab8', '#b0e8ff'], neige: ['#4a86b8', '#9ad4ec', '#ffffff'], desert: ['#2a90a8', '#6fd8c8', '#ffffff'] };
const NAT = new Set(['herbe', 'foret', 'savane', 'terre', 'sable', 'boue', 'neige', 'cendre', 'grotte', 'reve', 'galets', 'ruine']);
export function buildWater(m: MapData) {
  const W = m.w, H = m.h, P: number[] = [], S: number[] = [], F: number[] = [], I: number[] = [], VP: number[] = [], VU: number[] = [], VI: number[] = []; let any = false; const wet = (k: number) => m.water[k] || m.pont?.[k] === 2;
  const d = new Float32Array((W + 1) * (H + 1)), land = (x: number, z: number) => x < 0 || z < 0 || x >= W || z >= H ? false : !wet(z * W + x);
  for (let z = 0; z <= H; z++) for (let x = 0; x <= W; x++) { let b = 3; for (let j = -3; j < 3; j++) for (let i = -3; i < 3; i++) if (land(x + i, z + j)) b = Math.min(b, Math.hypot(i < 0 ? i + 1 : i, j < 0 ? j + 1 : j)); d[z * (W + 1) + x] = b; }
  const fl = (x: number, z: number, c: number) => { let s = 0, n = 0; for (const [a, b] of [[x - 1, z - 1], [x, z - 1], [x - 1, z], [x, z]]) if (a >= 0 && b >= 0 && a < W && b < H && wet(b * W + a)) { s += m.flow![(b * W + a) * 2 + c]; n++; } return n ? s / n : 0; };
  for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) if (wet(z * W + x)) { any = true; const h = m.height[z * W + x], y = h * LV - .2, b = P.length / 3; for (const [i, j] of [[0, 0], [0, 1], [1, 1], [1, 0]]) { P.push(x + i, y, z + j); S.push(d[(z + j) * (W + 1) + x + i]); F.push(m.flow ? fl(x + i, z + j, 0) : 0, m.flow ? fl(x + i, z + j, 1) : 0); } I.push(b, b + 1, b + 2, b, b + 2, b + 3);
    if (z + 1 < H && wet((z + 1) * W + x) && m.height[(z + 1) * W + x] < h) { const y1 = m.height[(z + 1) * W + x] * LV - .2, L = +!wet(z * W + x - 1), Rr = +!wet(z * W + x + 1), n = 6; for (let q = 0; q < n; q++) { const o = VP.length / 3, pt = (t: number) => [y - (y - y1) * t * t, z + 1 + .5 * Math.sqrt(t)]; const [ya, za] = pt(q / n), [yb, zb] = pt((q + 1) / n); VP.push(x + L * .12, ya, za, x + L * .12, yb, zb, x + 1 - Rr * .12, yb, zb, x + 1 - Rr * .12, ya, za); const u0 = q / n, u1 = (q + 1) / n; VU.push(x, u0, y - ya, x, u1, y - yb, x + 1, u1, y - yb, x + 1, u0, y - ya); VI.push(o, o + 1, o + 2, o, o + 2, o + 3); } } }
  if (!any) return null; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aS', new THREE.Float32BufferAttribute(S, 1)); g.setAttribute('aF', new THREE.Float32BufferAttribute(F, 2)); const N = new Float32Array(P.length); for (let i = 1; i < N.length; i += 3) N[i] = 1; g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setIndex(I);
  const c = (WATER[m.biome] ?? WATER.defaut).map(x => new THREE.Color(x)), mat = new THREE.MeshLambertMaterial({ transparent: true });
  mat.onBeforeCompile = sh => { bind(sh); sh.uniforms.uA = { value: c[0] }; sh.uniforms.uB = { value: c[1] }; sh.uniforms.uC = { value: c[2] };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aS; attribute vec2 aF; varying float vS; varying vec3 vW; varying vec2 vF;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvS=aS; vW=position; vF=aF;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vS; varying vec3 vW; varying vec2 vF; uniform vec3 uA,uB,uC;\n' + HEAD + `
float ca(vec2 p,float t){ vec2 q=p+vec2(sin(p.y*1.3+t),cos(p.x*1.1-t*.8))*.35; return abs(vno(q*1.6+t*.25)-.5)+abs(vno(q*2.7-t*.2+9.)-.5); }
float st(vec2 p,vec2 f){ vec2 n=normalize(f+vec2(1e-4,0.)); vec2 q=vec2(dot(p,n),dot(p,vec2(-n.y,n.x))); return vno(vec2(q.x*1.1,q.y*5.5)); }`)
      .replace('#include <map_fragment>', `vec2 p=(floor(vW.xz*24.)+.5)/24.; float t=floor(uTime*8.)/8.; float sp=length(vF); float s=vS+(vno(p*1.7)-.5)*.62+(vno(p*4.+t*.3)-.5)*.2; float dp=smoothstep(0.,2.6,s);
  float f1=fract(t*.45),f2=fract(t*.45+.5),mx=abs(f1*2.-1.); vec2 a1=p-vF*f1*3.2,a2=p-vF*f2*3.2+5.3;
  vec3 wc=mix(uB,uA,floor(dp*5.+vno(p*9.)*.6)/5.); float l=mix(ca(a1*vec2(.8,1.5),t*.8),ca(a2*vec2(.8,1.5),t*.8),step(vno(p*3.),mx)); if(l<.085) wc=mix(wc,uB*1.15,.75); if(l<.03) wc=mix(wc,uC,.6);
  float r1=sp>.15?mix(st(a1,vF),st(a2,vF),step(vno(p*3.+2.),mx)):vno(vec2(p.x*2.2-t*.35,p.y*7.+t*.4)); if(r1>(sp>.15?.79:.83)) wc=mix(wc,uC,.18+.3*min(1.,sp)); else if(sp>.15&&r1<.2) wc=mix(wc,uA,.3);
  float f=s-.3-.09*sin(t*1.4+vno(p*1.5)*7.); float foam=0.; if(f<-.05) foam=-1.; else if(f<.05) foam=1.; else if(abs(f-.24)<.035&&vno(p*4.+t*.2)>.42) foam=.7; wc=mix(wc,uC,max(foam,0.)*.8);
  float gl2=step(.9965,h21(p+floor(t*2.)*.13))*step(.55,vno(p*.8+t*.2)); diffuseColor.rgb=wc*cloudShade(vW); diffuseColor.a=foam<0.?.26:mix(.62,.93,dp)+foam*.2;`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=uC*gl2*.8*(1.-max(foam,0.));'); };
  const me = new THREE.Mesh(g, mat); me.receiveShadow = true; me.renderOrder = 1; if (!VP.length) return me;
  const vg = new THREE.BufferGeometry(); vg.setAttribute('position', new THREE.Float32BufferAttribute(VP, 3)); vg.setAttribute('aU', new THREE.Float32BufferAttribute(VU, 3)); vg.setIndex(VI); vg.computeVertexNormals(); const vm = new THREE.MeshLambertMaterial({ transparent: true, side: THREE.DoubleSide });
  vm.onBeforeCompile = sh => { bind(sh); sh.uniforms.uA = { value: c[0] }; sh.uniforms.uB = { value: c[1] }; sh.uniforms.uC = { value: c[2] }; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aU; varying vec3 vU; varying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvU=aU; vW=position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vU; varying vec3 vW; uniform vec3 uA,uB,uC;\n' + HEAD).replace('#include <map_fragment>', 'float t=floor(uTime*12.)/12.; vec2 p=(floor(vec2(vU.x,vU.z)*28.)+.5)/28.; float a=vno(vec2(p.x*6.5,p.y*1.3-t*3.4)),b=vno(vec2(p.x*15.,p.y*2.4-t*5.2)); vec3 w=mix(uA,uB,.35+a*.6); if(b>.62) w=mix(w,uC,.55); if(a>.7) w=mix(w,uC,.8); float ft=smoothstep(.74,1.,vU.y+(b-.5)*.35); w=mix(w,uC,ft); if(vU.y<.12) w=mix(w,uC,.45); diffuseColor.rgb=w; diffuseColor.a=.94;').replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vec3(0.,.8,.6)); vec3 nonPerturbedNormal=normal;'); };
  const G2 = new THREE.Group(), vv = new THREE.Mesh(vg, vm); vv.renderOrder = 2; G2.add(me, vv); return G2;
}
