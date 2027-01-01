// Énigmes du monde : objets que l'on pousse, dalles, leviers, portes, cadrans, miroirs, lucioles. Règles seules, sans aucun affichage : les tests les parcourent.
import type { MapData } from './types'; import { groundY } from './types'; import type { Dir } from './dir'; import { DV, opp } from './dir'; import { G } from '../core/assets';
export const SORTES = ['bloc', 'trou', 'dalle', 'levier', 'porte', 'cadran', 'miroir', 'rayon', 'cible', 'nuee', 'foyer', 'geyser', 'gel', 'courant', 'tiede', 'casier', 'fanal', 'voile', 'wagon', 'rail', 'note', 'chant', 'radeau', 'amarre', 'verriere', 'liane', 'corne', 'boule', 'aurore', 'foudre', 'abri', 'ombre'] as const;
export type Sorte = typeof SORTES[number];
/**
 * L'état tient dans les drapeaux de la partie, sous le nom « e_<id> » :
 * bloc = nom du trou ou de la dalle où il s'est calé (définitif) ; trou, dalle, cible, foyer = 1 une fois servi ; levier = 0 ou 1 ; miroir = 0 ou 1 (penchant) ; nuee = foyer où elle s'est posée.
 * barge = porte flottante : les cases où elle accoste (même `si`) portent un pont au niveau `haut` ; ailleurs il n'y a que l'eau, en contrebas. Un seul bateau par carte, qui glisse d'un quai à l'autre.
 * gel = tout l'étang où il est posé prend en glace quand `si` est vrai ; courant = le rectangle qui va de sa case à `vers` emporte le nageur vers `dir` (sens inverse quand `si` est vrai) ; tiede = croûte de lave : elle ne porte qu'un passage, et la première de la carte vaut 1 une fois toutes les plaques foulées d'une seule traite.
 * lumiere = pont de lumière au-dessus du vide : il n'existe que tant que `si` est vrai. grande = la case que couvre la grande aiguille quand elle pointe de ce côté (`si` : l'heure) ; le cadran d'aspect « moyeu » la porte et la fait tourner.
 * corde = pont suspendu : un pas de planches par case, au-dessus du vide ou des nuages, au niveau `haut` ; `dir` = son axe. Sans condition, il est là pour toujours.
 * levis = passerelle levée au-dessus de l'eau : même règle que la barge, mais elle reste en place et s'abat quand `si` est vrai.
 * fut = arbre mort debout au bord d'un ravin : on le pousse depuis son pied (`pli` 1), il tombe vers `dir` et fait un pont, pour toujours. Il faut donc arriver du bon côté.
 * courant d'aspect « vent » = la même chose à pied sec : un couloir de vent emporte le marcheur ; un rocher y sert d'abri.
 * casier = bassin entre deux digues : tout le fond de même niveau que sa case, jusqu'aux talus et aux portes (et dans le rectangle qui va jusqu'à `vers`, s'il est donné), se couvre d'eau jusqu'au niveau `haut` quand `si` est vrai, et se vide sinon. Les marches plus basses que l'eau sont noyées, les autres restent au sec.
 * voile = brume épaisse sur l'ovale qui tient dans le rectangle de sa case à `vers` : on n'y entre que près d'un fanal allumé, ou un feu follet avec soi ; elle se lève pour toujours quand `si` est vrai.
 * fanal = lanterne d'un feu follet : 1 une fois allumée (`pli` 1 = allumée dès le départ). On y prend un follet, que l'eau et la vase éteignent, et on le mène à un autre fanal.
 * rail = voie droite de sa case à `vers` ; avec `si`, elle n'est raccordée que lorsque la condition est vraie (une aiguille : deux voies partent de la même case, l'une avec `si`, l'autre avec son contraire).
 * wagon = wagonnet au bout d'un câble : poussé, il part vers `dir`, suit les voies raccordées, enfonce l'éboulis (porte d'aspect « gravats » ou « eboulis ») qu'il rencontre, puis son câble le ramène. On ne peut donc jamais le perdre.
 * note = cristal qui sonne quand on le touche (`ton` 0 à 4 : sa couleur, sa hauteur et son nombre de pointes) ; elle ne retient rien.
 * chant = grand cristal : il joue son `air` (les notes, dans l'ordre), et attend qu'on le lui rejoue en touchant chacune ; `pli` 1 = il faut le rendre à l'envers. Une fausse note fait tout recommencer ; il vaut 1 pour toujours une fois l'air rendu.
 * radeau = motte de tourbe de deux cases sur deux (sa case est le coin en haut à gauche), posée sur une fondrière (eau au lit « tremblant », où l'on ne nage pas) : poussé du pied, il file tout droit jusqu'à la rive, une souche ou un autre radeau.
 * amarre = piquet et corde : on y tire un radeau (`air` : son nom, sinon le plus proche ; les noms qui suivent sont ceux des radeaux que la corde renvoie à leur place) jusqu'à soi (`vers`, sinon la place la plus proche). On n'est donc jamais coincé sur une rive.
 * verriere = manivelle d'une serre : elle choisit le côté par où entre le jour (`dir` au départ). Toutes celles d'une carte n'en font qu'une : le sens est gardé dans le drapeau de la première.
 *   D'aspect « heliostat », c'est un grand miroir tourné vers le soleil : même règle, à ciel ouvert.
 * liane = pied d'une grande liane : elle pousse tout droit vers le jour, de PORTEE cases, au ras du sol ; au-dessus d'un bassin (eau au lit « bassin », où l'on ne nage pas) elle fait un pont. Un mur, un arbre mort, un étage l'arrêtent. `air` = le bac (un bloc) où elle est plantée, et qu'elle suit partout.
 *   D'aspect « obelisque », c'est l'ombre d'un obélisque : elle se couche du côté que donne le miroir à soleil, de `long` cases (autant que d'anneaux d'or sur l'obélisque), et la lave à ciel ouvert (eau au lit « lave_midi ») fige à l'ombre : on y marche. `air` = l'obélisque roulant (un bloc d'aspect « gnomon_2 » à « gnomon_4 ») qui la porte.
 * casier d'aspect « nuee » = une combe : au lieu d'eau, un troupeau de nuages la remplit jusqu'au niveau `haut`, et l'on marche dessus. Vide, on descend au fond.
 * corne = grand cor de berger : il appelle le troupeau. Il n'y a qu'un troupeau par nom (`air`) : sonner un cor le retire à tous les autres ; le drapeau du cor qui l'a appelé vaut 1. La combe où il dort au départ a pour condition « aucun autre cor ». Un cor se pose toujours hors des combes. `si` = le cor dont il est le jumeau : posé de l'autre côté de la combe, il appelle au même endroit, et l'on n'est jamais coincé.
 * boule = boule de neige : poussée, elle roule tout droit jusqu'à un obstacle, et ramasse la neige fraîche (sol « poudreuse ») de chaque case qu'elle traverse pour la première fois ; sa trace reste derrière elle. Un trou d'aspect « faille » est une crevasse : une boule assez grosse (GROSSE cases de neige) la bouche pour toujours, une plus petite s'y perd et se reforme à sa place, sur de la neige fraîche.
 * aurore = pierre d'aube : touchée à l'aube, elle lâche la lumière, qui avance d'un cran à chaque pas du Veilleur. Les rangs de fleurs de verre (portes d'aspect « givrine », `air` = la pierre, `quand` = [premier pas, dernier pas]) s'ouvrent devant lui et se referment derrière. Poser le pied sur la case `vers` la fait valoir 1, et tout le verger de cette pierre fleurit pour toujours. Trop de pas, et l'on revient à la pierre.
 * foudre = deux piliers cerclés de cuivre, de sa case (la source) à `vers`, sur la même ligne. À chaque battement un anneau s'allume ; au dernier, l'éclair part. `rythme` = [anneaux, décalage] ; un seul anneau : il ne s'arrête jamais. Il couvre trois rangs de large (un seul s'il ne s'arrête jamais). Un bloc de cuivre posé sur sa ligne l'arrête : derrière, on passe.
 * abri = dalle de pierre sèche, au ras du sol : touché par la foudre, on se retrouve sur la dernière que l'on a foulée, et les blocs qui ne sont pas calés reprennent leur place.
 * ombre = celui qui garde les jours passés, sous la forme d'une ombre : il vit dans la salle `salle` ([x, z, x, z], coins compris) et fait un pas chaque fois que le Veilleur change de case. D'aspect « miroir », il va à gauche quand on va à droite ; d'aspect « contraire », il fait tout à l'envers. Un mur, l'eau, un étage ou un gros objet l'arrêtent, et c'est ainsi qu'on le décale. Quand il a foulé toutes les dalles de lune (`lunes`), il s'en va et l'ombre vaut 1 pour toujours. S'il nous touche, ou si l'on sort, tout reprend au départ, et l'on se retrouve en `vers`.
 * Un radeau reprend sa place quand on quitte la carte, et un bloc qui n'est pas calé aussi.
 */
