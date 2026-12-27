import type { MapData } from '../../world/types';
import { clairval } from './clairval'; import { plaine } from './plaine'; import { verger } from './verger'; import { petales, terrier } from './petales'; import { foret } from './foret'; import { cascade, grotte } from './grotte'; import { cretes, mines } from './cretes'; import { lagune, maree } from './lagune'; import * as int from './interieurs';
import { REG_OF } from '../regions'; import { achever, inscrire, lireLot } from '../../world/carte'; import { PACK } from '../../core/assets';
export const MAPS: Record<string, () => MapData> = { clairval, plaine, verger, petales, terrier, foret, grotte, cascade, cretes, mines, lagune, maree, ...int };
Object.assign(REG_OF, { gite_clairval: 'clairval', gite_foret: 'foret', boutique_foret: 'foret', cascade: 'plaine', terrier: 'petales', maree: 'lagune', auberge_port: 'lagune', criee: 'lagune', maison_nino: 'lagune', maison: 'clairval', observatoire: 'clairval', echoppe: 'clairval', chaumiere: 'clairval', moulin: 'clairval', ferme_ruchelle: 'verger', cabane_mousse: 'foret', tisserande: 'foret', mines: 'cretes', auberge: 'cretes', forge: 'cretes', comptoir_mines: 'cretes', refuge: 'cretes' });
const cache = new Map<string, MapData>();
export function getMap(id: string) { let m = cache.get(id); if (!m) { const f = MAPS[id]; if (!f) throw new Error('Carte inconnue : ' + id); m = f(); cache.set(id, m); } return m; }
/** met en jeu une carte faite dans l'éditeur ; elle peut remplacer une carte du même nom */
export function poser(m: MapData) { cache.set(m.id, inscrire(m)); if (!Object.hasOwn(MAPS, m.id)) REG_OF[m.id] ??= 'clairval'; MAPS[m.id] = () => m; }
// cartes rangées dans le dossier cartes/ : elles rejoignent le jeu à la fabrication (tools/build.mjs)
for (const t of PACK?.cartes ?? []) for (const c of lireLot(t)) { MAPS[c.id] = () => inscrire(achever(c)); REG_OF[c.id] ??= 'clairval'; }
