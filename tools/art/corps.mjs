// Squelette de pixel par orientation et vêtements : v = 's' (face), 'n' (dos), 'e' (profil droit). Mesures en pixels (32 = 1 unité).
import { Dessin, Grand, rampe, mel } from './trait.mjs'; import { visage } from './visage.mjs';
const { sin, cos, max, min, abs, round, PI } = Math, TAU = PI * 2;
export const PEAUX = [['#7a3f3a', '#d9966f', '#f5c79c', '#ffe2bd'], ['#6a3430', '#c07a50', '#e0a06c', '#f4c08c'], ['#4e2828', '#93583a', '#bb7a50', '#d69a6c'], ['#331a22', '#643a2c', '#8a5538', '#aa7350'], ['#84505a', '#dda894', '#f8dcc8', '#fff0e2']].map(r => r.map(c => parseInt(c.slice(1), 16)));
const ik = (a, b, l1, l2, s) => { let dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || .01, m = min(d, l1 + l2 - .01), u = (l1 * l1 - l2 * l2 + m * m) / (2 * m), h = Math.sqrt(max(0, l1 * l1 - u * u)); return [a[0] + dx / d * u - dy / d * h * s, a[1] + dy / d * u + dx / d * h * s]; };
/** pas : appui (le pied recule au sol) puis envol ; renvoie [avant, hauteur, appui] */
const pas = (t, A, L, ap) => { t = ((t % 1) + 1) % 1; if (t < ap) return [A * (1 - 2 * t / ap), 0, 1]; const u = (t - ap) / (1 - ap); return [A * (-1 + 2 * (u * u * (3 - 2 * u))), L * sin(u * PI) ** .8, 0]; };
export class Corps {
  constructor(o, v, a = {}, W = 64, H = 84) {
    const c = this.o = { H: 52, hh: 14, hw: 6, cou: 2, ep: 9, th: 8, ta: 7, ha: 7, ja: 24, pr: 5, br: 2.6, jb: 3.2, ve: 0, vo: 0, peau: 0, ecart: 3.6, ...o }; this.v = v; this.a = a; this.d = a.gros ? new Grand(96, 112, a.gros) : new Dessin(W, H); this.P = PEAUX[c.peau];
    const w = this.w = a.walk ? 1 : 0, r = this.r = a.run ? 1 : 0, t = this.t = a.t ?? 0, A = r ? 11 : c.pasL ?? 6.5, hf = r ? 7 : c.pasH ?? 3, ap = r ? .42 : .56, f = v === 's' ? 1 : v === 'n' ? -1 : 0;
    // pieds : z vers l'avant du personnage
    this.pied = [-1, 1].map(s => { const [z, y, app] = w ? pas(t + (s > 0 ? .5 : 0), A, hf, ap) : [s * (c.pose1 ?? .8) * (f ? 0 : 1.6), 0, 1]; return { s, z, y, app }; });
    const haut = w ? (r ? 2 * abs(sin(t * TAU)) : abs(sin(t * TAU + .5)) * 1.3) : 0, res = w ? 0 : [0, 0, 1, 1][round(t * 4) & 3];
    this.dx = w && f ? round(sin(t * TAU) * (r ? 1 : .8)) * 0 : 0; this.bob = round(haut) - (r ? 2 : w ? 1 : 0); this.res = res;
    this.yh = c.ja + this.bob; this.yc = c.H - c.hh - c.vo + this.bob - res; this.ys = this.yc - c.cou + (c.vo ? 1 : 0); this.pen = f ? 0 : (r ? 3 : w ? 1 : 0) + c.vo * .9;
    this.f = f; this.bal = w ? cos(t * TAU) : 0; this.lag = w ? cos(t * TAU - 1) : 0; this.xc = round(this.pen * 1.15) + (c.avance ?? 0) * (f ? 0 : 1); if (a.gros) this.d.cadre(0, round(this.yc) + 5.4 + (c.cadre ?? 0));
  }
  /** (x latéral, y, z avant) → écran */
  pr(x, y, z = 0) { return this.f ? [x * (this.f > 0 ? 1 : -1), y - z * .22 * this.f] : [z + x * .22, y]; }
  /** torse penché : décalage horizontal à la hauteur y (profil) */
  inc(y) { return this.f ? 0 : this.pen * max(0, min(1.2, (y - this.yh) / max(1, this.ys - this.yh))); }
  jambes(q = {}) { const { o: c, d, f } = this; for (const p of this.pied) { const s = p.s, loin = f ? 0 : s > 0, h = this.pr(s * c.ha * .5, this.yh, 0), e = this.pr(s * (c.ecart), p.y + 3, p.z), lg = this.yh / 2, prof = f ? (p.z * f > 0 ? 1 : 0) : loin ? 0 : 2;
      const k = f ? [(h[0] + e[0]) / 2 + s * f * .4, (h[1] + e[1]) / 2 + (this.w ? p.y * .5 : 0)] : ik(h, e, lg * .52, lg * .52, 1);
      const cp = q.c ?? '#4a4668', cb = q.b ?? '#6a4030', hb = q.hb ?? 7, bf = q.bouffe ?? 0, sm = q.semelle;
      d.a(10 + prof, () => { d.forme(d.membre([h, k, e], [c.jb + .3 + bf, c.jb + bf, c.jb - .4 + bf * .2]), loin ? mel(cp, '#1c1430', .22) : cp, { om: 1, motif: q.motif });
        if (q.nu) { const m = d.membre([k, e], [c.jb - .3, c.jb - .7]); d.forme(m, this.P, { om: 1 }); }
        // botte : tige puis pied, semelle à plat
        const cc = loin ? mel(cb, '#1c1430', .22) : cb, dirz = f ? 0 : 1, L = [0, 1].map(i => { const u = min(1, hb / max(1, k[1] - e[1] + 3)); return i ? e : [e[0] + (k[0] - e[0]) * u, e[1] + (k[1] - e[1]) * u]; }), X = round(e[0]), Y = round(e[1] - 3), lp = q.lp ?? 0;
        if (hb > 3) { d.forme(d.membre(L, [c.jb + .1, c.jb - .3]), cc, { om: 1 }); if (q.rev) { const R = d.membre([L[0], [L[0][0], L[0][1] - .1]], [c.jb + .7, c.jb + .7]); d.forme(d.et(R, (x, y) => abs(y - L[0][1]) < 1.6), q.rev, { om: 1 }); } }
        const lev = p.app || !this.w ? 0 : 1, w2 = round(c.jb - .2); if (f) { const m = d.bande([[Y + (f > 0 ? 4 : 3), X - w2 + 1, X + w2 - 1], [Y + 2, X - w2, X + w2], [Y, X - w2 + (f > 0 ? 0 : 1), X + w2 - (f > 0 ? 0 : 1)]]); d.forme(m, cc, { om: 1 }); if (sm) for (let x = X - w2 + 1; x < X + w2; x++) d.px(x, Y, sm); }
        else { const av = p.z < -2 && this.w ? -1 : 0, m = d.poly([[X - w2 - .4, Y + 5], [X + w2 - .5, Y + 5], [X + w2 + 2.4 + lp, Y + 2 + (lev && p.z > 0 ? 2 : 0)], [X + w2 + 2.6 + lp, Y - .4 + (lev && p.z > 0 ? 2 : 0)], [X - w2 - .4, Y - .4 + (av && lev ? 2 : 0)]]); d.forme(m, cc, { om: 0, ob: 1 }); } }); } return this; }
  /** torse : rangées [hauteur 0 (hanche) … 1 (épaule), demi-largeur face, dos, ventre] */
  torse(c, q = {}) { const { o, d, f } = this, yb = this.yh - (q.bas ?? 1), yt = this.ys, ve = o.ve, R = u => f ? o.ha + (u < .45 ? (o.ta - o.ha) * u / .45 : (o.th - o.ta) * (u - .45) / .45) : 0;
    const L = f ? [[yb, -o.ha - ve * .35, o.ha + ve * .35], [yb + (yt - yb) * .4, -o.ta - ve * .7, o.ta + ve * .7], [yb + (yt - yb) * .75, -o.th - ve * .2, o.th + ve * .2], [yt - 1, -o.ep + 1, o.ep - 1], [yt, -o.ep + 3, o.ep - 3], [yt + 1, -3, 3]]
      : [[yb, -o.pr * .8, o.pr * .7 + ve * .7], [yb + (yt - yb) * .35, -o.pr * .75, o.pr * .7 + ve * 1.2], [yb + (yt - yb) * .72, -o.pr - o.vo * .25, o.pr * .95 + ve * .5], [yt - 1, -o.pr * .8 - o.vo * .2, o.pr * .7], [yt + 1, -2, 2.4]].map(([y, a, b]) => [y, a + this.inc(y), b + this.inc(y)]);
    d.a(q.z ?? 20, () => { this.mt = d.forme(d.bande(L), c, { om: q.om ?? 2, ob: 0, lu: q.lu ?? 1, motif: q.motif }); q.apres?.(this.mt, yb, yt); }); return this; }
  /** jupe, robe ou pans de manteau : de y0 (rel. hanche) à y1 (absolu) */
  jupe(c, y0, y1, l0, l1, q = {}) { const { d, f, o } = this, yt = this.yh + y0, n = q.plis ?? 3, sw = this.lag * (this.r ? 2.2 : 1.2), tr = this.w ? (f ? 0 : -(this.r ? 4 : 1.6)) : 0, ve = o.ve, zz = this.w ? this.pied.map(p => p.z) : [0, 0], av = max(...zz) * .55, ar = min(...zz) * .55, k = f ? 1 : .74;
    const x0 = f ? -l0 - ve * .5 : -l0 * k, x1 = f ? l0 + ve * .5 : l0 * k + ve, X0 = f ? -l1 + sw * .5 : min(-l1 * k + tr, ar - 3), X1 = f ? l1 + sw * .5 : max(l1 * k + tr * .5, av + 2);
    d.a(q.z ?? 18, () => { const m = d.bande([[y1, X0, X1], [y1 + (yt - y1) * .4, x0 + (X0 - x0) * .75, x1 + (X1 - x1) * .75], [yt, x0, x1]]), m2 = d.et(m, (x, y) => y > y1 + (((x + 40 + round(sw)) % 5) < 2 ? 0 : -1) && !(q.ouv && f > 0 && abs(x - sw * .3) < q.ouv * (yt - y) / (yt - y1) - .5)), R = rampe(c);
      d.forme(m2, c, { om: q.om ?? 2, lu: 0, motif: (x, y, t) => { if (q.lis && y <= y1 + (q.lh ?? 2)) return [q.lis, t]; return q.motif?.(x, y, t); } });
      for (let i = 0; i < n; i++) { const u = (i + .5) / n * 2 - 1, xa = (x0 + x1) / 2 + (x1 - x0) / 2 * u * .8, xb = (X0 + X1) / 2 + (X1 - X0) / 2 * u * .86 + sw * .4; d.ligne(xa + (xb - xa) * .28, yt + (y1 - yt) * .28, xb, y1 + (q.lis ? (q.lh ?? 2) + 1 : 1), R[1], m2); if (i < n - 1 && l1 > 8) d.ligne(xa + (xb - xa) * .6 + 1, yt + (y1 - yt) * .6, xb + 1, y1 + (q.lis ? 4 : 2), R[0], m2); } q.apres?.(m2, yt, y1, sw); }); return this; }
  /** bras : poses relatives à l'épaule ; q.m = [x latéral, y, z] absolu de la main */
  bras(c, q = {}) { const { o, d, f } = this; this.main = this.main ?? {}; for (const s of [-1, 1]) { const loin = f ? 0 : s > 0, ep = this.pr(s * (o.ep - 1.6), this.ys - 2.4, 0), al = o.al ?? (this.ys - this.yh) * .42 + 3; ep[0] += this.inc(this.ys - 2) * (f ? 0 : 1);
      let sw = this.w ? -this.bal * -s * (this.r ? 9 : 6) : 0, m = [s * (o.ep + (o.brE ?? .4)), this.ys - 2.4 - al * 1.95 + (this.w ? abs(sw) * (this.r ? .75 : .12) : 0), sw + (f ? 0 : .8)], cd = 1; if (this.r) m[0] -= s * 1.5; const g = this.a.main && s < 0 ? { m: [-o.ep * .55, this.ys - 3 + this.a.main * 5, 5 + this.a.main * 7] } : !this.w || q.fixe?.[s] ? q[s < 0 ? 'd' : 'g'] ?? {} : {}; if (g.m) m = g.m;
      const M = this.pr(...m); M[0] += this.inc(m[1]) * (f ? 0 : 1); const di = Math.hypot(M[0] - ep[0], M[1] - ep[1]), l2 = f && !g.m ? di * .507 : f && !g.dv ? min(al, di * .7) : al, k = f ? ik(ep, M, l2, l2, (s * f > 0 ? 1 : -1) * (g.cd ?? 1)) : ik(ep, M, al, al, -(g.cd ?? 1)); this.main[s] = M;
      const dv = f ? m[2] * f > 2.5 || g.dv && f > 0 : 0, z = g.z ?? (f ? (f < 0 && g.dv ? 8 : dv ? 34 : 24) : loin ? 6 : 32), cc = loin ? mel(c, '#1c1430', .22) : c, br = o.br;
      d.a(z, () => { const P = loin ? this.P.map(x => mel(x, '#2a1838', .18)) : this.P, G = q.gant ? rampe(q.gant) : P, L = q.long ?? 1; if (L < 1) d.forme(d.membre([k, M], [br - .3, br - .7]), P, { om: 1 });
        { const nx = M[0] - k[0], ny = M[1] - k[1], nn = Math.hypot(nx, ny) || 1; d.forme(d.rond(M[0] + nx / nn * .9, M[1] + ny / nn * .9, br - .25, br), G, { om: 1 }); }
        const fin = L < 1 ? [ep, L > .45 ? k : [ep[0] + (k[0] - ep[0]) * L * 2, ep[1] + (k[1] - ep[1]) * L * 2]] : [ep, k, [k[0] + (M[0] - k[0]) * .72, k[1] + (M[1] - k[1]) * .72]], e = q.large ?? 0; const A = fin.at(-1), B = fin.at(-2), nl = Math.hypot(A[0] - B[0], A[1] - B[1]) || 1, ux = (A[0] - B[0]) / nl, uy = (A[1] - B[1]) / nl, lp = q.lp ?? 1;
        const ms = d.et(d.membre(L < 1 ? fin : [...fin.slice(0, -1), [A[0] + ux * 1.2, A[1] + uy * 1.2]], L < 1 ? [br + .5, br + .3] : [br + .5, br, br + .1 + e]), (x, y) => L < 1 || (x - A[0]) * ux + (y - A[1]) * uy < 1.2 + e * .5);
        d.forme(ms, cc, { om: 1, lu: 0, motif: q.poi ? (x, y, t) => (x - A[0]) * ux + (y - A[1]) * uy > .2 + e * .5 - lp ? [q.poi, t] : null : null });
        q.apres?.(s, ep, k, M, loin); }); } return this; }
  /** tête : crâne par rangées, du menton au sommet */
  tete(q = {}) { const { o, d, f, P, a } = this, C = CRANES[o.crane ?? 'ovale'], n = o.hh, X = this.X = f ? 0 : this.xc, Y = this.Y = round(this.yc), rg = (t, u) => { const i = u * (t.length - 1), k = i | 0; return t[k] + ((t[k + 1] ?? t[k]) - t[k]) * (i - k); }, hw = o.hw;
    if (d.k && o.barbu) d.a(48.6, () => b0.bouche?.()); const b0 = this; if (d.k) d.a(19.5, () => { const N = d.bande([[this.ys - 3, -3.1, 3.1], [this.ys, -2.5, 2.5], [Y + 5, -2.4, 2.4]]); d.forme(N, P, { om: 1 }); d.forme(d.et(N, (x, y) => y > Y - 1.5 + x * .12 && abs(x) < 2.5), P[1], { trait: 0, om: 0, motif: () => P[1] });  }); d.a(38, () => { if (!d.k) d.forme(d.bande([[this.ys - 1, X * .8 - 2.6, X * .8 + 2.4], [Y + 3, X - 2.6, X + 2.4]]), P, { om: 4 });
      if (d.k) return visage(this, C, q); const L = []; for (let i = 0; i < n; i++) { const u = i / (n - 1); if (f) { const w = max(1, round(hw * rg(C.f, u))); L.push([Y + i, X - w, X + w]); } else L.push([Y + i, X - round(hw * rg(C.d, u)), X + round(hw * rg(C.p, u) + ([round(n * .29), round(n * .29) + 1].includes(i) ? (o.nez ?? 1) : i === round(n * .29) + 2 && (o.nez ?? 1) > 1 ? 1 : 0))]); }
      const m = this.mc = d.vide(); for (const [y, a, b] of L) for (let x = a; x <= b; x++) { const k = d.i(x, y); if (k >= 0) m[k] = 1; } d.forme(m, P, { om: f > 0 ? 1 : 0, ob: 0 }); const ye = Y + round(n * .36), h = a.hum ?? {};
      if (f > 0) { for (const s of [-1, 1]) { const x = s * hw; if (!o.sansOreille) { d.forme(d.rond(x + s, ye + .5, 1.6, 2.1), P, { om: 0 }); d.px(x + s, ye, P[1]); } oeil(this, s, s * round(hw * .52), ye, h); }
        d.px(1, Y + round(n * .27), P[1]); if ((o.nez ?? 1) > 1) { d.px(0, Y + round(n * .27), P[1]); d.px(1, Y + round(n * .27) + 1, P[1]); d.px(0, Y + round(n * .27) + 1, P[3]); }
        const yb = Y + max(2, round(n * .14)); if (!o.sansBouche) { const b = mel(P[1], P[0], .55); for (let x = -1; x <= 1; x++) d.px(x, yb, b); if (o.sourit) { d.px(-2, yb + 1, b); d.px(2, yb + 1, b); } } if (o.joues) for (const s of [-1, 1]) { d.px(s * (hw - 1), ye - 2, mel(P[2], '#e8604a', .38)); d.px(s * (hw - 2), ye - 2, mel(P[2], '#e8604a', .26)); }
        if (o.rides) for (const s of [-1, 1]) { d.px(s * (hw - 1), ye - 1, P[1]); d.px(s * (round(hw * .5)), ye - 2, P[1]); d.px(s * 3, yb + 1, P[1]); } if (o.taches) for (const s of [-1, 1]) { d.px(s * 3, ye - 2, P[1]); d.px(s * 5, ye - 2, P[1]); } }
      else if (!f) { const fx = X + round(hw * rg(C.p, .42)) - 1, I = rampe(o.iris ?? '#5a3a2a'); if (!h.ferme && !a.clin) { d.px(fx - 1, ye + 1, I[0]); d.px(fx - 1, ye, I[0]); d.px(fx - 1, ye - 1, I[2]); d.px(fx - 2, ye + 1, I[0]); d.px(fx - 2, ye, '#ffffff'); d.px(fx - 3, ye + 1, P[0]); if (o.cils) d.px(fx - 3, ye + 2, P[0]); } else { d.px(fx - 1, ye, P[0]); d.px(fx - 2, ye, P[0]); d.px(fx - 3, ye, P[1]); } const cs = rampe(o.sourcil ?? o.poil ?? '#4a2a20')[1]; for (let i = 1; i < 4; i++) d.px(fx - i, ye + 3, cs);
        const yb = Y + max(2, round(n * .14)), bx = X + round(hw * rg(C.p, .14)); d.px(bx - 1, yb, mel(P[1], P[0], .55)); d.px(bx - 2, yb, mel(P[1], P[0], .55)); if (o.joues) d.px(fx - 3, ye - 2, mel(P[2], '#e8604a', .38)); if (o.rides) { d.px(fx - 4, ye - 1, P[1]); d.px(bx - 3, yb + 1, P[1]); }
        if (!o.sansOreille) { d.forme(d.rond(X - 1.2, ye + .4, 1.6, 2.2), P, { om: 0 }); d.px(X - 1, ye, P[1]); } } q.apres?.(m, X, Y); });
    return this; }
  image() { this.d.rendre(); this.d.finir(); return this.d; }
}
function oeil(b, s, x, y, h) { const { d, P, o, a } = b, I = rampe(o.iris ?? '#5a3a2a'), S = rampe(o.sourcil ?? o.poil ?? '#4a2a20')[1], ys = y + 3 + (o.sourcilH ?? 0); for (let i = -1; i <= 1; i++) d.px(x + i, ys + (o.dur ? (i * s < 0 ? -1 : 0) : i * s > 0 ? 0 : 0), S); if (o.epais) for (let i = -1; i <= 1; i++) d.px(x + i, ys + 1, S);
  if (a.clin || h.ferme) { for (let i = -1; i <= 1; i++) d.px(x + i, y, P[0]); return; } const B = o.blanc ?? '#ffffff'; if (!o.petit) for (let i = -1; i <= 1; i++) d.px(x + i, y + 1, I[0]); d.px(x - s, y, I[0]); d.px(x, y, I[0]); d.px(x + s, y, B); d.px(x - s, y - 1, I[2]); d.px(x, y - 1, I[2]); d.px(x + s, y - 1, mel(B, P[1], .35)); if (!o.petit) d.px(x + (s > 0 ? -1 : 0), y, I[3]); if (o.cils) d.px(x + s * 2, y + 2, I[0]); }
