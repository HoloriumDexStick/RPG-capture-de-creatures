// Variantes de figurants : un modèle dessiné, plusieurs tenues, chevelures et carnations. Aucun fichier en plus : la planche et le portrait
// sont reteints à la première apparition, puis gardés. On nomme une variante « modèle:n » partout où l'on nomme un modèle.
import { PACK, image } from '../core/assets';
/** bornes d'une couleur [t0, t1, s0, s1, v0, v1] : teinte en degrés, saturation et valeur en pour cent */
type Bornes = [number, number, number, number, number, number];
/** une pièce du costume : ses couleurs `c`, la bande où elle se trouve `h` (de 0 = haut de la tête à 1 = pieds ; sur le portrait, 0 = haut de l'image), `x` = la même chose en largeur,
 * `n` pixels d'un seul tenant au moins (une bouche ou une boucle d'oreille n'en font pas partie), `m` = voisins de la même pièce exigés (un trait d'un pixel n'en a que deux), `l` = nuances voisines acceptées à deux pixels d'elle,
 * `s` = endroits à ne jamais teinter, en pixels de la cellule : rectangle [x0, y0, x1, y1] (suivi du numéro d'une ligne de la planche s'il ne vaut que pour elle) ou contour [x, y, x, y, x, y…] (yeux, oreille, manche d'outil) */
