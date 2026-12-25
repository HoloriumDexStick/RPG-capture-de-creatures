// Animation par images-clés : pistes par canal, puis inertie automatique des parties molles.
import { rotM } from './sculpt.mjs'; import { pose } from './kit.mjs';
/**
 * Canaux (0 = repos). Corps : bx by bz (translation, pattes au sol), rp (tangage, nez en l'air +), ry, rr.
 * Racine : jy (saut), R (bascule latérale), Rp (bascule avant/arrière), Ry (pivot). Tête : hd (baisse +), hy, hr, hz (avancée).
 * Pattes : fz fy (avant), az ay (arrière), qz qy (avant droite seule). er (oreilles couchées), e1 (oreille droite seule), tp/tw (queue : lever, balayer).
 * jaw (gueule 0..1), ey (0 ouvert, 1 clos, 2 douleur, 3 joie, 4 mi-clos), gl (éclat), x1 x2 x3 (propres à l'espèce).
 */
export const CH = ['bx', 'by', 'bz', 'rp', 'ry', 'rr', 'jy', 'R', 'Rp', 'Ry', 'hd', 'hy', 'hr', 'hz', 'fz', 'fy', 'az', 'ay', 'qz', 'qy', 'er', 'e1', 'tp', 'tw', 'jaw', 'ey', 'gl', 'x1', 'x2', 'x3', 'le', 'lt'];
export const REPOS = Object.fromEntries(CH.map(c => [c, 0]));
/** "0:0 4:-.1 6>.2" : ':' adouci, '>' départ vif, '=' palier net */
const piste = s => s.trim().split(/\s+/).map(q => { const m = q.match(/^([\d.]+)([:>=])(-?[\d.]+)$/); if (!m) throw Error('clé ? ' + q); return [+m[1], +m[3], m[2]]; });
const lire = (K, i) => { if (i <= K[0][0]) return K[0][1]; for (let j = 1; j < K.length; j++) if (i < K[j][0]) { const [a, u] = K[j - 1], [b, v, m] = K[j]; if (m === '=') return u; let t = (i - a) / (b - a); t = m === '>' ? 1 - (1 - t) ** 2.4 : t * t * (3 - 2 * t); return u + (v - u) * t; } return K[K.length - 1][1]; };
/** calcule les poses d'un clip */
export function poses(c) {
  const P = {}; for (const k in c.k) { let s = c.k[k]; if (!/^\s*0[:>=]/.test(s)) s = '0:0 ' + s; P[k] = piste(s); if (k === 'ey') P[k].forEach(q => { q[2] = '='; }); }
  const L = []; for (let i = 0; i < c.n; i++) { const o = { ...REPOS }; for (const k in P) o[k] = lire(P[k], i); L.push(o); }
  // ressort amorti : ce qui est mou suit le corps en retard et le dépasse
  const m = o => o.by * 230 + o.jy * 160 + o.rp * .55 - o.hd * .45 + o.bz * 90, n = o => o.ry * .6 + o.hy * .3 + o.rr * .5 + o.bx * 160 + o.Ry * .35, S = [[m, 'le'], [n, 'lt']];
  for (const [f, k] of S) { let x = f(L[0]), v = 0; for (let p = 0; p < (c.loop ? 3 : 1); p++) for (let i = 0; i < c.n; i++) { const u = f(L[i]); for (let h = 0; h < 2; h++) { v += (u - x) * .16 - v * .27; x += v; } L[i][k] = Math.max(-46, Math.min(46, x - u)); } }
  return L.map((o, i) => pose({ t: (i / c.n) * (c.tours ?? 1), ...o, clip: c.nom }));
}
/** repère du corps : `at` dessine dedans, `p` transforme une hanche */
export function corps(a, pv) {
  const M = rotM([-a.rp, a.ry, a.rr]), mul = v => [0, 1, 2].map(i => M[i * 3] * v[0] + M[i * 3 + 1] * v[1] + M[i * 3 + 2] * v[2]), o = mul(pv), t = [pv[0] + a.bx - o[0], pv[1] + a.by - o[1], pv[2] + a.bz - o[2]];
  return { at: (b, f) => b.at(t, [-a.rp, a.ry, a.rr], f), p: v => mul(v).map((x, i) => x + t[i]) };
}
/** durées : anticipation lente, frappe brève, récupération souple */
export const duree = (c, i) => Array.isArray(c.d) ? c.d[i] ?? c.d[c.d.length - 1] : c.d;
