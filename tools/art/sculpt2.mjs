// Sculpture v2 : mêmes volumes que sculpt.mjs, plus relief orienté, articulations et peinture au pixel. Voir CREATURES.md.
import fs from 'node:fs'; import { Sculpt, local } from './sculpt.mjs'; import { ramp } from './color.mjs'; import { Img } from './png.mjs';
const { sin, cos, sqrt, abs, max, min, hypot, floor, round, PI } = Math, NF = 48, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = v => { const l = hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const W = (await WebAssembly.instantiate(fs.readFileSync(new URL('./moteur/sdf.wasm', import.meta.url)))).instance.exports;
const PR = W.p_prims(), PO = W.p_poly(), PA = W.p_param(), OUT = Array.from({ length: 16 }, (_, i) => W.p_out(i));
const TY = { poil: 1, plume: 2, ecaille: 3, laine: 4, pli: 5, ecorce: 6 };
/** relief : [type, amplitude, longueur, largeur, flux local, graine] */
export const poil = (amp = .022, lon = .1, lar = .055, flux, g = 1) => ({ ty: 'poil', amp, lon, lar, flux, g });
export const plume = (amp = .016, lon = .09, lar = .075, flux, g = 2) => ({ ty: 'plume', amp, lon, lar, flux, g });
export const ecaille = (amp = .02, lon = .1, lar = .11, flux, g = 3) => ({ ty: 'ecaille', amp, lon, lar, flux, g });
export const laine = (amp = .035, d = .1, flux, g = 4) => ({ ty: 'laine', amp, lon: d, lar: d, flux, g });
export const pli = (amp = .01, lon = .06, flux) => ({ ty: 'pli', amp, lon, lar: .1, flux, g: 5 });
export const ecorce = (amp = .02, lon = .2, lar = .06, flux, g = 6) => ({ ty: 'ecorce', amp, lon, lar, flux, g });
export class Sculpt2 extends Sculpt {
  constructor() { super(); this.rel = null; this.bouches = []; }
  /** relief par défaut du bloc f */
  peau(r, f) { const o = this.rel; this.rel = r; f(this); this.rel = o; return this; }
  add(o, opt) {
    super.add(o, opt); const q = this.p[this.p.length - 1], r = opt.rel === undefined ? this.rel : opt.rel; q.fin = opt.fin; if (!r || o.t === 4) return this;
    const s = this.S; let A, c = q.c, R; if (q.t === 1) { A = norm(q.b); if (!isFinite(A[0]) || hypot(...q.b) < 1e-5) A = norm(this.dir([0, 0, -1])); c = q.a; R = (q.x + q.y) / 2; if (opt.flux) { const f = norm(this.dir(opt.flux)); if (dot(f, A) < 0) A = A.map(v => -v); } } else { A = norm(this.dir(opt.flux ?? r.flux ?? [0, 0, -1])); const m = q.m, ex = V => { const l = [0, 1, 2].map(i => m[i] * V[0] + m[3 + i] * V[1] + m[6 + i] * V[2]); return hypot(l[0] * q.x, l[1] * (q.t === 0 ? q.y : q.y), l[2] * (q.t === 0 ? q.z : q.x)); }; const a = ex(norm(cross(A, [.31, 1, .2]))), b = ex(norm(cross(A, [1, .2, .31]))); R = (a + b) / 2; }
    let ref = norm(this.dir(abs(dot(A, norm(this.dir([0, 1, 0])))) > .9 ? [0, 0, 1] : [0, 1, 0])); const T = norm(ref.map((v, i) => v - A[i] * dot(ref, A))), Sx = cross(A, T);
    const u = r.u ?? 1; q.R = { ty: TY[r.ty], amp: r.amp * s * u, lon: r.lon * s, n: max(4, round(2 * PI * R / (r.lar * s))), c, A, S: Sx, T, rad: q.t === 1 ? R : max(R, 1e-3), u0: (opt.u0 ?? 0) * s, g: r.g ?? 1 }; q.br += q.R.amp; return this;
  }
  tube(pts, r, col, o = {}) { // comme l'original, avec un relief continu le long de la courbe
    const n = o.n ?? (pts.length - 1) * 4, R = typeof r === 'function' ? r : t => r[0] + (r[1] - r[0]) * t, g = i => pts[max(0, min(pts.length - 1, i))]; let u0 = 0;
    const f = t => { const u = t * (pts.length - 1), i = min(floor(u), pts.length - 2), w = u - i, a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); return [0, 1, 2].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * w + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * w * w + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * w * w * w)); };
    let a = f(0); for (let i = 0; i < n; i++) { const b = f((i + 1) / n); this.cap(a, b, R(i / n), R((i + 1) / n), col, { ...o, t0: i / n, t1: (i + 1) / n, u0 }); u0 += hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); a = b; } return this;
  }
  /** œil : c centre, n regard, r [demi-largeur, demi-hauteur] ; st doux | felin | rond | bille | lueur ; o.col iris, lid paupière 0..1, tilt inclinaison, cil */
  oeil(c, n, r, o = {}) { const s = this.S, q = typeof r === 'number' ? [r, r] : r; this.bouches.push({ c: this.pt(c), n: norm(this.dir(n)), rx: q[0] * s, ry: q[1] * s, up: norm(this.dir(o.up ?? [0, 1, 0])), st: o.st ?? 'doux', col: o.col ?? '#6a4a2a', w: o.w ?? '#f6f0e6', lid: o.lid ?? 0, tilt: o.tilt ?? 0, trait: o.trait ?? '#2a1a28', side: c[0] >= 0 ? 1 : -1, gz: o.gz ?? [0, 0], pup: o.pup ?? .5, prof: o.prof ?? 1.5 }); return this; }
}
const LUM = norm([-.55, .78, .5]);
export function render2(S, { w, h, yaw = 0, pitch = 18, scale, cx = w / 2, base = h - 4, outline = true, light }) {
  const d2 = PI / 180, sy = sin(yaw * d2), cy = cos(yaw * d2), sp = sin(pitch * d2), cp = cos(pitch * d2), R = [cy, 0, -sy], F = [sy * cp, sp, cy * cp], U = [-sy * sp, cp, -cy * sp], l0 = light ? norm(light) : LUM, L = [0, 1, 2].map(i => R[i] * l0[0] + U[i] * l0[1] + F[i] * l0[2]), P = S.p;
  if (P.length > 1400) throw Error('trop de volumes ' + P.length); const M = new Float32Array(W.memory.buffer), a = PR >> 2; let po = 0, pa = PO >> 2;
  P.forEach((q, i) => { const o = a + i * NF; M.fill(0, o, o + NF); M[o] = q.t; M.set(q.c, o + 1); M.set(q.m, o + 4); M[o + 13] = q.x; M[o + 14] = q.y; M[o + 15] = q.z; M[o + 16] = q.rr ?? 0; M[o + 17] = q.br; M[o + 18] = q.k; if (q.t === 1) { M.set(q.a, o + 19); M.set(q.b, o + 22); M[o + 25] = q.l2; } if (q.t === 4) { M[o + 42] = po; M[o + 43] = q.q.length; M.set(q.q, pa + po); po += q.q.length; } const r = q.R; if (r) { M[o + 26] = r.ty; M[o + 27] = r.amp; M[o + 28] = r.lon; M[o + 39] = r.n; M.set(r.A, o + 30); M.set(r.S, o + 33); M.set(r.T, o + 36); M[o + 40] = r.u0; M[o + 44] = r.rad; M[o + 45] = r.g; if (q.t === 1) M.set(r.c, o + 1), M[o + 17] = q.br + hypot(...q.b) / 2; } });
  M.set([...R, ...U, ...F, ...L, cx, base, scale], PA >> 2); W.setn(P.length); W.render(w, h);
  const N = w * h, g = i => new Float32Array(W.memory.buffer, OUT[i], N), pr = new Int32Array(W.memory.buffer, OUT[0], N), [nx, ny, nzz, X, Y, Z, dep, ao, sh, hh, id, sx, sy2, sz, cov] = Array.from({ length: 15 }, (_, i) => g(i + 1));
  const tone = new Int8Array(N), col = new Array(N), em = new Uint8Array(N), fix = new Uint8Array(N), part = new Int32Array(N);
  for (let i = 0; i < N; i++) { const p = pr[i]; if (p < 0) continue; const q = P[p], s = [sx[i], sy2[i], sz[i]], r = [nx[i], ny[i], nzz[i]], ls = dot(s, L), lr = dot(r, L), R_ = q.R;
    let v = (R_ ? ls * .62 + lr * .38 : ls) * .5 + .5; v -= max(0, ao[i] - .12) * .42; if (!sh[i]) v = min(v, v * .62 + .1); if (R_ && R_.ty !== 5) v += (hh[i] - .55) * .34 + (id[i] - .5) * .2; const nf = dot(s, F); if (nf < .34 && s[1] > -.2 && ls < .1) v += .13; if (s[1] < -.55) v -= .05;
    let tn = v < .2 ? 1 : v < .4 ? 2 : v < .6 ? 3 : v < .84 ? 4 : 5, c = q.col, e = q.em; if (q.gl) { const hz = 2 * ls, rr = s.map((n, j) => hz * n - L[j]); if (sh[i] && dot(rr, F) > 1 - q.gl) tn = 6; } if (q.flat) tn = max(tn, 4);
    if (q.pat) { const z = q.pat(Object.assign(local(q, X[i], Y[i], Z[i]), { h: hh[i], id: id[i] }), s); if (z) { if (typeof z === 'string') c = z; else { c = z.c ?? c; if (z.em) e = 1; if (z.d) tn = max(1, min(6, tn + z.d)); if (z.min) tn = max(z.min, tn); } } } if (e) tn = max(4, tn); tone[i] = tn; col[i] = c; em[i] = e; part[i] = q.part; }
  const nb = [1, -1, w, -w], im = new Img(w, h);
  // grappes : un pixel isolé de ses voisins rejoint le ton majoritaire
  for (let pas = 0; pas < 2; pas++) { const t2 = tone.slice(); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (pr[i] < 0 || em[i]) continue; let eq = 0, m = {}, n = 0; for (const d of nb) { const j = i + d; if (pr[j] < 0 || col[j] !== col[i]) continue; n++; if (t2[j] === t2[i]) eq++; m[t2[j]] = (m[t2[j]] ?? 0) + 1; } if (!eq && n > 2) { let b = 0; for (const k in m) if (m[k] > b) { b = m[k]; tone[i] = +k; } } } }
  const thr = 3.4 / scale, put = (i, c, n, e) => { const r = ramp(c)[n], o = i * 4; im.d[o] = r[0]; im.d[o + 1] = r[1]; im.d[o + 2] = r[2]; im.d[o + 3] = e ? 250 : 255; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, vs = []; if (x < w - 1) vs.push(i + 1); if (x) vs.push(i - 1); if (y < h - 1) vs.push(i + w); if (y) vs.push(i - w);
    if (pr[i] < 0) { if (!outline) continue; let b = -1; for (const j of vs) if (pr[j] >= 0 && (b < 0 || dep[j] > dep[b])) b = j; if (b >= 0) { const lum = sx[b] * L[0] + sy2[b] * L[1] + sz[b] * L[2]; put(i, col[b], em[b] ? 2 : lum > .55 && b === i + w ? 1 : 0, 0); } continue; }
    let n = tone[i], gr = 0; if (P[pr[i]].ln && !em[i]) for (const j of vs) { if (pr[j] < 0) continue; const dd = dep[j] - dep[i]; if (dd > thr * 1.5) gr = 2; else if (dd > thr * .5 && part[j] !== part[i]) gr = max(gr, 1); } if (gr) n = gr === 2 ? (n > 3 ? 1 : 0) : max(1, n - 2); put(i, col[i], n, em[i]); }
  // yeux : ellipse projetée dans le plan de l'œil, donc raccourcie comme la tête
  for (const e of S.bouches) peindre(e); return im;
  function peindre(e) {
    if (dot(e.n, F) < .1) return; const u3 = norm(cross(e.up, e.n)), v3 = cross(e.n, u3), a = dot(u3, R) * e.rx * scale, b = -dot(u3, U) * e.rx * scale, c = dot(v3, R) * e.ry * scale, d = -dot(v3, U) * e.ry * scale, det = a * d - b * c; if (abs(det) < .3) return;
    const px = cx + dot(e.c, R) * scale, py = base - dot(e.c, U) * scale, dz = dot(e.c, F), bx = Math.ceil(hypot(a, c) * 1.5) + 1, by = Math.ceil(hypot(b, d) * 1.5) + 1, I = ramp(e.col), K = ramp(e.trait), Bl = ramp(e.w), ppu = sqrt(abs(det)), t1 = 1.05 / ppu, ex = S.ey, ouv = 1 - 2 * max(e.lid, ex === 4 ? .5 : 0);
    const mir = (dot(u3, R) >= 0 ? 1 : -1) * e.side; // +1 : le bord extérieur est du côté u>0
    const pts = []; for (let y = -by; y <= by; y++) for (let x = -bx; x <= bx; x++) { const xx = floor(px) + x, yy = floor(py) + y; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue; const i = yy * w + xx, qx = xx + .5 - px, qy = yy + .5 - py; if (pr[i] < 0 || dep[i] > dz + max(e.rx, .05) * e.prof) continue; const u = (qx * d - qy * c) / det, v = (-qx * b + qy * a) / det; pts.push([i, u, v]); }
    const P3 = (i, r, g) => { const o = i * 4; im.d[o] = r[0]; im.d[o + 1] = r[1]; im.d[o + 2] = r[2]; im.d[o + 3] = g ? 250 : 255; }, so = u => u * e.side; // so>0 : vers l'extérieur
    if (ex >= 1 && ex < 4 && e.st !== 'lueur') { for (const [i, u, v] of pts) { if (abs(u) > 1.08) continue; const k = ex === 1 ? -.25 - .3 * (1 - u * u) : ex === 3 ? -.25 + .6 * (1 - u * u) : 0; if (ex === 2 ? abs(abs(v) - (so(u) + 1) * .32) < t1 * .62 && so(u) > -.95 : abs(v - k) < t1 * .7) P3(i, K[0]); } return; }
    if (e.st === 'humain') { // cils épais en haut, iris haut et large, blanc sur les côtés, bord inférieur ouvert
      const gros = ppu > 2.4, Pe = [255, 255, 255]; for (const [i, u, v] of pts) { const lim = Math.sqrt(max(0, 1 - u * u)), haut = min(lim * .92 + .1, ouv + e.tilt * so(u)); if (abs(u) > 1.02 || v > haut + t1 * .5 || v < -lim * .95) continue;
        if (v > haut - (gros ? .3 : .42)) { P3(i, K[0]); continue; } const gx = (u - e.gz[0]) / .62, gy = (v + .06) / .98; if (gx * gx + gy * gy < 1) P3(i, !gros ? v > -.25 ? [38, 26, 46] : I[3] : gx * gx + (gy - .12) ** 2 * .8 < .2 ? [30, 20, 38] : v < -.35 ? I[5] : v < .1 ? I[4] : I[2]); else P3(i, v > haut - .55 ? Bl[4] : Bl[6] ?? Pe); }
      if (gros) { const lx = floor(px - abs(a) * .28), ly = floor(py - abs(d) * .3); for (const [x, y] of [[0, 0], [1, 0], [0, 1]]) { const i = (ly + y) * w + lx + x; if (pts.some(p => p[0] === i)) P3(i, Pe); } } return; }
    const top = u => { const r = sqrt(max(0, 1 - u * u)); return min(r, ouv + e.tilt * so(u)); };
    for (const [i, u, v] of pts) { const r = u * u + v * v, tp = top(u); if (r > (1 + t1 * .55) ** 2 || v > tp + t1 * .9) continue; const bord = r > (1 - t1 * .75) ** 2;
      if (e.st === 'lueur') { if (r <= 1 && v <= tp) P3(i, r < .32 ? I[6] : bord ? I[4] : I[5], 1); continue; }
      if (v > tp - t1 * (ppu > 3.4 ? 1.0 : .55)) { P3(i, K[0]); continue; } // paupière supérieure
      if (e.st === 'bille') { P3(i, bord ? K[0] : v < -.35 ? K[3] : [30, 20, 34]); continue; }
      if (bord) { P3(i, v < -.2 ? K[2] : K[0]); continue; }
      if (e.st === 'doux') { const q = u * u / .34 + (v - .04) ** 2 / .42; P3(i, q < 1 * e.pup * 2 ? [26, 16, 34] : v < -.38 ? I[5] : v < .12 ? I[4] : I[2]); continue; }
      const gx = u - e.gz[0], gy = v - e.gz[1], ir = gx * gx / .5 + gy * gy / .62; if (ir > 1 && e.st !== 'felin') { P3(i, v > tp - .45 ? Bl[3] : Bl[4]); continue; }
      if (e.st === 'felin' ? abs(gx) < max(.13, t1 * .5) + .1 * (1 - abs(gy)) && abs(gy) < .82 : ir < e.pup * .72) { P3(i, [22, 14, 30]); continue; } P3(i, v > .35 ? I[2] : v < -.25 ? I[5] : I[4]); }
    if (e.st === 'lueur') return; const lx = floor(px - abs(a) * .3 - .2), lyy = floor(py - abs(d) * (.42 - max(0, 1 - ouv) * .5)), H = ppu > 5 ? 2 : 1; for (let y = 0; y < H; y++) for (let x = 0; x < H; x++) { const i = (lyy + y) * w + lx + x; if (pts.some(p => p[0] === i)) P3(i, [255, 255, 255]); } if (ppu > 4.2) { const i = floor(py + abs(d) * .42) * w + floor(px + abs(a) * .3); if (pts.some(p => p[0] === i)) P3(i, I[6]); }
  }
}
