// La foudre des Piliers : anneaux de cuivre qui s'allument un à un, arcs brisés d'un pilier à l'autre, filet de cuivre au sol. Les règles sont dans src/world/enigmes.ts.
import * as THREE from 'three';
import { Enigme, arcs, charge, touche } from '../world/enigmes'; import { LV, MapData } from '../world/types';
/** hauteurs des anneaux d'un pilier à n anneaux : mêmes valeurs que dans tools/art/couchant.mjs */
const anneaux = (n: number) => Array.from({ length: n }, (_, i) => 1.48 + (i - (n - 1) / 2) * (n > 4 ? .26 : .32)), SOMMET = 2.62, SEG = 7;
const add = (o: THREE.MeshBasicMaterialParameters) => new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide, ...o });
let sol: THREE.CanvasTexture | null = null;
/** le sol entre deux piliers : un fil de cuivre incrusté au milieu, la pierre roussie de part et d'autre */
const filet = () => { if (sol) return sol; const c = document.createElement('canvas'); c.width = 64; c.height = 192; const x = c.getContext('2d')!, h = (a: number, b: number) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5; return v - Math.floor(v); };
  for (let i = 0; i < 64; i++) for (let j = 0; j < 192; j++) { const d = Math.abs(j - 95.5), b = Math.abs(d - 74 - Math.sin(i / 64 * 6.283) * 3); if (d < 2) { x.fillStyle = d < 1 ? '#f0b070' : j < 96 ? '#c87a42' : '#7a3e28'; x.fillRect(i, j, 1, 1); } else if (d < 4 && h(i >> 2, j) > .5) { x.fillStyle = 'rgba(20,10,30,.55)'; x.fillRect(i, j, 1, 1); } else if (b < 9 && h(i, j) > .55 + b * .05) { x.fillStyle = h(i >> 1, j >> 1) > .7 ? 'rgba(216,140,255,.5)' : 'rgba(16,8,30,.55)'; x.fillRect(i, j, 1, 1); } }
  const t = new THREE.CanvasTexture(c); t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace; return sol = t; };