/** profils de crâne, du menton (0) au sommet (1) : f demi-largeur de face, d arrière et p avant en profil */
export const CRANES = {
  ovale: { f: [.4, .72, .88, .96, 1, 1, 1, 1, 1, .97, .9, .74, .42], d: [0, .1, .35, .7, .95, 1.1, 1.15, 1.15, 1.12, 1.05, .9, .66, .3], p: [.72, .9, .88, .92, .96, .9, .88, .94, .95, .9, .78, .55, .2] },
  fin: { f: [.28, .5, .7, .84, .95, 1, 1, 1, 1, .96, .88, .72, .4], d: [0, 0, .25, .6, .9, 1.08, 1.15, 1.18, 1.14, 1.06, .9, .66, .3], p: [.7, .84, .84, .9, .94, .88, .86, .92, .93, .88, .76, .54, .2] },
  carre: { f: [.72, .92, 1, 1, 1, 1, .98, .97, .96, .93, .87, .74, .5], d: [.2, .5, .75, .92, 1, 1.05, 1.08, 1.1, 1.06, 1, .88, .68, .4], p: [.95, 1.08, 1, 1, .98, .9, .9, .98, .97, .9, .78, .58, .3] },
  rond: { f: [.5, .82, .97, 1, 1, 1, 1, 1, 1, .98, .92, .78, .48], d: [.05, .3, .6, .85, 1.02, 1.14, 1.2, 1.2, 1.16, 1.08, .94, .7, .36], p: [.66, .86, .9, .95, .96, .92, .9, .94, .96, .92, .82, .6, .26] },
  long: { f: [.42, .64, .78, .88, .94, .98, 1, 1, .98, .95, .88, .74, .46], d: [0, .1, .4, .7, .92, 1.05, 1.1, 1.12, 1.08, 1, .88, .66, .34], p: [.8, .96, .9, .92, .96, .88, .86, .92, .92, .86, .74, .52, .2] },
};
