// Écorce sculptée, commune à tous les arbres : une âme sombre, des nervures en relief qui s'enroulent dessus, et des fibres qui suivent le bois.
import { hash } from './sculpt.mjs'; import { mix } from './color.mjs'; import { PI, TAU, sin, cos, abs } from './kit.mjs';
const R = (i, j = 0) => hash(i * 7 + 13, j * 11 + 5, 9), { hypot, max, min, floor, round, atan2 } = Math;
/** P points du membre, r(t) son épaisseur, i sa graine, n nervures ; o : C teintes, ame, m (motif de l'âme), nerf (motif des nervures), tour (enroulement) */
export function ecorcer(b, P, r, i, n, { C, ame, m, nerf, tour = .7 }) {
  b.tube(P, t => r(t) * .86, ame, m); const L = P.length - 1, at = t => { const q = min(L - 1e-6, max(0, t * L)), j = floor(q), f = q - j, A = P[max(0, j - 1)], B = P[j], D = P[j + 1], E2 = P[min(L, j + 2)]; return [0, 1, 2].map(k => .5 * (2 * B[k] + (D[k] - A[k]) * f + (2 * A[k] - 5 * B[k] + 4 * D[k] - E2[k]) * f * f + (3 * B[k] - A[k] - 3 * D[k] + E2[k]) * f ** 3)); };
  for (let q = 0; q < n; q++) { const s = i * 31 + q, a0 = q / n * TAU + R(s, 1) * .5, t0 = R(s, 2) > .6 ? R(s, 3) * .3 : 0, t1 = R(s, 4) > .7 ? .7 + R(s, 5) * .25 : 1, N = max(4, round((t1 - t0) * 9)), Q = [];
    for (let k = 0; k <= N; k++) { const t = t0 + (t1 - t0) * k / N, p = at(t), v = at(t + .02).map((x, j) => x - at(t - .02)[j]), lv = hypot(...v) || 1, V = v.map(x => x / lv), U0 = abs(V[1]) > .8 ? [1, 0, 0] : [0, 1, 0], d = U0[0] * V[0] + U0[1] * V[1] + U0[2] * V[2], U1 = U0.map((x, j) => x - V[j] * d), lu = hypot(...U1), U = U1.map(x => x / lu), W = [V[1] * U[2] - V[2] * U[1], V[2] * U[0] - V[0] * U[2], V[0] * U[1] - V[1] * U[0]], a = a0 + t * tour + sin(t * 9 + s) * .2, e = r(t) * (.84 + .06 * sin(t * 13 + s * 2)) - (k === 0 && t0 || k === N && t1 < 1 ? .12 * min(1, r(t) * 1.4) : 0); Q.push([0, 1, 2].map(j => p[j] + (U[j] * cos(a) + W[j] * sin(a)) * e)); }
    const g = PI / n * (.78 + R(s, 6) * .45); b.tube(Q, t => max(.02, r(t0 + (t1 - t0) * t) * g * (1 + .22 * sin(t * 17 + s * 3))), C[s % C.length], { ...nerf, n: N }); }
}
/** écorce d'un arbre ordinaire de teinte c : fibres le long de chaque nervure, rares entailles, et de la mousse sur les racines (teinte ou null) */
export function bois(c, k = 5, mousse = '#6d8d48') {
  const pat = (l, N) => { const g = atan2(l.z + l.y * .7, l.x - l.y * .3), n = sin(l.X * 9 + sin(l.Z * 7) * 2) * sin(l.Z * 11 + l.Y * 6); if (mousse && N && N[1] > .5 && l.Y < .5 && n + .5 * sin(l.X * 41 + l.Z * 37) > .25) return { c: mousse, d: n > .5 ? 1 : 0 };
    const t = sin(g * k + l.Y * 2 + sin(l.Y * 6 + g * 2) * .9), u = sin(l.Y * 15 + l.X * 9 + l.Z * 13 + sin(g * 3) * 2); return t > .6 || u > .975 ? { d: -1 } : t < -.9 ? { d: 1 } : null; };
  return { C: [c, mix(c, '#ffe6c4', .12), mix(c, '#2a1c38', .14), mix(c, '#ffe6c4', .2), mix(c, '#2a1c38', .06)], ame: mix(c, '#2a1c38', .42), m: { k: .03, pat }, nerf: { k: .015, pat } };
}
