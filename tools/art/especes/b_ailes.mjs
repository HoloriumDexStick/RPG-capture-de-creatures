import { sin, cos, abs, max, min, PI, TAU, leaf, mix } from '../kit.mjs'; import { poil, ecaille, laine, plume, pli } from '../sculpt2.mjs'; import { corps } from '../anime.mjs'; import { oreille, meches, foulee, joint, ik, doigts, L3, plus } from '../squelette.mjs';
const RAD = PI / 180;
/** patte d'oiseau : cuisse emplumée, tarse écailleux, trois doigts devant et un derrière */
export function patteOiseau(b, h, f, col, tarse, o = {}) { const ch = plus(f, [0, o.ht ?? .11, -(o.rec ?? .035)]); b.cap(h, ch, o.rc ?? .05, .02, col, { k: .03 }); b.cap(ch, plus(f, [0, .016, 0]), o.r ?? .0125, o.r ?? .0125, tarse, { k: .004, rel: null }); const l = o.l ?? .06, lv = o.serre ?? 0; for (const [dx, dz] of [[-.6, .85], [0, 1], [.6, .85], [0, -.7]]) { const e = plus(f, [dx * l * (1 - lv * .5), .009 - lv * .035, dz * l * (1 - lv * .4)]); b.cap(plus(f, [0, .014, 0]), e, .0115, .009, tarse, { k: .004, rel: null }); b.cap(e, plus(e, [dx * .012, -.004 - lv * .01, dz * .018]), .0065, .001, '#3a2a30', { k: 0, rel: null }); } }
/**
 * Aile fonctionnelle : humérus, avant-bras, main. ouv 0 repliée contre le corps … 1 déployée ; bat battement (deg).
 * Rémiges primaires sur la main, secondaires sur l'avant-bras, couvertures par-dessus.
 */
export function aile(b, s, ep, L, cols, o) { const w = Math.max(0, min(1.25, o.ouv)), k = min(1, w), [C0, C1, C2, BD] = cols;
  if (k < .24) { // repliée : l'aile épouse le flanc, les rémiges se superposent vers la croupe
    b.at(ep, [(o.pli ?? 38) - k * 40, s * -6, s * (6 + k * 60 + (o.bat ?? 0) * .35)], q => { const H = L * .62; q.ell([s * L * .02, -H * .38, -L * .02], [L * .085, H * .52, L * .2], C0, { k: .02, rel: plume(.012, L * .15, L * .14, [0, -1, -.1]), pat: l => l.y > .5 ? mix(C0, '#ffffff', .12) : null });
      for (let i = 0; i < 6; i++) { const t = i / 5; leaf(q, [s * (L * .085 - i * .003), -H * (.42 + t * .1), L * (.12 - t * .22)], [s * L * (.05 - t * .03), -H * (1.0 + t * .42), L * (.05 - t * .16)], L * .058, [0, .15, 1], i % 2 ? C1 : C2, { th: .008, pat: l => abs(l.y) < .035 ? { c: C2, d: -1 } : null }); }
      for (let i = 0; i < 4; i++) leaf(q, [s * L * .1, -H * .22, L * (.13 - i * .09)], [s * L * .1, -H * .66, L * (.09 - i * .085)], L * .055, [0, .1, 1], i % 2 ? C0 : mix(C0, '#ffffff', .15), { th: .009 }); }); return; }
  const bat = (o.bat ?? 0) * RAD, el = (k * 28 - 62 * (1 - k)) * RAD + bat, dir = (e, r) => [s * cos(e) * cos(r), sin(e) * cos(r), -sin(r)]; // élévation, recul
  const r1 = (1 - k) * 62 * RAD + 12 * RAD, r2 = (1 - k) * 96 * RAD - 14 * RAD * k, r3 = (1 - k) * 78 * RAD + 22 * RAD * k, l1 = L * .3, l2 = L * .34, l3 = L * .2, v = (p, d, l) => p.map((x, i) => x + d[i] * l);
  const d1 = dir(el, r1), co = v(ep, d1, l1), e2 = el * .55 + bat * .5, d2 = dir(e2, r2), po = v(co, d2, l2), d3 = dir(e2 * .7 + bat * .35, r3), ma = v(po, d3, l3), bas = [0, -(1 - k * .75) - .05, -.45 - .5 * k];
  const pl = (p, d, l, lg, c, i) => { const n = Math.hypot(...d), q = v(p, d, l / n), m = L3(p, q, .5), sd = [d[1] * .2 * s, k > .5 ? -.15 : .1, 1].map((x, j) => j === 0 ? s * (abs(d[2]) / n + .15) * (k > .3 ? 1 : .35) : x * (j === 2 ? (abs(d[0]) / n + .12) : 1)), z = Math.hypot(...sd); void m; leaf(b, p.map((x, j) => x + (j === 1 ? -i * .0016 : 0)), q, lg, sd.map(x => x / z), c, { th: .0065, k: .002, pat: t => abs(t.y) < .03 ? { c: C2, d: -1 } : BD && t.e < .008 ? BD : null }); };
  const nP = 6, nS = 6; for (let i = 0; i < nP; i++) { const t = i / (nP - 1), p = L3(po, ma, .15 + t * .85), a2 = [d3[0] * (.35 + t * .95), d3[1] * (.3 + t) - (1 - t) * .35 * k, d3[2] - (1 - t) * .75 * k]; pl(p, k > .05 ? a2.map((x, j) => x * k + [s * .05, -.35, -1][j] * (1 - k)) : [s * .05, -.35, -1], L * (.3 + .2 * k + t * .1), L * .052, i % 2 ? C1 : C2, i); }
  for (let i = 0; i < nS; i++) { const t = i / (nS - 1), p = L3(co, po, t); pl(p, [d2[0] * .18 * k, -.25 - .1 * k, -.9], L * (.33 + .05 * t), L * .058, i % 2 ? C1 : C0, i + nP); }
  b.cap(ep, co, L * .085, L * .07, C0, { k: .03 }); b.cap(co, po, L * .066, L * .05, C0, { k: .02 }); b.cap(po, ma, L * .048, L * .024, C0, { k: .014 });
  for (let i = 0; i < 7; i++) { const t = i / 6, p = t < .45 ? L3(ep, co, .35 + t * 1.4) : L3(co, po, (t - .45) / .55); pl(plus(p, [s * .008, .004, 0]), [d2[0] * .15 * k + s * .06, -.4, -.8], L * .19, L * .05, i % 2 ? C0 : mix(C0, '#ffffff', .18), 0); }
  void bas; }
