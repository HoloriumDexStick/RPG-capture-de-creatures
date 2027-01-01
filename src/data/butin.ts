// Où l'on trouve les objets : rayons des boutiques, trouvailles du jour, objets portés par les Nimbes sauvages et par les champions.
import { ITEMS } from './items';
import { BY } from './species';
import { Rng } from '../core/rng';
const SOIN_STATUT = ['baume', 'antidote', 'clochette', 'huile', 'collyre', 'serpette'], FRUITS = ['pv', 'atk', 'def', 'mag', 'res', 'vit'].map(k => 'fruit_' + k), SANGLES = ['pv', 'atk', 'def', 'mag', 'res', 'vit'].map(k => 'sangle_' + k), AROMES = ['atk', 'def', 'mag', 'res', 'vit', 'neutre'].map(k => 'arome_' + k);
/** fonds commun à toutes les boutiques, qui s'étoffe avec les Sceaux */
export function fonds(sceaux: number) { const L = ['verre', 'baie', 'nectar', 'infusion', ...SOIN_STATUT, 'encens']; if (sceaux >= 1) L.push('argent', 'braisette', 'encens2'); if (sceaux >= 2) L.push('ambroisie'); if (sceaux >= 3) L.push('or', 'elixir', 'encens3'); if (sceaux >= 4) L.push('elixir_royal', 'brasier'); return L; }
/** ce que chaque boutique ajoute au fonds commun */
const RAYONS: Record<string, string[]> = {
  clairval: ['eveil', 'miel', 'plume_eleve', 'fiole_cou', 'grelot_clair', 'breloque_fauve', 'breloque_lueur'],
  ruchelle: ['miel', 'baie', 'nectar', ...FRUITS],
  rosepine: ['eveil', 'miel', 'plume_eleve', 'fiole_cou', 'ecorce', 'breloque_seve', 'breloque_rafale'],
  parfumerie: [...AROMES],
  midi: ['eveil', 'echo', 'encens2', 'gourde', 'grelot_clair', 'cape', 'breloque_fauve', 'breloque_lueur', 'breloque_rouage'],
  lanternes: ['verre', 'argent', 'eveil', 'echo', 'heures'],
  etoffes: ['cape', 'ruban', 'foulard', 'monocle', 'sangle_vit', 'sangle_pv'],
  sylvombre: ['eveil', 'echo', 'racine', 'ecorce', 'cape', 'coquille', ...AROMES, 'breloque_seve', 'breloque_venin', 'breloque_songe'],
  mines: ['heures', 'felure', 'abysse', 'marteau', 'montre', 'pendule', 'ancre', 'medaille', 'tisane', ...SANGLES, 'breloque_roche', 'breloque_rouage', 'breloque_ombre', 'breloque_braise'],
  port: ['abysse', 'heures', 'foulard', 'monocle', 'grelot', 'coeur_ardent', 'gourde', 'ruban', 'loupe', 'griffe_ivoire', 'plume_hate', 'double_anneau', 'reserve', 'miroir', 'veilleuse_poche', 'sou', 'breloque_onde', 'breloque_foudre', 'breloque_rafale', 'breloque_givre'],
  saulnoy: ['eveil', 'echo', 'heures', 'encens', 'cape', 'coquille', 'racine', 'breloque_songe', 'breloque_onde', 'breloque_fauve'],
  passe: ['abysse', 'perle', 'gourde', 'breloque_onde', 'miroir', 'sou'],
  baie: ['abysse', 'eveil', 'echo', 'gourde', 'reserve', 'ruban', 'cape', 'plume_hate', 'ecorce', 'sou', 'breloque_onde', 'breloque_rafale', 'breloque_venin'],
  marais: ['eveil', 'echo', 'abysse', 'racine', 'coquille', 'fiole_cou', 'cape', 'loupe', 'gourde', 'sou', ...AROMES, 'breloque_venin', 'breloque_seve', 'breloque_songe', 'breloque_ombre'],
  nid: ['heures', 'eveil', 'echo', 'felure', 'abysse', 'cape', 'foulard', 'plume_hate', 'gourde', 'grelot', 'monocle', 'miroir', ...SANGLES, 'breloque_rafale', 'breloque_roche'],
  aubegivre: ['heures', 'eveil', 'echo', 'felure', 'abysse', 'encens', 'foulard', 'cape', 'gourde', 'grelot', 'pendule', 'double_anneau', 'medaille', ...SANGLES, 'breloque_givre', 'breloque_lueur', 'breloque_songe'],
  rochelande: ['felure', 'echo', 'abysse', 'heures', 'marteau', 'loupe', 'medaille', 'pendule', 'double_anneau', 'ancre', 'gourde', ...SANGLES, 'breloque_roche', 'breloque_lueur', 'breloque_ombre'],
  belleanse: ['abysse', 'heures', 'ancre', 'reserve', 'plume_hate', 'miroir', 'loupe', 'gourde', 'grelot', 'breloque_lueur', 'breloque_onde', 'breloque_rafale'],
  ambrelune: ['heures', 'eveil', 'felure', 'loupe', 'gourde', 'racine', 'foulard', 'cape', 'montre', 'sou', 'miroir', ...AROMES, 'breloque_roche', 'breloque_venin', 'breloque_songe'],
  fournaise: ['heures', 'felure', 'marteau', 'coeur_ardent', 'griffe_ivoire', 'double_anneau', 'medaille', 'monocle', 'tisane', ...SANGLES, 'breloque_braise', 'breloque_rouage', 'breloque_roche'],
};
const RANG = ['lanternes', 'soins', 'elevage', 'tenus', 'tresors', 'cles'];
export const rayon = (lieu: string, sceaux: number, plus: string[] = []) => [...new Set([...(['ruchelle', 'parfumerie', 'lanternes', 'etoffes'].includes(lieu) ? [] : fonds(sceaux)), ...RAYONS[lieu], ...plus])].sort((a, b) => RANG.indexOf(ITEMS[a].cat) - RANG.indexOf(ITEMS[b].cat));
const BIOME: Record<string, string[]> = { desert: ['breloque_roche', 'breloque_venin', 'breloque_seve'], volcan: ['breloque_braise', 'breloque_rouage', 'breloque_roche'], thermes: ['breloque_onde', 'breloque_braise', 'breloque_roche'], plaine: ['breloque_fauve', 'breloque_seve', 'breloque_rafale'], foret: ['breloque_seve', 'breloque_songe', 'breloque_venin'], lagune: ['breloque_onde', 'breloque_foudre'], montagne: ['breloque_roche', 'breloque_givre', 'breloque_rouage'], marais: ['breloque_venin', 'breloque_seve', 'breloque_songe'], grotte: ['breloque_ombre', 'breloque_roche', 'breloque_lueur'] };
/** une trouvaille au sol, selon le pays */
export function trouvaille(biome: string, r: Rng): [string, number] {
  const T: [string[], number][] = [[['baie'], 18], [['nectar'], 9], [['verre'], 9], [SOIN_STATUT, 9], [FRUITS, 18], [['miel'], 7], [['encens'], 5], [['poussiere'], 6], [['braisette'], 4], [AROMES, 3], [['tisane'], 1], [['eclat_sagesse'], 3], [BIOME[biome] ?? BIOME.plaine, 4], [['fiole_cou', 'grelot_clair', 'plume_hate', 'racine', 'miroir', 'plume_eleve'], 2.4], [['perle'], 1.4], [['astrale'], .25]];
  const L = r.weighted(T.map(([l, w]) => ({ l, w }))).l, id = L[r.int(0, L.length - 1)]; return [id, id === 'baie' || id === 'verre' ? r.int(1, 3) : 1];
}
/** un sauvage sur seize porte un objet, le plus souvent la breloque de son type */
export function porte(sp: string, r = new Rng()): string | undefined { if (!r.chance(1 / 16)) return; const t = BY[sp].types; if (r.chance(.6)) return 'breloque_' + t[r.int(0, t.length - 1)]; return ['fiole_cou', 'grelot_clair', 'plume_hate', 'griffe_ivoire', 'racine', 'ecorce', 'veilleuse_poche', 'plume_eleve'][r.int(0, 7)]; }
/** l'objet que serre le dernier Nimbe d'un champion ou d'un Gardien */
export const TENU_CHAMPION: Record<string, string> = {};
export function champion(id: string, sp: string) { return TENU_CHAMPION[id] ?? (id.startsWith('g_') ? ['fiole_cou', 'gourde', 'loupe'][id.length % 3] : 'breloque_' + BY[sp].types[0]); }