type Zone = { c: Bornes; h?: [number, number]; x?: [number, number]; n?: number; m?: number; l?: Bornes; s?: number[][] };
/** pour chaque modèle, chaque pièce sur la planche puis sur le portrait (plusieurs zones si le tri change selon la hauteur) ; `null` : la pièce ne s'y voit pas */
export const PIECES: Record<string, Record<string, [Zone | Zone[], Zone | Zone[] | null]>> = {
  enfant_a: { cheveux: [{ c: [4, 27, 71, 101, 24, 96], h: [0, .4] }, [{ c: [0, 27, 71, 101, 24, 101], h: [0, .44], l: [4, 30, 60, 101, 12, 80] }, { c: [4, 26, 71, 101, 24, 96], h: [.44, .76], n: 45, s: [[52, 60, 87, 90]] }, { c: [8, 22, 70, 101, 15, 64], h: [.6, .79], x: [.16, .47] }, { c: [4, 30, 40, 101, 50, 101], h: [.2, .33], x: [.68, .78] }]], gilet: [{ c: [60, 150, 10, 70, 10, 60] }, { c: [60, 150, 10, 70, 10, 60], h: [.7, 1] }] },
  enfant_b: { robe: [{ c: [12, 27, 71, 101, 60, 101], h: [.36, .8] }, [{ c: [18, 26.5, 70, 101, 80, 101], h: [.76, 1], s: [[0, 60, 40, 60, 33, 88, 22, 112, 0, 112]] }, { c: [5, 27, 60, 101, 22, 82], h: [.83, 1], s: [[55, 88, 80, 112], [0, 60, 26, 112], [88, 60, 116, 112]] }]], rubans: [{ c: [29, 44, 55, 101, 50, 101], h: [0, .37] }, { c: [26, 42, 60, 101, 50, 101], h: [0, .48], l: [14, 44, 50, 101, 28, 101] }] },
  pecheur: { cire: [{ c: [32, 50, 88, 101, 40, 101], n: 8 }, { c: [34, 50, 87, 101, 40, 101], l: [28, 56, 70, 101, 8, 46], s: [[38, 50, 47, 62], [37, 25, 44, 33]] }] },
  montagnard: { bonnet: [{ c: [180, 215, 27, 101, 12, 60] }, { c: [170, 215, 13, 101, 10, 78], l: [50, 230, 3, 101, 10, 88], s: [[48, 44, 82, 62]] }], poncho: [{ c: [25, 38, 76, 101, 38, 90], h: [.32, .7] }, { c: [23, 34, 68, 101, 38, 90], h: [.7, 1], s: [[44, 58, 84, 58, 82, 72, 70, 87, 56, 82]] }] },
  sorciere: { chale: [{ c: [340, 356, 38, 60, 20, 50] }, { c: [340, 356, 38, 60, 20, 50] }], cheveux: [{ c: [36, 50, 28, 48, 22, 60] }, { c: [36, 50, 28, 48, 22, 60] }] },
  marchande: { foulard: [[{ c: [24, 42, 72, 101, 40, 101], h: [0, .43], n: 28, m: 3 }, { c: [25, 42, 72, 101, 40, 101], h: [0, .165] }], [{ c: [20, 33, 72, 101, 48, 101], h: [0, .3], l: [10, 34, 62, 101, 14, 62] }, { c: [20, 33, 72, 101, 48, 101], h: [.3, .74], n: 50, l: [10, 34, 62, 101, 14, 62], s: [[42, 40, 116, 74], [31, 48, 42, 65]] }, { c: [12, 34, 62, 101, 20, 101], h: [.585, .71], x: [.19, .34] }]], corsage: [{ c: [340, 360, 66, 80, 34, 85], h: [.3, .62] }, { c: [340, 360, 66, 80, 30, 85], h: [.62, 1], l: [340, 364, 50, 101, 8, 50] }] },
  ancien: { chale: [{ c: [29, 60, 40, 60, 20, 60] }, { c: [34, 60, 40, 60, 20, 60], h: [.47, 1] }], manteau: [{ c: [8, 20, 50, 67, 30, 60], h: [.28, 1] }, { c: [8, 20, 50, 69, 14, 60], h: [.79, 1], s: [[52, 84, 80, 103]] }] },
  ancienne: { carreaux: [{ c: [2, 14, 64, 80, 40, 90], h: [.36, .76] }, { c: [2, 14.5, 58, 80, 30, 90], h: [.68, 1], l: [0, 20, 55, 90, 20, 72], s: [[55, 74, 70, 91], [48, 66, 80, 83]] }], robe: [{ c: [262, 322, 5, 34, 20, 70], h: [.36, 1] }, { c: [262, 322, 5, 34, 20, 70], h: [.6, 1] }] },
  villageoise: { cape: [{ c: [204, 232, 36, 60, 20, 80] }, { c: [204, 232, 36, 60, 20, 80], h: [.5, 1] }], cheveux: [{ c: [8, 24, 62, 90, 24, 97], h: [0, .525], n: 8, s: [[45, 36, 57, 48, 0], [54, 36, 61, 48, 1]] }, [{ c: [5, 24, 60, 90, 20, 97], h: [0, .57], n: 140, l: [-15, 24, 40, 101, 4, 40], s: [[35, 47, 40, 56], [83, 49, 85, 53], [55, 46, 80, 66], [55, 60, 73, 72]] }, { c: [5, 24, 60, 90, 20, 97], h: [.57, 1], x: [0, .43], l: [-15, 24, 40, 101, 4, 45], s: [[50, 60, 65, 90]] }, { c: [5, 24, 60, 90, 20, 97], h: [.57, 1], x: [.55, 1], n: 20, l: [-15, 24, 40, 101, 4, 40], s: [[50, 94, 73, 112], [52, 60, 73, 69], [52, 60, 66, 74]] }]], jupe: [[{ c: [10, 18.5, 69, 90, 40, 97], h: [.52, .84], n: 40 }, { c: [10, 23.6, 69, 90, 40, 97], h: [.65, .84], s: [[24, 0, 43, 84, 0], [0, 0, 104, 120, 1], [0, 0, 104, 120, 2], [0, 0, 104, 120, 3], [0, 0, 104, 120, 4]] }], null] },
  mere: { cheveux: [{ c: [11.5, 20, 60, 72, 24, 62], h: [0, .56], n: 6 }, [{ c: [11.7, 19, 62, 72, 24, 64], n: 15, s: [[56, 96, 74, 112], [52, 46, 82, 82]] }, { c: [11, 20, 58, 76, 20, 64], h: [.55, .73], x: [.7, .8] }]] },
  apicultrice: { robe: [[{ c: [28, 46, 3, 36, 66, 101], h: [0, .27], n: 26 }, { c: [28, 46, 3, 36, 66, 101], h: [.27, 1] }], [{ c: [14, 50, 3, 48, 40, 101], h: [0, .31] }, { c: [14, 50, 3, 48, 40, 101], h: [.31, .365], x: [0, .31] }, { c: [14, 50, 3, 48, 40, 101], h: [.36, .42], x: [0, .245] }, { c: [14, 50, 3, 48, 45, 101], h: [.6, 1], n: 12, s: [[50, 60, 77, 77], [36, 60, 44, 60, 56, 112, 38, 112]] }]] },
  garde: { capuche: [[{ c: [52, 74, 30, 64, 16, 66], h: [0, .5], n: 12 }, { c: [52, 74, 30, 64, 16, 66], h: [.67, .9], n: 12 }], { c: [52, 74, 30, 64, 16, 66], s: [[54, 44, 84, 58]] }] },
  marchand: { gilet: [{ c: [140, 195, 26, 75, 10, 50] }, { c: [140, 195, 26, 75, 10, 50] }] },
  fauconniere: { cheveux: [{ c: [19, 30, 30, 51, 44, 95], h: [0, .34] }, { c: [14, 30, 30, 50.5, 34, 95], h: [0, .73], l: [4, 32, 24, 75, 6, 56], s: [[45, 46, 81, 64], [45, 64, 72, 78], [90, 34, 100, 50]] }], tunique: [{ c: [210, 250, 14, 40, 14, 45] }, { c: [210, 250, 14, 40, 14, 45], h: [.6, 1], n: 40, m: 4 }] },
  mineur: { salopette: [{ c: [225, 265, 15, 40, 10, 45], h: [.33, 1] }, { c: [225, 265, 15, 40, 10, 45], h: [.7, 1], s: [[76, 68, 112, 68, 112, 98, 92, 98, 84, 88, 76, 88]] }] },
  mineur_h: { chemise: [{ c: [355, 368, 55, 80, 15, 70], h: [.28, .6], l: [8, 14, 62, 72, 60, 85], s: [[24, 69, 41, 90, 0]] }, { c: [355, 368, 55, 80, 15, 70], h: [.7, 1], l: [350, 376, 45, 101, 6, 45] }], barbe: [{ c: [4, 26, 14, 34, 24, 85], h: [0, .56] }, { c: [4, 27, 14, 34, 24, 85], s: [[0, 34, 19, 34, 24, 47, 25, 60, 31, 64, 30, 86, 0, 86]] }] },
  nomade: { turban: [{ c: [220, 240, 40, 65, 15, 50] }, { c: [220, 240, 40, 65, 15, 50] }] },
  fermier: { pantalon: [{ c: [27, 36, 70, 82, 50, 92], h: [.48, 1], n: 12 }, null], gilet: [{ c: [42, 56, 40, 56, 18, 45] }, { c: [42, 56, 40, 56, 18, 45], h: [.7, 1] }] },
};
/** la couleur donnée à une pièce : teinte (null : inchangée), × saturation, × valeur */
export type Ton = [number | null, number, number];
export const VARIANTES: Record<string, Record<string, Ton>> = {
  // gamins : cheveux noirs et gilet bleu ; blonds et gilet prune ; auburn et gilet ocre
  'enfant_a:2': { cheveux: [18, .55, .42], gilet: [212, 1.5, 1.15] },
  'enfant_a:3': { cheveux: [41, .72, 1.12], gilet: [330, 1.2, 1.1] },
  'enfant_a:4': { cheveux: [4, .85, .66], gilet: [40, 1.7, 1.6] },
  // fillettes : robe et rubans assortis
  'enfant_b:2': { robe: [96, .62, .82], rubans: [96, .62, .82] },
  'enfant_b:3': { robe: [338, .72, .92], rubans: [338, .72, .92] },
  'enfant_b:4': { robe: [204, .6, .85], rubans: [204, .6, .85] },
  // pêcheurs : ciré rouge, vert d'eau, marine
  'pecheur:2': { cire: [6, .86, .86] },
  'pecheur:3': { cire: [168, .6, .78] },
  'pecheur:4': { cire: [214, .62, .62] },
  // guides : bonnet rouge et poncho gris-bleu ; bonnet vert et poncho lie-de-vin
  'montagnard:2': { bonnet: [2, 1.05, 1.45], poncho: [214, .38, .92] },
  'montagnard:3': { bonnet: [128, .7, 1.1], poncho: [345, .68, .82] },
  // tisserande : châle d'or, cheveux noirs argentés
  'sorciere:2': { chale: [40, 1.35, 1.7], cheveux: [262, .55, .8] },
  // aubergistes et hôtes des gîtes : chacune son foulard
  'marchande:2': { foulard: [178, .72, .8], corsage: [40, .85, 1.15] },
  'marchande:3': { foulard: [204, .8, .85], corsage: [8, .95, 1.12] },
  'marchande:4': { foulard: [342, .9, .92] },
  'marchande:5': { foulard: [212, .7, .85] },
  'marchande:6': { foulard: [268, .55, .85] },
  'marchande:7': { foulard: [96, .6, .75] },
  'marchande:8': { foulard: [30, .45, .68] },
  // anciens
  'ancien:2': { chale: [208, .75, .95] },
  'ancien:3': { chale: [300, .5, .85], manteau: [32, .62, .9] },
  'ancien:4': { chale: [194, 1.15, .95] },
  'ancienne:2': { carreaux: [322, .75, .85], robe: [150, 1.5, .95] },
  // villageoises : cape, chevelure et jupe
  'villageoise:2': { cape: [292, .75, .92], cheveux: [18, .78, .5], jupe: [318, .5, .62] },
  'villageoise:3': { cape: [42, 1.45, 1.08], cheveux: [230, .35, .4], jupe: [352, .85, .66] },
  'villageoise:4': { cape: [174, .95, 1.1], cheveux: [44, .72, 1.2], jupe: [206, .55, .72] },
  'mere:2': { cheveux: [355, .85, .8] },
  'apicultrice:2': { robe: [200, 1.5, .84] },
  'garde:2': { capuche: [16, 1.15, 1] },
  'garde:3': { capuche: [208, 1.1, 1.05] },
  'marchand:2': { gilet: [348, 1.3, 1.25] },
  'marchand:3': { gilet: [28, 1.3, 1.5] },
  'marchand:4': { gilet: [212, 1.25, 1.45] },
  // voyageuses du Névé et de Port-Nacre
  'fauconniere:2': { cheveux: [14, 1.35, .62], tunique: [355, 2.1, 1.35] },
  'fauconniere:3': { cheveux: [200, 1, .95], tunique: [184, 1.9, 1.2] },
  // mineurs : salopette verte ; chemise bleue ; chemise verte et barbe blanche
  'mineur:2': { salopette: [150, 1.1, 1.1] },
  'mineur_h:2': { chemise: [205, .72, .85] },
  'mineur_h:3': { chemise: [92, .6, .9], barbe: [null, .4, 1.38] },
  'nomade:2': { turban: [352, 1.15, 1.25] },
  'fermier:2': { pantalon: [215, .5, .62], gilet: [8, 1.2, 1.25] },
  'fermier:3': { pantalon: [96, .5, .7], gilet: [36, 1.3, 1.6] },
};
const base = (look: string) => look.split(':')[0];
const tsv = (r: number, g: number, b: number): [number, number, number] => { const M = Math.max(r, g, b), c = M - Math.min(r, g, b); let t = c ? (M === r ? (g - b) / c : M === g ? 2 + (b - r) / c : 4 + (r - g) / c) * 60 : 0; if (t < 0) t += 360; return [t, M ? c / M * 100 : 0, M / 2.55]; };
const dans = ([t, s, v]: number[], [a, z, s0, s1, v0, v1]: Bornes) => (t >= a && t < z || t + 360 >= a && t + 360 < z) && s >= s0 && s < s1 && v >= v0 && v < v1;
/** un point est-il dans un contour ? */
const dedans = (q: number[], x: number, y: number) => { let r = false; for (let i = 0, j = q.length - 2; i < q.length; j = i, i += 2) if (q[i + 1] > y !== q[j + 1] > y && x < (q[j] - q[i]) * (y - q[i + 1]) / (q[j + 1] - q[i + 1]) + q[i]) r = !r; return r; };
/** reteinte des pièces d'une planche (23 × 5 cellules) ou d'une bande de 12 portraits, sans toucher à la transparence */
export function teindre(d: Uint8ClampedArray, [L, H]: [number, number], look: string, portrait: boolean) {
  const P = PIECES[base(look)], T = VARIANTES[look], N = L * H, w = L / (portrait ? 12 : 23), h = portrait ? H : H / 5, nc = Math.round(L / w), rang = new Map<number, number>(), tons: number[][] = [[0, 0, 0]], C = new Uint16Array(N), pris = new Uint8Array(N), haut = new Float32Array(N);
  for (let i = 0, k0 = -1, c0 = 0; i < N; i++) if (d[i * 4 + 3]) { const k = d[i * 4] << 16 | d[i * 4 + 1] << 8 | d[i * 4 + 2]; if (k !== k0) { k0 = k; const c = rang.get(k); if (c) c0 = c; else { rang.set(k, c0 = tons.length); tons.push(tsv(d[i * 4], d[i * 4 + 1], d[i * 4 + 2])); } } C[i] = c0; }
  // hauteur de chaque ligne dans sa figure
  for (let l = 0; l < H / h; l++) for (let q = 0; q < nc; q++) {
    let a = 0, b = h - 1; const vide = (y: number) => { for (let x = q * w; x < q * w + w; x++) if (C[(l * h + y) * L + x]) return false; return true; };
    if (!portrait) { while (a < b && vide(a)) a++; while (b > a && vide(b)) b--; }
    for (let y = 0; y < h; y++) haut.fill((y - a) / Math.max(1, b - a), (l * h + y) * L + q * w, (l * h + y) * L + q * w + w);
  }
  const voisins = (i: number, f: (j: number) => void) => { const x = i % L; for (let v = -L; v <= L; v += L) for (let u = -1; u < 2; u++) { const j = i + v + u; if (x + u >= 0 && x + u < L && j >= 0 && j < N && j !== i) f(j); } };
  for (const [nom, [h2, ks, kv]] of Object.entries(T)) for (const z of [P[nom][portrait ? 1 : 0] ?? []].flat()) {
    const m = new Uint8Array(N), [a, b] = z.h ?? [-1, 2], [e, g] = z.x ?? [-1, 2], oui = tons.map((t, i) => i > 0 && dans(t, z.c)), aussi = tons.map((t, i) => i > 0 && !!z.l && dans(t, z.l)); let liste: number[] = []; const non = z.s ? new Uint8Array(w * H) : null;
    for (const q of z.s ?? []) for (let Y = 0; Y < H; Y++) for (let x = 0, y = Y % h; x < w; x++) if (q.length < 6 ? (q[4] === undefined || q[4] * h === Y - y) && x >= q[0] && x < q[2] && y >= q[1] && y < q[3] : dedans(q, x + .5, y + .5)) non![Y * w + x] = 1;
    const libre = (i: number) => !pris[i] && !(non && non[Math.floor(i / L) * w + i % L % w]);
    for (let i = 0; i < N; i++) if (oui[C[i]] && libre(i) && haut[i] >= a && haut[i] <= b && (!z.x || i % L % w >= e * w && i % L % w <= g * w)) { m[i] = 1; liste.push(i); }
    if (z.n) { const garde: number[] = [], vu = new Uint8Array(N); for (const i of liste) if (!vu[i]) { const g = [i]; vu[i] = 1; for (const j of g) voisins(j, k => { if (m[k] && !vu[k]) { vu[k] = 1; g.push(k); } }); if (g.length >= z.n) garde.push(...g); } liste = garde; }
    if (z.m) { const q = liste.filter(i => { let c = 0; voisins(i, j => { c += m[j]; }); return c < z.m!; }); for (const i of q) m[i] = 0; liste = liste.filter(i => m[i]); }
    if (z.l) for (let e = 0, bord = liste; e < 2; e++) { const s: number[] = []; for (const i of bord) voisins(i, j => { if (!m[j] && libre(j) && aussi[C[j]]) { m[j] = 1; s.push(j); } }); liste = liste.concat(s); bord = s; }
    for (const i of liste) {
      const [t, s, v] = tons[C[i]], k = (h2 ?? t) / 60, S = Math.min(1, s / 100 * ks), V = Math.min(1, v / 100 * kv), f = (n: number) => { const q = (n + k) % 6; return Math.round((V - V * S * Math.max(0, Math.min(q, 4 - q, 1))) * 255); };
      pris[i] = 1; d[i * 4] = f(5); d[i * 4 + 1] = f(3); d[i * 4 + 2] = f(1);
    }
  }
}
const encours = new Map<string, Promise<void>>();
/** prépare la planche et le portrait d'une variante ; sans effet pour un modèle ordinaire */
export function varier(look: string): Promise<void> {
  if (!VARIANTES[look] || PACK.hd[look]) return Promise.resolve(); let p = encours.get(look);
  if (!p) { p = (async () => { for (const s of ['_p', '']) { const o = PACK.hd[base(look) + s]; if (!o) continue; const im = await image(o), c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d', { willReadFrequently: true })!; x.drawImage(im, 0, 0); const q = x.getImageData(0, 0, c.width, c.height); teindre(q.data, [c.width, c.height], look, s === '_p'); x.putImageData(q, 0, 0); PACK.hd[look + s] = c.toDataURL('image/png').split(',')[1]; } })(); encours.set(look, p); }
  return p;
}
export { base as modeleDe };
