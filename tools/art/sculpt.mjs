// Sculpteur : volumes implicites (SDF) -> sprite pixel art.
// Repère : x droite, y haut, z vers l'avant du sujet. Le sujet repose sur y=0.
import { ramp } from './color.mjs';
import { Img } from './png.mjs';
const { sin, cos, sqrt, abs, max, min, hypot, floor, round, PI } = Math;
const ELL = 0, CAP = 1, BOX = 2, TOR = 3, FIN = 4, CYL = 5, GEM = 6;
export const hash = (x, y, z = 0) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(z | 0, 1274126177) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const mul = (A, B) => { const o = new Array(9); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o[i * 3 + j] = A[i * 3] * B[j] + A[i * 3 + 1] * B[3 + j] + A[i * 3 + 2] * B[6 + j]; return o; };
const I3 = [1, 0, 0, 0, 1, 0, 0, 0, 1];
/** rotation en degrés, ordre Y puis X puis Z */
export const rotM = ([x = 0, y = 0, z = 0]) => {
  const d = PI / 180, a = cos(x * d), b = sin(x * d), c = cos(y * d), e = sin(y * d), f = cos(z * d), g = sin(z * d);
  return mul(mul([c, 0, e, 0, 1, 0, -e, 0, c], [1, 0, 0, 0, a, -b, 0, b, a]), [f, -g, 0, g, f, 0, 0, 0, 1]);
};
const norm = v => { const l = hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

export class Sculpt {
  constructor() { this.p = []; this.eyes = []; this.M = I3; this.T = [0, 0, 0]; this.S = 1; this.st = []; this.part = 0; this.K = .03; this.ey = 0; this.jaw = 0; }
  pt(p) { const M = this.M, s = this.S; const [x, y, z] = p; return [this.T[0] + s * (M[0] * x + M[1] * y + M[2] * z), this.T[1] + s * (M[3] * x + M[4] * y + M[5] * z), this.T[2] + s * (M[6] * x + M[7] * y + M[8] * z)]; }
  dir(p) { const M = this.M, [x, y, z] = p; return [M[0] * x + M[1] * y + M[2] * z, M[3] * x + M[4] * y + M[5] * z, M[6] * x + M[7] * y + M[8] * z]; }
  /** groupe transformé : origine, rotation (deg), échelle ; f reçoit le sculpteur en coordonnées locales */
  at(at, rot, f, s = 1) {
    this.st.push([this.M, this.T, this.S, this.part]);
    this.T = this.pt(at); if (rot) this.M = mul(this.M, rotM(rot)); this.S *= s; this.part = ++Sculpt.parts;
    f(this); [this.M, this.T, this.S, this.part] = this.st.pop(); return this;
  }
  add(o, opt) {
    const s = this.S; const q = { ...o, part: this.part, k: (opt.k ?? this.K) * s, pat: opt.pat, em: opt.em === 2 ? 2 : opt.em ? 1 : 0, gl: opt.gl ?? 0, fur: opt.fur ?? 0, ba: (opt.bump?.[0] ?? 0) * s, bf: (opt.bump?.[1] ?? 1) / s, flat: opt.flat ?? 0, ln: opt.ln ?? 1 };
    q.br += q.ba + q.k; this.p.push(q); return this;
  }
  R(rot) { return rot ? mul(this.M, rotM(rot)) : this.M; }
  ell(c, r, col, o = {}) { const s = this.S; if (typeof r === 'number') r = [r, r, r]; return this.add({ t: ELL, c: this.pt(c), m: this.R(o.rot), x: r[0] * s, y: r[1] * s, z: r[2] * s, br: max(...r) * s, col }, o); }
  cap(a, b, ra, rb, col, o = {}) { const s = this.S, A = this.pt(a), B = this.pt(b); const c = A.map((v, i) => (v + B[i]) / 2), l = hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]); return this.add({ t: CAP, c, m: I3, a: A, b: [B[0] - A[0], B[1] - A[1], B[2] - A[2]], l2: l * l || 1e-9, x: ra * s, y: rb * s, z: 0, br: l / 2 + max(ra, rb) * s, col, t0: o.t0 ?? 0, t1: o.t1 ?? 1 }, o); }
  box(c, h, col, o = {}) { const s = this.S, r = (o.r ?? .02) * s; return this.add({ t: BOX, c: this.pt(c), m: this.R(o.rot), x: h[0] * s - r, y: h[1] * s - r, z: h[2] * s - r, rr: r, br: hypot(...h) * s, col }, o); }
  tor(c, R, r, col, o = {}) { const s = this.S; return this.add({ t: TOR, c: this.pt(c), m: this.R(o.rot), x: R * s, y: r * s, z: o.sq ?? 1, br: (R + r) * s, col }, o); }
  cyl(c, r, h, col, o = {}) { const s = this.S, q = (o.r ?? .02) * s; return this.add({ t: CYL, c: this.pt(c), m: this.R(o.rot), x: r * s - q, y: h * s - q, z: o.top ?? 1, rr: q, br: hypot(r * max(1, o.top ?? 1), h) * s, col }, o); }
  /** membrane polygonale plane (ailes, oreilles, feuilles) ; points 3D dans l'ordre */
  fin(pts, th, col, o = {}) {
    const s = this.S, P = pts.map(p => this.pt(p)), n = P.length, c = [0, 1, 2].map(i => P.reduce((a, p) => a + p[i], 0) / n);
    let N = [0, 0, 0]; for (let i = 0; i < n; i++) { const a = P[i].map((v, j) => v - c[j]), b = P[(i + 1) % n].map((v, j) => v - c[j]), x = cross(a, b); N = N.map((v, j) => v + x[j]); }
    N = norm(N); const d0 = P[0].map((v, j) => v - c[j]), dn = dot(d0, N), X = norm(d0.map((v, j) => v - N[j] * dn)), Y = cross(N, X);
    const q = P.map(p => { const d = p.map((v, j) => v - c[j]); return [dot(d, X), dot(d, Y)]; });
    return this.add({ t: FIN, c, m: [X[0], Y[0], N[0], X[1], Y[1], N[1], X[2], Y[2], N[2]], q: Float64Array.from(q.flat()), x: th * s, y: (o.r ?? .02) * s, z: 0, br: max(...q.map(v => hypot(...v))) + .02, col }, { ...o, k: o.k ?? .01 });
  }
  /** pierre taillée : volume convexe borné par des plans [nx, ny, nz, d] (n·p ≤ d) autour de `c` ; ses facettes sont vraiment planes. `h` = hauteur utile, `br` = rayon englobant */
  gem(c, pl, h, br, col, o = {}) { const s = this.S; return this.add({ t: GEM, c: this.pt(c), m: this.R(o.rot), pl: pl.map(([a, b, d, e]) => { const l = hypot(a, b, d); return [a / l, b / l, d / l, e / l * s]; }), x: 1, y: h * s, z: 1, br: br * s, col }, o); }
  /** tube le long d'une courbe Catmull-Rom ; r = [début, fin] ou fonction(t) */
  tube(pts, r, col, o = {}) {
    const n = o.n ?? (pts.length - 1) * 4, R = typeof r === 'function' ? r : t => r[0] + (r[1] - r[0]) * t, g = i => pts[max(0, min(pts.length - 1, i))];
    const f = t => { const u = t * (pts.length - 1), i = min(floor(u), pts.length - 2), w = u - i, a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); return [0, 1, 2].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * w + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * w * w + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * w * w * w)); };
    let a = f(0); for (let i = 0; i < n; i++) { const b = f((i + 1) / n); this.cap(a, b, R(i / n), R((i + 1) / n), col, { ...o, t0: i / n, t1: (i + 1) / n }); a = b; } return this;
  }
  sym(f) { f(1); f(-1); return this; }
  /** œil peint au pixel : c position, n direction du regard, r rayon (ou [rx,ry]) */
  eye(c, n, r, o = {}) { const s = this.S, q = typeof r === 'number' ? [r, r * 1.15] : r; this.eyes.push({ c: this.pt(c), n: norm(this.dir(n)), rx: q[0] * s, ry: q[1] * s, u: norm(this.dir([1, 0, 0])), st: o.st ?? 'cute', col: o.col ?? '#3a2a55', w: o.w ?? '#ffffff', lid: o.lid ?? 0, tilt: o.tilt ?? 0, lc: o.lc ?? '#2a1c38', side: o.side ?? (c[0] >= 0 ? 1 : -1), gz: o.gz ?? [0, 0] }); return this; }
  mouth(c, n, w, o = {}) { const s = this.S; this.eyes.push({ c: this.pt(c), n: norm(this.dir(n)), rx: w * s, ry: w * s, u: norm(this.dir([1, 0, 0])), st: 'mouth', kind: o.st ?? 'smile', col: o.col ?? '#4a1f3a', side: 1 }); return this; }
}
Sculpt.parts = 0;