export interface Enigme { id: string; sorte: Sorte; x: number; z: number; /** bloc, porte : dessin */ aspect?: string; /** porte : condition d'ouverture (voir `cond`) */ si?: string; /** rayon : sens de la lumière */ dir?: Dir; /** geyser : case où il dépose celui qui marche dessus ; courant, casier : coin opposé du rectangle */ vers?: [number, number]; /** barge : niveau du pont, plus haut que l'eau ; casier : niveau de l'eau quand il est plein */ haut?: number; /** miroir : penchant de départ, 0 = « / », 1 = « \ » ; fanal : 1 = allumé au départ */ pli?: 0 | 1; /** note : 0 à 4, du plus grave au plus aigu */ ton?: number; /** chant : identifiants des notes, séparés par des espaces ; amarre : le radeau qu'elle tient */ air?: string; /** liane : sa longueur en cases, PORTEE si rien n'est dit */ long?: number; /** rang de fleurs de verre : pas entre lesquels il est ouvert */ quand?: [number, number]; /** foudre : nombre d'anneaux, et décalage en battements */ rythme?: [number, number]; /** ombre : sa salle, d'un coin à l'autre, et les dalles de lune qu'elle doit fouler */ salle?: [number, number, number, number]; lunes?: [number, number][]; /** aurore : phrase dite quand le verger a fleuri */ txt2?: string; /** chant : phrase dite après l'avoir écouté ; dalle, trou, foyer, cible : phrase dite quand il sert ; levier, cadran : phrase dite quand on s'en approche */ txt?: string }
export const ASPECTS = { bloc: ['tronc', 'pierre', 'chariot', 'bac', 'gnomon_2', 'gnomon_3', 'gnomon_4', 'cuivre'], liane: ['plante', 'obelisque'], trou: ['trou', 'faille'], porte: ['grille', 'gravats', 'eboulis', 'racines', 'rideau', 'tenture', 'vanne', 'coulee', 'barge', 'levis', 'corde', 'fut', 'nid', 'cristal', 'givrine', 'lumiere', 'grande'], note: ['cristal', 'cloche'], chant: ['cristal', 'cloche'], cadran: ['pied', 'moyeu'], courant: ['eau', 'vent'], verriere: ['manivelle', 'heliostat'], levier: ['levier', 'sablier', 'treuil', 'borne_main', 'aiguille'], geyser: ['event', 'souffle', 'nacelle'], casier: ['eau', 'nuee'], ombre: ['miroir', 'contraire'] };
export const caseDe = (m: { w: number }, x: number, z: number) => Math.floor(z) * m.w + Math.floor(x);
/** dessin d'une pièce à son état de départ, pour l'éditeur */
export const dessinDe = (e: Enigme): string => e.sorte === 'bloc' ? 'bloc_' + (e.aspect ?? 'pierre') : e.sorte === 'boule' ? 'boule_1' : e.aspect === 'grande' ? 'grande_aiguille' : e.aspect === 'faille' ? 'trou_faille' : e.sorte === 'porte' ? 'porte_' + (e.aspect ?? 'grille') : e.sorte === 'chant' && e.aspect === 'cloche' ? 'bourdon' : e.sorte === 'cadran' ? e.aspect === 'moyeu' ? 'moyeu' : 'cadran_pied' : e.sorte === 'verriere' ? e.aspect ?? 'manivelle' : e.sorte === 'liane' ? e.aspect === 'obelisque' ? 'gnomon_' + (e.long ?? 4) : 'liane_pied' : e.sorte === 'rayon' ? 'oculus' : e.sorte === 'levier' ? e.aspect ?? 'levier' : e.sorte === 'geyser' ? e.aspect === 'souffle' ? 'souffle' : e.aspect === 'nacelle' ? 'nacelle' : 'event' : e.sorte === 'rail' ? 'rail_eo' : e.sorte === 'nuee' ? 'champi_bleu' : e.sorte === 'gel' ? 'cristaux' : e.sorte === 'courant' ? e.aspect === 'vent' ? 'manche_air' : 'fleche_eau' : e.sorte === 'tiede' ? 'croute' : e.sorte === 'casier' ? e.aspect === 'nuee' ? 'tas_laine' : 'echelle_eau' : e.sorte === 'foudre' ? 'pilier_' + Math.min(5, Math.max(1, e.rythme?.[0] ?? 3)) : e.sorte === 'abri' ? 'pierre_seche' : e.sorte === 'ombre' ? 'dalle_lune' : e.sorte === 'voile' ? 'nappe_brume' : e.sorte === 'note' ? (e.aspect === 'cloche' ? 'cloche_' : 'note_') + (e.ton ?? 0) : e.sorte;
/** les cinq tons des cristaux : couleur, demi-tons au-dessus du plus grave, nom */
export const TONS: { c: string; n: number; nom: string }[] = [{ c: '#ff7aa8', n: 0, nom: 'Rose, une pointe' }, { c: '#ffb84a', n: 3, nom: 'Ambre, deux pointes' }, { c: '#6ee08a', n: 5, nom: 'Vert, trois pointes' }, { c: '#5ac4ff', n: 7, nom: 'Bleu, quatre pointes' }, { c: '#b08aff', n: 10, nom: 'Violet, cinq pointes' }];
/** l'air d'un chant : `rendu` = dans l'ordre où il faut le rejouer */
export const air = (e: Enigme, rendu = false) => { const L = (e.air ?? '').split(' ').filter(Boolean); return rendu && e.pli === 1 ? L.reverse() : L; };
/** on vient de toucher la note `id` alors que `n` notes étaient justes : combien le sont maintenant ? */
export const suite = (e: Enigme, n: number, id: string) => { const L = air(e, true); return L[n] === id ? n + 1 : L[0] === id ? 1 : 0; };
type Drapeaux = Record<string, any>;
/** ce qui occupe une case, au moment présent */
export const occupe = (m: MapData, f: Drapeaux, pos: Map<string, [number, number]>, x: number, z: number, ouverte: (e: Enigme) => boolean) => m.enigmes!.find(e => { const [a, b] = pos.get(e.id) ?? [Math.floor(e.x), Math.floor(e.z)]; if (a !== x || b !== z) return false; switch (e.sorte) { case 'trou': case 'dalle': case 'nuee': case 'geyser': case 'gel': case 'courant': case 'tiede': case 'casier': case 'voile': case 'rail': case 'radeau': case 'abri': case 'ombre': return false; case 'liane': return !e.air; case 'bloc': case 'boule': return !f['e_' + e.id]; case 'porte': return !ouverte(e); default: return true; } });
/** un gros décor tient-il dans cette case ? */
const encombre = (m: MapData, x: number, z: number) => m.props.some(p => (p.r ?? 0) > .15 && Math.hypot(Math.max(x, Math.min(x + 1, p.x)) - p.x, Math.max(z, Math.min(z + 1, p.z)) - p.z) < p.r! - .06) || m.chests.some(c => !c.hidden && Math.floor(c.x) === x && Math.floor(c.z) === z);
/** où arrive un bloc poussé d'une case : la case, et le logement où il se cale. null = il ne bouge pas */
export function pousse(m: MapData, f: Drapeaux, pos: Map<string, [number, number]>, b: Enigme, d: Dir, ouverte: (e: Enigme) => boolean): { x: number; z: number; dans?: Enigme } | null {
  const [x0, z0] = pos.get(b.id) ?? [Math.floor(b.x), Math.floor(b.z)], x = x0 + DV[d][0], z = z0 + DV[d][1]; if (x < 0 || z < 0 || x >= m.w || z >= m.h) return null; const k = z * m.w + x, k0 = z0 * m.w + x0;
  const creux = m.enigmes!.find(e => (e.sorte === 'trou' && e.aspect !== 'faille' || e.sorte === 'dalle') && !f['e_' + e.id] && Math.floor(e.x) === x && Math.floor(e.z) === z);
  if (occupe(m, f, pos, x, z, ouverte)) return null; if (creux?.sorte === 'trou' && m.height[k] <= m.height[k0]) return { x, z, dans: creux };
  if (m.solid[k] || m.water[k] || fermee(m.ground[k]) || m.ramp[k] || m.glisse?.[k] || m.pont?.[k] || m.height[k] !== m.height[k0] || encombre(m, x, z) || m.warps.some(w => x + 1 > w.x && x < w.x + w.w && z + 1 > w.z && z < w.z + w.d)) return null; return { x, z, dans: creux };
}
/** chemin d'un rayon de lumière, de miroir en miroir ; `cible` = la fleur de verre qu'il touche */
export function trace(m: MapData, f: Drapeaux, pos: Map<string, [number, number]>, r: Enigme, ouverte: (e: Enigme) => boolean): { pts: [number, number][]; cible?: Enigme } {
  let x = Math.floor(r.x), z = Math.floor(r.z), d = r.dir ?? 'e'; const h = m.height[z * m.w + x], pts: [number, number][] = [[x + .5, z + .5]];
  for (let n = 0; n < 200; n++) { const X = x + DV[d][0], Z = z + DV[d][1], k = Z * m.w + X; if (X < 0 || Z < 0 || X >= m.w || Z >= m.h || m.height[k] > h) break; const e = occupe(m, f, pos, X, Z, ouverte); if (!e && m.solid[k] && !m.water[k]) break; if (e && e.sorte !== 'miroir' && e.sorte !== 'cible') break; x = X; z = Z; if (!e) continue; pts.push([x + .5, z + .5]); if (e.sorte === 'cible') return { pts, cible: e }; d = tourne(d, f['e_' + e.id] ?? e.pli ?? 0); }
  const [a, b] = pts[pts.length - 1]; if (a !== x + .5 || b !== z + .5) pts.push([x + .5, z + .5]); return { pts };
}
/** un miroir « / » renvoie vers le haut ce qui vient de la gauche ; un miroir « \ », vers le bas */
export const tourne = (d: Dir, pli: number): Dir => { const a = ({ e: 'n', n: 'e', o: 's', s: 'o' } as Record<Dir, Dir>)[d]; return pli ? opp[a] : a; };
/** toutes les cases d'eau libres d'un même étang */
export function nappe(m: MapData, x: number, z: number): [number, number][] { const h = m.height[z * m.w + x], vu = new Set<number>(), q: [number, number][] = [[x, z]], L: [number, number][] = []; while (q.length) { const [a, b] = q.pop()!, k = b * m.w + a; if (a < 0 || b < 0 || a >= m.w || b >= m.h || vu.has(k) || !m.water[k] || m.solid[k] || m.height[k] !== h) continue; vu.add(k); L.push([a, b]); for (const [i, j] of Object.values(DV)) q.push([a + i, b + j]); } return L; }
/** cases où l'on ne s'arrête pas : '*' = glace, on file tout droit ; une direction = le courant décide */
export type Pistes = Map<number, Dir | '*'>;
export function pistes(m: MapData, ouverte: (e: Enigme) => boolean): Pistes {
  const P: Pistes = new Map(); for (const e of m.enigmes ?? []) { const x = Math.floor(e.x), z = Math.floor(e.z); if (e.sorte === 'gel') { if (ouverte(e)) for (const [a, b] of nappe(m, x, z)) P.set(b * m.w + a, '*'); } else if (e.sorte === 'courant') { const [X, Z] = e.vers ?? [x, z], d = e.dir ?? 's', D = e.si && ouverte(e) ? opp[d] : d; for (let b = Math.min(z, Z); b <= Math.max(z, Z); b++) for (let a = Math.min(x, X); a <= Math.max(x, X); a++) if ((e.aspect === 'vent' ? !m.water[b * m.w + a] && !m.ramp[b * m.w + a] : m.water[b * m.w + a]) && !m.solid[b * m.w + a]) P.set(b * m.w + a, D); } } return P;
}
/** trajet de celui qui entre sur une piste par la case (x, z) en allant vers d : il ne s'arrête qu'à la première case ferme, ou contre un obstacle */
export function derive(w: number, P: Pistes, x: number, z: number, d: Dir, libre: (x: number, z: number, deX: number, deZ: number) => boolean): [number, number][] { const L: [number, number][] = [[x, z]]; for (let n = 0; n < 300; n++) { const p = P.get(z * w + x); if (p === undefined) break; if (p !== '*') d = p; const X = x + DV[d][0], Z = z + DV[d][1]; if (!libre(X, Z, x, z)) break; x = X; z = Z; L.push([x, z]); } return L; }
/** voies raccordées en ce moment : pour chaque case, ses voisines */
export function voies(m: MapData, ouverte: (e: Enigme) => boolean): Map<number, number[]> { const V = new Map<number, number[]>(), lie = (a: number, b: number) => { const L = V.get(a) ?? V.set(a, []).get(a)!; if (!L.includes(b)) L.push(b); }; for (const e of m.enigmes ?? []) if (e.sorte === 'rail' && e.vers && (!e.si || ouverte(e))) { let x = Math.floor(e.x), z = Math.floor(e.z); const [X, Z] = e.vers, a = Math.sign(X - x), b = a ? 0 : Math.sign(Z - z); for (let n = Math.abs(X - x) || Math.abs(Z - z); n > 0; n--) { const p = z * m.w + x, q = (z + b) * m.w + x + a; lie(p, q); lie(q, p); x += a; z += b; } } return V; }
/** trajet du wagonnet : les cases parcourues, et l'éboulis qu'il heurte au bout, s'il y en a un */
export function roule(m: MapData, w: Enigme, ouverte: (e: Enigme) => boolean): { pts: [number, number][]; choc?: Enigme } {
  const V = voies(m, ouverte); let x = Math.floor(w.x), z = Math.floor(w.z), d = w.dir ?? 'e'; const pts: [number, number][] = [[x, z]], vu = new Set([z * m.w + x]);
  for (let n = 0; n < 400; n++) { const S = V.get(z * m.w + x) ?? [], o = [d, ...(Object.keys(DV) as Dir[]).filter(k => k !== d && k !== opp[d])].find(k => { const q = (z + DV[k][1]) * m.w + x + DV[k][0]; return S.includes(q) && !vu.has(q); }); if (!o) break; d = o; const X = x + DV[d][0], Z = z + DV[d][1], choc = m.enigmes!.find(e => e.sorte === 'porte' && Math.floor(e.x) === X && Math.floor(e.z) === Z && !ouverte(e)); if (choc) return { pts, choc }; x = X; z = Z; vu.add(z * m.w + x); pts.push([x, z]); } return { pts };
}
/** le drapeau que lève l'éboulis enfoncé : celui de sa première case */
export const debris = (e: Enigme) => (e.si ?? '').split('&').map(q => q.trim()).find(q => q.startsWith('e_')) ?? 'e_' + e.id;
/** croûte tiède : un chemin qui foule chaque plaque une seule fois, depuis l'une des plaques de départ ; null s'il n'y en a pas */
export function dUneTraite(L: [number, number][], de: [number, number][]): [number, number][] | null { const S = new Set(L.map(q => q.join())), va = (x: number, z: number, C: [number, number][]): [number, number][] | null => { S.delete(x + ',' + z); C.push([x, z]); if (!S.size) return C; for (const [a, b] of Object.values(DV)) if (S.has([x + a, z + b].join())) { const r = va(x + a, z + b, C); if (r) return r; } S.add(x + ',' + z); C.pop(); return null; }; for (const [x, z] of de) { const r = va(x, z, []); if (r) return r; } return null; }
/** les blocs peuvent-ils tous servir ? Renvoie les trous et les dalles qu'aucun bloc n'atteint. `libre` : cases où l'on peut marcher sans aucun bloc. */
export function insolubles(m: MapData, libre: Uint8Array): Enigme[] {
  const E = m.enigmes ?? [], f: Drapeaux = {}, pos = new Map<string, [number, number]>(), oui = () => true, H = (x: number, z: number) => groundY(m, x + .5, z + .5); let buts = E.filter(e => e.sorte === 'trou' && e.aspect !== 'faille' || e.sorte === 'dalle'), blocs = E.filter(e => e.sorte === 'bloc');
  const marche = (x0: number, z0: number, ox: number, oz: number, b: Enigme) => { const vu = new Set<number>(), q = [[x0, z0]]; while (q.length) { const [x, z] = q.pop()!, k = z * m.w + x; if (vu.has(k) || x < 0 || z < 0 || x >= m.w || z >= m.h || Math.abs(x - ox) > 12 || Math.abs(z - oz) > 12 || !libre[k] || x === ox && z === oz || E.some(e => e.sorte === 'trou' && !f['e_' + e.id] && Math.floor(e.x) === x && Math.floor(e.z) === z) || blocs.some(c => c !== b && !f['e_' + c.id] && Math.floor(c.x) === x && Math.floor(c.z) === z)) continue; vu.add(k); for (const [a, c] of Object.values(DV)) if (Math.abs(H(x + a, z + c) - H(x, z)) < .6) q.push([x + a, z + c]); } return vu; };
  const tente = (b: Enigme): Enigme | null => { const X = Math.floor(b.x), Z = Math.floor(b.z), vus = new Set<string>(), q: [number, number, number, number][] = []; for (const [a, c] of Object.values(DV)) if (libre[(Z + c) * m.w + X + a]) q.push([X, Z, X + a, Z + c]);
    while (q.length) { const [x, z, px, pz] = q.shift()!, R = marche(px, pz, x, z, b); if (!R.size) continue; const cle = x + ',' + z + ',' + Math.min(...R); if (vus.has(cle)) continue; vus.add(cle); pos.set(b.id, [x, z]); for (const d of Object.keys(DV) as Dir[]) { if (!R.has((z - DV[d][1]) * m.w + x - DV[d][0])) continue; pos.set(b.id, [x, z]); const r = pousse(m, f, pos, b, d, oui); if (!r) continue; if (r.dans) return r.dans; q.push([r.x, r.z, x, z]); } } pos.delete(b.id); return null; };
  for (let bouge = true; bouge && buts.length;) { bouge = false; for (const b of blocs) if (!f['e_' + b.id]) { const c = tente(b); if (c) { f['e_' + b.id] = c.id; f['e_' + c.id] = 1; buts = buts.filter(e => e !== c); bouge = true; } } } return buts;
}
/** portes posées sur l'eau, qui portent un pont une fois ouvertes */
export const flotte = (e: Enigme) => e.aspect === 'barge' || e.aspect === 'levis' || e.aspect === 'corde' || e.aspect === 'fut' || trav(e);
/** travée au-dessus du vide : pont de lumière, ou grande aiguille. Fermée, il n'y a rien sous les pieds */
export const trav = (e: Enigme) => e.aspect === 'lumiere' || e.aspect === 'grande';
/** arbre à pousser : le nom commun à toutes ses cases */
export const futDe = (e: Enigme) => e.aspect === 'fut' ? e.id.replace(/_\d+$/, '') : '';
/** un casier : ses cases à sec, avec leur niveau et leur marche d'origine */
export interface Bassin { e: Enigme; L: [number, number, number][] }
const releve = (m: MapData): Bassin[] => (m.enigmes ?? []).filter(e => e.sorte === 'casier').map(e => { const x0 = Math.floor(e.x), z0 = Math.floor(e.z), [X, Z] = e.vers ?? [x0, z0], [a, b, c, d] = e.vers ? [Math.min(x0, X), Math.max(x0, X), Math.min(z0, Z), Math.max(z0, Z)] : [0, m.w - 1, 0, m.h - 1], h = m.height[z0 * m.w + x0], portes = new Set(m.enigmes!.filter(q => q.sorte === 'porte').map(q => caseDe(m, q.x, q.z))), vu = new Set<number>(), q = [[x0, z0]], L: [number, number, number][] = []; while (q.length) { const [x, z] = q.pop()!, k = z * m.w + x; if (x < a || x > b || z < c || z > d || vu.has(k) || m.water[k] || portes.has(k) || (m.ramp[k] ? m.height[k] >= (e.haut ?? h + 1) || e.aspect === 'nuee' && m.height[k] < h /* les marches qui descendent plus bas que le creux restent dehors */ : e.aspect === 'nuee' ? m.height[k] < h || m.height[k] >= (e.haut ?? h + 1) /* un gradin de roche, au pied de la paroi, disparaît sous le troupeau */ : m.height[k] !== h)) continue; vu.add(k); L.push([k, m.height[k], m.ramp[k]]); for (const [i, j] of Object.values(DV)) q.push([x + i, z + j]); } return { e, L }; });
/** relevé des casiers, fait une fois pour toutes sur la carte à sec : ensuite, l'eau en change le niveau */
export const bassins = (m: MapData): Bassin[] => m.bassins ?? releve(m);
/** met chaque casier à son niveau, sur une carte dont les niveaux, l'eau et les marches sont à elle */
export function emplit(m: MapData, plein: (e: Enigme) => boolean) { for (const { e, L } of bassins(m)) { const o = plein(e); for (const [k, h, r] of L) { m.height[k] = o ? e.haut ?? h + 1 : h; m.water[k] = +(o && e.aspect !== 'nuee'); m.ramp[k] = o ? 0 : r; } } }
/** leviers qui commandent les casiers, et ce que vaut une condition quand ceux du masque `n` sont baissés */
/** drapeau que lève un cor : le sien, ou celui de son jumeau */
export const appel = (e: Enigme) => 'e_' + (e.si ?? e.id);
export function vannes(m: MapData) { const V = (m.enigmes ?? []).filter(e => e.sorte === 'corne' || e.sorte === 'levier' && m.enigmes!.some(c => c.sorte === 'casier' && c.si?.includes('e_' + e.id))); return { V, /** réglage après avoir touché la pièce k : un levier bascule, un cor retire le troupeau aux autres */ apres: (n: number, k: number) => V[k].sorte === 'corne' ? V.reduce((a, l, i) => l.sorte === 'corne' && l.air === V[k].air ? a & ~(1 << i) : a, n) | 1 << (V[k].si ? V.findIndex(l => l.id === V[k].si) : k) : n ^ 1 << k, plein: (n: number) => (e: Enigme) => (e.si ?? '').split('&').every(q => { q = q.trim(); const non = q[0] === '!', v = V.findIndex(l => 'e_' + l.id === q.replace(/^!/, '')); return !q || !!(v >= 0 && n >> v & 1) !== non; }) }; }
/** la carte vivante d'une partie : une copie où les blocs calés, les trous comblés et les portes ont leur place */
export function vivante(m: MapData): MapData { const c = m.enigmes?.some(e => e.sorte === 'casier') ? { bassins: bassins(m), ramp: new Uint8Array(m.ramp) } : {}; return { ...m, ...c, height: new Uint8Array(m.height), solid: new Uint8Array(m.solid), water: new Uint8Array(m.water), lights: [...m.lights] }; }
// ---- brume et fanaux
/** portée d'un fanal allumé, en cases */
export const CLARTE = 6.6;
/** le point est-il pris dans ce voile ? Un ovale au bord ondulé : 0 au bord, 1 au cœur, négatif dehors */
export function dansVoile(e: Enigme, x: number, z: number) { const [X, Z] = e.vers ?? [Math.floor(e.x), Math.floor(e.z)], a = Math.min(Math.floor(e.x), X), b = Math.max(Math.floor(e.x), X) + 1, c = Math.min(Math.floor(e.z), Z), d = Math.max(Math.floor(e.z), Z) + 1, u = (x - (a + b) / 2) / ((b - a) / 2), v = (z - (c + d) / 2) / ((d - c) / 2), g = Math.atan2(v, u); return 1 + .035 * Math.sin(g * 5 + 1) + .025 * Math.sin(g * 9) - Math.hypot(u, v); }
/** cases noyées de brume, ou null s'il n'y en a pas. `leve` : ce voile s'est-il levé ? `luit` : ce fanal est-il allumé ? */
export function brumes(m: MapData, leve: (e: Enigme) => boolean, luit: (e: Enigme) => boolean): Uint8Array | null {
  const V = (m.enigmes ?? []).filter(e => e.sorte === 'voile' && !(e.si && leve(e))); if (!V.length) return null; const F = m.enigmes!.filter(e => e.sorte === 'fanal' && (e.pli === 1 || luit(e))), B = new Uint8Array(m.w * m.h);
  for (let z = 0; z < m.h; z++) for (let x = 0; x < m.w; x++) if (V.some(e => dansVoile(e, x + .5, z + .5) > 0) && !F.some(f => Math.hypot(x + .5 - f.x, z + .5 - f.z) < CLARTE)) B[z * m.w + x] = 1; return B;
}
/** l'eau et la vase éteignent un feu follet */
export const mouille = (m: MapData, k: number) => !!m.water[k] || m.ground[k] === G('vase') && !m.enigmes?.some(e => flotte(e) && Math.floor(e.z) * m.w + Math.floor(e.x) === k && m.height[k] === (e.haut ?? 2)); // une passerelle baissée garde les pieds au sec

