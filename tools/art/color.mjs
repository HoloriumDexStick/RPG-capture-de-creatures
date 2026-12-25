// Couleurs perceptuelles (OKLCH) et rampes pixel art : ombres vers le violet, lumières vers l'or.
const lin = c => (c /= 255) <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
const gam = c => Math.max(0, Math.min(255, Math.round(255 * (c <= .0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - .055))));
export const hex2rgb = h => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
export function rgb2lch([r, g, b]) {
  r = lin(r); g = lin(g); b = lin(b);
  const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
  const L = .2104542553 * l + .793617785 * m - .0040720468 * s, A = 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, B = .0259040371 * l + .7827717662 * m - .808675766 * s;
  return [L, Math.hypot(A, B), Math.atan2(B, A)];
}
export function lch2rgb([L, C, H]) {
  const A = C * Math.cos(H), B = C * Math.sin(H);
  const l = (L + .3963377774 * A + .2158037573 * B) ** 3, m = (L - .1055613458 * A - .0638541728 * B) ** 3, s = (L - .0894841775 * A - 1.291485548 * B) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s].map(gam);
}
const turn = (h, to, k) => { let d = to - h; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return h + d * k; };
const cache = new Map();
/** 7 tons : 0 contour, 1 ombre profonde, 2 ombre, 3 mi-ton, 4 base, 5 lumière, 6 éclat */
export function ramp(hex) {
  let r = cache.get(hex); if (r) return r;
  const [L, C, H] = rgb2lch(hex2rgb(hex)), V = -1.25, G = 1.6;
  const mk = (dl, kc, th, kh) => { const l = Math.max(.1, Math.min(.985, L * dl)); return lch2rgb([l, (C * kc + (C < .03 ? .012 : 0)) * (l > .93 ? .6 : 1), turn(H, th, kh)]); };
  r = [mk(.36, .62, V, .42), mk(.55, .92, V, .3), mk(.7, 1.04, V, .2), mk(.85, 1.05, V, .1), mk(1, 1, H, 0),
    lch2rgb([Math.min(.97, L + (1 - L) * .3 + .03), C * .92, turn(H, G, .14)]), lch2rgb([Math.min(.99, L + (1 - L) * .68 + .04), C * .5, turn(H, G, .22)])];
  cache.set(hex, r); return r;
}
export const mix = (a, b, t) => { const A = hex2rgb(a), B = hex2rgb(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