const nz = (x, y, z) => sin(x * 1.3 + 1.7 * sin(y * 1.1 + z * .6)) * sin(y * 1.5 + 1.3 * sin(z * 1.2 + x * .5)) * .6 + sin(z * 1.7 + 1.1 * sin(x * 1.4 - y * .8)) * .4;

export function sd(q, X, Y, Z) {
  if (q.t === CAP) {
    const a = q.a, b = q.b, px = X - a[0], py = Y - a[1], pz = Z - a[2]; let h = (px * b[0] + py * b[1] + pz * b[2]) / q.l2; h = h < 0 ? 0 : h > 1 ? 1 : h;
    const dx = px - b[0] * h, dy = py - b[1] * h, dz = pz - b[2] * h, d = sqrt(dx * dx + dy * dy + dz * dz) - (q.x + (q.y - q.x) * h);
    return q.ba ? d - q.ba * nz(X * q.bf, Y * q.bf, Z * q.bf) : d;
  }
  const m = q.m, c = q.c, px = X - c[0], py = Y - c[1], pz = Z - c[2];
  const x = m[0] * px + m[3] * py + m[6] * pz, y = m[1] * px + m[4] * py + m[7] * pz, z = m[2] * px + m[5] * py + m[8] * pz; let d;
  switch (q.t) {
    case ELL: { const a = x / q.x, b = y / q.y, e = z / q.z, k0 = sqrt(a * a + b * b + e * e), u = a / q.x, v = b / q.y, w = e / q.z, k1 = sqrt(u * u + v * v + w * w); d = k1 < 1e-9 ? -min(q.x, q.y, q.z) : k0 * (k0 - 1) / k1; break; }
    case BOX: { const a = abs(x) - q.x, b = abs(y) - q.y, e = abs(z) - q.z, A = a > 0 ? a : 0, B = b > 0 ? b : 0, E = e > 0 ? e : 0; d = sqrt(A * A + B * B + E * E) + min(max(a, b, e), 0) - q.rr; break; }
    case GEM: { d = -1e9; for (const p of q.pl) { const e = p[0] * x + p[1] * y + p[2] * z - p[3]; if (e > d) d = e; } break; }
    case TOR: { const a = sqrt(x * x + z * z) - q.x, b = y * q.z; d = sqrt(a * a + b * b) - q.y; break; }
    case CYL: { const f = (y / q.y + 1) / 2, rr = q.x * (1 + (q.z - 1) * (f < 0 ? 0 : f > 1 ? 1 : f)), a = sqrt(x * x + z * z) - rr, b = abs(y) - q.y, A = a > 0 ? a : 0, B = b > 0 ? b : 0; d = (sqrt(A * A + B * B) + min(max(a, b), 0)) * (q.z === 1 ? 1 : .85) - q.rr; break; }
    default: {
      const v = q.q, n = v.length; let dd = 1e9, s = 1;
      for (let i = 0, j = n - 2; i < n; j = i, i += 2) {
        const ex = v[j] - v[i], ey = v[j + 1] - v[i + 1], wx = x - v[i], wy = y - v[i + 1]; let t = (wx * ex + wy * ey) / (ex * ex + ey * ey || 1e-9); t = t < 0 ? 0 : t > 1 ? 1 : t;
        const bx = wx - ex * t, by = wy - ey * t, g = bx * bx + by * by; if (g < dd) dd = g;
        const c1 = y >= v[i + 1], c2 = y < v[j + 1], c3 = ex * wy > ey * wx; if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) s = -s;
      }
      const e = s * sqrt(dd) - q.y, w = abs(z) - q.x, A = e > 0 ? e : 0, B = w > 0 ? w : 0; d = sqrt(A * A + B * B) + min(max(e, w), 0);
    }
  }
  return q.ba ? d - q.ba * nz(X * q.bf, Y * q.bf, Z * q.bf) : d;
}
/** coordonnées locales fournies aux motifs : x,y,z normalisés, t le long d'un tube, e distance au bord d'une membrane ou à l'arête d'une gemme, f facette d'une gemme */
export function local(q, X, Y, Z) {
  if (q.t === CAP) { const a = q.a, b = q.b, px = X - a[0], py = Y - a[1], pz = Z - a[2], h = max(0, min(1, (px * b[0] + py * b[1] + pz * b[2]) / q.l2)), r = q.x + (q.y - q.x) * h || 1e-6; return { x: (px - b[0] * h) / r, y: (py - b[1] * h) / r, z: (pz - b[2] * h) / r, t: q.t0 + (q.t1 - q.t0) * h, X, Y, Z, e: 0 }; }
  const m = q.m, c = q.c, px = X - c[0], py = Y - c[1], pz = Z - c[2], x = m[0] * px + m[3] * py + m[6] * pz, y = m[1] * px + m[4] * py + m[7] * pz, z = m[2] * px + m[5] * py + m[8] * pz;
  if (q.t === FIN) { const v = q.q; let dd = 1e9; for (let i = 0, n = v.length, j = n - 2; i < n; j = i, i += 2) { const ex = v[j] - v[i], ey = v[j + 1] - v[i + 1], wx = x - v[i], wy = y - v[i + 1], t = max(0, min(1, (wx * ex + wy * ey) / (ex * ex + ey * ey || 1e-9))); dd = min(dd, (wx - ex * t) ** 2 + (wy - ey * t) ** 2); } return { x: x / q.br, y: y / q.br, z, t: 0, e: sqrt(dd), X, Y, Z }; }
  if (q.t === GEM) { let d = -1e9, d2 = -1e9, f = 0; q.pl.forEach((p, i) => { const e = p[0] * x + p[1] * y + p[2] * z - p[3]; if (e > d) { d2 = d; d = e; f = i; } else if (e > d2) d2 = e; }); return { x, y, z, t: y / q.y + .5, f, e: d - d2, X, Y, Z }; }
  if (q.t === TOR) return { x: x / q.x, y: y / q.y, z: z / q.x, t: Math.atan2(z, x) / (2 * PI) + .5, X, Y, Z, e: 0 };
  return { x: x / (q.x || 1), y: y / (q.y || 1), z: z / (q.t === CYL ? q.x : q.z || 1), t: 0, X, Y, Z, e: 0 };
}

