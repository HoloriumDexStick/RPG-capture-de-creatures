// Textures de sol, falaises et bâtiments : 64x64 raccordables, peintes au pixel.
import { Img } from './png.mjs'; import { ramp } from './color.mjs'; import { hash } from './sculpt.mjs';
const N = 64, { floor, sin, abs, min, max, hypot, round } = Math, md = v => ((v % N) + N) % N, sm = t => t * t * (3 - 2 * t);
const vn = (x, y, p, s) => { const f = N / p, X = x / p, Y = y / p, i = floor(X), j = floor(Y), u = sm(X - i), v = sm(Y - j), h = (a, b) => hash(((a % f) + f) % f, ((b % f) + f) % f, s); return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v; };
const fbm = (x, y, s) => vn(x, y, 16, s) * .55 + vn(x, y, 8, s + 1) * .3 + vn(x, y, 4, s + 2) * .15;
class T { constructor() { this.i = new Img(N, N); } p(x, y, c, t = 4, a = 255) { const r = ramp(c)[t]; this.i.set(md(round(x)), md(round(y)), ...r, a); return this; } all(f) { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const r = f(x, y); if (r) this.p(x, y, r[0], r[1] ?? 4, r[2] ? 250 : 255); } return this; } n(k, s, f) { for (let i = 0; i < k; i++) f(floor(hash(i, s, 1) * N), floor(hash(i, s, 2) * N), hash(i, s, 3), i); return this; } }
const lawn = (c, l, d, s, fl) => { const t = new T().all((x, y) => { const v = vn(x, y, 4, s + 2) * .6 + hash(x, y, s) * .4; return [v > .78 ? l : c, v < .24 ? 3 : 4]; }); t.n(150, s, (x, y, r) => { const k = r > .5, h = 2 + floor(r * 3); for (let i = 0; i < h; i++) t.p(x + (i > 1 && k ? 1 : 0), y - i, k ? l : c, k ? (i === h - 1 ? 5 : 4) : 3); if (k) t.p(x, y + 1, c, 3); }); if (fl) t.n(5, s + 9, (x, y, r) => { const f = fl[floor(r * fl.length)]; t.p(x, y, f, 5).p(x + 1, y, f, 4).p(x, y + 1, f, 4).p(x + 1, y + 1, f, 3); }); return t; };
const soil = (c, l, d, s, peb, n = 26) => { const t = new T().all((x, y) => { const v = vn(x, y, 4, s) * .55 + vn(x, y, 2, s + 1) * .25 + hash(x, y, s) * .2; return [v > .68 ? l : v < .3 ? d : c]; }); t.n(n, s + 4, (x, y, r) => { const w = 1 + floor(r * 3); for (let j = 0; j < max(1, w - 1); j++) for (let i = 0; i <= w; i++) t.p(x + i, y + j, peb, j === 0 ? 5 : 3); for (let i = 0; i <= w; i++) t.p(x + i, y + max(1, w - 1), d, 2); }); return t; };
/** pavage Voronoï périodique */
const vor = (n, s, sx = 1) => { const P = Array.from({ length: n }, (_, i) => [hash(i, s, 5) * N, hash(i, s, 6) * N]); return (x, y) => { let a = 1e9, b = 1e9, k = 0, ex = 0, ey = 0; P.forEach(([u, v], i) => { let dx = abs(x - u), dy = abs(y - v); dx = min(dx, N - dx); dy = min(dy, N - dy); const d = hypot(dx * sx, dy); if (d < a) { b = a; a = d; k = i; ex = md(x - u + 32) - 32; ey = md(y - v + 32) - 32; } else if (d < b) b = d; }); return { e: b - a, k, ex, ey }; }; };
const cobble = (cs, j, n, s, w = 1.5) => { const f = vor(n, s); return new T().all((x, y) => { const v = f(x, y); if (v.e < w) return [j, 3]; const c = cs[v.k % cs.length]; return [c, v.e < w + 1.6 ? (v.ey > 0 || v.ex > 3 ? 2 : 5) : hash(x, y, s) > .93 ? 3 : 4]; }); };
const cliff = (c, d, l, s, o = {}) => { const f = vor(o.n ?? 20, s, o.sx ?? 1.5); return new T().all((x, y) => { const v = f(x + sin(y * .3) * 1.5, y); const n = vn(x, y, 8, s); if (v.e < 1.3) return [d, 1]; const k = v.ey < -3 || (v.e < 3 && v.ey < 0) ? 5 : v.ey > 3 || v.ex > 5 ? 2 : 4; return [v.k % 3 ? c : v.k % 2 ? l : d === c ? c : l, max(1, min(5, k - (n < .3 ? 1 : 0)))]; }); };
const strata = (cs, s) => new T().all((x, y) => { const w = y + (vn(x, y, 16, s) - .5) * 5, k = floor(((w % N) + N) % N / 6.4), fr = (((w % N) + N) % N / 6.4) % 1; return [cs[(k * 3 + 1) % cs.length], fr < .18 ? 5 : fr > .8 ? 2 : hash(x >> 1, y, s) > .9 ? 3 : 4]; });
const tiles = (c, g, sz, s, o = {}) => new T().all((x, y) => { const j = floor(y / sz), ox = o.brick ? (j % 2) * sz * .5 * (o.w ?? 1) : 0, w = sz * (o.w ?? 1), i = floor((x + ox) / w), u = md(x + ox) % w, v = y % sz, h = hash(i % (N / w), j, s); if (u < 1 || v < 1) return [g, 2]; const cr = o.crack && h > .6 && abs(u - sz / 2 + sin(v * .9 + h * 9) * 3) < .8; if (cr) return [g, 2]; if (o.moss && fbm(x, y, s + 5) > .63) return ['#6f9a50', hash(x, y, 3) > .5 ? 4 : 3]; return [h > .72 ? o.l ?? c : h < .25 ? o.d ?? c : c, u < 2 || v < 2 ? 5 : u > w - 2 || v > sz - 2 ? 3 : hash(x, y, s) > .94 ? 3 : 4]; });
const boards = (c, l, d, s, w = 8, vert) => new T().all((x, y) => { if (vert) [x, y] = [y, x]; const j = floor(y / w), v = y % w, e = md(x + j * 23) % 32, h = hash(j, floor(md(x + j * 23) / 32), s); if (v < 1 || e < 1) return [d, 1]; const g = sin((x + h * 50) * .22 + sin(v * 1.4 + h * 7) * 1.6) > .86; return [h > .6 ? l : h < .25 ? d : c, g ? 3 : v < 2 ? 5 : 4]; });
const roof = (c, l, d, s, wd = 8, hh = 8) => new T().all((x, y) => { const j = floor(y / hh), ox = (j % 2) * wd / 2, u = md(x + ox) % wd, v = y % hh, h = hash(floor(md(x + ox) / wd), j, s), r = abs(u - (wd - 1) / 2) / (wd / 2); const cut = hh - 1 - floor(r * r * 2.6); if (v > cut) return [d, 1]; if (u < 1) return [d, 2]; return [h > .7 ? l : h < .28 ? d : c, v >= cut - 1 ? 5 : v < 2 ? 2 : 4]; });
const wallp = (c, beam, o = {}) => new T().all((x, y) => { const b = (y < 5 || y > 59 || x % 32 < 4 || (o.x && abs((x % 32) - 4 - (y < 32 ? y : 64 - y) * .85) < 2.2)); if (b) { const g = hash(x >> 2, y >> 1, 4) > .75; return [beam, y === 0 || y === 60 || x % 32 === 0 ? 5 : y === 4 || y === 63 || x % 32 === 3 ? 2 : g ? 3 : 4]; } const v = fbm(x, y, 40); return [c, v > .66 ? 5 : v < .34 ? 3 : 4]; });
export const GROUND = {
  herbe: lawn('#6db257', '#8bcb63', '#559c50', 1, ['#fff4d0', '#f8d060', '#f0a0c0']),
  foret: lawn('#4c8c52', '#66a658', '#3a7650', 11, ['#c8e080']),
  terre: soil('#c79b68', '#d9b27c', '#b08558', 21, '#c4a888'),
  sable: soil('#ecd094', '#f6e0ac', '#dcba7e', 31, '#f8ecd0', 9),
  pierre: cobble(['#9a96a6', '#a8a4b0', '#8c889c'], '#6c6880', 22, 41),
  neige: new T().all((x, y) => { const v = fbm(x, y, 51); return ['#e8f2fc', v > .64 ? 5 : v < .36 ? 3 : 4]; }).n(16, 52, function () { }),
  boue: soil('#6f6248', '#83744f', '#584e42', 61, '#8a8a5a', 20),
  cendre: soil('#63555f', '#76666c', '#4f434f', 71, '#8a7a7c', 24),
  lave: (() => { const f = vor(14, 81); return new T().all((x, y) => { const v = f(x, y); return v.e < 2 ? ['#fff0a0', 5, 1] : v.e < 4 ? ['#ffb83a', 5, 1] : v.e < 7 ? ['#ff7a2a', 4, 1] : ['#c8402a', vn(x, y, 4, 8) > .5 ? 4 : 3, 1]; }); })(),
  paves: cobble(['#b8a894', '#c8b8a0', '#a89a8c', '#b4a89c'], '#7a6c70', 34, 91, 1.2),
  plancher: boards('#b8824e', '#c89460', '#94643e', 101),
  reve: (() => { const t = new T().all((x, y) => { const v = fbm(x, y, 111); return [v > .6 ? '#9a84e4' : v < .4 ? '#6a58b8' : '#806cd0', 4]; }); t.n(40, 112, (x, y, r) => { t.p(x, y, r > .7 ? '#ffe8ff' : '#b8a4ff', 5); if (r > .85) t.p(x + 1, y, '#ffe8ff', 5).p(x - 1, y, '#b8a4ff', 5).p(x, y + 1, '#b8a4ff', 5).p(x, y - 1, '#b8a4ff', 5); }); return t; })(),
  grotte: soil('#6e6884', '#7e7892', '#585272', 121, '#908aa4', 30),
  ruine: tiles('#b4aca8', '#6c6478', 16, 131, { crack: 1, moss: 1, l: '#c4bcb0', d: '#a098a4' }),
  labour: new T().all((x, y) => { const v = (y + 8 + sin(x / 64 * Math.PI * 4) * 1.1) % 8, g = hash(x, y, 91), m = vn(x, y, 4, 92); return ['#8a5c40', (v < 1.4 ? 5 : v < 3.4 ? 4 : v < 5.2 ? 3 : v < 7 ? 2 : 3) + (g > .9 ? 1 : g < .1 || m < .22 ? -1 : 0)]; }),
  glace: new T().all((x, y) => { const v = fbm(x, y, 141), d = (x + y * 2) % 32; return ['#a4d8f0', abs(sin(x * .11 + sin(y * .13) * 2) + sin(y * .17 + 1)) < .05 ? 6 : d < 2 && v > .5 ? 6 : v > .62 ? 5 : v < .4 ? 3 : 4]; }),
  galets: cobble(['#7a9098', '#6a8490', '#8a9ca0'], '#4a6478', 40, 151, 1.2),
  savane: lawn('#d0b25e', '#e2c872', '#b8964e', 161, ['#e87a4a']),
  tapis: new T().all((x, y) => { const e = min(x, y, 63 - x, 63 - y), k = (abs(x - 31.5) + abs(y - 31.5)) % 16; return e < 3 ? ['#e8c068', 4] : e < 5 ? ['#7a2a3c', 4] : [k < 2 ? '#e8c068' : k < 8 ? '#a83a48' : '#92303f', (x + y) % 2 ? 4 : 3]; }),
  laiton: tiles('#b08a54', '#5a4448', 32, 171, { l: '#c09a60', d: '#a07c50' }),
  f_terre: cliff('#a87850', '#7a5444', '#bc8c5c', 201, { n: 22 }),
  f_roche: cliff('#8e8a9c', '#605c78', '#a09cac', 211),
  f_gres: strata(['#d89a62', '#c88454', '#e4b078', '#b8704c'], 221),
  f_basalte: cliff('#54464f', '#332a38', '#665660', 231, { n: 16, sx: 2.4 }),
  f_glace: cliff('#a8cce8', '#6a90c0', '#c8e4f6', 241, { n: 16, sx: 2 }),
  f_reve: cliff('#6a5ab8', '#463a8a', '#8270d0', 251),
  f_brique: tiles('#a49cac', '#5c5470', 16, 261, { brick: 1, w: 2, l: '#b4acb8', d: '#928aa0', moss: 1 }),
  f_mur: wallp('#f0dcb4', '#8a5a3c'),
  f_grotte: cliff('#5c5676', '#3a3454', '#6c6686', 271),
};
export const BUILD = {
  colombage: wallp('#f2e4c4', '#7a4c36', { x: 1 }), planches: boards('#a8744a', '#b8845a', '#80543a', 301, 8, 1), pierre: tiles('#aca6b0', '#6c667c', 8, 311, { brick: 1, w: 2, l: '#bab4bc', d: '#9a94a4' }), adobe: new T().all((x, y) => { const v = fbm(x, y, 321); return ['#e2b684', v > .62 ? 5 : v < .38 ? 3 : 4]; }), chaux: new T().all((x, y) => { const v = fbm(x, y, 331); return ['#f2ece4', v > .6 ? 5 : v < .36 ? 3 : 4]; }), lambris: new T().all((x, y) => { const u = x % 16, v = y % 32; return u < 2 ? ['#7a4c36', u ? 3 : 5] : v < 3 || v > 28 ? ['#8a5a3e', v === 2 || v === 31 ? 2 : 4] : u === 3 || v === 4 ? ['#9c6844', 2] : u === 15 || v === 28 ? ['#b07c50', 5] : ['#a8744c', sin(u * 1.9 + sin(v * .5 + (x >> 4) * 2)) > .8 ? 3 : 4]; }), basalte: tiles('#6a5a64', '#3a2e3c', 8, 341, { brick: 1, w: 2, l: '#7a6a70', d: '#5a4c58' }),
  t_rouge: roof('#c8543e', '#dc6c4c', '#9a3c3c', 351), t_bleu: roof('#4a78b0', '#5c8cc4', '#365a92', 361), t_vert: roof('#5a8a5c', '#6c9e66', '#446e54', 371), t_chaume: new T().all((x, y) => { const v = y % 16, h = hash(x, floor(y / 3), 9); return ['#d8b060', v > 14 ? 1 : v > 12 ? 5 : h > .7 ? 5 : h < .3 ? 3 : 4]; }), t_neige: roof('#e4eef8', '#f4faff', '#a8bcd8', 381), t_ardoise: roof('#5c5a78', '#6c6a88', '#444260', 391, 8, 6), t_gite: roof('#c8405e', '#dc5a70', '#962c50', 411), t_boutique: roof('#2f9a94', '#46b2a6', '#207478', 421), store: new T().all((x, y) => { const v = floor(x / 8) % 2; return [v ? '#f6ead0' : '#3fa89e', y % 64 > 58 ? 1 : x % 8 === 0 ? 2 : y % 3 === 0 ? 3 : 4]; }), t_violet: roof('#7a5aa0', '#8c6cb4', '#5c427e', 395), t_plat: boards('#c08a58', '#cc9a68', '#94643e', 399),
};
/** porte et fenêtres 32x48 / 32x32 (éclairée ou non) */
export function details() {
  const im = new Img(32 * 6, 48), W = '#7a4c36', put = (X, x, y, c, t, e) => { const r = ramp(c)[t]; im.set(X + x, y, ...r, e ? 250 : 255); };
  for (let k = 0; k < 2; k++) for (let y = 0; y < 48; y++) for (let x = 0; x < 32; x++) { const c = k ? '#4a7a8a' : '#a8623c', u = abs(x - 15.5), top = y < 14 ? u * u / 18 + 2 > 14 - y + 2 - 0 && hypot(u, 16 - y) > 15.5 : false; if (top) continue; const f = hypot(u, max(0, 16 - y)) > 12.5; if (f) put(k * 32, x, y, W, x < 2 || y < 3 ? 5 : x > 29 ? 2 : 4); else if (y > 14 && y < 24 && u < 5 && hypot(u, 19 - y) < 5) put(k * 32, x, y, '#ffd98a', 5, 1); else put(k * 32, x, y, c, (x + 1) % 6 === 0 ? 2 : (y === 30 || y === 31 || y === 11) ? 1 : x % 6 === 0 ? 5 : 4); if (x === 23 && (y === 32 || y === 33)) put(k * 32, x, y, '#ffe08a', 5); }
  for (let k = 0; k < 4; k++) for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) { const X = 64 + k * 32, r = k > 1; if (r && hypot(x - 15.5, y - 15.5) > 14) continue; const fr = r ? hypot(x - 15.5, y - 15.5) > 10.5 : x < 5 || x > 26 || y < 5 || y > 26, bar = abs(x - 15.5) < 1.2 || abs(y - 15.5) < 1.2, lit = k % 2; if (fr) put(X, x, y, r ? '#8a867c' : W, y < 3 || x < 2 ? 5 : y > 28 || x > 29 ? 2 : 4); else if (bar) put(X, x, y, W, 3); else put(X, x, y, lit ? '#ffd070' : '#6a94b8', lit ? (y > 18 ? 4 : 5) : (x + y) % 22 < 4 ? 6 : y < 9 ? 2 : 3, lit); }
  return im;
}
export const strip = o => { const k = Object.keys(o), im = new Img(N, N * k.length); k.forEach((n, i) => im.blit(o[n].i, 0, i * N)); return im; };
