// Palmier : fût courbé et sculpté, palmes peintes une à une (nervure, folioles) puis posées en éventail autour du cœur.
import { hash, Sculpt, render } from './sculpt.mjs'; import { mix } from './color.mjs'; import { TAU, PI, sin, cos } from './kit.mjs';
/** case d'une palme : 96 x 120 px */
export const GC = 96, GH = 120;
/** palme : une nervure arquée et, de chaque côté, des folioles fines qui retombent ; k : 0 vieille palme basse, 1 jeune palme dressée */
export const palme = (b, P, g, L, k, n) => {
  const R = (i, j) => hash(i * 7 + n * 31, j * 13 + n, 3), ca = cos(g), sa = sin(g), up = .16 + k * .62, chute = 1.02 - k * .5, C = t => [P[0] + ca * L * (t - .1 * t * t), P[1] + up * sin(t * 2.1) - chute * t * t * t, P[2] + sa * L * (t - .1 * t * t)];
  const teinte = ['#4f8a44', '#5f9f48', '#74b44e', '#93cb5a'][Math.min(3, Math.floor(k * 2.4 + R(1, 1) * 1.5))], fonce = mix(teinte, '#1f5048', .42), clair = mix(teinte, '#e6f08a', .3);
  b.tube([C(0), C(.33), C(.66), C(1)], [.034, .012], mix(teinte, '#c9b45a', .45), { k: .01, n: 9 });
  const N = 17; for (let i = 0; i < N; i++) for (const s of [-1, 1]) {
    const t = .13 + .87 * (i + .5 * (s > 0)) / N, A = C(t), B = C(Math.min(1, t + .03)), D = C(t - .03), q = Math.hypot(B[0] - D[0], B[1] - D[1], B[2] - D[2]) || 1, T = B.map((v, m) => (v - D[m]) / q), l = L * (.12 + .3 * sin(Math.min(1, t * 1.05) ** .72 * PI * .86)) * (.88 + R(i, s) * .24), av = .45 + t * .75, tb = .3 + .5 * t;
    const dx = -sa * s + T[0] * av, dz = ca * s + T[2] * av, dy = T[1] * av + .2, h = Math.hypot(dx, dy, dz), M = [A[0] + dx / h * l * .55, A[1] + dy / h * l * .55 - l * .06, A[2] + dz / h * l * .55], E = [A[0] + dx / h * l, A[1] + dy / h * l - l * tb, A[2] + dz / h * l];
    b.tube([A, M, E], u => .021 + .013 * sin(u * PI) - .015 * u, s * sa > 0 || t < .3 ? fonce : teinte, { k: .004, n: 3, pat: q => q.t > .72 && k > .25 ? clair : null });
  }
};
/** cœur de la couronne et liste des palmes : [départ, angle, longueur, âge, numéro] */
const S = [.2, 2.62, 0];
const palmes = () => [...Array.from({ length: 8 }, (_, i) => [S, i / 8 * TAU + .2, (1.2 + (i % 3) * .07) * (1 - .2 * Math.max(0, sin(i / 8 * TAU + .2))), .02 + (i % 2) * .16, i]), ...Array.from({ length: 6 }, (_, i) => [[S[0], 2.66, 0], i / 6 * TAU + .55, 1.12 - (i % 2) * .08, .5 + (i % 3) * .1, i + 10]), ...Array.from({ length: 3 }, (_, i) => [[S[0], 2.69, 0], i / 3 * TAU + 1.2, .82, .98, i + 20])];
const A = 39 * PI / 180, W = 224; let faits;
/** chaque palme est peinte vue de la caméra, puis recentrée dans sa case (décalage gardé dans ox, oy) ; le vent la fait bouger */
export function images() {
  return faits ??= palmes().map(([, g, L, k, n]) => {
    const b = new Sculpt(); palme(b, [0, 1, 0], g, L, k, n); const im = render(b, { w: W, h: W, pitch: 39, scale: 64, cx: W / 2, base: W / 2 + cos(A) * 64, outline: false, lines: true, amb: .1 });
    let x0 = W, x1 = 0, y0 = W, y1 = 0; for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) if (im.d[(y * W + x) * 4 + 3] > 127) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    if (x1 - x0 > GC - 3 || y1 - y0 > GH - 3) throw new Error('palme trop grande : ' + [n, x1 - x0, y1 - y0]);
    const ox = ((x0 + x1) >> 1) - GC / 2 + 1, oy = ((y0 + y1) >> 1) - GH / 2 + 1, d = new Uint8Array(GC * GH * 4); for (let y = 0; y < GH; y++) for (let x = 0; x < GC; x++) { const o = ((y + oy) * W + x + ox) * 4; for (let q = 0; q < 4; q++) d[(y * GC + x) * 4 + q] = im.d[o + q]; }
    return { d, ox: (ox + GC / 2 - W / 2) / 64, oy: (W / 2 - oy - GH / 2) / 64 };
  });
}
export const PALMIER = {
  tronc: b => {
    const bk = '#a07850', H = 2.62, X = [[0, -.05, 0], [.16, .8, .02], [.27, 1.7, .02], [.2, H, 0]], S = [.2, H, 0];
    b.tube(X, t => .165 - .075 * t + .07 * Math.max(0, 1 - t * 9) + .035 * Math.max(0, t * 8 - 7), bk, { k: .03, n: 16, bump: [.008, 13], pat: l => { const r = (l.Y * 7.4 + .28 * sin(l.X * 17 + l.Z * 13)) % 1; return r < .2 ? { d: -2 } : r > .82 ? { d: 1 } : l.Y < .16 && sin(l.X * 21) > .1 ? '#8a7a4a' : null; } }); // cicatrices des anciennes palmes
    for (let i = 0; i < 7; i++) { const g = i / 7 * TAU; b.tube([[cos(g) * .1, -.02, sin(g) * .1], [cos(g) * .25, -.06, sin(g) * .22]], [.05, .02], '#86643f', { k: .03 }); }
    for (let i = 0; i < 7; i++) { const g = i / 7 * TAU + .3; b.tube([[S[0] + cos(g) * .05, H - .16, sin(g) * .05], [S[0] + cos(g) * .12, H + .08, sin(g) * .12]], [.05, .02], i % 2 ? '#8a6a44' : '#b08a58', { k: .01 }); } // gaines fibreuses
    for (const [x, y, z, r] of [[-.11, .19, .13, .088], [.09, .2, .17, .095], [.01, .31, .19, .08]]) { b.ell([S[0] + x, H - y, z], [r, r * 1.12, r], '#7a4a30', { k: 0, gl: .05, pat: l => l.y > .55 ? '#9a6a40' : null }); }
  },
  palmes,
  /** [x, y, z, côté, normale, lumière, case] ; les palmes de devant avancent vers la caméra */
  cartes: () => palmes().map(([P, g, L, k], i) => { const { ox: dx, oy: dy } = images()[i], f = sin(g) * L * .42 + k * .12, F = [0, sin(A), cos(A)]; return [P[0] + dx, P[1] + dy * cos(A) + F[1] * f, P[2] - dy * sin(A) + F[2] * f, GC / 64, [cos(g) * .5, .75, sin(g) * .45 + .3], .74 + .26 * Math.min(1, k * .7 + (sin(g) + 1) * .28), 100 + i]; })
};