/** Rend la sculpture. scale = px par unité ; le point (cx, base) reçoit l'origine du sol. */
export function render(S, { w, h, yaw = 0, pitch = 18, scale, cx = w / 2, base = h - 4, ss = 2, outline = true, light = [-.52, .74, .56], lines = true, amb = 0 }) {
  const d2 = PI / 180, sy = sin(yaw * d2), cy = cos(yaw * d2), sp = sin(pitch * d2), cp = cos(pitch * d2);
  const R = [cy, 0, -sy], F = [sy * cp, sp, cy * cp], U = [-sy * sp, cp, -cy * sp];
  const P = S.p, L0 = norm(light), L = [0, 1, 2].map(i => R[i] * L0[0] + U[i] * L0[1] + F[i] * L0[2]);
  const cs = 8, gw = Math.ceil(w / cs), gh = Math.ceil(h / cs), grid = Array.from({ length: gw * gh }, () => []); let dn = -1e9, df = 1e9;
  for (const q of P) {
    const u = dot(q.c, R), v = dot(q.c, U), d = dot(q.c, F), r = q.br + .05; dn = max(dn, d + r); df = min(df, d - r);
    const x0 = max(0, floor((cx + (u - r) * scale) / cs)), x1 = min(gw - 1, floor((cx + (u + r) * scale) / cs)), y0 = max(0, floor((base - (v + r) * scale) / cs)), y1 = min(gh - 1, floor((base - (v - r) * scale) / cs));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) grid[y * gw + x].push(q);
  }
  let best = null;
  const D = (C, X, Y, Z) => { let d = 1e9, bd = 1e9; for (let i = 0; i < C.length; i++) { const q = C[i], e = sd(q, X, Y, Z); if (e < bd) { bd = e; best = q; } const k = q.k; if (d - e > k) d = e; else if (e - d < k) { const g = 1 - abs(d - e) / k; d = min(d, e) - g * g * k * .25; } } return d; };
  const N = w * h, hit = new Uint8Array(N), dep = new Float32Array(N).fill(-1e9), tone = new Int8Array(N), col = new Array(N), part = new Int32Array(N), em = new Uint8Array(N), ln = new Float32Array(N);
  const smp = [], eps = .35 / scale;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const C = grid[(y / cs | 0) * gw + (x / cs | 0)]; if (!C.length) continue; smp.length = 0;
    for (let j = 0; j < ss; j++) for (let i = 0; i < ss; i++) {
      const u = (x + (i + .5) / ss - cx) / scale, v = (base - y - (j + .5) / ss) / scale, ox = R[0] * u + U[0] * v, oy = R[1] * u + U[1] * v, oz = R[2] * u + U[2] * v; let t = dn;
      for (let s = 0; s < 80 && t > df; s++) { const d = D(C, ox + F[0] * t, oy + F[1] * t, oz + F[2] * t); if (d < eps * .5) { smp.push([best, t, ox + F[0] * t, oy + F[1] * t, oz + F[2] * t]); break; } t -= max(d * .8, eps * .4); }
    }
    if (smp.length * 2 < ss * ss) continue;
    let bs = smp[0], bc = 0; for (const a of smp) { let c = 0; for (const b of smp) if (a[0] === b[0]) c++; if (c > bc) { bc = c; bs = a; } }
    const i = y * w + x; let nx = 0, ny = 0, nzv = 0;
    for (const a of smp) { if (a[0] !== bs[0]) continue; const [, , X, Y, Z] = a, e = .012, A = D(C, X + e, Y - e, Z - e), B = D(C, X - e, Y - e, Z + e), G = D(C, X - e, Y + e, Z - e), H = D(C, X + e, Y + e, Z + e); nx += A - B - G + H; ny += -A - B + G + H; nzv += -A + B - G + H; }
    const l = hypot(nx, ny, nzv) || 1; nx /= l; ny /= l; nzv /= l; const [q, t, X, Y, Z] = bs;
    let v = (nx * L[0] + ny * L[1] + nzv * L[2]) * .5 + .5;
    let ao = 0; for (let s = 1; s <= 3; s++) { const r = s * .05; ao += max(0, r - D(C, X + nx * r, Y + ny * r, Z + nzv * r)) / r; } v -= ao * .09;
    let sh = 1; if (v > .45) for (let s = .05; s < .55;) { const dd = D(C, X + nx * .03 + L[0] * s, Y + ny * .03 + L[1] * s, Z + nzv * .03 + L[2] * s); if (dd < .004) { sh = 0; break; } s += max(dd, .035); } if (!sh) v = v * .55 + .1;
    if (q.fur) v += (hash(X * 23 | 0, Y * 15 | 0, Z * 23 | 0) - .5) * q.fur + (hash(x, y, 7) - .5) * q.fur * .6;
    v += amb; const nf = nx * F[0] + ny * F[1] + nzv * F[2]; if (nf < .35 && v < .5) v += .08;
    let tn = v < .22 ? 1 : v < .43 ? 2 : v < .62 ? 3 : v < .87 ? 4 : 5; if (q.gl) { const hz = 2 * (nx * L[0] + ny * L[1] + nzv * L[2]); const rx = hz * nx - L[0], ry = hz * ny - L[1], rz = hz * nzv - L[2]; if (sh && rx * F[0] + ry * F[1] + rz * F[2] > 1 - q.gl) tn = 6; }
    if (q.flat) tn = max(tn, 4);
    let c = q.col, e = q.em; if (q.pat) { const r = q.pat(local(q, X, Y, Z), [nx, ny, nzv]); if (r) { if (typeof r === 'string') c = r; else { c = r.c ?? c; if (r.em) e = r.em === 2 ? 2 : 1; if (r.d) tn = max(1, min(6, tn + r.d)); } } }
    if (e) tn = max(4, tn);
    hit[i] = 1; dep[i] = t; tone[i] = tn; col[i] = c; part[i] = q.part; em[i] = e; ln[i] = q.ln;
  }
  const im = new Img(w, h), put = (x, y, c, n, e) => { const r = ramp(c)[n]; im.set(x, y, r[0], r[1], r[2], e ? 250 : 255); }, thr = 3.2 / scale, nb = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x;
    if (!hit[i]) { if (!outline) continue; let b = -1, bd = -1e9; for (const [a, c] of nb) { const X = x + a, Y = y + c; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const j = Y * w + X; if (hit[j] && dep[j] > bd) { bd = dep[j]; b = j; } } if (b >= 0) put(x, y, col[b], em[b] ? 2 : 0, 0); continue; }
    let n = tone[i];
    if (lines && ln[i]) { let g = 0; for (const [a, c] of nb) { const X = x + a, Y = y + c; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const j = Y * w + X; if (!hit[j]) continue; const dd = dep[j] - dep[i]; if (dd > thr * 1.8) g = 2; else if (dd > thr * .55 && part[j] !== part[i]) g = max(g, 1); } if (g && !em[i]) n = g === 2 ? (n > 3 ? 1 : 0) : max(1, n - 2); }
    put(x, y, col[i], n, em[i]);
  }
  for (const e of S.eyes) paintEye(im, e);
  function paintEye(im, e) {
    const f = dot(e.n, F); if (f < .12) return; const px = cx + dot(e.c, R) * scale, py = base - dot(e.c, U) * scale, ed = dot(e.c, F), ro = max(-.7, min(.7, dot(e.u, U) / max(.3, abs(dot(e.u, R)))));
    const ok = (x, y) => { const j = y * w + x; return x >= 0 && y >= 0 && x < w && y < h && hit[j] && dep[j] < ed + max(e.rx, .05) * 1.3; };
    const ix = floor(px), iy = floor(py); if (!ok(ix, iy)) return; const pc = (x, y, r, g) => { if (ok(x, y)) im.set(x, y, r[0], r[1], r[2], g ? 250 : 255); };
    if (e.st === 'mouth' && S.jaw > .12) { const W = max(2, round(e.rx * scale * (.75 + S.jaw * .25) * min(1, f + .15))), H = max(2, round(W * (.5 + S.jaw * .9))), dk = ramp(e.col)[0]; for (let y = -1; y <= H; y++) for (let x = -W; x <= W; x++) { const u = x / (W + .3), v = max(0, y) / (H + .3), r = u * u + v * v; if (r > 1 || (y < 0 && abs(u) > .8)) continue; pc(ix + x, iy + y + round(-x * ro), y < 0 || abs(u) > .8 ? dk : v > .5 && abs(u) < .6 ? [238, 118, 138] : [96, 30, 58]); } return; }
    if (e.st === 'mouth') {
      const W = round(e.rx * scale * min(1, f + .15)), dk = ramp(e.col)[1], k = e.kind; if (W < 2) return;
      for (let x = -W; x <= W; x++) { const u = x / W, y = k === 'smile' ? -round(u * u * W * .45) : k === 'frown' ? round(u * u * W * .4) : k === 'cat' ? round(abs(sin(u * PI)) * W * .3) : k === 'wavy' ? (x & 2 ? 0 : 1) : 0; pc(ix + x, iy + y + round(-x * ro), dk); if (k === 'fang' && abs(x) === max(1, W - 1)) { pc(ix + x, iy + 1, [255, 250, 240]); if (W > 4) pc(ix + x, iy + 2, [255, 250, 240]); } } return;
    }
    const rx = max(.8, e.rx * scale * (.25 + .75 * f)), ry = max(1, e.ry * scale), I = ramp(e.col), gl = e.st === 'glow', wh = ramp(e.w), dk = ramp(e.lc);
    if (S.ey >= 1 && S.ey < 4 && !gl) { const w = max(2, round(rx * 1.7)), t = rx > 3.4 ? 2 : 1; for (let i = 0; i <= w; i++) { const u = i / w, sd = e.side * (dot(e.u, R) < 0 ? -1 : 1), q = S.ey === 1 ? round((1 - (2 * u - 1) ** 2) * w * .28) : S.ey === 3 ? -round((1 - abs(2 * u - 1)) * w * .42) + 1 : 0; if (S.ey === 2) { const X = ix + (sd > 0 ? -(w >> 1) + i : (w >> 1) - i), d = round(u * w * .42); for (let k = 0; k < t; k++) { pc(X, iy - d + k, dk[0]); pc(X, iy + d + k, dk[0]); } } else for (let k = 0; k < t; k++) pc(ix - (w >> 1) + i, iy + q + k + round(-(i - w / 2) * ro), dk[0]); } return; }
    const W = max(1, round(rx * 2)), H = max(2, round(ry * 2)), x0 = round(px - W / 2), y0 = round(py - H / 2);
    if (H <= 4) { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (H > 2 && (x === 0 || x === W - 1) && y === 0 && W > 2) continue; if (e.st === 'closed' && y !== (H >> 1)) continue; if (e.lid > .3 && y === 0 && H > 2) { pc(x0 + x, y0, dk[1]); continue; } pc(x0 + x, y0 + y, gl ? I[5] : e.st === 'closed' ? dk[0] : y === 0 && x === 0 && H > 2 ? [255, 255, 255] : (e.st === 'round' && W > 2 && x === (e.side > 0 ? W - 1 : 0)) ? wh[5] : y === H - 1 && H > 3 ? I[4] : [34, 22, 46], gl); } return; }
    for (let y = -1; y <= H; y++) for (let x = -1; x <= W; x++) {
      const u = (x + .5) / W * 2 - 1, v = (y + .5) / H * 2 - 1, r = u * u + v * v, X = x0 + x, Y = y0 + y + round(-(x - W / 2) * ro); if (r > 1.12) continue;
      if (e.st === 'closed') { if (abs(v - .35 + u * u * .5) < 1.3 / H) pc(X, Y, dk[0]); continue; }
      const lidY = -1 + max(e.lid, S.ey === 4 ? .34 : 0) * 2 + e.tilt * -u * e.side; if ((e.lid + abs(e.tilt) > 0 || S.ey === 4) && v < lidY) { if (v > lidY - 2.4 / H) pc(X, Y, dk[0]); continue; }
      const edge = r > 1 - 2.34 / min(W, H);
      if (gl) { pc(X, Y, r < .3 ? I[6] : edge ? I[4] : I[5], 1); continue; }
      if (e.st === 'cute') { let c = edge ? dk[0] : v > .35 ? I[5] : v > 0 ? I[4] : I[2]; if (!edge && u * u / .3 + (v + .05) ** 2 / .32 < 1) c = [28, 18, 40]; pc(X, Y, c); continue; }
      const gx = u - e.gz[0] * .35 + .12 * e.side, gy = v - e.gz[1] * .35; let c = edge && (v < .2 || W < 7) ? dk[0] : v < -.45 ? wh[3] : wh[4]; const ir = gx * gx / .36 + gy * gy / .5;
      if (!(edge && v < .2)) { if (ir < 1) c = v < -.1 ? I[3] : I[5]; if (e.st === 'slit' ? abs(gx) < 1.1 / W + .06 && ir < 1 : ir < .32) c = [24, 14, 32]; }
      pc(X, Y, c);
    }
    if (gl || e.st === 'closed') return;
    if (e.st === 'slit') { pc(x0 + round(W * .3), y0 + round(H * .3), [255, 255, 255]); return; }
    const hs = max(1, round(min(W, H) / 5)), hx = x0 + round(W * .26), hy = y0 + round(H * (.2 + e.lid * .8)); for (let y = 0; y < hs; y++) for (let x = 0; x < hs; x++) pc(hx + x, hy + y, [255, 255, 255]); if (W > 6 && e.st === 'cute') pc(x0 + W - 3, y0 + H - 3, I[6]);
  }
  return im;
}
/** Bornes projetées (unités) pour cadrer automatiquement. */
export function bounds(S, yaw, pitch) {
  const d2 = PI / 180, sy = sin(yaw * d2), cy = cos(yaw * d2), sp = sin(pitch * d2), cp = cos(pitch * d2), R = [cy, 0, -sy], U = [-sy * sp, cp, -cy * sp]; const b = [1e9, 1e9, -1e9, -1e9];
  const add = (p, a, c) => { const u = dot(p, R), v = dot(p, U); b[0] = min(b[0], u - a); b[1] = min(b[1], v - c); b[2] = max(b[2], u + a); b[3] = max(b[3], v + c); };
  for (const q of S.p) {
    if (q.t === CAP) { add(q.a, q.x, q.x); add(q.a.map((v, i) => v + q.b[i]), q.y, q.y); }
    else if (q.t === FIN) { for (let i = 0; i < q.q.length; i += 2) add([0, 1, 2].map(j => q.c[j] + q.m[j * 3] * q.q[i] + q.m[j * 3 + 1] * q.q[i + 1]), .02, .02); }
    else { const m = q.m, e = q.t === TOR ? [q.x + q.y, q.y, q.x + q.y] : q.t === CYL ? [q.x * max(1, q.z), q.y, q.x * max(1, q.z)] : [q.x, q.y, q.z], sup = V => hypot(...[0, 1, 2].map(i => e[i] * (V[0] * m[i] + V[1] * m[3 + i] + V[2] * m[6 + i]))), g = (q.rr || 0) + q.ba; add(q.c, sup(R) + g, sup(U) + g); }
  }
  return b;
}