// ---- fondrières et radeaux
type Case = [number, number];
const LIBRES = new WeakMap<Uint8Array, Uint8Array>();
/** eau où l'on ne nage jamais : la mousse y retient les bras, ou les épines des grands nénuphars */
export const fermee = (g: number) => g === G('tremblant') || g === G('bassin') || g === G('lave_midi');
/** cases où un radeau flotte : la fondrière, moins les souches et les rochers. Relevé une fois pour toutes, avant que les radeaux ne portent personne */
export const fondriere = (m: MapData): Uint8Array => { let L = LIBRES.get(m.ground); if (!L) { L = new Uint8Array(m.w * m.h); for (let k = 0; k < L.length; k++) L[k] = +(!!m.water[k] && fermee(m.ground[k]) && !encombre(m, k % m.w, k / m.w | 0)); LIBRES.set(m.ground, L); } return L; };
/** les quatre cases que couvre un radeau */
export const sousRadeau = (m: { w: number }, [x, z]: Case) => [[x, z], [x + 1, z], [x, z + 1], [x + 1, z + 1]].map(([a, b]) => b * m.w + a);
/** le radeau tient-il là ? `autres` : la place des autres radeaux */
export const flottant = (m: MapData, q: Case, autres: Case[]) => q[0] >= 0 && q[1] >= 0 && q[0] < m.w - 1 && q[1] < m.h - 1 && sousRadeau(m, q).every(k => fondriere(m)[k]) && !autres.some(([a, b]) => Math.abs(a - q[0]) < 2 && Math.abs(b - q[1]) < 2);
/** où s'arrête un radeau poussé vers d */
export function lance(m: MapData, q: Case, d: Dir, autres: Case[]): Case { let [x, z] = q; for (const [a, b] = DV[d]; flottant(m, [x + a, z + b], autres);) { x += a; z += b; } return [x, z]; }
/** chemin de halage : de place en place, le plus court ; null si rien ne passe */
export function hale(m: MapData, de: Case, vers: Case, autres: Case[]): Case[] | null { const cle = (q: Case) => q[1] * m.w + q[0], D = new Map<number, Case | null>([[cle(de), null]]), F: Case[] = [de]; while (F.length) { const q = F.shift()!; if (cle(q) === cle(vers)) { const L: Case[] = []; for (let c: Case | null = q; c; c = D.get(cle(c)) ?? null) L.unshift(c); return L; } for (const [a, b] of Object.values(DV)) { const n: Case = [q[0] + a, q[1] + b]; if (!D.has(cle(n)) && flottant(m, n, autres)) { D.set(cle(n), q); F.push(n); } } } return null; }
/** le radeau d'une amarre, et la place où elle l'amène ; si elle en nomme d'autres, ils regagnent leur place de départ */
export function amarrage(m: MapData, e: Enigme): { r: Enigme; q: Case } | null {
  const R = m.enigmes!.filter(r => r.sorte === 'radeau'), d = (r: Enigme) => Math.hypot(r.x + .5 - e.x, r.z + .5 - e.z), r = R.find(r => r.id === air(e)[0]) ?? R.sort((a, b) => d(a) - d(b))[0]; if (!r) return null; if (e.vers) return { r, q: e.vers };
  let q: Case = [Math.floor(r.x), Math.floor(r.z)], D = 1e9; for (let z = Math.floor(e.z) - 4; z <= e.z + 3; z++) for (let x = Math.floor(e.x) - 4; x <= e.x + 3; x++) { const v = Math.hypot(x + 1 - e.x, z + 1 - e.z); if (v < D && flottant(m, [x, z], [])) { D = v; q = [x, z]; } } return { r, q };
}
/** toutes les places où chaque radeau peut s'arrêter, quoi que fassent les autres : ce qu'il finit par desservir */
export function escales(m: MapData): Map<string, Case[]> {
  const E = m.enigmes!, P = new Map<string, Case[]>(), cle = (q: Case) => q.join(); for (const r of E) if (r.sorte === 'radeau') P.set(r.id, [[Math.floor(r.x), Math.floor(r.z)]]); for (const e of E) if (e.sorte === 'amarre') { const a = amarrage(m, e); if (a && P.has(a.r.id)) P.get(a.r.id)!.push(a.q); }
  for (let neuf = true; neuf;) { neuf = false; for (const [id, L] of P) { const vu = new Set(L.map(cle)), A = [...P].filter(q => q[0] !== id).flatMap(q => q[1]); for (let i = 0; i < L.length; i++) for (const d of Object.keys(DV) as Dir[]) { const [a, b] = DV[d]; let [x, z] = L[i]; for (;;) { const n: Case = [x + a, z + b], fin = !flottant(m, n, []); if ((fin || A.some(([p, q]) => Math.abs(p - n[0]) < 2 && Math.abs(q - n[1]) < 2)) && !vu.has(x + ',' + z)) { vu.add(x + ',' + z); L.push([x, z]); neuf = true; } if (fin) break; [x, z] = n; } } } } return P;
}