export default {
  // Plumiau — oisillon du vent. Passereau : corps en goutte penché, tarses fins, bec conique, ailes à trois segments, huppe-girouette.
  Plumiau: { ech: 132, w: 192, draw(b, a) {
    const c = '#6cc3c6', D = '#2f7391', D2 = '#245a78', L = '#f6f7e6', O = '#ee9a36', y = .33 + a.s * .007 + (a.walk ? abs(sin(a.t * TAU * 2)) * .03 : 0), C = corps(a, [0, .2, 0]), pf = 1 + a.x2 * .13, P = plume(.013 + max(0, a.x2) * .012, .075, .06, [0, -.35, -1]);
    b.peau(P, b => b.sym(s => { const [mz, my] = foulee(a, s > 0 ? 0 : .5, .07, .06); patteOiseau(b, C.p([s * .06, y - .07, -.02]), [s * .068, a.ay + my, .03 + a.az + mz], c, O, { serre: min(1, a.ay * 6) }); }));
    C.at(b, b => b.peau(P, b => {
      const pat = l => l.Z > .015 - (l.Y - y) * .15 && l.Y < y + .05 + abs(l.X) * .25 ? L : l.Y > y + .1 ? null : null;
      b.ell([0, y - .015, .03], [.148 * pf, .15 * pf, .165 * pf], c, { k: .05, pat }); b.ell([0, y - .01, -.1], [.105 * pf, .1, .14], c, { k: .06, pat: l => l.y < -.55 ? L : null });
      for (let i = 0; i < 5; i++) { const g = i - 2; leaf(b, [g * .012, y + .005 - abs(g) * .006, -.19], [g * (.03 + a.x2 * .028) + a.lt * .002, y - .01 + a.tp * .006 - a.le * .003 - abs(g) * .01, -.39 - (2 - abs(g)) * .022 + a.x3 * .24], .03, [1, 0, 0], g & 1 ? D2 : D, { th: .007, pat: l => abs(l.y) < .035 ? { c: D2, d: -1 } : l.x < -.72 ? L : null }); }
      b.sym(s => aile(b, s, [s * .125, y + .07, .07], .4, [D, '#4d9fb4', D2, null], { ouv: a.x1, bat: a.tw + a.s * 2 + (a.walk ? a.c * 5 : 0) - a.le * .5 }));
      const hy = y + .165 - max(0, a.hd) * .0012; b.cap([0, y + .06, .05], [0, hy - .03, .07 + a.hz * .6], .11, .095, c, { k: .05, pat: l => l.z > .35 ? L : null });
      b.at([0, hy, .085 + a.hz], [a.s * 1 + a.hd + a.atk * 24, a.hy, a.hr], q => {
        q.ell([0, 0, 0], [.118, .108, .118], c, { k: .035, rel: plume(.007, .05, .045), pat: l => l.y < -.2 && l.z > .1 ? L : l.y > .55 && abs(l.x) < .5 ? D : null });
        q.sym(s => { q.ell([s * .062, -.012, .075], [.045, .042, .03], L, { k: .02, rel: null }); q.oeil([s * .068, .012, .082], [s * .78, .06, 1], [.03, .032], { col: '#2d5f86', pup: .58 }); q.ell([s * .085, -.035, .072], [.02, .012, .01], '#f29a86', { k: .004, rel: null, ln: 0 }); q.cap([s * .03, .05, .1], [s * .085, .056, .06], .009, .006, D, { k: .004, rel: null }); });
        const j = a.jaw; q.cap([0, -.012 + j * .012, .1], [0, -.022 + j * .032, .188], .031, .004, O, { k: .003, rel: null, gl: .08, pat: l => l.y < -.35 ? { c: O, d: -1 } : null }); q.cap([0, -.026, .1], [0, -.034 - j * .058, .16], .022, .005, '#cf7424', { k: .003, rel: null }); if (j > .2) q.ell([0, -.026, .112], [.018, .012, .03], '#8a2f3c', { k: 0, rel: null });
        for (let i = 0; i < 5; i++) { const up = 1 + a.gl * .18 + a.x2 * .22, z = .035 - i * .026, g = a.w(i * .1) * .011 + a.lt * .002, r = a.er * .0011 + a.le * .0012; q.tube([[0, .092, z], [g * .6, .155 * up, z - .012 - r], [g, (.225 - i * .014) * up - r * 1.4, z - .004 - i * .012 - r * 2], [g * 1.6, (.25 - i * .022) * up - r * 2, z + .035 - i * .018 - r * 2]], t => .0135 * (1 - t * .15) * (t > .86 ? .75 : 1), i % 2 ? L : D, { k: .005, rel: null, n: 6 }); }
      });
    }));
  } },
  // Hiboulette — chouette somnolente. Strigidé : tête large et disque facial, corps trapu, serres emplumées, grandes ailes, bonnet de nuit.
  Hiboulette: { ech: 128, w: 192, draw(b, a) {
    const c = '#8f78c4', D = '#5c468f', D2 = '#46336f', L = '#eadcf4', O = '#e8a23c', off = a.x2 > .5, y = .3 + a.s * .009 + (a.walk ? abs(sin(a.t * TAU * 2)) * .02 : 0), C = corps(a, [0, .14, 0]), P = plume(.016, .08, .075, [0, -1, -.35]);
    b.peau(plume(.008, .045, .045, [0, -1, 0]), b => b.sym(s => { const [mz, my] = foulee(a, s > 0 ? 0 : .5, .055, .05); patteOiseau(b, C.p([s * .075, y - .13, .01]), [s * .082, a.ay + my, .045 + a.az + mz], L, O, { ht: .07, rc: .062, r: .03, rec: .01, l: .058, serre: min(1, a.ay * 5) }); }));
    C.at(b, b => b.peau(P, b => {
      const chev = l => { if (l.z < .12) return null; const u = l.Y * 17, r = Math.floor(u), v = l.X * 13 + (r & 1) * .5, w = v - Math.floor(v) - .5, h = u - r; return h < .52 - abs(w) * .75 ? c : L; };
      b.ell([0, y, 0], [.198 * (1 + a.s * .02), .19, .178], c, { k: .05, pat: chev }); b.ell([0, y - .075, -.015], [.178, .125, .165], c, { k: .05, pat: chev });
      for (let i = 0; i < 5; i++) { const g = i - 2; leaf(b, [g * .02, y - .08, -.11], [g * .042 + a.lt * .0015, y - .24 + a.tp * .004 - a.le * .002, -.2 - (2 - abs(g)) * .012], .036, [1, 0, 0], g & 1 ? D : D2, { th: .008, pat: l => (l.Y * 26) % 1 > .5 ? c : null }); }
      b.sym(s => aile(b, s, [s * .172, y + .1, .02], .47, [D, '#7a62b0', D2, null], { ouv: a.x1, bat: a.tw + a.s * 1.5 - a.le * .5 }));
      const hy = y + .19 - max(0, a.hd) * .0016; b.at([0, hy, .035 + a.hz], [a.s * 1.4 + a.hd + a.atk * 18, a.hy, a.hr], q => {
        q.ell([0, 0, 0], [.196, .15, .16], c, { k: .045, rel: plume(.01, .06, .06, [0, .1, -1]) });
        // disque facial : deux cuvettes bordées de plumes raides
        q.sym(s => { q.ell([s * .076, -.012, .105], [.09, .096, .05], L, { k: .012, rel: null, rot: [0, s * 20, 0], pat: l => { const r = l.x * l.x + l.y * l.y; return r > .74 ? D : r > .34 && (Math.atan2(l.y, l.x) * 4.4 + 9) % 1 < .28 ? '#cbb6e0' : null; } });
          if (!off) q.oeil([s * .078, -.004, .148], [s * .34, .03, 1], [.04, .03], { st: 'rond', lid: 1 }); else q.oeil([s * .078, .0, .146], [s * .34, .03, 1], [.052, .054], { st: 'rond', col: a.gl > .4 ? '#ffe45a' : '#f2a830', w: '#f6c84a', pup: .62, tilt: .05 });
          q.tube([[s * .05, .09, .1], [s * .12, .125, .07], [s * .185 + a.er * s * .0006, .19 - a.er * .0014 + a.le * .0008, .02]], [.024, .006], D, { k: .012, rel: null, n: 6 }); q.tube([[s * .07, .085, .09], [s * .14, .105, .055], [s * .2, .145 - a.er * .0014, .01]], [.018, .004], D2, { k: .01, rel: null, n: 5 }); });
        if (!off) q.sym(s => { for (let i = 0; i < 7; i++) { const g = (i - 3) / 3; q.ell([s * (.078 + g * .036), -.012 - (1 - g * g) * .016, .15 - abs(g) * .003], [.0082, .0052, .006], D2, { k: .001, rel: null, ln: 0 }); } });
        q.cap([0, .0, .142], [0, -.045 + a.jaw * .008, .168], .02, .005, O, { k: .003, rel: null, gl: .1 }); if (a.jaw > .2) q.cap([0, -.03, .14], [0, -.058 - a.jaw * .02, .15], .014, .004, '#b86f22', { k: 0, rel: null });
        if (!a.x3) { const w = a.lt * .003, u = a.le * .0022; q.tor([0, .112, -.012], .112, .021, '#f4ecd8', { k: .004, rel: laine(.007, .026), rot: [-6, 0, 0] }); q.tube([[0, .12, -.012], [.012, .2, -.03], [.075 + w * .4, .262 + u * .5, -.06], [.165 + w, .205 + u, -.075], [.205 + w * 1.4, .13 + u * 1.5, -.07]], t => .108 * (1 - t) ** .75 + .012, '#4c86cc', { k: .012, rel: null, n: 12, pat: l => (l.t * 6.4) % 1 < .45 ? '#f0cf62' : null }); q.ell([.21 + w * 1.5, .1 + u * 1.6, -.07], .033, '#f8f0dc', { k: 0, rel: laine(.012, .03) }); }
      });
    }));
  } },
  // Abeillon — bourdon ventru. Insecte : tête, thorax velu, abdomen annelé, six pattes à trois segments, quatre ailes nervurées.
  Abeillon: { ech: 124, w: 192, draw(b, a) {
    const J = '#f3b13a', N = '#3a2838', N2 = '#5a3d48', CR = '#fbe3a0', fly = a.ey === 1 && a.x3 > .5 ? 0 : 1, y = .44 + a.s * .028 * fly, C = corps({ ...a, by: a.by * 1 }, [0, .42, 0]), F = poil(.02, .06, .04, [0, -.15, -1]);
    C.at(b, b => {
      b.peau(F, b => { b.ell([0, y, .04], [.13, .13, .125], J, { k: .02, pat: l => l.id > .75 ? CR : null }); meches(b, [0, y - .05, .15], [0, -.5, .8], 11, .06, .024, CR, { ouv: .9 }); });
      const ab = a.x1 * .9, rt = (p, g) => { const d = [p[0], p[1] - y, p[2] + .06], s = sin(-g), c2 = cos(-g); return [d[0], y + d[1] * c2 - d[2] * s * -1 * -1, -.06 + d[2] * c2 + d[1] * s]; }; void rt;
      joint(b, [0, y - .02, -.05], [-a.x1 * 58 - a.le * .4 - 6 + a.s * 3, a.tw * .4 + a.lt * .5, 0], b => { for (let i = 0; i < 6; i++) { const t = i / 5, r = [.112, .148, .156, .138, .102, .058][i]; b.ell([0, y - .018 - t * t * .035, -.1 - i * .058], [r, r * .96, .05], i % 2 ? N : J, { k: .006, rel: poil(.013, .055, .035, [0, -.1, -1]) }); } const p = [0, y - .06, -.415]; b.cap(p, [0, y - .072, -.455 - a.x1 * .06], .021, .002, a.x1 > .6 ? '#fff4d0' : N, { k: .004, gl: .2 }); });
      // six pattes : fémur vers l'extérieur, tibia vers le bas ; la paire arrière porte le pollen
      b.sym(s => { for (let i = 0; i < 3; i++) { const z = .11 - i * .075, sw = a.w(i * .2 + (s > 0 ? 0 : .3)) * .012 + a.le * .0009, g = [s * (.165 + i * .012), y - .085 + sw, z + .02 - i * .03], f = [s * (.135 + i * .02), y - .215 + sw * 1.5 - a.ay * .4, z + .015 - i * .055 + a.fz * (i ? 0 : 1)]; b.cap([s * .07, y - .085, z], g, .02, .017, N, { k: .008 }); b.cap(g, f, .017, i === 2 ? .024 : .011, N, { k: .006 }); b.cap(f, plus(f, [s * .012, -.045, .02]), .009, .005, N2, { k: .003 }); if (i === 2) b.ell(L3(g, f, .72), [.032, .042, .034], '#ffd45c', { k: .008, rel: laine(.01, .024) }); } });
      // ailes : deux paires membraneuses, flou de battement
      b.sym(s => { for (const [L, W, z, an, th] of [[.36, .098, .035, 40, 0], [.235, .07, -.02, 18, 1]]) { const bt = fly ? a.w(a.clip === 'x' ? 0 : 0) : 0, g = (an + (fly ? sin(a.t * TAU * 8 + (th ? .8 : 0)) * 26 : -28) + bt * 0 + a.tw * .3) * RAD, sw = -.42 - th * .25, p = [s * .06, y + .108, z], q = [p[0] + s * cos(g) * L, p[1] + sin(g) * L, p[2] + sw * L]; leaf(b, p, q, W, [s * .28, .12, .95], '#cfeaf6', { th: .0045, k: .003, pat: l => l.e < .009 ? '#5a8fb4' : abs(l.y) < .018 || abs(l.y - .16 * (l.x > 0 ? 1 : .4)) < .016 || (abs(l.x) < .03 && l.y > 0) ? '#86b6d2' : { c: '#def3fa', d: 0 } }); } });
      b.at([0, y + .035 - max(0, a.hd) * .0012, .155 + a.hz], [a.s * 2 + a.hd + 4, a.hy, a.hr], q => {
        q.ell([0, 0, .035], [.118, .115, .1], J, { k: .02, rel: poil(.008, .045, .03, [0, .2, -1]), pat: l => l.y < -.15 && l.z > .25 ? CR : null });
        q.sym(s => { q.ell([s * .087, .016, .062], [.042, .062, .05], '#3a2440', { k: .003, gl: .16, pat: l => l.y < -.45 ? '#6a3f6a' : null }); q.oeil([s * .092, .018, .096], [s * .72, .1, 1], [.03, .038], { st: 'bille', trait: '#2a1830' });
          const e = a.er * .0012 + a.le * .001, u = a.w(s > 0 ? 0 : .15) * .008; q.tube([[s * .035, .1, .085], [s * .05, .168 - e, .125 + e], [s * (.095 + e), .2 + u - e * 2, .185 - e]], [.0115, .009], N, { k: .003, n: 5 }); q.ell([s * (.1 + e), .2 + u - e * 2, .195 - e], [.017, .015, .02], N2, { k: .004 });
          q.cap([s * .02, -.07, .1], [s * (.03 + a.jaw * .02), -.1, .125], .014, .005, N, { k: .003 }); });
        if (a.jaw > .3) q.ell([0, -.062, .122], [.022, .016, .01], '#8a2f3c', { k: 0 }); else for (let i = 0; i < 7; i++) { const g = (i - 3) / 3; q.ell([g * .032, -.052 + g * g * .01, .134 - g * g * .006], [.0068, .004, .005], N, { k: 0, ln: 0 }); }
      });
      void ab;
    });
  } },
};
