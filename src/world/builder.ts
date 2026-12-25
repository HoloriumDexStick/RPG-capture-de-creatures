// Mini-langage de construction de cartes (déterministe : même code => même monde).
import { MapData, PropInst, Building, NpcDef, groundY } from './types';
import { Rng, noise2 } from '../core/rng';
import { G } from '../core/assets';
import type { Dir } from './dir';
export type Shape = (x: number, z: number) => boolean;
export const R = (x: number, z: number, w: number, d: number): Shape => (a, b) => a >= x && a < x + w && b >= z && b < z + d;
/** ellipse aux bords irréguliers */
export const E = (cx: number, cz: number, rx: number, rz: number, wob = .25, s = 0): Shape => (a, b) => Math.hypot((a + .5 - cx) / rx, (b + .5 - cz) / rz) < 1 - wob * .5 + (noise2(a * .35, b * .35, s + cx) - .5) * wob * 2;
export const or = (...f: Shape[]): Shape => (x, z) => f.some(g => g(x, z)); export const not = (f: Shape): Shape => (x, z) => !f(x, z); export const and = (...f: Shape[]): Shape => (x, z) => f.every(g => g(x, z)); export const ALL: Shape = () => true;
/** taches naturelles : vrai sur une fraction de la carte */
export const N = (part: number, ech = .12, s = 0): Shape => (a, b) => noise2(a * ech, b * ech, 40 + s) < part;
/** rayon de collision par décor (0 = traversable) */
export const RAD: Record<string, number> = { chene: .34, chene2: .34, automne: .34, bouleau: .26, cerisier: .34, pin: .3, pin_neige: .3, ancien: .95, saule: .4, mort: .28, charbon: .3, palmier: .28, cactus: .4, cactus2: .32, champignon: .36, champi_bleu: .36, onirique: .34, buisson: .36, buisson_baies: .36, buisson_sec: .25, rocher: .62, rocher2: .38, rocher_gres: .62, rocher_neige: .62, rocher_lave: .62, stalagmite: .4, cristaux: .42, cristaux_r: .42, corail: .4, ossements: .6, souche: .36, tonneau: .34, caisse: .42, jarre: .26, panneau: .3, lanterne: .16, veilleuse: .75, puits: .8, banc: .45, etal: 1.1, colonne: .4, colonne_brisee: .6, engrenage: .7, statue: .55, barque: .95, cloture: .5, brasero: .3, meule: .65, sac: .28, tente: 1.15, obelisque: .55, lit: .62, table: .72, chaise: .2, etagere: .7, armoire: .6, cheminee: .85, plante: .26, comptoir: 1.1, rayon: .75, horloge: .32, telescope: .5, globe: .4, marmite: .36, ruche: .42, menhir: .5, lampe: .2 };
const LIT: Record<string, [number, number, number, number]> = { lanterne: [0xffc470, 9, 6.5, 1.5], veilleuse: [0x9ff0ff, 11, 8, 1.8], brasero: [0xff9a4a, 12, 7, 1.1], cristaux: [0x7ae0ff, 5, 5, .7], cristaux_r: [0xe08aff, 5, 5, .7], statue: [0xffe28a, 5, 5, 2.2], obelisque: [0x8af0ff, 6, 6, 1.8], rocher_lave: [0xff7a2a, 4, 4, .5], charbon: [0xff7a2a, 3, 3.5, 1], onirique: [0xfff0a0, 4, 5, 1.6], ancien: [0xffe28a, 8, 7, 1.4], champi_bleu: [0x7ac8ff, 3, 4, 1.4], cheminee: [0xff9a4a, 14, 8, .8], lampe: [0xffe0a0, 9, 7, 1.3], table: [0xffd08a, 4, 5, 1.4], fenetre: [0xbfe8ff, 5, 5, 1], menhir: [0x8af0ff, 3, 4, 1.2], marmite: [0xb8f07a, 3, 4, 1] };
export class MB {
  m: MapData; r: Rng; W: number; H: number;
  constructor(id: string, name: string, biome: string, w: number, h: number, o: { ground: string; side: string; seed?: number; base?: number; music: string; sub?: string; indoor?: boolean; dark?: number; amb?: string }) {
    const n = w * h, a = (v = 0) => new Uint8Array(n).fill(v); this.W = w; this.H = h; this.r = new Rng(o.seed ?? 7 + id.length * 131 + id.charCodeAt(0) * 17);
    this.m = { id, name, sub: o.sub, biome, w, h, indoor: o.indoor, dark: o.dark, music: o.music, amb: o.amb, height: a(o.base ?? 1), ground: a(G(o.ground)), side: a(G(o.side)), water: a(), ramp: a(), solid: a(), zone: a(), path: a(), props: [], buildings: [], warps: [], npcs: [], chests: [], obstacles: [], signs: [], lights: [], beacons: [], spawn: { x: w / 2, z: h / 2 }, zones: {}, triggers: [] };
  }
  i(x: number, z: number) { return z * this.W + x; } in(x: number, z: number) { return x >= 0 && z >= 0 && x < this.W && z < this.H; }
  each(s: Shape, f: (i: number, x: number, z: number) => void) { for (let z = 0; z < this.H; z++) for (let x = 0; x < this.W; x++) if (s(x, z)) f(this.i(x, z), x, z); return this; }
  /** sommet des parois souterraines : noir, comme les murs vus d'en haut */
  void() { return this.m.void = G('f_basalte'); }
  level(s: Shape, v: number) { return this.each(s, i => { this.m.height[i] = v; }); }
  paint(s: Shape, g: string) { const k = G(g); return this.each(s, i => { this.m.ground[i] = k; }); }
  side(s: Shape, g: string) { const k = G(g); return this.each(s, i => { this.m.side[i] = k; }); }
  lake(s: Shape, bed = 'galets', shore?: string) { if (shore) { const near: Shape = (x, z) => { for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) if (s(x + i, z + j)) return true; return false; }; this.paint(near, shore); } return this.each(s, i => { this.m.water[i] = 1; this.m.ground[i] = G(bed); this.m.path[i] = 0; }); }
  /** chemin en ligne brisée */
  path(p: [number, number][], w = 2, g = 'terre') { const k = G(g); for (let q = 0; q < p.length - 1; q++) { const [a, b] = p[q], [c, d] = p[q + 1], n = Math.ceil(Math.hypot(c - a, d - b) * 2); for (let t = 0; t <= n; t++) { const X = a + (c - a) * t / n, Z = b + (d - b) * t / n; for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) { const x = Math.round(X - w / 2 + i + .01), z = Math.round(Z - w / 2 + j + .01); if (this.in(x, z)) { const I = this.i(x, z); this.m.path[I] = 1; if (!this.m.water[I]) this.m.ground[I] = k; } } } } return this; }
  /** pont de planches sur l'eau */
  bridge(x: number, z: number, w: number, d: number) { return this.each(R(x, z, w, d), i => { this.m.water[i] = 0; this.m.ground[i] = G('plancher'); this.m.side[i] = G('plancher'); this.m.path[i] = 1; }); }
  /** escalier : (x,z) = case basse touchant la falaise ; monte vers dir ; w cases de large */
  stairs(x: number, z: number, dir: Dir, w = 2) {
    const m = this.m, c = { n: 1, e: 2, s: 3, o: 4 }[dir], [dx, dz] = { n: [0, -1], s: [0, 1], e: [1, 0], o: [-1, 0] }[dir], hc = Math.floor((w - 1) / 2), cx = x + (dx ? 0 : hc), cz = z + (dz ? 0 : hc), h = (t: number) => m.height[this.i(cx + dx * t, cz + dz * t)];
    let t0 = 99; for (const t of [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5]) if (this.in(cx + dx * (t + 1), cz + dz * (t + 1)) && this.in(cx + dx * t, cz + dz * t) && h(t + 1) > h(t)) { t0 = t; break; }
    if (t0 === 99) throw new Error(`${m.id}: escalier sans dénivelé en ${x},${z}`); const lo = h(t0), hi = h(t0 + 1), n = hi - lo;
    for (let k = 0; k < w; k++) for (let t = -n - 1; t <= 2; t++) { const X = x + (dx ? 0 : k) + dx * (t0 + t), Z = z + (dz ? 0 : k) + dz * (t0 + t); if (!this.in(X, Z)) continue; const I = this.i(X, Z); m.path[I] = 1; m.water[I] = 0; m.solid[I] = 0; if (t > 0) m.height[I] = Math.max(hi, t > 1 ? m.height[I] : hi); else if (t > -n) { m.height[I] = hi - 1 + t; m.ramp[I] = c; } else m.height[I] = lo; }
    return this;
  }
  prop(id: string, x: number, z: number, o: Partial<PropInst> = {}) { const p: PropInst = { id, x, z, r: RAD[id] ?? 0, ...o }; if (o.s && o.r === undefined) p.r! *= o.s; this.m.props.push(p); const l = LIT[id]; if (l) this.m.lights.push({ x, z: z + .35, y: l[3], c: l[0], i: l[1], r: l[2], night: id === 'lanterne' }); return this; }
  props(id: string, L: [number, number][], o: Partial<PropInst> = {}) { L.forEach(([x, z]) => this.prop(id, x + .5, z + .5, o)); return this; }
  fence(x0: number, z0: number, x1: number, z1: number, id = 'cloture') { const n = Math.max(Math.abs(x1 - x0), Math.abs(z1 - z0)); for (let i = 0; i <= n; i++) { const x = x0 + Math.sign(x1 - x0) * i, z = z0 + Math.sign(z1 - z0) * i; if (!this.m.path[this.i(x, z)]) this.prop(id, x + .5, z + .5); } return this; }
  free(x: number, z: number, gap = 0) { const m = this.m; for (let j = -gap; j <= gap; j++) for (let i = -gap; i <= gap; i++) { if (!this.in(x + i, z + j)) continue; const I = this.i(x + i, z + j); if (m.path[I] || m.ramp[I] || (m.solid[I] && !i && !j)) return false; } return true; }
  /** semis de décors : densité par case, sur des sols donnés, à l'écart des chemins */
  scatter(L: [string, number][], dens: number, s: Shape = ALL, o: { on?: string[]; gap?: number; water?: boolean; sep?: number; sc?: [number, number]; edge?: boolean } = {}) {
    const on = o.on?.map(G), W = L.map(([id, w]) => ({ id, w })), occ = new Set(this.m.props.filter(p => (p.r ?? 0) > .2).map(p => Math.floor(p.x) + ',' + Math.floor(p.z)));
    return this.each(s, (i, x, z) => { if (!this.r.chance(dens)) return; const m = this.m; if (!!m.water[i] !== !!o.water || (on && !on.includes(m.ground[i])) || !this.free(x, z, o.gap ?? 0) || occ.has(x + ',' + z)) return; const { id } = this.r.weighted(W), rad = RAD[id] ?? 0; if (rad > .2) { const sep = o.sep ?? 1; for (let b = -sep; b <= sep; b++) for (let a = -sep; a <= sep; a++) if (occ.has((x + a) + ',' + (z + b)) && Math.hypot(a, b) <= sep) return; for (const [a, b] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) if (!o.edge && this.in(x + a, z + b) && m.height[this.i(x + a, z + b)] !== m.height[i]) return; occ.add(x + ',' + z); } const [a, b] = o.sc ?? [.9, 1.12]; this.prop(id, x + .5 + (this.r.next() - .5) * .5, z + .5 + (this.r.next() - .5) * .5, { s: a + this.r.next() * (b - a) }); });
  }
  /** ceinture infranchissable autour de la carte, percée par les chemins */
  border(L: [string, number][], th = 3, o: { sep?: number; dens?: number } = {}) { const m = this.m, s: Shape = (x, z) => { const e = Math.min(x, z, this.W - 1 - x, this.H - 1 - z); return e < th + (noise2(x * .3, z * .3, 5) - .4) * 3; }; this.each(s, (i, x, z) => { if (!m.path[i] && !m.ramp[i]) m.solid[i] = 1; }); const W = L.map(([id, w]) => ({ id, w })); return this.each(s, (i, x, z) => { if (m.path[i] || m.ramp[i] || m.water[i] || !((x + z * 2) % 2 === 0 || this.r.chance(o.dens ?? .25))) return; for (const [a, b] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) if (this.in(x + a, z + b) && m.path[this.i(x + a, z + b)] && this.r.chance(.6)) return; this.prop(this.r.weighted(W).id, x + .5 + (this.r.next() - .5) * .6, z + .5 + (this.r.next() - .5) * .6, { s: .92 + this.r.next() * .25 }); }); }
  /** masse infranchissable (bosquet, éboulis) : bouche une zone hors des chemins */
  mass(s: Shape, L: [string, number][], dens = .5) { const m = this.m, W = L.map(([id, w]) => ({ id, w })); return this.each(s, (i, x, z) => { if (m.path[i] || m.ramp[i] || m.water[i]) return; const pre = m.solid[i]; m.solid[i] = 1; m.zone[i] = 0; if (!pre && ((x + z * 2) % 2 === 0 || this.r.chance(dens - .3))) this.prop(this.r.weighted(W).id, x + .5 + (this.r.next() - .5) * .5, z + .5 + (this.r.next() - .5) * .5, { s: .95 + this.r.next() * .25 }); }); }
  house(b: Building, to?: string, tx = 0, tz = 0) { this.m.buildings.push({ round: true, ...b }); this.each(R(b.x, b.z, b.w, b.d), i => { this.m.solid[i] = 1; this.m.path[i] = 0; }); const dx = b.door ?? Math.floor(b.w / 2); if (dx >= 0) { const I = this.i(b.x + dx, b.z + b.d); this.m.path[I] = 1; if (to) this.warp(b.x + dx + .1, b.z + b.d - .05, .8, .42, to, tx, tz, 'n', { sound: 'porte' }); } return this; }
  warp(x: number, z: number, w: number, d: number, to: string, tx: number, tz: number, dir?: Dir, o: any = {}) { this.m.warps.push({ x, z, w, d, to, tx, tz, dir, ...o }); return this; }
  npc(n: Partial<NpcDef> & { id: string; look: string; x: number; z: number }) { this.m.npcs.push({ dir: 's', move: 'fixe', ...n, x: n.x + .5, z: n.z + .5 } as NpcDef); this.m.path[this.i(Math.floor(n.x), Math.floor(n.z))] ||= 2; return this; }
  chest(id: string, x: number, z: number, item: string, n = 1, hidden = false) { this.m.chests.push({ id, x: x + .5, z: z + .5, item, n, hidden }); this.m.path[this.i(x, z)] ||= 2; return this; }
  sign(x: number, z: number, text: string) { this.prop('panneau', x + .5, z + .5); this.m.signs.push({ x: x + .5, z: z + .5, text }); this.m.path[this.i(x, z)] ||= 2; return this; }
  beacon(id: string, x: number, z: number) { this.prop('veilleuse', x + .5, z + .5); this.m.beacons.push({ id, x: x + .5, z: z + .5 }); return this; }
  block(id: string, kind: 'ronces' | 'rocher_fele' | 'feu', L: [number, number][]) { L.forEach(([x, z], i) => { this.m.obstacles.push({ id: id + (i ? '_' + i : ''), kind, x: x + .5, z: z + .5 }); this.m.path[this.i(x, z)] = 1; }); return this; }
  /** zone de rencontres : table + herbes hautes */
  zone(n: number, table: string, s: Shape, herb?: string | string[], dens = .85) { this.m.zones[n] = table; const L = herb ? (Array.isArray(herb) ? herb : [herb]) : []; return this.each(s, (i, x, z) => { const m = this.m; if (m.path[i] === 1 || m.solid[i] || m.ramp[i]) return; m.zone[i] = n; if (L.length && !m.water[i] && this.r.chance(dens)) for (let k = 0; k < 2; k++) this.prop(L[(x * 3 + z * 5 + k) % L.length], x + .25 + k * .5 + (this.r.next() - .5) * .2, z + .3 + k * .45, { s: .9 + this.r.next() * .3 }); }); }
  trigger(x: number, z: number, w: number, d: number, run: string, o: any = {}) { this.m.triggers.push({ x, z, w, d, run, ...o }); return this; }
  light(x: number, z: number, y: number, c: number, i: number, r: number) { this.m.lights.push({ x, z, y, c, i, r }); return this; }
  spawn(x: number, z: number) { this.m.spawn = { x: x + .5, z: z + .5 }; return this; }
  done() { const m = this.m, clr = new Set<string>(); m.npcs.forEach(n => clr.add(Math.floor(n.x) + ',' + Math.floor(n.z))); m.chests.forEach(n => clr.add(Math.floor(n.x) + ',' + Math.floor(n.z))); m.props = m.props.filter(p => !((p.r ?? 0) > 0 && p.id !== 'panneau' && clr.has(Math.floor(p.x) + ',' + Math.floor(p.z)))); return m; }
}
/** pièce d'intérieur : murs découpés, sortie au sud. L'origine utile commence en (1,3). */
export function room(id: string, name: string, w: number, d: number, o: { floor?: string; wall?: string; music?: string; sub?: string; biome?: string; exit: [string, number, number]; dark?: number; ex?: number; amb?: string }) {
  const b = new MB(id, name, o.biome ?? 'interieur', w + 2, d + 5, { ground: o.floor ?? 'plancher', side: o.wall ?? 'f_mur', music: o.music ?? 'village', sub: o.sub, indoor: true, dark: o.dark, amb: o.amb ?? '' }), v = G('f_basalte'), ex = o.ex ?? Math.floor(w / 2) + 1; b.m.void = v;
  b.each((x, z) => x < 1 || x > w || z < 3 || z >= d + 3, (i, x, z) => { b.m.solid[i] = 1; b.m.ground[i] = v; b.m.height[i] = z >= d + 3 ? 0 : 4; }); b.each(R(ex, d + 3, 1, 1), i => { b.m.solid[i] = 0; b.m.height[i] = 1; b.m.ground[i] = G('tapis'); });
  b.warp(ex + .05, d + 3.45, .9, .6, o.exit[0], o.exit[1], o.exit[2], 's', { sound: 'porte' }); return b.spawn(ex, d + 2);
}
/** cases accessibles depuis un point (pour tests et apparition des Nimbes) */
export function reach(m: MapData, sx: number, sz: number, o: { water?: boolean; open?: boolean } = {}) {
  const W = m.w, H = m.h, blk = new Uint8Array(m.solid); m.props.forEach(p => { if ((p.r ?? 0) > .22) { const r = p.r! + .1; for (let z = Math.floor(p.z - r); z <= p.z + r; z++) for (let x = Math.floor(p.x - r); x <= p.x + r; x++) if (x >= 0 && z >= 0 && x < W && z < H && Math.hypot(x + .5 - p.x, z + .5 - p.z) < r + .12) blk[z * W + x] = 1; } }); m.chests.forEach(c => { if (!c.hidden) blk[Math.floor(c.z) * W + Math.floor(c.x)] = 1; }); if (!o.open) m.obstacles.forEach(c => blk[Math.floor(c.z) * W + Math.floor(c.x)] = 1);
  const out = new Uint8Array(W * H), q = [Math.floor(sz) * W + Math.floor(sx)]; out[q[0]] = 1; while (q.length) { const i = q.pop()!, x = i % W, z = i / W | 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Z = z + b, j = Z * W + X; if (X < 0 || Z < 0 || X >= W || Z >= H || out[j] || blk[j] || (m.water[j] && !o.water)) continue; const h0 = groundY(m, x + .5 + a * .49, z + .5 + b * .49), h1 = groundY(m, X + .5 - a * .49, Z + .5 - b * .49); if (Math.abs(h0 - h1) > .4) continue; out[j] = 1; q.push(j); } } return out;
}
