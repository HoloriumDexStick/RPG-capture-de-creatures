// Robe prismatique : une seule table de couleurs par espèce, appliquée partout (combat, monde, vignettes, portraits, évolution).
import * as THREE from 'three'; import { PRISMES } from '../data/prismes'; import { PACK, image } from '../core/assets';
type V = [number, number, number];
const lin = (v: number) => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4, srgb = (v: number) => v <= .0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - .055, B = (v: number) => Math.max(0, Math.min(1, v));
/** OKLab : clarté, puis deux axes de couleur */
const lab = (r: number, g: number, b: number): V => { r = lin(r); g = lin(g); b = lin(b); const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b); return [.2104542553 * l + .793617785 * m - .0040720468 * s, 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s]; };
const rvb = (L: number, a: number, b: number): V => { const l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3, s = (L - .0894841775 * a - 1.291485548 * b) ** 3; return [B(srgb(4.0767416621 * l - 3.3077115913 * m + .2309699292 * s)), B(srgb(-1.2684380046 * l + 2.6097574011 * m - .3413193965 * s)), B(srgb(-.0041960863 * l - .7034186147 * m + 1.707614701 * s))]; };
const hex = (h: string) => lab(...[0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255) as V);
/** couleur prismatique d'une couleur du dessin (0 à 1). Chaque couleur maîtresse entraîne ses voisines ; l'ombre et le reflet suivent la nouvelle teinte, les contours restent sombres mais prennent la teinte de la zone qu'ils bordent (les couleurs sont comparées à saturation égale, pour qu'une ombre suive sa propre matière) */
export function robe(sp: string): (r: number, g: number, b: number) => V {
  const A = (PRISMES[sp] ?? []).map(([a, b]) => ({ f: hex(a), t: hex(b) }));
  return (r, g, b) => {
    const [L, a, c] = lab(r, g, b), k = B((L - .21) / .15), kc = B((L - .11) / .09), sat = (L: number) => (.6 / Math.max(.2, L)) ** .75, u = sat(L); if (!kc || !A.length) return [r, g, b]; const C = Math.hypot(a, c); let W = 0, l = 0, x = 0, y = 0;
    for (const { f, t } of A) {
      const w = 1 / (((L - f[0]) * .42) ** 2 + ((a * u - f[1] * sat(f[0])) * 2) ** 2 + ((c * u - f[2] * sat(f[0])) * 2) ** 2 + .0004) ** 2.4; W += w; const Cf = Math.hypot(f[1], f[2]), n = L < f[0] ? L * t[0] / f[0] : 1 - (1 - L) * (1 - t[0]) / Math.max(.02, 1 - f[0]);
      // teinte : celle de la cible, avec le petit écart de teinte du dessin ; vivacité : dans la même proportion, plus douce dans les extrêmes de clarté
      const d = C > .02 && Cf > .02 ? Math.atan2(c, a) - Math.atan2(f[2], f[1]) : 0, e = Math.max(-.5, Math.min(.5, Math.atan2(Math.sin(d), Math.cos(d)))) * .7, Ct = Math.hypot(t[1], t[2]), q = Ct * Math.min(1.5, (C + .03) / (Cf + .03)) * Math.min(1, Math.max(.35, 4 * n * (1 - n) / Math.max(.2, 4 * t[0] * (1 - t[0])))), h = Math.atan2(t[2], t[1]) + e;
      l += w * n; x += w * q * Math.cos(h); y += w * q * Math.sin(h);
    }
    l /= W; x /= W; y /= W; return rvb(L + (l - L) * k, a + (x - a) * kc, c + (y - c) * kc);
  };
}
const N = 32, tables = new Map<string, THREE.Data3DTexture>();
/** même robe, en cube de couleurs pour la carte graphique */
export function table(sp: string) {
  let t = tables.get(sp); if (t) return t; const f = robe(sp), d = new Uint8Array(N ** 3 * 4); for (let b = 0, i = 0; b < N; b++) for (let g = 0; g < N; g++) for (let r = 0; r < N; r++, i += 4) { const c = f(r / 31, g / 31, b / 31); d[i] = c[0] * 255 + .5; d[i + 1] = c[1] * 255 + .5; d[i + 2] = c[2] * 255 + .5; d[i + 3] = 255; }
  t = new THREE.Data3DTexture(d, N, N, N); t.format = THREE.RGBAFormat; t.magFilter = t.minFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; tables.set(sp, t); return t;
}
export const VIDE = (() => { const t = new THREE.Data3DTexture(new Uint8Array(4), 1, 1, 1); t.needsUpdate = true; return t; })();
/** repeint une planche */
export function repeint(sp: string, d: Uint8ClampedArray) { const f = robe(sp), m = new Map<number, number>(); for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; const k = d[i] << 16 | d[i + 1] << 8 | d[i + 2]; let v = m.get(k); if (v === undefined) { const c = f(d[i] / 255, d[i + 1] / 255, d[i + 2] / 255); v = Math.round(c[0] * 255) << 16 | Math.round(c[1] * 255) << 8 | Math.round(c[2] * 255); m.set(k, v); } d[i] = v >> 16; d[i + 1] = v >> 8 & 255; d[i + 2] = v & 255; } }
const adr = new Map<string, Promise<string>>(), pret = new Map<string, string>();
/** adresse de la planche prismatique d'une espèce (portrait animé ou vignette), faite une fois */
export function prismeURL(sp: string, quoi: 'creature' | 'vignette'): { u?: string; p: Promise<string> } {
  const id = quoi + sp; let p = adr.get(id); if (!p) {
    p = (async () => { const V = quoi === 'vignette', im = await image(V ? (PACK as any).vignettes : PACK.creature[sp]), h = im.height, w = V ? h : im.width, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true })!; g.drawImage(im, V ? -(PACK.meta as any).vignettes.indexOf(sp) * h : 0, 0); const q = g.getImageData(0, 0, w, h); repeint(sp, q.data); g.putImageData(q, 0, 0); const b = await new Promise<Blob | null>(ok => c.toBlob(ok)), u = URL.createObjectURL(b!); pret.set(id, u); return u; })(); adr.set(id, p);
  } return { u: pret.get(id), p };
}
/** prépare à l'avance les images des Nimbes prismatiques de l'équipe et des boîtes */
export const apprete = (L: { sp: string; prisme?: boolean }[]) => { for (const c of L) if (c.prisme) { void prismeURL(c.sp, 'vignette').p; void prismeURL(c.sp, 'creature').p; } };
