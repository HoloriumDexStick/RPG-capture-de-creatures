// Louvio — louveteau de lune. Canidé digitigrade : cage thoracique haute, ventre remonté, jarret marqué, grosses pattes de jeune.
import { sin, cos, abs, max, min, PI, TAU } from '../kit.mjs'; import { poil } from '../sculpt2.mjs'; import { corps } from '../anime.mjs'; import { patte, oreille, meches, foulee, joint } from '../squelette.mjs';
const N = '#4b4478', N2 = '#383160', CR = '#cdbfe6', LU = '#ffe9a0', PA = '#8f7fc4', GR = '#e9e0f4';
export default {
  Louvio: { ech: 122, draw(b, a) {
    const y = .52 + a.s * .006 + (a.walk ? abs(sin(a.t * TAU * 2)) * .014 : 0), C = corps(a, [0, .4, -.05]), P = poil(.03, .13, .062), PF = poil(.016, .085, .05), rs = 1 + a.s * .022;
    b.peau(PF, b => { for (const s of [1, -1]) {
      const q = s > 0 ? 1 : 0, [mz, my] = foulee(a, s > 0 ? 0 : .5, a.run ? .2 : .13, .09), [nz, ny] = foulee(a, s > 0 ? .75 : .25, a.run ? .2 : .13, .08), D = { n: 4, gr: .028 };
      patte(b, C.p([s * .078, y - .02, -.23]), [s * .095, a.ay + ny, -.27 + a.az + nz], [.2, .2, .165], [.088, .05, .031, .026, .036], N, { type: 'ar', sock: PA, bas: poil(.006, .05, .04), doigts: D, inc: .36 + ny * 2 });
      patte(b, C.p([s * .082, y - .03, .15]), [s * .088, a.fy + my + q * a.qy, .175 + a.fz + mz + q * a.qz], [.21, .225, .07], [.075, .046, .034, .03, .038], N, { type: 'av', sock: PA, bas: poil(.006, .05, .04), doigts: D, inc: .1 }); } });
    C.at(b, b => b.peau(P, b => {
      b.ell([0, y - .015, .09], [.13 * rs, .165 * rs, .2], N, { k: .07 }); b.ell([0, y + .015, -.09], [.105, .115, .18], N, { k: .07 }); b.ell([0, y, -.23], [.115, .13, .14], N, { k: .06 });
      b.ell([0, y + .1, .1], [.075, .06, .1], N2, { k: .05 }); // garrot
      b.tube([[0, y + .09, .1], [0, y + .115, -.08], [0, y + .1, -.26]], [.045, .04], N2, { k: .05, n: 6 }); // échine sombre
      // queue : attache basse, courbe en faucille, pointe-lune
      joint(b, [0, y + .06, -.33], [a.tp * .8 - a.le * .7 + a.s * 5, a.tw + a.lt + a.c * 7, 0], b => { const g = t => [0, y + .06 + .33 * t ** 1.4 + .03 * sin(t * 5), -.33 - .25 * sin(t * 2.1)]; b.tube([g(0), g(.25), g(.5), g(.75), g(1), [0, y + .47, -.36]], t => .034 + .068 * sin(min(1, t * 1.08) * PI) ** .9, N, { k: .03, n: 11, rel: poil(.028, .11, .05), pat: l => l.t > .6 + (l.id - .5) * .13 ? { c: LU, em: 1 } : l.t > .5 ? PA : null }); });
      // poitrail et encolure
      b.cap([0, y + .06, .19], [0, y + .24 - max(0, a.hd) * .003, .3 + a.hz * .5], .112, .092, N, { k: .06 });
      for (const [h, z, n, l] of [[.17, .325, 9, .12], [.09, .285, 13, .14], [.0, .245, 11, .13]]) meches(b, [0, y + h - max(0, a.hd) * .002, z], [0, -.95, .3], n, l, .032, GR, { cols: [GR, CR, GR], ouv: .75 });
      const hy0 = y + .315 - max(0, a.hd) * .0035;
      b.at([0, hy0, .335 + a.hz + max(0, a.hd) * .001], [a.s * 1.4 + a.hd, a.hy, a.hr], q => q.at([0, 0, 0], null, q => {
        q.ell([0, 0, 0], [.118, .108, .125], N, { k: .04, rel: PF }); q.ell([0, .055, .045], [.075, .045, .07], N, { k: .04, rel: PF }); // crâne, front
        q.sym(s => { q.ell([s * .062, -.035, .055], [.055, .05, .065], N, { k: .035, rel: PF, pat: l => l.y < .15 ? CR : null }); meches(q, [s * .1, -.045, -.01], [s * .8, -.55, -.35], 7, .105, .024, CR, { cols: [CR, N, GR], ouv: .55 }); });
        q.cap([0, -.012, .09], [0, -.04, .222], .058, .036, N, { k: .03, rel: poil(.005, .05, .035), pat: l => l.y < .12 - l.t * .1 ? GR : null }); // chanfrein
        q.ell([0, -.052, .2], [.043, .027, .043], GR, { k: .02, rel: null }); q.ell([0, -.022, .25], [.026, .02, .018], '#241a30', { k: .004, rel: null, gl: .14 }); // babines, truffe
        const j = a.jaw * 26; joint(q, [0, -.06, .05], [j, 0, 0], q => { q.cap([0, -.066, .06], [0, -.074, .195], .036, .02, GR, { k: .018, rel: null }); if (a.jaw > .1) { q.cap([0, -.052, .08], [0, -.056, .185], .024, .017, '#c8546e', { k: .004, rel: null }); q.sym(s => q.cap([s * .017, -.055, .19], [s * .017, -.028, .195], .006, .001, '#fff8ec', { k: 0, rel: null })); } });
        if (a.jaw > .1) { q.ell([0, -.055, .11], [.04, .022, .085], '#5a1c3a', { k: 0, rel: null }); q.sym(s => q.cap([s * .024, -.055, .205], [s * .024, -.092, .208], .008, .001, '#fff8ec', { k: 0, rel: null })); }
        // croissant de lune au front
        for (let i = 0; i < 7; i++) { const g = -1.05 + i * .35; q.ell([sin(g) * .043 + .012, .083 + cos(g) * .036 - .02, .098 - abs(g) * .012 - cos(g) * .012], .0085 + .0055 * cos(g * 1.3), LU, { em: 1, k: .003, rel: null, ln: 0 }); }
        q.sym(s => { oreille(q, [s * .068, .07, -.02], [-8 + a.er * .75, s * (18 + a.er * .4), s * (-15 - a.er * .5 + a.le * .5 + a.s * 1.5 + (s > 0 ? a.e1 : 0))], .185, .06, N, '#c98bb6', { th: .015, poils: CR });
          q.oeil([s * .064, .012, .098], [s * .7, .12, 1], [.041, .038], { st: 'rond', col: '#f5b93c', tilt: .22, lid: .06, w: '#fff2d0', pup: .5, gz: [0, -.02] }); });
      }, 1.24));
    }));
  } },
};