// ---- serre : les plantes poussent vers le jour
/** longueur d'une grande liane, en cases, pied non compris */
export const PORTEE = 6;
export const COTES = ['n', 'e', 's', 'o'] as const;
/** le côté ouvert de la verrière, ou null s'il n'y a pas de manivelle ici */
export function jour(m: MapData, f: Drapeaux): Dir | null { const e = m.enigmes?.find(e => e.sorte === 'verriere'); if (!e) return null; const v = f['e_' + e.id]; return COTES.includes(v) ? v : e.dir ?? 's'; }
/** où se trouve le pied d'une liane : sa case, ou celle de son bac */
export const pied = (m: MapData, e: Enigme, pos: Map<string, Case>): Case => { const b = e.air ? m.enigmes!.find(q => q.id === e.air) : undefined, q = b ?? e; return pos.get(q.id) ?? [Math.floor(q.x), Math.floor(q.z)]; };
/** les cases que couvre une liane plantée en q quand le jour vient de d */
export function pousseVers(m: MapData, f: Drapeaux, pos: Map<string, Case>, q: Case, d: Dir, ouverte: (e: Enigme) => boolean, long = PORTEE): Case[] {
  const L: Case[] = [], B = fondriere(m), h = m.height[q[1] * m.w + q[0]]; let [x, z] = q; for (let n = 0; n < long; n++) { x += DV[d][0]; z += DV[d][1]; const k = z * m.w + x; if (x < 0 || z < 0 || x >= m.w || z >= m.h || m.height[k] !== h || m.ramp[k] || occupe(m, f, pos, x, z, ouverte) || (fermee(m.ground[k]) ? !B[k] : m.solid[k] || m.water[k] || encombre(m, x, z))) break; L.push([x, z]); } return L;
}
/** toutes les places où l'on peut pousser un bac, sans compter ses pas ; et toutes les cases que les lianes finissent par couvrir */
const VERTS = new WeakMap<Uint8Array, Uint8Array>();
export function verdure(m: MapData): Uint8Array {
  let V = VERTS.get(m.ground); if (V) return V; V = new Uint8Array(m.w * m.h); const oui = () => true, f: Drapeaux = {}; for (const e of m.enigmes ?? []) if (e.sorte === 'liane') { const b = m.enigmes!.find(q => q.id === e.air), P: Case[] = [pied(m, e, new Map())]; if (b) { const vu = new Set([P[0].join()]); for (let i = 0; i < P.length; i++) for (const d of COTES) { const r = pousse(m, f, new Map([[b.id, P[i]]]), b, d, oui); if (r && !vu.has(r.x + ',' + r.z)) { vu.add(r.x + ',' + r.z); P.push([r.x, r.z]); } } } for (const q of P) for (const d of COTES) for (const [x, z] of pousseVers(m, f, b ? new Map([[b.id, q]]) : new Map(), q, d, oui, e.long)) if (fermee(m.ground[z * m.w + x])) V[z * m.w + x] = 1; } VERTS.set(m.ground, V); return V;
}
// ---- boules de neige
/** cases de neige fraîche qu'il faut ramasser pour boucher une crevasse */
export const GROSSE = 7;
/** 1 petite, 2 moyenne, 3 grosse */
export const taille = (n: number) => n >= GROSSE ? 3 : n >= GROSSE / 2 ? 2 : 1;
/** où va une boule poussée vers `d` : les cases parcourues, la neige ramassée en tout, et la crevasse où elle finit. `tasse` : cases où l'on a déjà roulé */
export function lancee(m: MapData, f: Drapeaux, pos: Map<string, Case>, e: Enigme, n: number, tasse: Set<number>, d: Dir, ouverte: (e: Enigme) => boolean, pris: (x: number, z: number) => boolean = () => false): { L: Case[]; n: number; dans?: Enigme } {
  const [a, b] = DV[d], [x0, z0] = pos.get(e.id) ?? [Math.floor(e.x), Math.floor(e.z)], h = m.height[z0 * m.w + x0], L: Case[] = [], frais = new Set<number>(); let x = x0, z = z0;
  for (;;) { x += a; z += b; const k = z * m.w + x; if (x < 0 || z < 0 || x >= m.w || z >= m.h || pris(x, z) || occupe(m, f, pos, x, z, ouverte)) break; const c = m.enigmes!.find(q => q.sorte === 'trou' && q.aspect === 'faille' && Math.floor(q.x) === x && Math.floor(q.z) === z);
    if (c && !f['e_' + c.id]) { L.push([x, z]); return { L, n, dans: c }; } if (!c && m.solid[k] || m.water[k] || m.ramp[k] || m.glisse?.[k] || m.height[k] !== h || encombre(m, x, z) || m.warps.some(w => x + 1 > w.x && x < w.x + w.w && z + 1 > w.z && z < w.z + w.d)) break;
    L.push([x, z]); if (m.ground[k] === G('poudreuse') && !tasse.has(k) && !frais.has(k)) { frais.add(k); n++; } } return { L, n };
}
/** les crevasses qu'aucune boule ne peut boucher. `libre` : cases où l'on marche sans rien résoudre ; une crevasse bouchée en ouvre d'autres, que `marche` recalcule */
export function beantes(m: MapData, marche: (f: Drapeaux) => Uint8Array): Enigme[] {
  const E = m.enigmes ?? [], f: Drapeaux = {}, oui = () => true; let reste = E.filter(e => e.sorte === 'trou' && e.aspect === 'faille'); const B = E.filter(e => e.sorte === 'boule');
  for (let bouge = true; bouge && reste.length;) { bouge = false; const sol = marche(f); for (const e of B) { if (f['e_' + e.id]) continue; const c = essai(m, f, e, sol, oui); if (c) { f['e_' + e.id] = c.dans.id; f['e_' + c.dans.id] = 1; reste = reste.filter(q => q !== c.dans); bouge = true; break; } } } return reste;
}
/** la suite de poussées la plus courte qui mène une boule, assez grosse, dans une crevasse */
export function essai(m: MapData, f: Drapeaux, e: Enigme, sol: Uint8Array, ouverte: (e: Enigme) => boolean): { dans: Enigme; gestes: Dir[] } | null {
  interface Etat { p: Case; n: number; t: Set<number>; moi: number; g: Dir[] } const W = m.w, X = Math.floor(e.x), Z = Math.floor(e.z), vus = new Set<string>(), H = (x: number, z: number) => groundY(m, x + .5, z + .5), tour = (k0: number, p: Case) => { const vu = new Set<number>(), q = [k0]; while (q.length) { const k = q.pop()!, x = k % W, z = k / W | 0; if (vu.has(k) || !sol[k] || x === p[0] && z === p[1] || Math.abs(x - X) > 24 || Math.abs(z - Z) > 24) continue; vu.add(k); for (const [a, b] of Object.values(DV)) if (x + a >= 0 && z + b >= 0 && x + a < W && z + b < m.h && Math.abs(H(x + a, z + b) - H(x, z)) < .6) q.push(k + b * W + a); } return vu; };
  sol = sol.slice(); sol[Z * W + X] = 1; const F: Etat[] = []; for (const [a, b] of Object.values(DV)) { const k = (Z + b) * W + X + a; if (sol[k]) F.push({ p: [X, Z], n: 0, t: new Set(), moi: k, g: [] }); }
  for (let i = 0; i < F.length && i < 20000; i++) { const s = F[i], R = tour(s.moi, s.p); if (!R.size) continue; const cle = s.p.join() + ';' + s.n + ';' + Math.min(...R) + ';' + [...s.t].sort((p, q) => p - q).join('.'); if (vus.has(cle)) continue; vus.add(cle);
    for (const d of Object.keys(DV) as Dir[]) { const [a, b] = DV[d], moi = (s.p[1] - b) * W + s.p[0] - a; if (!R.has(moi)) continue; const r = lancee(m, f, new Map([[e.id, s.p]]), e, s.n, s.t, d, ouverte); if (!r.L.length) continue; if (r.dans) { if (r.n >= GROSSE) return { dans: r.dans, gestes: [...s.g, d] }; continue; } const t = new Set(s.t); for (const [x, z] of r.L) if (m.ground[z * W + x] === G('poudreuse')) t.add(z * W + x); F.push({ p: r.L[r.L.length - 1], n: r.n, t, moi, g: [...s.g, d] }); } } return null;
}

