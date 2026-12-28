// Variantes de figurants : un modèle dessiné, plusieurs tenues et chevelures. On nomme une variante « modèle:n » partout où l'on nomme un modèle.
// Chaque dessin a son plan de pièces (dessins/pieces : même taille, rouge = première pièce, vert = deuxième, bleu = troisième, noir = ne change jamais).
// Rien n'est deviné : un pixel ne change de couleur que si le plan le dit. Protocole complet : docs/PERSONNAGES.md.
import { PACK, image } from '../core/assets';
/** noms des pièces de chaque modèle, dans l'ordre des couleurs du plan */
export const PIECES: Record<string, string[]> = {
  enfant_a: ['cheveux', 'gilet'], enfant_b: ['robe', 'rubans'], pecheur: ['cire'], montagnard: ['bonnet', 'poncho'], sorciere: ['chale', 'cheveux'], marchande: ['foulard', 'corsage'],
  ancien: ['chale', 'manteau'], ancienne: ['carreaux', 'robe'], villageoise: ['cape', 'cheveux', 'jupe'], mere: ['cheveux'], apicultrice: ['robe'], garde: ['capuche'], marchand: ['gilet'],
  fauconniere: ['cheveux', 'tunique'], mineur: ['salopette'], mineur_h: ['chemise', 'barbe'], nomade: ['turban'], fermier: ['pantalon', 'gilet'],
};
/** couleur moyenne de chaque pièce ; les ombres et les lumières en découlent, en suivant celles du dessin */
export const VARIANTES: Record<string, Record<string, string>> = {
  // gamins : cheveux bruns et gilet bleu ; blonds et gilet prune ; auburn et gilet ocre
  'enfant_a:2': { cheveux: '#5a3a2c', gilet: '#33507a' },
  'enfant_a:3': { cheveux: '#dcaa4e', gilet: '#6a3654' },
  'enfant_a:4': { cheveux: '#8f3424', gilet: '#8a6a30' },
  // fillettes : robe et rubans assortis
  'enfant_b:2': { robe: '#86b862', rubans: '#7cb058' },
  'enfant_b:3': { robe: '#d8668c', rubans: '#cf5783' },
  'enfant_b:4': { robe: '#68a2c8', rubans: '#5c96c0' },
  // pêcheurs : ciré rouge, vert d'eau, marine
  'pecheur:2': { cire: '#c8402e' },
  'pecheur:3': { cire: '#4fae9a' },
  'pecheur:4': { cire: '#456a9c' },
  // guides : bonnet rouge et poncho gris-bleu ; bonnet vert et poncho lie-de-vin
  'montagnard:2': { bonnet: '#9a3634', poncho: '#6f86a6' },
  'montagnard:4': { bonnet: '#4a5088', poncho: '#b47a34' },
  'montagnard:3': { bonnet: '#3f6d45', poncho: '#96435a' },
  // tisserande : châle d'or, cheveux noirs argentés
  'sorciere:2': { chale: '#a07c34', cheveux: '#5c566c' },
  // aubergistes et hôtes des gîtes : chacune son foulard
  'marchande:2': { foulard: '#3f9f9c', corsage: '#d2a448' },
  'marchande:3': { foulard: '#3f83b4', corsage: '#cd5a46' },
  'marchande:4': { foulard: '#c2375f' },
  'marchande:5': { foulard: '#4a76b2' },
  'marchande:6': { foulard: '#8a66b4' },
  'marchande:7': { foulard: '#6c9c4e' },
  'marchande:8': { foulard: '#94785a' },
  // anciens
  'ancien:2': { chale: '#3f5b74' },
  'ancien:3': { chale: '#64486a', manteau: '#75603f' },
  'ancien:4': { chale: '#2a5f6c' },
  'ancienne:2': { carreaux: '#93487a', robe: '#577d69' },
  // villageoises : cape, chevelure et jupe
  'villageoise:2': { cape: '#86609a', cheveux: '#5e3a2a', jupe: '#7a4a6a' },
  'villageoise:3': { cape: '#b08a38', cheveux: '#3e4054', jupe: '#87343e' },
  'villageoise:4': { cape: '#4f9c96', cheveux: '#dcae58', jupe: '#4e6f92' },
  'mere:2': { cheveux: '#7a3028' },
  'apicultrice:2': { robe: '#a4c6d8' },
  'garde:2': { capuche: '#80422e' },
  'garde:3': { capuche: '#345c82' },
  'marchand:2': { gilet: '#742f40' },
  'marchand:3': { gilet: '#875a34' },
  'marchand:4': { gilet: '#36587e' },
  // voyageuses du Névé et de Port-Nacre
  'fauconniere:2': { cheveux: '#8e4a34', tunique: '#74303a' },
  'fauconniere:4': { cheveux: '#4a4250', tunique: '#94702e' },
  'fauconniere:3': { cheveux: '#86b4cc', tunique: '#2a5c66' },
  // mineurs : salopette verte ; chemise bleue ; chemise verte et barbe blanche
  'mineur:2': { salopette: '#3f6352' },
  'mineur:3': { salopette: '#7d5c34' },
  'mineur_h:2': { chemise: '#426d8c' },
  'mineur_h:3': { chemise: '#658a4e', barbe: '#c9c0bc' },
  'nomade:2': { turban: '#8f2e3e' },
  'nomade:3': { turban: '#33508f' },
  'nomade:4': { turban: '#c08a34' },
  'fermier:2': { pantalon: '#4f6484', gilet: '#84402f' },
  'fermier:3': { pantalon: '#6b8450', gilet: '#a5793a' },
};
const base = (look: string) => look.split(':')[0];
type V3 = [number, number, number];
// clarté, vivacité et teinte telles que l'œil les perçoit (OKLCH) : une ombre garde ainsi la même force dans toutes les couleurs
const lin = (c: number) => (c /= 255) <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4, sor = (c: number) => Math.round(255 * Math.min(1, Math.max(0, c <= .0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - .055)));
const lch = (R: number, G: number, B: number): V3 => { const r = lin(R), g = lin(G), b = lin(B), l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b), A = 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, U = .0259040371 * l + .7827717662 * m - .808675766 * s; return [.2104542553 * l + .793617785 * m - .0040720468 * s, Math.hypot(A, U), (Math.atan2(U, A) * 180 / Math.PI + 360) % 360]; };
const brut = (L: number, C: number, H: number): V3 => { const A = C * Math.cos(H * Math.PI / 180), U = C * Math.sin(H * Math.PI / 180), l = (L + .3963377774 * A + .2158037573 * U) ** 3, m = (L - .1055613458 * A - .0638541728 * U) ** 3, s = (L - .0894841775 * A - 1.291485548 * U) ** 3; return [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s]; };
const rvb = (L: number, C: number, H: number): V3 => { let q = brut(L, C, H); for (let k = 0; k < 20 && q.some(v => v < -.002 || v > 1.002); k++) q = brut(L, C *= .93, H); return q.map(sor) as V3; };
/** teinte vers laquelle glissent les ombres, puis les lumières : l'or s'assombrit en brun, le vert en bleu, le bleu en violet */
const glisse = (H: number, clair: boolean) => { const but = clair ? (H < 110 || H > 330 ? 85 : H < 200 ? 115 : 220) : H < 110 ? 25 : H < 200 ? 235 : H < 330 ? 290 : 330; return ((but - H + 540) % 360) - 180; };
/** la rampe d'une pièce : pour une couleur du dessin, la même marche d'ombre ou de lumière autour de la couleur moyenne voulue */
export function rampe(moyen: string, Ls: number): (L: number, C: number, r: number) => V3 {
  const n = parseInt(moyen.slice(1), 16), [L, C, H] = lch(n >> 16, n >> 8 & 255, n & 255), k = Math.min(1.3, Math.max(.72, L / Ls)), haut = Math.min(1, (.97 - L) / .25);
  return l => { const e = l - Ls; if (l < .2) return rvb(l * .95, Math.min(C, .03), H); const y = e < 0 ? Math.max(.13, L + e * k) : L + e * k * haut, f = Math.min(1, Math.abs(e) / .3), g = glisse(H, e > 0); return rvb(y, C * (e < 0 ? 1 - .3 * f : 1 - .25 * f), H + Math.sign(g) * Math.min(Math.abs(g), 22 * f)); };
}
/** recolore les pièces d'une planche ou d'une bande de portraits d'après son plan ; tout le reste demeure intact */
export function teindre(d: Uint8ClampedArray, plan: Uint8ClampedArray, look: string) {
  const T = VARIANTES[look];
  PIECES[base(look)].forEach((nom, c) => {
    if (!T[nom]) return; const compte = new Map<number, number>(), pris: number[] = [];
    for (let i = 0; i < plan.length; i += 4) if (plan[i + c] > 127 && d[i + 3]) { pris.push(i); const k = d[i] << 16 | d[i + 1] << 8 | d[i + 2]; compte.set(k, (compte.get(k) ?? 0) + 1); }
    const tons = [...compte].map(([k, n]) => ({ k, n, l: lch(k >> 16, k >> 8 & 255, k & 255) })).sort((a, b) => a.l[0] - b.l[0]), tissu = tons.filter(t => t.l[0] > .27); let m = tissu.reduce((a, t) => a + t.n, 0) / 2, Ls = .5;
    for (const t of tissu) if ((m -= t.n) <= 0) { Ls = t.l[0]; break; }
    const f = rampe(T[nom], Ls), table = new Map(tons.map(t => [t.k, f(...t.l)]));
    for (const i of pris) { const q = table.get(d[i] << 16 | d[i + 1] << 8 | d[i + 2])!; d[i] = q[0]; d[i + 1] = q[1]; d[i + 2] = q[2]; }
  });
}
const encours = new Map<string, Promise<void>>();
/** prépare la planche et le portrait d'une variante, à sa première apparition ; sans effet pour un modèle ordinaire */
export function varier(look: string): Promise<void> {
  if (!VARIANTES[look] || PACK.hd[look]) return Promise.resolve(); let p = encours.get(look);
  if (!p) { p = (async () => { const toile = async (b: string) => { const im = await image(b), c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d', { willReadFrequently: true })!; x.drawImage(im, 0, 0); return { c, x, q: x.getImageData(0, 0, c.width, c.height) }; };
    for (const s of ['_p', '']) { const n = base(look) + s; if (!PACK.hd[n]) continue; const { c, x, q } = await toile(PACK.hd[n]); teindre(q.data, (await toile(PACK.pieces[n])).q.data, look); x.putImageData(q, 0, 0); PACK.hd[look + s] = c.toDataURL('image/png').split(',')[1]; } })(); encours.set(look, p); }
  return p;
}
export { base as modeleDe };
