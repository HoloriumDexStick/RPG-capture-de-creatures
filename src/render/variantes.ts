// Variantes de figurants : un modèle dessiné, plusieurs tenues, chevelures et carnations. Aucun fichier en plus : la planche et le portrait
// sont reteints à la première apparition, puis gardés. On nomme une variante « modèle:n » partout où l'on nomme un modèle.
import { PACK, image } from '../core/assets';
/** teintes visées [t0, t1, s0, s1, v0, v1] (degrés, puis pour cent) -> [teinte (null : inchangée), × saturation, × valeur] */
export type Regle = [[number, number, number, number, number, number], [number | null, number, number]];
export const VARIANTES: Record<string, Regle[]> = {
  // gamins : cheveux noirs et gilet bleu ; cheveux blonds et gilet prune
  'enfant_a:2': [[[4, 24, 72, 101, 24, 96], [18, .55, .42]], [[60, 140, 10, 70, 10, 60], [212, 1.5, 1.15]]],
  'enfant_a:3': [[[4, 24, 72, 101, 24, 96], [41, .72, 1.12]], [[60, 140, 10, 70, 10, 60], [330, 1.2, 1.1]]],
  'enfant_a:4': [[[4, 24, 72, 101, 24, 96], [4, .85, .66]], [[60, 140, 10, 70, 10, 60], [40, 1.7, 1.6]]],
  // fillettes : robe verte, robe framboise
  'enfant_b:2': [[[8, 40, 71, 101, 70, 101], [96, .62, .82]]],
  'enfant_b:3': [[[8, 40, 71, 101, 70, 101], [338, .72, .92]]],
  'enfant_b:4': [[[8, 40, 71, 101, 70, 101], [204, .6, .85]]],
  // pêcheurs : ciré rouge, ciré vert d'eau
  'pecheur:2': [[[34, 50, 80, 101, 45, 101], [6, .86, .86]]],
  'pecheur:3': [[[34, 50, 80, 101, 45, 101], [168, .6, .78]]],
  // guides : bonnet rouge et poncho gris-bleu ; bonnet vert et poncho lie-de-vin
  'montagnard:2': [[[180, 215, 30, 101, 12, 60], [2, 1.05, 1.45]], [[25, 38, 78, 101, 40, 90], [214, .38, .92]]],
  'montagnard:3': [[[180, 215, 30, 101, 12, 60], [128, .7, 1.1]], [[25, 38, 78, 101, 40, 90], [345, .68, .82]]],
  // tisserande : robe bleu nuit, châle d'or, cheveux noirs argentés
  'sorciere:2': [[[340, 356, 38, 60, 20, 50], [40, 1.35, 1.7]], [[36, 50, 28, 48, 22, 60], [262, .55, .8]]],
  // aubergiste : foulard et corsage changés
  'marchande:2': [[[24, 38, 80, 101, 30, 101], [178, .72, .8]], [[340, 360, 68, 80, 40, 85], [40, .85, 1.15]]],
  // anciens
  'ancien:2': [[[34, 60, 40, 60, 20, 60], [208, .75, .95]]],
  'ancien:3': [[[34, 60, 40, 60, 20, 60], [300, .5, .85]], [[10, 20, 50, 66, 30, 60], [95, .55, .85]]],
  'ancienne:2': [[[2, 16, 64, 80, 24, 90], [322, .75, .85]], [[262, 322, 5, 34, 20, 70], [150, 1.5, .95]]],
  // villageoises : cape et chevelure
  'villageoise:2': [[[204, 230, 36, 60, 20, 80], [292, .75, .92]], [[8, 23, 56, 82, 24, 97], [18, .78, .5]]],
  'villageoise:3': [[[204, 230, 36, 60, 20, 80], [42, 1.45, 1.08]], [[8, 23, 56, 82, 24, 97], [230, .35, .4]]],
  'mere:2': [[[8, 21, 64, 74, 24, 64], [355, .85, .8]]],
  'apicultrice:2': [[[28, 46, 3, 36, 66, 101], [200, 1.5, .84]]],
  'garde:2': [[[52, 74, 30, 64, 16, 66], [16, 1.15, 1]]],
  'marchand:2': [[[140, 195, 26, 75, 10, 50], [348, 1.3, 1.25]]],
  // voyageuse du Névé
  'fauconniere:2': [[[22, 30, 20, 45, 45, 86], [14, 1.7, .6]], [[210, 250, 14, 40, 14, 45], [355, 2.1, 1.35]]],
  // gens de Port-Nacre : cirés marine, foulards corail, robes d'écume
  'pecheur:4': [[[34, 50, 80, 101, 45, 101], [214, .62, .62]]],
  'ancien:4': [[[34, 60, 40, 60, 20, 60], [194, 1.15, .95]]],
  // les hôtes des gîtes : une même famille, chemisier framboise comme leur toit, chacune son foulard
  'marchande:4': [[[24, 38, 80, 101, 30, 101], [342, .9, .92]]],
  'marchande:5': [[[24, 38, 80, 101, 30, 101], [212, .7, .85]]],
  'marchande:6': [[[24, 38, 80, 101, 30, 101], [268, .55, .85]]],
  'marchande:7': [[[24, 38, 80, 101, 30, 101], [96, .6, .75]]],
  'marchande:8': [[[24, 38, 80, 101, 30, 101], [40, .3, 1.1]]],
  'marchande:3': [[[24, 38, 80, 101, 30, 101], [204, .8, .85]], [[340, 360, 68, 80, 40, 85], [8, .95, 1.12]]],
  'marchand:3': [[[140, 195, 26, 75, 10, 50], [28, 1.3, 1.5]]],
  'marchand:4': [[[140, 195, 26, 75, 10, 50], [212, 1.25, 1.45]]],
  'villageoise:4': [[[204, 230, 36, 60, 20, 80], [174, .95, 1.1]], [[8, 23, 56, 82, 24, 97], [44, .72, 1.2]]],
  'garde:3': [[[52, 74, 30, 64, 16, 66], [208, 1.1, 1.05]]],
  'fauconniere:3': [[[22, 30, 20, 45, 45, 86], [200, 1, .9]], [[210, 250, 14, 40, 14, 45], [184, 1.9, 1.2]]],
  // mineurs
  'mineur:2': [[[225, 265, 15, 40, 10, 45], [150, 1.1, 1.1]]],
  'mineur_h:2': [[[355, 368, 55, 80, 15, 70], [205, .72, .85]]],
  'mineur_h:3': [[[355, 368, 55, 80, 15, 70], [92, .6, .9]], [[8, 26, 14, 34, 24, 70], [24, 2, .72]]],
  'nomade:2': [[[220, 240, 40, 65, 15, 50], [352, 1.15, 1.25]]],
  'fermier:2': [[[27, 34, 70, 80, 45, 92], [215, .5, .62]], [[42, 54, 40, 55, 18, 45], [8, 1.2, 1.25]]],
  'fermier:3': [[[27, 34, 70, 80, 45, 92], [96, .5, .7]], [[42, 54, 40, 55, 18, 45], [36, 1.3, 1.6]]],
};
const base = (look: string) => look.split(':')[0];
/** reteinte exacte, pixel par pixel, sans toucher à la transparence */
export function teindre(d: Uint8ClampedArray, R: Regle[]) {
  const vu = new Map<number, number>();
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue; const cle = d[i] << 16 | d[i + 1] << 8 | d[i + 2]; let n = vu.get(cle);
    if (n === undefined) {
      const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255, M = Math.max(r, g, b), c = M - Math.min(r, g, b), s = M ? c / M : 0; let t = c ? (M === r ? (g - b) / c : M === g ? 2 + (b - r) / c : 4 + (r - g) / c) * 60 : 0; if (t < 0) t += 360; n = cle;
      for (const [[a, z, s0, s1, v0, v1], [h2, ks, kv]] of R) if ((t >= a && t < z || t + 360 >= a && t + 360 < z) && s * 100 >= s0 && s * 100 < s1 && M * 100 >= v0 && M * 100 < v1) {
        const h = (h2 ?? t) / 60, S = Math.min(1, s * ks), V = Math.min(1, M * kv), f = (k: number) => { const q = (k + h) % 6; return Math.round((V - V * S * Math.max(0, Math.min(q, 4 - q, 1))) * 255); }; n = f(5) << 16 | f(3) << 8 | f(1); break;
      }
      vu.set(cle, n);
    }
    d[i] = n >> 16; d[i + 1] = n >> 8 & 255; d[i + 2] = n & 255;
  }
}
const encours = new Map<string, Promise<void>>();
/** prépare la planche et le portrait d'une variante ; sans effet pour un modèle ordinaire */
export function varier(look: string): Promise<void> {
  const R = VARIANTES[look]; if (!R || PACK.hd[look]) return Promise.resolve(); let p = encours.get(look);
  if (!p) { p = (async () => { for (const s of ['_p', '']) { const o = PACK.hd[base(look) + s]; if (!o) continue; const im = await image(o), c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d', { willReadFrequently: true })!; x.drawImage(im, 0, 0); const q = x.getImageData(0, 0, c.width, c.height); teindre(q.data, R); x.putImageData(q, 0, 0); PACK.hd[look + s] = c.toDataURL('image/png').split(',')[1]; } })(); encours.set(look, p); }
  return p;
}
export { base as modeleDe };