/** état d'un rang de fleurs de verre quand la lumière a fait `pas` pas (null = elle dort) */
export const eclot = (e: Enigme, pas: number | null): 'gel' | 'b' | 'f' | 'g' => { if (pas === null || !e.quand) return 'gel'; const [a, b] = e.quand; return pas >= a && pas < b ? b - pas <= 3 ? 'g' : 'f' : pas < a && a - pas <= 4 ? 'b' : 'gel'; };
/** dernier pas que la lumière accompagne depuis cette pierre */
export const jusqua = (m: MapData, id: string) => Math.max(0, ...(m.enigmes ?? []).filter(e => e.air === id && e.quand).map(e => e.quand![1])) + 4;
/** le plus court chemin d'une pierre d'aube à sa case d'arrivée, ou à toute autre case `but`, en suivant la lumière ; `marge` = pas perdus ou gagnés qu'on lui demande de supporter. null = impossible */
export function aube(m: MapData, e: Enigme, sol: Uint8Array, but: [number, number] = e.vers!, marge = 0): [number, number][] | null {
  const W = m.w, rangs = new Map<number, Enigme>(); for (const q of m.enigmes ?? []) if (q.aspect === 'givrine') rangs.set(Math.floor(q.z) * W + Math.floor(q.x), q); const fin = jusqua(m, e.id), B = but[1] * W + but[0], libre = (k: number, n: number) => { const q = rangs.get(k); return !q || q.air === e.id && n >= q.quand![0] + marge && n < q.quand![1] - marge; };
  const vu = new Map<string, string>(), L: [number, number][] = []; for (const [a, b] of Object.values(DV)) { const k = (Math.floor(e.z) + b) * W + Math.floor(e.x) + a; if (sol[k] && !rangs.has(k)) { L.push([k, 0]); vu.set(k + ',0', ''); } }
  for (let i = 0; i < L.length; i++) { const [k, n] = L[i]; if (k === B) { const R: [number, number][] = []; for (let c = k + ',' + n; c; c = vu.get(c)!) { const q = +c.split(',')[0]; R.push([q % W, q / W | 0]); } return R.reverse(); } if (n >= fin) continue; const x = k % W, z = k / W | 0; for (const [a, b] of Object.values(DV)) { const j = k + b * W + a, c = j + ',' + (n + 1); if (x + a < 0 || x + a >= W || !sol[j] || vu.has(c) || !libre(j, n) || Math.abs(groundY(m, x + .5 + a * .49, z + .5 + b * .49) - groundY(m, x + .5 + a * .51, z + .5 + b * .51)) > .4) continue; vu.set(c, k + ',' + n); L.push([j, n + 1]); } } return null;
}

