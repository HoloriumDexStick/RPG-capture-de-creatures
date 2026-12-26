// Le Luminaire : 104 Nimbes. Ajouter une espèce = une ligne ici + une sculpture dans tools/art/creatures.
import type { TypeId } from './types';
import type { Phase } from '../render/env';
export type Rar = 'commun' | 'peu commun' | 'rare' | 'épique' | 'légendaire';
export type Comp = 'timide' | 'curieux' | 'paisible' | 'agressif' | 'joueur' | 'rôdeur' | 'dormeur' | 'fuyard' | 'gardien';
export interface EvoCond { lv?: number; phase?: Phase; item?: string; lien?: number; bris?: number; lieu?: string }
export interface Species { id: number; nom: string; types: TypeId[]; base: [number, number, number, number, number, number]; rar: Rar; comp: Comp; nimbe: number; capt: number; taille: number; poids: number; hab: string; desc: string; evo: { to: string; c: EvoCond }[]; learn: [number, string][]; heures?: Phase[]; stade: number; xp: number; anim: 'marche' | 'vol' | 'flotte' | 'rampe' | 'bond'; /** sa lumière propre devient multicolore dans le noir */ arc?: boolean }
export const SPECIES: Species[] = [];
export const BY: Record<string, Species> = {};
const LADDER: Record<TypeId, string[]> = { fauve: ['charge', 'griffe', 'piste', 'hurlement', 'feinte', 'crocs', 'lechouille', 'ruee'], seve: ['feuillard', 'graines', 'liane', 'racinage', 'rosee', 'floraison', 'photosynthese', 'canopee'], braise: ['flammeche', 'cendres', 'braises', 'tison', 'trempe', 'feufollet', 'fournaise', 'eruption'], onde: ['giclee', 'ecume', 'bulles', 'ressac', 'brume', 'geyser', 'maree', 'maelstrom'], roche: ['caillou', 'carapace', 'pointes', 'sables', 'fissure', 'seisme', 'eboulis', 'meteore'], rafale: ['brise', 'pique', 'plumes', 'girouette', 'danse', 'bourrasque', 'cisaille', 'cyclone'], foudre: ['etincelle', 'survolt', 'aimant', 'morsurevolt', 'statique', 'boulefoudre', 'arc', 'orage'], givre: ['frimas', 'verglas', 'grele', 'gelure', 'manteau', 'miroirglace', 'stalactite', 'blizzard'], venin: ['crachat', 'miasmes', 'dard', 'crochets', 'spores', 'toile', 'acide', 'fleau'], songe: ['reverie', 'berceuse', 'papillons', 'presage', 'miroir', 'moutons', 'devoreve', 'cauchemar'], ombre: ['griffombre', 'embuscade', 'suaire', 'eclipse', 'vorace', 'mainsombre', 'noirceur', 'neant'], lueur: ['lueurette', 'eblouir', 'etoiles', 'halo', 'prisme', 'lanterne', 'aurore', 'couronne'], rouage: ['engrenage', 'remontage', 'ressort', 'contretemps', 'foret', 'vapeur', 'balancier', 'marteau'] };
const L1 = [1, 7, 10, 13, 20, 24, 28, 38], L2 = [4, 12, 17, 22, 26, 33, 43];
/** un Nimbe d'un seul type complète avec quatre gestes de Fauve, puis trois capacités d'un type cousin (jamais la plus forte) */
const COUSIN: Record<TypeId, TypeId> = { fauve: 'roche', seve: 'onde', braise: 'roche', onde: 'givre', roche: 'rouage', rafale: 'foudre', foudre: 'lueur', givre: 'onde', venin: 'ombre', songe: 'lueur', ombre: 'venin', lueur: 'foudre', rouage: 'foudre' };
/** plan d'apprentissage, une quinzaine de capacités : les huit du 1er type, sept du 2e, plus les capacités propres « niv:cap » */
function plan(t: TypeId[], own: string): [number, string][] {
  const A = LADDER[t[0]], c = LADDER[COUSIN[t[0]]], B = t[1] ? LADDER[t[1]].filter((_, i) => i !== 5) : t[0] === 'fauve' ? c.slice(0, 7) : ['charge', 'griffe', 'crocs', 'hurlement', c[2], c[4], c[6]], o: [number, string][] = [...A.map((m, i): [number, string] => [L1[i], m]), ...B.map((m, i): [number, string] => [!i && !t[1] ? 1 : L2[i], m])];
  for (const s of own.split(' ').filter(Boolean)) { const [n, m] = s.split(':'); o.push([+n, m]); } const seen = new Set<string>(); return o.sort((x, y) => x[0] - y[0]).filter(x => !seen.has(x[1]) && seen.add(x[1]));
}
type Opt = { evo?: [string, EvoCond][]; own?: string; heures?: Phase[]; st?: number; anim?: Species['anim']; arc?: boolean };
const S = (id: number, nom: string, types: string, base: string, rar: Rar, comp: Comp, nimbe: number, taille: number, poids: number, hab: string, desc: string, o: Opt = {}) => {
  const b = base.split(' ').map(Number) as any, sum = b.reduce((a: number, c: number) => a + c, 0), ty = types.split('/') as TypeId[], cr = { commun: 190, 'peu commun': 120, rare: 70, 'épique': 40, 'légendaire': 9 }[rar];
  const s: Species = { id, nom, types: ty, base: b, rar, comp, nimbe, capt: Math.max(6, Math.round(cr * Math.min(1.15, 330 / sum) * (sum > 330 ? 330 / sum : 1))), taille, poids, hab, desc, evo: (o.evo ?? []).map(([to, c]) => ({ to, c })), learn: plan(ty, o.own ?? ''), heures: o.heures, stade: o.st ?? 1, xp: Math.round(sum * .34 * (sum > 400 ? 1.35 : sum > 330 ? 1.15 : 1)), anim: o.anim ?? 'marche', arc: o.arc };
  SPECIES.push(s); BY[nom] = s;
};
// base : PV Attaque Défense Magie Résistance Vitesse
const A: Phase[] = ['aube'], Z: Phase[] = ['zenith'], C: Phase[] = ['crepuscule'], N: Phase[] = ['nuit'], J: Phase[] = ['aube', 'zenith'], SN: Phase[] = ['crepuscule', 'nuit'];
// — Lignées des Veilleurs
S(1, 'Mousselin', 'seve', '50 48 48 56 52 56', 'rare', 'timide', 3, .6, 7, 'Offert par l’Archiviste', 'La mousse de son dos boit la rosée. Quand il a peur, il s’allonge et devient un talus.', { evo: [['Sylvandre', { lv: 16 }]] });
S(2, 'Sylvandre', 'seve', '66 62 62 76 68 71', 'rare', 'gardien', 4, 1.3, 38, 'Offert par l’Archiviste', 'Ses bois bourgeonnent au printemps et perdent leurs feuilles à l’automne. On y lit la saison.', { evo: [['Cervorêt', { lv: 34 }]], st: 2, own: '18:rosee' });
S(3, 'Cervorêt', 'seve/lueur', '86 78 82 102 88 84', 'épique', 'gardien', 5, 2.4, 160, 'Offert par l’Archiviste', 'Là où il se couche, une forêt se lève. Les plus vieux bois de Cadrane sont ses anciens lits.', { st: 3, own: '34:verdoiement' });
S(4, 'Tisonnet', 'braise', '52 58 56 48 46 50', 'rare', 'curieux', 3, .5, 9, 'Offert par l’Archiviste', 'Ses écailles gardent la chaleur du jour. Roulé en boule, il remplace une bouillotte.', { evo: [['Forgolin', { lv: 16 }]] });
S(5, 'Forgolin', 'braise', '68 78 74 58 60 66', 'rare', 'joueur', 4, 1.2, 52, 'Offert par l’Archiviste', 'Il martèle le minerai de ses griffes et goûte chaque alliage. Il est très difficile.', { evo: [['Pangoforge', { lv: 34 }]], st: 2, own: '18:trempe' });
S(6, 'Pangoforge', 'braise/rouage', '88 104 104 68 76 80', 'épique', 'gardien', 6, 2.2, 240, 'Offert par l’Archiviste', 'Un haut-fourneau vivant. Les Aiguilles du Grand Cadran furent forgées sur son dos.', { st: 3, own: '34:forgeage' });
S(7, 'Lotlune', 'onde', '54 44 48 58 54 52', 'rare', 'joueur', 3, .6, 6, 'Offert par l’Archiviste', 'Le croissant de son front suit la vraie lune, celle d’avant. Il est toujours en avance d’un jour.', { evo: [['Nagelune', { lv: 16 }]], anim: 'rampe' });
S(8, 'Nagelune', 'onde', '70 56 62 80 72 66', 'rare', 'curieux', 4, 1.4, 35, 'Offert par l’Archiviste', 'Ses branchies tracent des arcs argentés dans l’eau noire. Les pêcheurs s’y repèrent.', { evo: [['Sélénageoire', { lv: 34 }]], st: 2, own: '18:brume', anim: 'rampe' });
S(9, 'Sélénageoire', 'onde/songe', '94 70 78 106 96 76', 'épique', 'gardien', 5, 3.1, 180, 'Offert par l’Archiviste', 'Il porte un éclat de la lune perdue. Les marées lui obéissent par politesse.', { st: 3, own: '34:lunaison', anim: 'flotte' });
// — Plaines et village
S(10, 'Grignotin', 'fauve', '45 48 42 34 40 58', 'commun', 'curieux', 2, .3, 2, 'Plaine des Rosées', 'Il porte la même noisette sur la tête toute sa vie. La perdre est une affaire d’honneur.', { evo: [['Loirgueil', { lv: 14 }]], heures: J });
S(11, 'Loirgueil', 'fauve', '78 86 66 50 62 84', 'peu commun', 'gardien', 4, 1.3, 40, 'Plaine des Rosées', 'Sa queue annelée fait office d’étendard. Il accueille les orphelins de toutes les espèces.', { evo: [['Sylvaïeul', { lv: 32 }]], st: 2 });
S(12, 'Sylvaïeul', 'fauve/seve', '104 92 96 82 88 48', 'rare', 'paisible', 5, 2.1, 190, 'Vieilles futaies', 'Doyen des loirs. Chaque automne, une feuille de plus rejoint sa cape ; il connaît l’histoire de chacune.', { st: 3, own: '32:canopee' });
S(13, 'Plumiau', 'rafale', '42 46 38 42 38 62', 'commun', 'fuyard', 2, .3, 1, 'Plaine des Rosées', 'Sa houppe indique le vent avec une précision vexante pour les vraies girouettes.', { evo: [['Girouaile', { lv: 13 }]], heures: J, anim: 'marche' });
S(14, 'Girouaile', 'rafale', '58 62 52 58 52 82', 'peu commun', 'curieux', 3, .9, 12, 'Plaine des Rosées', 'Quand il se perche sur un toit, le temps change dans l’heure.', { evo: [['Zéphalcon', { lv: 30 }]], st: 2, anim: 'marche' });
S(15, 'Zéphalcon', 'rafale', '76 94 68 78 68 112', 'rare', 'gardien', 4, 1.7, 30, 'Crêtes d’Ardoise', 'Ses rubans de plumes sifflent un accord différent pour chaque vent.', { st: 3, anim: 'vol', own: '30:cisaille' });
S(16, 'Chenillume', 'lueur', '44 34 42 46 44 34', 'commun', 'paisible', 2, .3, 2, 'Plaine des Rosées, Sylvombre', 'Chaque anneau s’allume au rythme de sa digestion. Très lumineuse après le dîner.', { evo: [['Cocolampe', { lv: 9 }]], anim: 'rampe' });
S(17, 'Cocolampe', 'lueur', '56 30 78 50 66 20', 'peu commun', 'dormeur', 4, .7, 9, 'Sylvombre', 'Une lanterne qui rêve. L’heure à laquelle elle s’ouvre décide de ce qu’elle devient.', { evo: [['Solombelle', { lv: 18, phase: 'zenith' }], ['Lunombelle', { lv: 18, phase: 'nuit' }], ['Solombelle', { lv: 18, phase: 'aube' }], ['Lunombelle', { lv: 18, phase: 'crepuscule' }]], st: 2, anim: 'flotte' });
S(18, 'Solombelle', 'lueur/braise', '70 56 62 98 74 92', 'rare', 'joueur', 3, 1.3, 11, 'Sylvombre, le jour', 'Née en plein jour. Ses ailes concentrent le soleil : ne jamais la poser sur du papier.', { st: 3, heures: J, anim: 'vol' });
S(19, 'Lunombelle', 'songe/lueur', '74 48 64 100 86 80', 'rare', 'paisible', 3, 1.3, 11, 'Sylvombre, la nuit', 'Née dans le noir. La poussière de ses ailes donne des rêves dont on se souvient.', { st: 3, heures: SN, anim: 'vol' });
S(20, 'Têtarseau', 'onde', '52 44 50 42 46 40', 'commun', 'curieux', 2, .4, 6, 'Mares de la plaine', 'Il a trouvé ce seau et refuse d’en sortir. Personne n’ose lui dire qu’il fuit.', { evo: [['Crapuisard', { lv: 20 }]], anim: 'bond' });
S(21, 'Crapuisard', 'onde/roche', '98 78 92 62 74 38', 'peu commun', 'paisible', 5, 1.8, 210, 'Vieux puits', 'Le seau est devenu puits. On y jette des pièces ; il les rend, avec des vœux de son choix.', { st: 2, anim: 'bond' });
// — Sylvombre
S(22, 'Champidou', 'seve/venin', '56 40 48 48 48 36', 'commun', 'paisible', 2, .4, 5, 'Sylvombre', 'Il éternue des spores et s’excuse aussitôt. Les spores, elles, ne s’excusent pas.', { evo: [['Mycélion', { lv: 24 }]] });
S(23, 'Mycélion', 'venin/seve', '92 94 76 74 72 70', 'rare', 'agressif', 4, 1.9, 130, 'Cœur de Sylvombre', 'Sa crinière est un champignon unique. Son rugissement sème la forêt de demain.', { st: 2 });
S(24, 'Louvio', 'ombre', '48 56 42 46 42 62', 'peu commun', 'rôdeur', 3, .6, 10, 'Lisières, la nuit', 'La pointe de sa queue brille pour que sa mère le retrouve. Elle le retrouve toujours.', { evo: [['Vesperoup', { lv: 26, phase: 'nuit' }]], heures: SN });
S(25, 'Vesperoup', 'ombre', '78 104 68 78 68 104', 'rare', 'rôdeur', 4, 1.9, 70, 'Hautes lisières, la nuit', 'Un morceau de ciel nocturne en forme de loup. Les constellations de sa crinière n’existent plus ailleurs.', { st: 2, heures: N });
S(26, 'Hiboulette', 'songe', '50 32 46 58 56 42', 'commun', 'dormeur', 2, .4, 3, 'Sylvombre, la nuit', 'Parfaitement ronde et toujours épuisée. Elle roule de sa branche en dormant et ne se réveille pas.', { evo: [['Cadranuit', { lv: 25 }]], heures: SN, anim: 'marche' });
S(27, 'Cadranuit', 'songe/rouage', '84 58 78 104 90 66', 'rare', 'gardien', 4, 1.5, 45, 'Clochers et ruines', 'Son ventre donne l’heure exacte d’un pays qu’on n’a pas encore trouvé.', { st: 2, heures: SN, anim: 'marche' });
S(28, 'Coquiluit', 'lueur/onde', '46 30 64 48 50 22', 'commun', 'paisible', 3, .3, 4, 'Rivages et sous-bois humides', 'Sa coquille luit quand il pleut. Les enfants en font des processions.', { evo: [['Limaphare', { lv: 22 }]], anim: 'rampe' });
S(29, 'Limaphare', 'lueur/onde', '88 50 104 88 86 30', 'rare', 'gardien', 6, 2.6, 320, 'Côte de Nacre', 'Un phare qui avance d’un mètre par nuit. Aucun navire n’a jamais coulé sous sa garde.', { st: 2, anim: 'rampe' });
S(30, 'Marcaillou', 'roche', '50 54 58 28 38 44', 'commun', 'joueur', 3, .5, 18, 'Collines, grottes', 'Il se roule dans le gravier jusqu’à ce que le gravier reste.', { evo: [['Sangliroc', { lv: 22 }], ['Sanglacial', { item: 'coeur_givre' }]] });
S(31, 'Sangliroc', 'roche', '92 104 98 44 62 58', 'peu commun', 'agressif', 5, 1.8, 280, 'Crêtes d’Ardoise', 'Il ouvre les tunnels que les mineurs croient avoir creusés.', { st: 2, own: '22:ruee' });
S(32, 'Sanglacial', 'givre/roche', '88 96 92 66 76 64', 'rare', 'agressif', 5, 1.9, 260, 'Névé d’Aubegivre', 'Ses défenses de glace ne fondent pas : elles se souviennent d’un hiver plus ancien.', { st: 2 });
S(33, 'Abeillon', 'rafale/venin', '40 54 40 42 38 66', 'commun', 'agressif', 2, .3, 1, 'Plaine des Rosées, le jour', 'Rayé d’or, il bourdonne en do. Un essaim fait un accord parfait.', { evo: [['Ruchelle', { lv: 21 }]], heures: J, anim: 'vol' });
S(34, 'Ruchelle', 'venin/lueur', '78 64 84 88 82 60', 'peu commun', 'gardien', 4, 1.2, 28, 'Vergers', 'Sa robe est une ruche. Elle offre son miel aux polis et le reste aux autres.', { st: 2, heures: J, anim: 'vol' });
S(35, 'Suiechat', 'braise/ombre', '44 52 40 50 42 66', 'peu commun', 'joueur', 2, .4, 4, 'Cheminées, cendres', 'Né d’un conduit mal ramoné. Il laisse des empreintes, jamais de traces d’effraction.', { evo: [['Fumatou', { lv: 25 }]], heures: SN });
S(36, 'Fumatou', 'braise/ombre', '72 78 62 94 70 104', 'rare', 'rôdeur', 3, 1.3, 14, 'Mont Fournaise', 'Fait de fumée dès qu’on l’ignore, de chat dès qu’on ouvre une boîte.', { st: 2 });
// — Montagne et grottes
S(37, 'Cabrioche', 'roche/rafale', '50 56 52 32 42 58', 'commun', 'joueur', 3, .7, 20, 'Crêtes d’Ardoise', 'Elle saute d’abord et regarde ensuite. Statistiquement, ça marche.', { evo: [['Spiroc', { lv: 26 }]], anim: 'bond' });
S(38, 'Spiroc', 'roche/rafale', '82 102 88 52 66 86', 'rare', 'gardien', 5, 1.9, 140, 'Hautes crêtes', 'Le vent souffle dans ses cornes en spirale : on dit que la montagne chante.', { st: 2, anim: 'bond' });
S(39, 'Chuchauve', 'ombre/rafale', '42 46 38 48 42 64', 'commun', 'fuyard', 2, .4, 2, 'Grotte des Échos', 'Elle répète tout ce qu’elle entend, avec trois jours de retard.', { evo: [['Murmurion', { lv: 23 }]], heures: undefined, anim: 'vol' });
S(40, 'Murmurion', 'ombre/rafale', '74 74 64 92 72 102', 'peu commun', 'rôdeur', 3, 1.6, 22, 'Grotte des Échos', 'Ses ailes gardent les secrets de la grotte. Il les échange contre des fruits.', { st: 2, anim: 'vol' });
S(41, 'Taupignon', 'rouage/roche', '48 56 60 30 40 38', 'commun', 'curieux', 3, .5, 24, 'Mines de Hautécaille', 'Ses pattes sont des pignons. Personne ne sait qui les a posés, lui non plus.', { evo: [['Foretaupe', { lv: 25 }]] });
S(42, 'Foretaupe', 'rouage/roche', '84 110 96 48 60 62', 'rare', 'agressif', 5, 1.7, 190, 'Mines profondes', 'Il fore droit devant. Les cartes des mines sont, en fait, sa biographie.', { st: 2, own: '25:foret' });
S(43, 'Quartzille', 'lueur/roche', '44 38 58 56 56 46', 'peu commun', 'timide', 3, .5, 12, 'Grotte des Échos', 'Un lézard dont les cristaux poussent à la lumière. Il collectionne les couchers de soleil.', { evo: [['Prismosaure', { item: 'prisme_pur' }]] });
S(44, 'Prismosaure', 'lueur/roche', '80 66 98 108 94 56', 'épique', 'gardien', 6, 2.7, 300, 'Salles de cristal', 'Le jour, ses cristaux sont roses et sages. La nuit, ils rendent toutes les couleurs qu’ils ont bues.', { st: 2, arc: true });
// — Désert
S(45, 'Scaraboule', 'roche', '46 58 62 34 44 38', 'commun', 'paisible', 3, .4, 9, 'Désert d’Ambrelune', 'Il pousse une bille de sable depuis l’enfance. Il l’appelle Petit Soleil.', { evo: [['Scarasol', { lv: 27, phase: 'zenith' }]], heures: J });
S(46, 'Scarasol', 'roche/braise', '80 98 102 74 76 52', 'rare', 'gardien', 6, 1.7, 170, 'Temple des Sables', 'Petit Soleil a grandi. Le désert lui doit la moitié de sa chaleur.', { st: 2, heures: J });
S(47, 'Gerboisable', 'fauve/rafale', '56 74 54 48 56 112', 'peu commun', 'fuyard', 2, .5, 3, 'Désert d’Ambrelune', 'Ses oreilles sont des voiles. Par bon vent, il ne touche plus le sol.', { anim: 'bond' });
S(48, 'Chacirage', 'songe/braise', '68 72 60 94 74 96', 'rare', 'rôdeur', 3, 1.4, 20, 'Dunes, au crépuscule', 'On le voit là où il n’est pas. Là où il est, on ne voit rien.', { heures: SN });
S(49, 'Cactipic', 'seve', '52 56 56 40 46 32', 'commun', 'timide', 3, .5, 11, 'Désert d’Ambrelune', 'Il adore les câlins. C’est tout le drame de sa vie.', { evo: [['Saguerrier', { lv: 28 }]] });
S(50, 'Saguerrier', 'seve/roche', '90 106 88 58 72 56', 'rare', 'gardien', 5, 2.5, 180, 'Désert profond', 'Il garde les oasis à poings nus. Il fleurit une nuit par an, et pleure un peu.', { st: 2 });
S(51, 'Sabrelin', 'venin', '44 58 42 46 42 62', 'commun', 'agressif', 2, .8, 5, 'Désert d’Ambrelune', 'Il nage sous le sable. Seule la pointe de sa queue dépasse, et ce n’est pas un hasard.', { evo: [['Cobrazier', { lv: 27 }]], anim: 'rampe' });
S(52, 'Cobrazier', 'venin/braise', '78 88 70 98 74 80', 'rare', 'agressif', 4, 3.2, 90, 'Ruines ensablées', 'Sa coiffe est un brasier. Les caravanes s’y réchauffent, à distance raisonnable.', { st: 2, anim: 'rampe' });
// — Lagune
S(53, 'Pincoffre', 'onde/rouage', '46 58 66 30 46 34', 'commun', 'timide', 3, .4, 12, 'Plages de Nacre', 'Il a choisi un coffre au trésor pour coquille. Le trésor était déjà parti. Il insiste.', { evo: [['Crabastion', { lv: 26 }]] });
S(54, 'Crabastion', 'onde/rouage', '82 100 116 48 78 40', 'rare', 'gardien', 6, 2.3, 350, 'Hauts-fonds', 'Il transporte un château fort. Le pont-levis fonctionne ; le propriétaire est absent.', { st: 2 });
S(55, 'Médusine', 'onde/foudre', '48 32 42 58 58 50', 'commun', 'paisible', 2, .5, 2, 'Lagune, la nuit', 'Elle danse sur les vagues. Applaudir la fait rougir, puis grésiller.', { evo: [['Médorage', { lv: 28 }]], heures: SN, anim: 'flotte' });
S(56, 'Médorage', 'foudre/onde', '84 50 72 110 96 74', 'rare', 'agressif', 4, 2.4, 40, 'Haute mer, par temps d’orage', 'Un nuage tombé à l’eau qui n’a jamais pardonné.', { st: 2, heures: SN, anim: 'flotte' });
S(57, 'Hippocorail', 'onde', '48 50 52 48 50 56', 'peu commun', 'fuyard', 3, .5, 4, 'Récifs de Nacre', 'Une petite branche de corail qui a voulu voyager.', { evo: [['Poulalgue', { lv: 24 }]], anim: 'flotte' });
S(58, 'Poulalgue', 'onde/seve', '64 68 64 62 64 74', 'peu commun', 'joueur', 4, 1.1, 46, 'Récifs de Nacre', 'Ses pattes ont poussé avant qu’il sache s’en servir. Il fait la course avec les vagues et perd avec panache.', { evo: [['Chevalgue', { lv: 36 }]], st: 2, anim: 'flotte' });
S(59, 'Chevalgue', 'onde/seve', '82 90 78 78 80 92', 'rare', 'gardien', 4, 2, 110, 'Récifs de Nacre', 'Aucune main ne l’a jamais monté. Quand il galope, le courant change de sens pour le suivre.', { st: 3, anim: 'flotte' });
S(60, 'Lanterlotte', 'ombre/onde', '50 56 46 54 46 48', 'peu commun', 'rôdeur', 3, .5, 8, 'Grotte abyssale', 'Son leurre est si joli qu’elle s’y laisse prendre elle-même.', { evo: [['Lanterreur', { lv: 29 }]], anim: 'flotte' });
S(61, 'Lanterreur', 'ombre/onde', '74 80 62 72 58 54', 'rare', 'rôdeur', 4, 1.4, 62, 'Grotte abyssale', 'Il essaie de faire peur et n’y arrive qu’une fois sur deux. L’autre fois, il a mordu sa propre lanterne.', { evo: [['Abyssaire', { lv: 40 }]], st: 2, anim: 'flotte' });
S(62, 'Abyssaire', 'ombre/onde', '98 104 80 90 72 58', 'épique', 'agressif', 4, 3.6, 260, 'Grotte abyssale', 'La dernière lumière que voient les imprudents. Elle est magnifique.', { st: 3, anim: 'flotte' });
S(63, 'Tortîlot', 'onde/seve', '54 40 66 44 56 24', 'peu commun', 'paisible', 4, .6, 22, 'Lagune de Nacre', 'Un palmier a pris racine sur son dos. Ils négocient les siestes à l’ombre.', { evo: [['Archipelte', { lv: 30 }]] });
S(64, 'Archipelte', 'onde/seve', '118 72 114 76 92 28', 'épique', 'paisible', 6, 4.8, 900, 'Large de Port-Nacre', 'Figure sur certaines cartes. Les cartographes préfèrent ne plus en parler.', { st: 2 });
// — Marais
S(65, 'Roselane', 'seve/rafale', '72 68 60 84 76 88', 'peu commun', 'timide', 3, 1.7, 16, 'Marais de Fangeline', 'Immobile entre les roseaux, elle en compte un de plus chaque matin.', { heures: J });
S(66, 'Vasouille', 'venin/roche', '58 58 56 40 44 30', 'commun', 'dormeur', 3, .7, 30, 'Marais de Fangeline', 'Prend des bains de boue de six jours. Le septième, il se lave.', { evo: [['Alligorge', { lv: 28 }]] });
S(67, 'Alligorge', 'venin/roche', '102 110 94 60 68 48', 'rare', 'agressif', 5, 3.8, 420, 'Marais de Fangeline', 'Ce que vous preniez pour une île vous regarde.', { st: 2 });
S(68, 'Libellame', 'rafale/rouage', '62 98 62 62 58 110', 'rare', 'agressif', 3, 1.1, 8, 'Marais, à l’aube', 'Quatre ailes, quatre lames. Tond la brume chaque matin avec un soin maniaque.', { heures: J, anim: 'vol' });
S(69, 'Follette', 'ombre/braise', '40 30 40 62 54 64', 'commun', 'curieux', 2, .3, .1, 'Marais, la nuit', 'Une petite flamme perdue qui propose toujours de montrer le chemin.', { evo: [['Feufollaire', { lv: 26 }]], heures: N, anim: 'flotte' });
S(70, 'Feufollaire', 'ombre/braise', '70 50 72 112 88 78', 'rare', 'rôdeur', 4, 1.7, 9, 'Marais, la nuit', 'Porte la lanterne de quelqu’un qui n’est jamais rentré. Le cherche encore.', { st: 2, heures: N, anim: 'flotte' });
S(71, 'Nénufée', 'seve/songe', '50 32 48 60 60 46', 'peu commun', 'joueur', 3, .3, 1, 'Mares du marais', 'Dort dans une fleur fermée. Réveillée trop tôt, elle boude jusqu’au soir.', { evo: [['Lotusine', { lien: 120 }]], heures: J, anim: 'flotte' });
S(72, 'Lotusine', 'seve/songe', '82 54 76 108 104 72', 'épique', 'paisible', 4, 1.4, 12, 'Jardins secrets', 'Elle n’éclot que pour quelqu’un qui a su attendre avec elle.', { st: 2, anim: 'flotte' });
// — Volcan
S(73, 'Veaulcan', 'braise/roche', '58 58 58 40 44 34', 'commun', 'paisible', 3, .8, 60, 'Mont Fournaise', 'Broute de la braise et rumine du basalte. Le lait est servi très chaud.', { evo: [['Taurogne', { lv: 30 }]] });
S(74, 'Taurogne', 'braise/roche', '106 112 98 66 68 52', 'rare', 'agressif', 6, 2.6, 640, 'Mont Fournaise', 'La bosse de son dos est un volcan en activité. Son humeur aussi.', { st: 2 });
S(75, 'Fourmilave', 'braise/rouage', '84 88 82 72 66 62', 'peu commun', 'paisible', 4, 1.6, 95, 'Mont Fournaise', 'Aspire la lave par une trompe de cuivre et recrache des lingots.');
S(76, 'Flambrose', 'braise/rafale', '70 56 58 98 76 94', 'rare', 'paisible', 3, 1.8, 14, 'Lacs de lave', 'Dort debout sur une patte dans la lave. L’autre a froid.', { anim: 'marche' });
// — Neiges
S(77, 'Manchotte', 'givre', '54 46 52 48 50 42', 'commun', 'joueur', 3, .5, 9, 'Névé d’Aubegivre', 'Glisse sur le ventre pour aller plus vite, et sur le reste par accident.', { evo: [['Empergel', { lv: 29 }]] });
S(78, 'Empergel', 'givre', '92 78 96 88 92 52', 'rare', 'gardien', 5, 1.8, 120, 'Névé d’Aubegivre', 'Son plumage a gardé la couleur des aurores. Il n’y abrite que les petits.', { st: 2 });
S(79, 'Lapivre', 'givre', '44 46 42 50 46 68', 'commun', 'fuyard', 2, .4, 3, 'Névé d’Aubegivre', 'Ses bonds ne laissent pas d’empreintes : elles s’excusent et rebouchent la neige.', { evo: [['Lièvrost', { lv: 28, phase: 'aube' }]], anim: 'bond' });
S(80, 'Lièvrost', 'givre/songe', '74 72 64 100 80 106', 'rare', 'gardien', 3, 1.4, 25, 'Névé, à l’aube', 'Ses bois sont du givre de fenêtre. On y devine des paysages.', { st: 2, anim: 'bond', heures: A });
S(81, 'Mammouflon', 'givre/fauve', '66 60 56 36 48 34', 'commun', 'paisible', 3, .9, 70, 'Névé d’Aubegivre', 'Une boule de laine avec une trompe. La trompe est en option par grand froid.', { evo: [['Mastoneige', { lv: 31 }]] });
S(82, 'Mastoneige', 'givre/fauve', '122 108 96 56 74 46', 'épique', 'gardien', 6, 3.9, 1100, 'Hauts névés', 'Marche en tête des tempêtes, pour les prévenir de ralentir.', { st: 2 });
S(83, 'Renardore', 'givre/lueur', '76 64 68 106 90 108', 'épique', 'fuyard', 4, 1.5, 18, 'Névé, la nuit', 'Sa queue peint l’aurore. Si vous voyez le ciel onduler, il vient de passer.', { heures: N });
// — Orages
S(84, 'Furéclair', 'foudre', '42 54 38 54 42 72', 'peu commun', 'joueur', 2, .4, 2, 'Crêtes, au crépuscule', 'Tellement rapide que son ombre a demandé à être payée en heures.', { evo: [['Tonnermine', { lv: 27 }]], heures: C });
S(85, 'Tonnermine', 'foudre', '72 88 62 96 70 118', 'rare', 'agressif', 3, 1.6, 17, 'Crêtes, au crépuscule', 'Porte l’orage en écharpe. Prévient d’un seul claquement.', { st: 2, heures: C });
S(86, 'Cervolant', 'foudre/rafale', '66 58 54 96 72 102', 'rare', 'joueur', 3, 1.5, 1, 'Crêtes d’Ardoise', 'Un cerf-volant dont l’enfant a grandi. Il n’a pas coupé la ficelle.', { anim: 'vol' });
// — Ruines
S(87, 'Gravelin', 'roche/rouage', '50 52 70 34 46 26', 'commun', 'gardien', 4, .6, 48, 'Ruines du Cadran', 'Une statue si petite qu’on oublie qu’elle est censée monter la garde. Pas elle.', { evo: [['Mégalourd', { lv: 32 }]] });
S(88, 'Mégalourd', 'roche/rouage', '100 114 128 62 76 28', 'épique', 'gardien', 6, 3.4, 1400, 'Ruines du Cadran', 'Obéit à un ordre donné il y a mille ans. Il aimerait bien une mise à jour.', { st: 2 });
S(89, 'Tictaquin', 'rouage', '44 46 54 48 48 56', 'peu commun', 'joueur', 3, .4, 7, 'Ruines du Cadran', 'Avance de sept secondes chaque jour. Il vit déjà la semaine prochaine.', { evo: [['Horlogarde', { bris: 12 }]] });
S(90, 'Horlogarde', 'rouage/lueur', '82 94 100 90 84 68', 'épique', 'gardien', 6, 2.2, 230, 'Ruines du Cadran', 'Chevalier du temps juste. Il s’éveille en brisant les faux Nimbes.', { st: 2 });
S(91, 'Encrelet', 'ombre/onde', '46 42 44 60 50 58', 'peu commun', 'timide', 2, .4, 3, 'Bibliothèques noyées', 'Il dessine sans arrêt, du bout de ses huit bras trempés d’encre. Le début est très bon.', { evo: [['Calligrieuvre', { lv: 30 }]], anim: 'flotte' });
S(92, 'Calligrieuvre', 'ombre/songe', '80 58 72 114 92 74', 'épique', 'gardien', 4, 2.1, 60, 'Bibliothèques noyées', 'Il retient tout ce qui sera oublié et le trace en or sur sa peau. Votre nom y est, avec une jolie majuscule.', { st: 2, anim: 'flotte' });
// — Songes
S(93, 'Somnours', 'songe', '66 44 52 54 56 26', 'peu commun', 'dormeur', 3, .7, 25, 'Jardin des Songes', 'Dort sur un nuage tiré de ses propres rêves. Le nuage ronfle.', { evo: [['Nébulours', { lv: 32, phase: 'nuit' }]], anim: 'flotte' });
S(94, 'Nébulours', 'songe/ombre', '116 92 84 104 88 48', 'épique', 'paisible', 5, 3.2, 200, 'Jardin des Songes', 'Une galaxie roulée en boule. Ses câlins ont une gravité certaine.', { st: 2 });
S(95, 'Masquerin', 'ombre/songe', '68 90 62 88 68 106', 'rare', 'rôdeur', 3, 1.2, 12, 'Jardin des Songes, ruines', 'Porte le masque de la dernière personne qui a eu peur de lui.', { heures: SN });
// — Dragons du ciel
S(96, 'Vouivreau', 'rafale', '50 56 50 54 50 52', 'rare', 'curieux', 3, .7, 14, 'Nids des hautes crêtes', 'Garde sa coquille sur la tête : c’est la seule chose qui lui aille encore.', { evo: [['Vouivrage', { lv: 28 }]], anim: 'marche' });
S(97, 'Vouivrage', 'rafale/foudre', '70 78 68 78 68 76', 'épique', 'agressif', 4, 2, 80, 'Hautes crêtes', 'Apprend à voler dans les orages, parce que « le calme, c’est tricher ».', { evo: [['Tempestriel', { lv: 44 }]], st: 2, anim: 'vol' });
S(98, 'Tempestriel', 'rafale/foudre', '98 108 88 112 88 104', 'épique', 'gardien', 6, 4.2, 310, 'Au-dessus des nuages', 'Quand il déploie ses ailes, le jour hésite.', { st: 3, anim: 'vol', own: '44:orage' });
// — Les Heures
S(99, 'Aubelyre', 'seve/givre', '100 82 90 118 108 112', 'légendaire', 'gardien', 6, 2.8, 95, 'Au premier rayon', 'Première Heure. Elle marche devant le matin et accorde les oiseaux.', { st: 3, own: '1:heureaube', heures: A });
S(100, 'Zénithar', 'braise/lueur', '104 114 96 116 90 100', 'légendaire', 'gardien', 6, 3.1, 260, 'Au plus haut du jour', 'Deuxième Heure. Il ne projette aucune ombre et n’en tolère aucune.', { st: 3, own: '1:heurezenith', heures: Z });
S(101, 'Vesprelle', 'foudre/venin', '98 96 88 120 100 114', 'légendaire', 'gardien', 6, 5.4, 150, 'Quand le ciel saigne', 'Troisième Heure. Ce long soupir pourpre est ce qui sépare hier de demain.', { st: 3, own: '1:heuresoir', heures: C, anim: 'flotte' });
S(102, 'Minuitaure', 'ombre/onde', '116 122 104 86 92 92', 'légendaire', 'gardien', 6, 3.3, 480, 'À minuit juste', 'Quatrième Heure. Il garde le labyrinthe où dorment les jours passés.', { st: 3, own: '1:heurenuit', heures: N });
S(103, 'Chronimbe', 'rouage/lueur', '112 100 112 124 112 104', 'légendaire', 'gardien', 6, 4, 0, 'Cœur du Grand Cadran', 'Le Nimbe du monde. Il ne mesure pas le temps : il l’écoute.', { st: 3, own: '1:horsdutemps', anim: 'flotte' });
// — La passeuse, offerte par Oriane
S(104, 'Nageombre', 'onde/ombre', '94 64 76 82 86 74', 'rare', 'gardien', 4, 2.8, 95, 'Offerte par Oriane', 'Elle ramène à la rive ceux que la mer a égarés. Ceux qu’elle a portés jurent qu’elle ronronne.', { anim: 'vol' });
export const byId = (id: number) => SPECIES[id - 1];