export class Arc {
  g = new THREE.Group(); lampe: { x: number; z: number; y: number; c: number; i: number; r: number }; n = -1; frappe = false; cases: [number, number][] = []; rangs: [number, number][][];
  private feux: THREE.Mesh[][] = []; private pos: THREE.BufferAttribute; private eclair: THREE.Mesh; private lueur: THREE.Mesh; private posL: THREE.BufferAttribute; private tic = 0; private vert: boolean; private y: number; private eteinte: THREE.MeshBasicMaterial; private vive: THREE.MeshBasicMaterial; private brins: number;
  constructor(m: MapData, public e: Enigme) {
    const [X, Z] = e.vers!, x = Math.floor(e.x), z = Math.floor(e.z), n = e.rythme?.[0] ?? 3, R = this.rangs = arcs(e); this.vert = X === x; this.y = m.height[z * m.w + x] * LV; this.brins = R.length === 1 ? 2 : 4;
    const cer = new THREE.CylinderGeometry(.325, .325, .125, 6, 1, true); this.eteinte = new THREE.MeshBasicMaterial({ color: '#ffd27a', fog: false }); this.vive = new THREE.MeshBasicMaterial({ color: '#ffffff', fog: false });
    for (const [a, b] of [[x, z], [X, Z]]) this.feux.push(anneaux(n).map(h => { const q = new THREE.Mesh(cer, this.eteinte); q.position.set(a + .5, this.y + h, b + .5); q.rotation.y = .23; q.visible = false; this.g.add(q); return q; }));
    const fab = (c: string, o: number) => { const G = new THREE.BufferGeometry(), A = new THREE.BufferAttribute(new Float32Array(this.brins * SEG * 4 * 3), 3), I: number[] = []; A.setUsage(THREE.DynamicDrawUsage); for (let i = 0; i < this.brins * SEG; i++) I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); G.setAttribute('position', A); G.setIndex(I); const q = new THREE.Mesh(G, add({ color: c, opacity: o })); q.frustumCulled = false; q.visible = false; q.renderOrder = 6; this.g.add(q); return [q, A] as const; };
    [this.lueur, this.posL] = fab('#8a5cff', .5); [this.eclair, this.pos] = fab('#f4ecff', 1);
    // le filet de cuivre, sur la pierre seulement
    const P: number[] = [], U: number[] = [], I: number[] = [], mil = R[R.length >> 1], l = R.length === 1 ? .5 : 1.5; mil.forEach(([a, b], i) => { if (m.water[b * m.w + a]) return; const k = P.length / 3, v0 = R.length === 1 ? 1 / 3 : 0, v1 = 1 - v0; for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { const w = (v * 2 - 1) * l; P.push(this.vert ? a + .5 + w : a + u, this.y + .018, this.vert ? b + u : b + .5 + w); U.push(u, v ? v1 : v0); } I.push(k, k + 1, k + 2, k, k + 2, k + 3); void i; });
    if (I.length) { const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); G.setIndex(I); G.computeVertexNormals(); const q = new THREE.Mesh(G, new THREE.MeshBasicMaterial({ map: filet(), transparent: true, opacity: .85, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, color: '#9a8cc0' })); q.renderOrder = 1; this.g.add(q); }
    this.lampe = { x: (x + X) / 2 + .5, z: (z + Z) / 2 + .5, y: 1.4, c: 0xb89cff, i: 0, r: 9 };
  }
  /** un nouveau tracé : les brins partent du sommet de la source, s'écartent sur les rangs qu'ils couvrent, et se rejoignent à l'arrivée ; un bloc de cuivre les avale */
  private trace(cuivre: (x: number, z: number) => boolean) {
    const e = this.e, x0 = Math.floor(e.x) + .5, z0 = Math.floor(e.z) + .5, x1 = e.vers![0] + .5, z1 = e.vers![1] + .5, T = touche(e, cuivre); this.cases = T.flat(); const r = Math.random;
    for (let s = 0; s < this.brins; s++) { const rang = this.brins === 2 ? 0 : [1, 0, 2, 1][s], L = this.rangs[rang].length + 1, q = T[rang].length, pris = q < L - 1, fin = pris ? (q + 1) / L : 1, ec = this.brins === 2 ? 0 : rang - 1, pts: [number, number, number][] = [];
      for (let i = 0; i <= SEG; i++) { const t = i / SEG * fin, u = i / SEG, ven = Math.sin(Math.min(1, t) * Math.PI), bord = i === 0 || i === SEG, al = bord ? 0 : (r() - .5) * .62, h = (pris && i === SEG ? 1.15 : SOMMET - ven * (s % 2 ? 1.75 : 1.25)) + (bord ? 0 : (r() - .5) * .55), lat = ec * ven * 1.05 + al; void u; pts.push([x0 + (x1 - x0) * t + (this.vert ? lat : 0), this.y + Math.max(.18, h), z0 + (z1 - z0) * t + (this.vert ? 0 : lat)]); }
      const pose = (A: THREE.BufferAttribute, w: number) => { for (let i = 0; i < SEG; i++) { const [a, b, c] = pts[i], [d, f, g] = pts[i + 1], dx = d - a, dv = (f - b) * .63 - (g - c) * .78, n = Math.hypot(dx, dv) || 1, ox = -dv / n * w, ov = dx / n * w, k = (s * SEG + i) * 4, oy = ov * .63, oz = -ov * .78; A.setXYZ(k, a - ox, b - oy, c - oz); A.setXYZ(k + 1, d - ox, f - oy, g - oz); A.setXYZ(k + 2, d + ox, f + oy, g + oz); A.setXYZ(k + 3, a + ox, b + oy, c + oz); } A.needsUpdate = true; };
      pose(this.pos, s ? .028 : .045); pose(this.posL, s ? .1 : .17); }
  }
  /** rend 'tic' quand un anneau s'allume, 'coup' quand l'éclair part */
  update(t: number, dt: number, cuivre: (x: number, z: number) => boolean): '' | 'tic' | 'coup' {
    const q = charge(this.e, t), cont = (this.e.rythme?.[0] ?? 3) <= 1, av = this.frappe, an = this.n; this.frappe = q.frappe; this.n = q.n; if (q.frappe && !av) this.tic = 0; if (q.frappe && (this.tic -= dt) <= 0) { this.tic = .055 + Math.random() * .03; this.trace(cuivre); } if (!q.frappe) this.cases = [];
    this.eclair.visible = this.lueur.visible = q.frappe && (cont || q.vif > .25 || Math.random() < .6); (this.lueur.material as THREE.MeshBasicMaterial).opacity = cont ? .32 + Math.random() * .2 : .25 + q.vif * .5; (this.eclair.material as THREE.MeshBasicMaterial).opacity = cont ? .9 : .35 + q.vif * .65; this.lampe.i = q.frappe ? cont ? 7 + Math.random() * 3 : 26 * q.vif : this.n * .9;
    for (const F of this.feux) F.forEach((f, i) => { f.visible = q.frappe || i < q.n; f.material = q.frappe ? this.vive : this.eteinte; }); return q.frappe && !av && !cont ? 'coup' : !q.frappe && q.n !== an && an >= 0 ? 'tic' : '';
  }
}