// ---- foudre : un battement, des anneaux qui s'allument, un coup
/** durée d'un battement, et temps pendant lequel un coup est dangereux, en secondes */
export const BATTEMENT = .78, MORSURE = .42;
/** où en est un arc à l'instant `t` : anneaux allumés, et s'il frappe */
export const charge = (e: Enigme, t: number): { n: number; frappe: boolean; vif: number } => { const [n, d] = e.rythme ?? [3, 0]; if (n <= 1) return { n: 1, frappe: true, vif: 1 }; const u = t / BATTEMENT + d, k = ((Math.floor(u) % n) + n) % n, r = (u - Math.floor(u)) * BATTEMENT; return { n: k || n, frappe: !k && r < MORSURE, vif: k ? 0 : Math.max(0, 1 - r / MORSURE) }; };
/** les cases entre les deux piliers, rang par rang, depuis la source */
export function arcs(e: Enigme): [number, number][][] { const x = Math.floor(e.x), z = Math.floor(e.z), [X, Z] = e.vers ?? [x, z], a = Math.sign(X - x), b = Math.sign(Z - z), L = Math.max(Math.abs(X - x), Math.abs(Z - z)), l = (e.rythme?.[0] ?? 3) <= 1 ? 0 : 1, R: [number, number][][] = []; for (let q = -l; q <= l; q++) R.push(Array.from({ length: Math.max(0, L - 1) }, (_, i) => [x + a * (i + 1) + (b ? q : 0), z + b * (i + 1) + (a ? q : 0)] as [number, number])); return R; }
/** les cases que l'arc touche vraiment : un bloc de cuivre arrête le rang où il est */
export const touche = (e: Enigme, cuivre: (x: number, z: number) => boolean) => arcs(e).map(L => { const i = L.findIndex(([x, z]) => cuivre(x, z)); return i < 0 ? L : L.slice(0, i); });
// ---- ombre
/** l'ombre peut-elle se tenir là ? Jamais hors de sa salle, ni à un autre étage que son départ */
export function foulable(m: MapData, e: Enigme, x: number, z: number) { const [a, b, c, d] = e.salle!, k = z * m.w + x; return x >= a && z >= b && x <= c && z <= d && !m.solid[k] && !m.water[k] && !m.ramp[k] && m.height[k] === m.height[Math.floor(e.z) * m.w + Math.floor(e.x)] && !encombre(m, x, z); }
export const enSalle = (e: Enigme, x: number, z: number) => { const [a, b, c, d] = e.salle!; return x >= a && z >= b && x < c + 1 && z < d + 1; };
/** où va l'ombre, en (X, Z), quand le Veilleur fait un pas (dx, dz) d'une case */
export function repond(m: MapData, e: Enigme, X: number, Z: number, dx: number, dz: number): [number, number] { const x = X - dx, z = Z + (e.aspect === 'contraire' ? -dz : dz); return foulable(m, e, x, z) ? [x, z] : [X, Z]; }
/** elle touche le Veilleur : même case, ou deux cases qui se touchent par un côté */
export const frole = (x: number, z: number, X: number, Z: number) => Math.abs(x - X) + Math.abs(z - Z) <= 1;
/** le plus court chemin du Veilleur, de `vers` jusqu'à la dernière dalle de lune ; null s'il n'y en a pas */
export function mene(m: MapData, e: Enigme): [number, number][] | null {
  const [a, b, c, d] = e.salle!, w = c - a + 1, N = w * (d - b + 1), q = e.lunes ?? [], M = 1 << q.length, k = (x: number, z: number) => (z - b) * w + x - a, libre = new Uint8Array(N), lune = new Uint8Array(N), pas = [[1, 0], [-1, 0], [0, 1], [0, -1]]; if (N * N * M > 4e7) return null;
  for (let i = 0; i < N; i++) libre[i] = +foulable(m, e, i % w + a, Math.floor(i / w) + b); q.forEach(([x, z], i) => { if (x >= a && z >= b && x <= c && z <= d) lune[k(x, z)] |= 1 << i; });
  const h0 = k(...e.vers!), o0 = k(Math.floor(e.x), Math.floor(e.z)); if (!libre[h0] || !libre[o0] || !q.length) return null; /* où va l'ombre depuis chaque case, pour chacun des quatre pas du Veilleur */ const va = new Int32Array(N * 4); for (let i = 0; i < N; i++) pas.forEach(([x, z], n) => { const [X, Z] = repond(m, e, i % w + a, Math.floor(i / w) + b, x, z); va[i * 4 + n] = k(X, Z); });
  const pere = new Int32Array(N * N * M).fill(-2), s0 = (h0 * N + o0) * M; pere[s0] = -1; let F = [s0];
  while (F.length) { const S: number[] = []; for (const s of F) { const f = s % M, u = (s - f) / M, o = u % N, h = (u - o) / N, hx = h % w, hz = (h - hx) / w; for (let n = 0; n < 4; n++) { const x = hx + pas[n][0], z = hz + pas[n][1]; if (x < 0 || x >= w || z < 0 || z * w + x >= N || !libre[z * w + x]) continue; const O = va[o * 4 + n], ox = O % w; if (frole(x, z, ox, (O - ox) / w)) continue; const g = f | lune[O], t = ((z * w + x) * N + O) * M + g; if (pere[t] !== -2) continue; pere[t] = s; if (g === M - 1) { const R: [number, number][] = []; for (let v = t; v >= 0; v = pere[v]) { const y = Math.floor(v / M / N); R.push([y % w + a, Math.floor(y / w) + b]); } return R.reverse(); } S.push(t); } } F = S; }
  return null;
}
