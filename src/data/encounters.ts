// Tables de rencontres : espèce, poids, niveaux, heures et milieu.
import { BY, SPECIES } from './species'; import { Phase } from '../render/env'; import { PACK } from '../core/assets';
export interface Enc { sp: string; w: number; lv: [number, number]; h?: Phase[]; eau?: boolean; cond?: string; /** liste composée dans l'éditeur : prise telle quelle */ libre?: boolean }
const J: Phase[] = ['aube', 'zenith'], N: Phase[] = ['crepuscule', 'nuit'], T = (lv: [number, number], s: string, d: Record<string, Partial<Enc>> = {}): Enc[] => s.split(' ').map(x => { const [sp, w] = x.split(':'); return { sp, w: +w, lv, h: BY[sp]?.heures, ...d[sp] }; });
export const TABLES: Record<string, Enc[]> = {
  plaine: T([3, 6], 'Grignotin:28 Plumiau:26 Chenillume:18 Abeillon:16 Têtarseau:8 Louvio:10 Hiboulette:12 Marcaillou:6 Suiechat:3', { Louvio: { h: N } }),
  mare: T([4, 8], 'Têtarseau:40 Coquiluit:20 Lotlune:1', { Têtarseau: { eau: true } }),
  mare_bois: T([10, 14], 'Têtarseau:36 Coquiluit:24 Lotlune:2', { Têtarseau: { eau: true } }),
  mare_cimes: T([30, 34], 'Têtarseau:24 Coquiluit:22 Médusine:14 Lotlune:3', { Têtarseau: { eau: true }, Médusine: { eau: true, h: N } }),
  cascade: T([7, 10], 'Chuchauve:30 Têtarseau:22 Coquiluit:22 Marcaillou:18 Quartzille:3'),
  verger: T([6, 9], 'Abeillon:26 Grignotin:20 Chenillume:18 Plumiau:18 Champidou:8 Louvio:12 Hiboulette:14 Suiechat:8 Loirgueil:3'),
  petales: T([8, 10], 'Abeillon:22 Plumiau:20 Chenillume:18 Grignotin:14 Champidou:14 Louvio:12 Hiboulette:12 Loirgueil:6'),
  plateau: T([8, 11], 'Plumiau:26 Marcaillou:20 Louvio:16 Hiboulette:14 Loirgueil:12 Abeillon:10 Cabrioche:4'),
  racines: T([9, 11], 'Chuchauve:30 Champidou:24 Taupignon:18 Marcaillou:14 Coquiluit:10'),
  lucioles: T([8, 11], 'Loirgueil:24 Hiboulette:22 Coquiluit:20 Champidou:18 Louvio:14 Cocolampe:4 Lunombelle:2'),
  gouffre1: T([5, 8], 'Champidou:20 Louvio:16 Plumiau:16 Hiboulette:12 Loirgueil:12 Marcaillou:14 Chuchauve:8 Grignotin:10'),
  gouffre2: T([18, 21], 'Taupignon:18 Champidou:18 Follette:16 Fourmilave:14 Chuchauve:18 Roselane:10 Mycélion:5 Masquerin:3'),
  gouffre3: T([22, 26], 'Têtarseau:26 Lanterlotte:16 Médusine:16 Coquiluit:18 Vasouille:14 Crapuisard:5', Object.fromEntries('Têtarseau Lanterlotte Médusine Coquiluit Vasouille Crapuisard'.split(' ').map(k => [k, { eau: true, h: undefined }]))),
  gouffre4: T([26, 30], 'Tictaquin:18 Chuchauve:16 Follette:18 Nénufée:14 Masquerin:16 Encrelet:10 Mycélion:5 Lunombelle:3', { Follette: { h: undefined }, Nénufée: { h: undefined }, Masquerin: { h: undefined }, Encrelet: { h: undefined } }),
  gouffre5: T([32, 36], 'Encrelet:22 Masquerin:20 Somnours:14 Follette:16 Tictaquin:14 Cadranuit:4 Feufollaire:4 Murmurion:6', Object.fromEntries('Encrelet Masquerin Somnours Follette Feufollaire Murmurion'.split(' ').map(k => [k, { h: undefined }]))),
  gorge: T([9, 12], 'Plumiau:18 Champidou:18 Marcaillou:16 Louvio:14 Hiboulette:14 Loirgueil:10 Chenillume:10 Cabrioche:6 Mousselin:1'),
  manoir: T([12, 15], 'Chuchauve:24 Loirgueil:22 Murmurion:12 Hiboulette:14 Suiechat:14 Follette:10 Masquerin:2', Object.fromEntries('Chuchauve Loirgueil Murmurion Hiboulette Suiechat Follette Masquerin'.split(' ').map(k => [k, { h: undefined }]))),
  foret: T([8, 13], 'Champidou:28 Chenillume:18 Cocolampe:8 Hiboulette:22 Louvio:14 Coquiluit:12 Plumiau:10 Têtarseau:8 Mousselin:1'),
  coeur: T([12, 16], 'Champidou:20 Cocolampe:18 Louvio:18 Hiboulette:18 Coquiluit:14 Chenillume:16 Mousselin:1 Mycélion:2 Lunombelle:4 Solombelle:4 Nénufée:5 Masquerin:1'),
  grotte: T([12, 17], 'Chuchauve:34 Marcaillou:26 Taupignon:18 Quartzille:9 Coquiluit:10 Tisonnet:1'),
  profondeurs: T([14, 18], 'Marcaillou:24 Taupignon:22 Quartzille:20 Chuchauve:16 Murmurion:8 Gravelin:6 Tisonnet:3'),
  mines: T([17, 22], 'Taupignon:28 Chuchauve:22 Marcaillou:16 Quartzille:12 Sangliroc:6 Murmurion:6 Foretaupe:2 Gravelin:6'),
  crete: T([15, 21], 'Cabrioche:30 Marcaillou:20 Plumiau:12 Girouaile:16 Furéclair:14 Cervolant:5 Sangliroc:5 Vouivreau:2'),
  sommet: T([28, 34], 'Cabrioche:24 Furéclair:20 Plumiau:14 Marcaillou:12 Spiroc:22 Zéphalcon:12 Tonnermine:12 Cervolant:14 Sangliroc:14 Vouivreau:8 Vouivrage:2'),
  desert: T([22, 25], 'Scaraboule:26 Cactipic:24 Sabrelin:22 Gerboisable:14 Chacirage:6 Cobrazier:3 Saguerrier:3'),
  rousses: T([24, 27], 'Scaraboule:24 Marcaillou:18 Sabrelin:16 Gerboisable:16 Cactipic:14 Quartzille:6 Cabrioche:10 Scarasol:3 Sangliroc:5'),
  temple: T([25, 29], 'Sabrelin:22 Scaraboule:22 Gravelin:16 Scarasol:5 Cobrazier:8 Chacirage:10 Tictaquin:6'),
  saules: T([18, 21], 'Têtarseau:16 Plumiau:14 Libellame:18 Loirgueil:10 Roselane:14 Lotlune:3 Chenillume:12 Nénufée:3 Hiboulette:10'),
  mare2: T([18, 22], 'Têtarseau:34 Coquiluit:26 Lotlune:3 Médusine:8', { Têtarseau: { eau: true }, Médusine: { eau: true, h: N } }),
  bois_songes: T([19, 23], 'Loirgueil:18 Hiboulette:22 Chuchauve:16 Champidou:18 Nénufée:10 Somnours:6 Masquerin:4 Follette:6', Object.fromEntries('Loirgueil Hiboulette Chuchauve Champidou Nénufée Somnours Masquerin Follette'.split(' ').map(k => [k, { h: undefined }]))),
  salines: T([19, 22], 'Pincoffre:26 Plumiau:14 Coquiluit:18 Vasouille:14 Gerboisable:10 Libellame:10 Tortîlot:4'),
  ajoncs: T([21, 24], 'Abeillon:14 Cabrioche:18 Marcaillou:12 Loirgueil:12 Roselane:14 Cervolant:4 Louvio:14 Libellame:10'),
  corniche: T([23, 26], 'Plumiau:20 Cabrioche:20 Marcaillou:14 Pincoffre:16 Cervolant:6 Chuchauve:10 Libellame:12'),
  ile_phare: T([24, 27], 'Pincoffre:22 Coquiluit:20 Follette:14 Lanterlotte:12 Plumiau:16 Tortîlot:8', { Lanterlotte: { h: N }, Follette: { h: N } }),
  plage: T([19, 25], 'Pincoffre:28 Coquiluit:18 Tortîlot:10 Têtarseau:8 Hippocorail:14 Médusine:18 Plumiau:10', { Hippocorail: { eau: true }, Médusine: { eau: true, h: N }, Tortîlot: {} }),
  recif: T([24, 30], 'Hippocorail:26 Médusine:22 Pincoffre:18 Tortîlot:14 Poulalgue:6 Chevalgue:2 Limaphare:5 Crabastion:4 Médorage:3', Object.fromEntries('Hippocorail Médusine Tortîlot Poulalgue Chevalgue Médorage'.split(' ').map(k => [k, { eau: true }]))),
  abysse: T([21, 25], 'Lanterlotte:32 Chuchauve:12 Médusine:14 Encrelet:18 Lanterreur:7 Abyssaire:2 Murmurion:8 Calligrieuvre:1', { Médusine: { h: undefined } }),
  passe: T([25, 29], 'Hippocorail:20 Médusine:20 Tortîlot:18 Poulalgue:14 Encrelet:12 Chevalgue:4 Limaphare:5 Crabastion:3 Médorage:4', Object.fromEntries('Hippocorail Médusine Tortîlot Poulalgue Encrelet Chevalgue Limaphare Crabastion Médorage'.split(' ').map(k => [k, { eau: true }]))),
  baie: T([25, 28], 'Plumiau:18 Loirgueil:14 Cabrioche:14 Libellame:16 Roselane:12 Pincoffre:14 Louvio:10 Cervolant:4'),
  futs: T([24, 28], 'Loirgueil:20 Hiboulette:16 Champidou:16 Louvio:14 Marcaillou:12 Grignotin:10 Cocolampe:6 Mycélion:4 Sylvaïeul:2', { Hiboulette: { h: N } }),
  carrefour: T([26, 29], 'Grignotin:22 Plumiau:20 Abeillon:16 Roselane:14 Cabrioche:12 Loirgueil:10 Girouaile:4 Ruchelle:2'),
  quatre: T([27, 30], 'Mousselin:4 Hiboulette:22 Follette:20 Masquerin:14 Quartzille:14 Tictaquin:12 Somnours:3 Cocolampe:11', { Hiboulette: {}, Follette: {} }),
  carriers: T([27, 30], 'Marcaillou:24 Cabrioche:18 Taupignon:16 Gravelin:14 Plumiau:12 Quartzille:8 Girouaile:4 Foretaupe:4'),
  nuages: T([32, 35], 'Cabrioche:20 Plumiau:18 Cervolant:16 Mousselin:14 Marcaillou:12 Spiroc:10 Furéclair:10 Lapivre:8 Vouivreau:5'),
  noue: T([28, 31], 'Vasouille:20 Mousselin:18 Loirgueil:16 Plumiau:14 Libellame:12 Champidou:12 Roselane:8 Crapuisard:4'),
  perte: T([28, 31], 'Têtarseau:28 Libellame:22 Nénufée:20 Vasouille:16 Lotusine:4', { Têtarseau: { eau: true } }),
  cristal: T([29, 32], 'Quartzille:28 Marcaillou:20 Chuchauve:18 Taupignon:14 Gravelin:12 Murmurion:8 Foretaupe:4', { Murmurion: { h: undefined } }),
  cristal_fond: T([31, 34], 'Quartzille:30 Gravelin:18 Murmurion:16 Chuchauve:14 Encrelet:10 Tictaquin:8 Mégalourd:2', Object.fromEntries('Murmurion Encrelet Tictaquin'.split(' ').map(k => [k, { h: undefined }]))),
  lac_cristal: T([29, 32], 'Lanterlotte:26 Coquiluit:26 Têtarseau:20 Limaphare:4', { Lanterlotte: { eau: true, h: undefined }, Coquiluit: { eau: true }, Têtarseau: { eau: true } }),
  bassin_craie: T([27, 30], 'Tortîlot:26 Libellame:22 Nénufée:14 Têtarseau:20 Lotusine:4', { Tortîlot: { eau: true }, Têtarseau: { eau: true } }),
  grandvent: T([25, 28], 'Plumiau:22 Cabrioche:20 Libellame:16 Roselane:14 Cervolant:12 Louvio:10 Girouaile:5 Spiroc:1'),
  cote_vent: T([25, 28], 'Pincoffre:22 Plumiau:18 Roselane:16 Libellame:14 Cervolant:12 Loirgueil:12 Girouaile:6'),
  digues: T([26, 29], 'Libellame:20 Roselane:18 Vasouille:16 Têtarseau:14 Champidou:10 Follette:10 Nénufée:8 Loirgueil:8 Alligorge:3', { Têtarseau: { eau: true } }),
  marais: T([25, 31], 'Vasouille:26 Follette:20 Roselane:14 Libellame:10 Nénufée:10 Champidou:10 Mycélion:5 Crapuisard:6 Alligorge:3 Feufollaire:3'),
  scories: T([28, 31], 'Suiechat:22 Scaraboule:16 Fourmilave:14 Chacirage:10 Veaulcan:14 Sabrelin:12 Fumatou:6 Scarasol:5 Cobrazier:5 Saguerrier:3'),
  thermes: T([28, 32], 'Têtarseau:20 Coquiluit:16 Vasouille:14 Flambrose:12 Chacirage:12 Cabrioche:12 Libellame:10 Limaphare:4 Alligorge:3', { Têtarseau: { eau: true }, Coquiluit: {} }),
  volcan: T([30, 34], 'Veaulcan:28 Suiechat:18 Fourmilave:20 Chuchauve:12 Flambrose:8 Fumatou:6 Taurogne:4 Murmurion:4'),
  braises: T([32, 36], 'Veaulcan:26 Fourmilave:24 Flambrose:16 Gravelin:12 Tisonnet:1 Fumatou:6 Taurogne:6 Feufollaire:5 Mégalourd:2'),
  minuit: T([42, 46], 'Louvio:30 Lanterlotte:26 Encrelet:22 Masquerin:3 Vesperoup:4 Lanterreur:3'),
  couchant: [...T([41, 44], 'Médusine:34 Hippocorail:16 Poulalgue:14 Crabastion:3 Médorage:3').map(e => ({ ...e, eau: true })), ...T([41, 44], 'Furéclair:40 Pincoffre:30 Crabastion:4 Tonnermine:3')],
  midi: T([41, 44], 'Veaulcan:24 Scaraboule:18 Fourmilave:18 Flambrose:14 Tictaquin:10 Scarasol:6 Saguerrier:4 Cobrazier:4 Mégalourd:2', { Tictaquin: { h: undefined } }),
  neige: T([36, 42], 'Manchotte:24 Lapivre:22 Mammouflon:20 Sanglacial:6 Empergel:5 Renardore:3 Lièvrost:4 Mastoneige:3'),
  ruines: T([42, 48], 'Gravelin:20 Tictaquin:20 Cadranuit:12 Encrelet:12 Mégalourd:5 Horlogarde:3 Masquerin:9 Calligrieuvre:4 Vesperoup:6'),
  parc: T([29, 32], 'Grignotin:16 Champidou:20 Roselane:18 Abeillon:14 Hiboulette:12 Loirgueil:12 Mousselin:3 Cocolampe:5'),
  serre: T([30, 33], 'Roselane:24 Champidou:18 Nénufée:20 Cocolampe:12 Abeillon:12 Somnours:10 Mycélion:4', { Nénufée: {}, Cocolampe: {} }),
  songes: T([31, 34], 'Somnours:24 Nénufée:18 Masquerin:14 Lunombelle:12 Hiboulette:8 Nébulours:3 Lotusine:3 Lièvrost:6 Encrelet:8'),
};
/** niveau à partir duquel une espèce évoluée existe : celui de son évolution (30 quand elle demande un objet ou un lien) */
const NIV: Record<string, number> = {}; for (const s of SPECIES) for (const e of s.evo) NIV[e.to] = Math.max(NIV[s.nom] ?? 0, e.c.lv ?? 30);
export const nivEvo = (sp: string) => NIV[sp] ?? 1;
/** part des formes évoluées, calée sur les anciens jeux Pokémon mais plus rare : aucune avant le niveau de l'évolution, puis 4 % vers le niveau 15 et 10 % à partir du niveau 35 ; 1 % au plus pour une dernière forme */
export const PART = (lv: number, st: number) => st > 2 ? .01 : Math.max(.04, Math.min(.1, .04 + (lv - 15) * .003));
/** seules les espèces dessinées peuvent apparaître ; les poids écrits ci-dessus ne servent, entre évolués, qu'à les départager */
export const tableFor = (id: string, ph: Phase, eau: boolean): Enc[] => {
  const O = TABLES[id] ?? []; if (O[0]?.libre) return O.filter(e => PACK.creature[e.sp] && (!e.h || e.h.includes(ph)) && !!e.eau === eau);
  const L = O.filter(e => PACK.creature[e.sp] && (!e.h || e.h.includes(ph)) && !!e.eau === eau && nivEvo(e.sp) <= e.lv[1]), som = (st: number) => L.reduce((a, e) => a + (BY[e.sp].stade === st ? e.w : 0), 0), base = som(1);
  if (!base) return []; const P = [2, 3].map(st => som(st) ? PART(L[0].lv[1], st) : 0), k = base / (1 - P[0] - P[1]);
  return L.map(e => { const st = BY[e.sp].stade; return st < 2 ? e : { ...e, w: e.w / som(st) * k * P[st - 2], lv: [Math.max(e.lv[0], nivEvo(e.sp)), e.lv[1]] as [number, number] }; });
};
