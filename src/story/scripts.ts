import type { Game } from './game'; import type { Npc } from '../scenes/world';
export type Script = (g: Game, n?: Npc) => Promise<any>;
export const SCRIPTS: Record<string, Script> = {};
/** deux scripts ne portent jamais le même nom : le second effacerait le premier, et son personnage dirait le texte d'un autre */
export const def = (o: Record<string, Script>) => { for (const k in o) if (SCRIPTS[k]) console.error('Script défini deux fois : ' + k); return Object.assign(SCRIPTS, o); };
