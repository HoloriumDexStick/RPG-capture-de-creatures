import { sin, cos, abs, max, min, PI, TAU, leaf, mix } from '../kit.mjs'; import { poil, ecaille, laine, plume, pli } from '../sculpt2.mjs'; import { corps } from '../anime.mjs'; import { patte, oreille, meches, foulee, joint, cuirasse, ik, doigts, L3, plus } from '../squelette.mjs';
const pas = a => a.walk ? abs(sin(a.t * TAU * 2)) * .018 : 0;
export default {
  // Mousselin — faon des mousses. Ongulé : canons longs et fins, encolure souple, museau étroit, manteau de mousse sur le garrot.
  Mousselin: { ech: 116, draw(b, a) {
    const c = '#c47f4a', c2 = '#8f5433', CR = '#f7e6c4', SA = '#4a2f38', G = '#74b84c', G2 = '#46874a', G3 = '#b2dc62', PK = '#e79a9a', y = .6 + a.s * .006 + pas(a), C = corps(a, [0, .5, -.05]), P = poil(.012, .075, .045), br = 1 + a.s * .02;
    b.peau(P, b => { for (const s of [1, -1]) { const q = s > 0 ? 1 : 0, [mz, my] = foulee(a, s > 0 ? 0 : .5, a.run ? .2 : .12, .11), [nz, ny] = foulee(a, s > 0 ? .75 : .25, a.run ? .2 : .12, .1);
      patte(b, C.p([s * .07, y - .03, -.2]), [s * .085, a.ay + ny, -.24 + a.az + nz], [.2, .2, .235], [.092, .04, .026, .019, .028], c, { type: 'ar', sabot: SA, inc: .2 + ny, sock: c, bas: null, fanon: CR });
      patte(b, C.p([s * .068, y - .06, .13]), [s * .075, a.fy + my + q * a.qy, .15 + a.fz + mz + q * a.qz], [.17, .205, .19], [.066, .036, .026, .019, .028], c, { type: 'av', sabot: SA, inc: .03, bas: null, fanon: CR }); } });
    C.at(b, b => b.peau(P, b => {
      const rob = l => l.y < -.42 ? CR : null, tach = l => { if (l.y < .05 || l.y > .92) return null; const u = l.Z * 11 + 3.2, v = Math.atan2(l.x, l.y) * 3.1 + (Math.floor(u) & 1) * .5, x = u - Math.floor(u) - .5, w = v - Math.floor(v) - .5; return x * x + w * w < .085 ? CR : null; };
      b.ell([0, y - .02, .08], [.108 * br, .135 * br, .17], c, { k: .07, pat: rob }); b.ell([0, y + .005, -.07], [.1, .11, .17], c, { k: .07, pat: l => rob(l) ?? tach(l) }); b.ell([0, y + .01, -.2], [.108, .12, .12], c, { k: .06, pat: tach });
      b.at([0, y + .06, -.31], [a.tp * .7 - a.le * .8 + 28 + a.s * 5, a.tw + a.lt, 0], q => { q.cap([0, 0, .02], [0, .05, -.05], .034, .03, c2, { k: .02 }); meches(q, [0, .03, -.04], [0, .55, -.8], 7, .1, .022, CR, { cols: [CR, '#ffffff', c], ouv: .5 }); });
      // manteau de mousse : coussins, brins et une fleur
      b.peau(laine(.02, .05), b => { for (const [x, h, z, r] of [[0, .125, .1, .075], [.045, .115, .03, .062], [-.045, .118, .02, .062], [0, .128, -.05, .066], [.03, .11, -.12, .05], [-.034, .108, -.11, .048]]) b.ell([x, y + h + a.s * .003, z], [r * 1.05, r * .62, r], G, { k: .025, pat: l => l.id > .66 ? G3 : l.id < .22 ? G2 : null }); });
      for (const [x, z, h, cc] of [[.03, .09, .1, G3], [-.04, .05, .085, G], [.05, -.02, .09, G3], [-.015, -.06, .1, G3], [-.05, -.1, .07, G], [.02, .14, .075, G]]) leaf(b, [x, y + .15, z], [x * 1.5 + a.lt * .0008, y + .15 + h, z - .025 - a.le * .001], .02, [1, 0, .3], cc, { th: .007 });
      b.cap([0, y + .055, .16], [0, y + .27 - max(0, a.hd) * .0035, .275 + a.hz * .55], .082, .056, c, { k: .06, pat: l => l.z > .45 && abs(l.x) < .7 ? CR : null });
      b.at([0, y + .335 - max(0, a.hd) * .0045, .295 + a.hz + max(0, a.hd) * .0016], [a.s * 1.4 + a.hd + a.atk * 20 - 2, a.hy, a.hr], q => q.at([0, 0, 0], null, q => {
        q.ell([0, .012, 0], [.093, .093, .108], c, { k: .035 }); q.cap([0, -.012, .07], [0, -.05, .175], .058, .036, c, { k: .035, rel: poil(.005, .05, .035), pat: l => l.y < -.05 ? CR : abs(l.x) < .28 && l.y > .3 ? c2 : null });
        q.ell([0, -.043, .205], [.024, .019, .016], '#3a2230', { k: .006, rel: null, gl: .16 }); q.sym(s => q.ell([s * .05, -.035, .05], [.045, .045, .06], c, { k: .03, pat: l => l.y < 0 ? CR : null }));
        joint(q, [0, -.05, .05], [a.jaw * 22, 0, 0], q => q.cap([0, -.066, .06], [0, -.082, .16], .03, .02, CR, { k: .014, rel: null })); if (a.jaw > .12) q.ell([0, -.07, .12], [.022, .014, .05], '#8a3a4a', { k: 0, rel: null });
        q.sym(s => { oreille(q, [s * .076, .05, -.03], [-10 + a.er * .5, s * (24 + a.er * .4), s * (-66 - a.er * .5 + a.s * 3 + a.le * .7 + (s > 0 ? a.e1 : 0))], .205, .062, c, PK, { pointe: 0, th: .013, creux: .035, poils: CR });
          q.oeil([s * .07, .02, .052], [s * 1, .1, .75], [.034, .037], { col: '#4b7a3c', pup: .56, trait: '#2c1a22' });
          // bois en bourgeon : deux andouillers qui s'ouvrent quand il brille
          const g = 1 + a.gl * .5, em = a.gl > .5 ? 1 : 0; q.tube([[s * .042, .085, -.005], [s * .062, .15, -.02], [s * .07, .2, -.012]], [.017, .011], '#7a5238', { k: .01, rel: null }); q.cap([s * .06, .145, -.02], [s * .095, .185, -.03], .01, .007, '#7a5238', { k: .008, rel: null });
          for (const [px, py, dx, dy, w, cc] of [[.07, .2, .045, .065, .026, G3], [.07, .2, -.022, .08, .024, G], [.095, .185, .06, .025, .022, G]]) leaf(q, [s * px, py, -.014], [s * (px + dx * g), py + dy * g - a.le * .0009, .012], w * g, [0, .6, .8], cc, { em, th: .008 }); });
        for (let i = 0; i < 5; i++) { const g = i / 5 * TAU; q.ell([cos(g) * .02 * (1 + a.gl * .7), .115 + sin(g) * .016, .055 + sin(g) * -.008], [.0165, .013, .0085], '#f6a8c8', { k: 0, rel: null, em: a.gl > .5 }); } q.ell([0, .117, .066], .0105, '#ffe48a', { k: 0, rel: null });
      }, 1.16));
    }));
  } },
  // Tisonnet — pangolin de braise. Corps bas et voûté, vraies écailles imbriquées, fouisseur aux griffes puissantes, queue-massue.
  Tisonnet: { ech: 118, w: 192, draw(b, a) {
    const sk = '#e0a070', D = '#7c3f35', D2 = '#5c2d32', E1 = '#ff9a3c', E2 = '#ffd866', BE = '#f3d2a2', y = .33 + a.s * .007 + pas(a) * .7, C = corps(a, [0, .26, -.02]), hot = a.gl > .3, ember = l => l.h < (hot ? .4 : .2) ? { c: hot ? E2 : E1, em: 1 } : l.id > .72 ? '#96503c' : l.id < .2 ? D2 : null, EC = ecaille(.036, .1, .115), ec = o => ({ rel: EC, pat: ember, ...o });
    if (a.x1 > .5) { // roulé en boule : le dos seul s'expose
      b.at([0, .29 + a.by, a.bz], [a.x2, 0, 0], q => { q.ell([0, 0, 0], [.2, .24, .24], hot ? E1 : D2, { k: .01, rel: null }); cuirasse(q, t => [0, cos(t * TAU) * .1, -sin(t * TAU) * .1], () => .155, 17, 8, { arc: 235, long: .1, bord: hot ? E2 : '#c07a4e', leve: 15, col: (i, j) => ['#8a4a3a', '#7a3d34', '#96543e', '#6e3632'][(i * 3 + j * 5) % 4] }); q.sym(s => q.ell([s * .16, 0, 0], [.07, .1, .1], sk, { k: .01 })); q.tube([[.02, .2, .1], [.05, .28, .04], [.04, .33, -.06]], [.04, .004], E1, { em: 1, k: .01, rel: null }); }); return; }
    for (const s of [1, -1]) { const q = s > 0 ? 1 : 0, [mz, my] = foulee(a, s > 0 ? 0 : .5, .09, .06), [nz, ny] = foulee(a, s > 0 ? .75 : .25, .09, .05);
      patte(b, C.p([s * .115, y - .03, -.17]), [s * .14, a.ay + ny, -.13 + a.az + nz], [.15, .13, .07], [.088, .055, .045, .042, .048], sk, { type: 'ar', plante: .8, rel: null, ecart: .5, doigts: { n: 4, gr: .034, gc: '#f4e2c4' } });
      patte(b, C.p([s * .11, y - .03, .15]), [s * .135, a.fy + my + q * a.qy, .19 + a.fz + mz + q * a.qz], [.14, .13, .05], [.075, .05, .042, .04, .046], sk, { type: 'av', rel: null, ecart: .55, doigts: { n: 3, gr: .062, gc: '#f4e2c4', l: .05 } });
      for (const [zz, n] of [[.15, 3], [-.16, 3]]) for (let i = 0; i < n; i++) for (let j = -1; j < 2; j++) { const p = C.p([s * (.176 + i * .014), y + .012 - i * .052, zz + j * .06 + (i & 1) * .02]); b.ell(p, [.026, .056, .044], (i + j) & 1 ? '#8a4a3a' : '#7a3d34', { rot: [0, 0, s * 14], k: 0, pat: l => l.y < -.72 ? { c: '#c07a4e', d: 1 } : null }); } }
    C.at(b, b => {
      b.ell([0, y - .06, .0], [.135, .1, .24], BE, { k: .03, rel: pli(.006, .05) });
      // carapace : la courbe va de la nuque au bout de la queue, un rang recouvre le suivant
      const u = .075 * Math.tanh(a.tp * .004 / .075) - a.le * .003, w = (a.tw + a.lt) * .0045, K = [[0, y + .04, .25], [0, y + .085, .1], [0, y + .1, -.06], [0, y + .05, -.22], [w * .6, y - .03 + u, -.37], [w * 1.5, y - .02 + u * 2.4, -.52], [w * 2.4, y + .09 + u * 4, -.63]];
      const cr = t => { const x = t * (K.length - 1), i = min(Math.floor(x), K.length - 2), f = x - i, g = k => K[max(0, min(K.length - 1, k))], [A, B, D2_, E_] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; return [0, 1, 2].map(j => .5 * (2 * B[j] + (D2_[j] - A[j]) * f + (2 * A[j] - 5 * B[j] + 4 * D2_[j] - E_[j]) * f * f + (3 * B[j] - A[j] - 3 * D2_[j] + E_[j]) * f * f * f)); }, Rt = t => t < .5 ? .098 + .062 * sin(min(1, t * 2.1) * PI * .72 + .2) : .148 - (t - .5) * .2;
      b.tube(K, t => Rt(t) * .93, hot ? E1 : D2, { k: .02, n: 16, rel: null, em: 0 });
      cuirasse(b, cr, Rt, 15, 7, { arc: t => t < .55 ? 205 : 205 + (t - .55) * 330, long: .098, ech: t => 1 - max(0, t - .55) * .75, bord: hot ? E2 : '#c07a4e', leve: 13 + max(0, a.er) * .25 + a.gl * 10, col: (i, j) => ['#8a4a3a', '#7a3d34', '#96543e', '#6e3632'][(i * 3 + j * 5) % 4] });
      const tz = [w * 2.4, y + .09 + u * 4, -.63]; b.tube([tz, [tz[0] + a.w(.1) * .02, tz[1] + .09, tz[2] - .03], [tz[0] + a.w(.3) * .035, tz[1] + .2 + a.gl * .08 + a.s * .015, tz[2] + .005]], t => (.055 + sin(t * PI) * .025) * (1 - t * .92) * (1 + a.gl * .35 + max(0, a.x3) * .5), E1, { em: 1, k: .01, rel: null, pat: l => l.t < .4 || l.z > .4 ? { c: E2, em: 1 } : null });
      // tête conique, front cuirassé
      b.cap([0, y + .04, .2], [0, y + .045 - max(0, a.hd) * .002, .3 + a.hz * .6], .09, .074, sk, { k: .03 });
      b.at([0, y + .045 - max(0, a.hd) * .003, .335 + a.hz], [a.hd + a.s * 1.2 + 4, a.hy, a.hr], q => q.at([0, 0, 0], null, q => {
        q.ell([0, 0, .0], [.088, .08, .1], sk, { k: .03 }); q.cap([0, -.012, .06], [0, -.04, .2], .058, .027, sk, { k: .035 }); q.ell([0, -.036, .222], [.021, .018, .014], '#4a2028', { k: .005, gl: .16 });
        cuirasse(q, t => [0, .0, .075 - t * .15], t => .066 + .026 * t, 4, 4, { arc: 150, long: .055, ep: .8, leve: 14, bord: '#c07a4e', col: (i, j) => (i + j) & 1 ? '#8a4a3a' : '#7a3d34' });
        joint(q, [0, -.05, .04], [a.jaw * 24, 0, 0], q => q.cap([0, -.052, .05], [0, -.062, .17], .032, .017, BE, { k: .012 })); if (a.jaw > .12) q.tube([[0, -.05, .1], [0, -.075, .22], [0, -.06, .3 * (.75 + a.jaw * .3)]], [.013, .006], '#f0708a', { k: 0, n: 5 });
        q.sym(s => { q.ell([s * .082, -.002, -.02], [.014, .034, .026], '#c67f5c', { k: .008 }); q.oeil([s * .062, .003, .055], [s * 1, .1, .9], [.031, .033], { st: 'doux', col: '#c8541e', tilt: .25, lid: .1, pup: .5 }); q.cap([s * .034, .035, .1], [s * .078, .045, .05], .013, .01, D2, { k: .006 }); });
      }, 1.2));
    });
  } },
  // Lotlune — axolotl de lune. Pattes étalées d'amphibien, tête plate et large, branchies plumeuses, nageoire dorsale continue.
  Lotlune: { ech: 112, w: 192, draw(b, a) {
    const c = '#8fb6ee', c2 = '#6d8fd8', BL = '#e8f2ff', R = '#e08ae0', R2 = '#b65fc8', LU = '#ffeeb0', y = .27 + a.s * .012 + pas(a) * .6, C = corps(a, [0, .2, 0]), nu = pli(.004, .07);
    for (const s of [1, -1]) for (const [hz, fz, dx, ph, q] of [[.13, .19, .235, 0, 1], [-.17, -.2, .225, .5, 0]]) { const [mz, my] = foulee(a, (s > 0 ? 0 : .5) + ph, .1, .07), h = C.p([s * .085, y - .045, hz]), f = [s * dx, (q ? a.fy + (s > 0 ? a.qy : 0) : a.ay) + my + .012, fz + mz + (q ? a.fz + (s > 0 ? a.qz : 0) : a.az)], g = ik(h, plus(f, [0, .03, 0]), .13, .14, [s, .9, -.25]);
      b.cap(h, g, .052, .04, c, { k: .035 }); b.cap(g, plus(f, [0, .024, 0]), .038, .027, c, { k: .02 }); b.ell(plus(f, [0, .016, .012]), [.032, .017, .034], c2, { k: .014 }); doigts(b, plus(f, [s * .012, .012, .03]), { n: 4, e: .03, l: .048, r: .0125, col: '#c98ae0', an: .8 }); }
    C.at(b, b => {
      const mo = l => l.y < -.4 ? BL : null, pois = l => { const u = l.Z * 9 + 1.3, v = Math.atan2(l.x, l.y) * 2.4 + (Math.floor(u) & 1) * .5, x = u - Math.floor(u) - .5, w = v - Math.floor(v) - .5, r = (Math.sin(Math.floor(u) * 7.1 + Math.floor(v) * 3.7) + 1) * .045 + .012; return l.y > -.1 && x * x + w * w < r ? { c: a.gl > .5 ? LU : BL, em: a.gl > .5 } : null; };
      b.tube([[0, y, .17], [0, y + .015, .02], [0, y + .01, -.14], [0, y - .0, -.26]], t => (.112 + .018 * sin(t * PI)) * (1 + a.s * .015) - t * .035, c, { k: .045, n: 7, rel: nu, pat: l => mo(l) ?? pois(l) });
      const w = t => (a.tw + a.lt) * .0065 * t * t + a.w(-t * .35) * .035 * t, u = t => (a.tp * .003 - a.le * .003) * t * t + .16 * t * t, T = t => [w(t), y + u(t), -.25 - .36 * t]; b.tube([T(0), T(.33), T(.66), T(1)], [.082, .018], c, { k: .03, n: 7, pat: pois });
      // nageoire : dorsale, caudale, ventrale, avec rayons
      const N = 9, hi = [], lo = []; for (let i = 0; i <= N; i++) { const t = i / N, p = T(t); hi.push([p[0], p[1] + .06 * (1 - t) + .15 * sin(min(1, t * 1.02) * PI * .8 + .32) * (1 + a.gl * .15), p[2] - t * .06]); lo.push([p[0], p[1] - .05 * (1 - t) - .075 * sin(t * PI * .85), p[2] - t * .03]); }
      const ray = l => l.e < .013 ? R2 : (l.Z * 26 + l.Y * 12) % 1 > -.18 ? '#f3b6ee' : null; for (let i = 0; i < N; i++) { b.fin([T(i / N), hi[i], hi[i + 1], T((i + 1) / N)], .007, R, { k: .004, ln: 0, pat: l => (i * 7) % 3 === 0 ? '#f0a8ea' : null }); if (i > 1) b.fin([T(i / N), lo[i], lo[i + 1], T((i + 1) / N)], .006, R, { k: .004, ln: 0 }); } b.tube(hi, [.012, .009], R2, { k: .004, ln: 0 }); void ray;
      b.tube([[0, y + .1, .1], [0, y + .165, -.03], [0, y + .14, -.16], [0, y + .1, -.25]], t => .022 + .012 * sin(t * PI), R, { k: .012, n: 8 });
      b.at([0, y + .055 - max(0, a.hd) * .002, .25 + a.hz], [a.s * 1.6 + a.hd - 2, a.hy, a.hr], q => q.at([0, 0, 0], null, q => {
        q.ell([0, 0, .02], [.165, .105, .135], c, { k: .04, pat: l => l.y < -.32 ? BL : null }); q.ell([0, -.022, .115], [.118, .07, .072], c, { k: .045, pat: l => l.y < -.25 ? BL : null }); q.sym(s => q.ell([s * .1, .035, .05], [.05, .045, .055], c, { k: .035 }));
        // branchies : trois plumets par côté
        q.sym(s => { for (let i = 0; i < 3; i++) { const e = (1 + a.gl * .2) * (1 - i * .08), o = a.w(i * .13 + (s > 0 ? 0 : .06)) * .02 + a.le * .0011, an = [.78, .15, -.42][i] - a.er * .012, L = .25 * e, p0 = [s * .135, .03 - i * .03, -.045], p1 = [s * (.135 + cos(an) * L * .5), .03 - i * .03 + sin(an) * L * .5 + o * .4, -.075], p2 = [s * (.135 + cos(an + .25) * L), .03 - i * .03 + sin(an + .25) * L + o, -.085 - a.lt * s * .001]; q.tube([p0, p1, p2], [.02, .008], R2, { k: .008, n: 5 }); for (let j = 1; j < 8; j++) { const t = j / 7.4, p = t < .5 ? L3(p0, p1, t * 2) : L3(p1, p2, t * 2 - 1), l = .055 * sin(t * PI * .85 + .35); for (const z of [-1, 1]) { const d = an + z * 1.0 + .2; q.cap(p, [p[0] + s * cos(d) * l, p[1] + sin(d) * l + o * .3, p[2] - .008], .0105, .004, j % 2 ? '#f2a6ec' : R, { k: .003, em: a.gl > .5 && j > 5, ln: 0 }); } } } });
        q.sym(s => { q.oeil([s * .098, .02, .118], [s * .62, .12, 1], [.034, .037], { col: '#7a4ac0', pup: .54 }); q.ell([s * .118, -.026, .105], [.024, .013, .014], '#f2a0c8', { k: .006, ln: 0 }); q.ell([s * .022, .012, .176], [.005, .005, .004], c2, { k: 0, ln: 0 }); });
        if (a.jaw > .12) { q.ell([0, -.045, .16], [.062, .014 + a.jaw * .022, .028], '#7a2f5c', { k: 0 }); q.ell([0, -.055 - a.jaw * .01, .168], [.036, .009, .022], '#f28ab0', { k: 0 }); } else for (let i = 0; i < 9; i++) { const g = (i - 4) / 4; q.ell([g * .072, -.036 + g * g * .016, .184 - g * g * .032], [.009, .0042, .006], '#4a4a90', { k: 0, ln: 0 }); }
        for (let i = 0; i < 7; i++) { const g = -1.2 + i * .4; q.ell([sin(g) * .028 + .007, .072 + cos(g) * .024, .078 - cos(g) * .012 + .012], [.0085, .0085, .008], LU, { em: 1, k: .003, ln: 0 }); }
      }, 1.1));
    });
  } },
};
