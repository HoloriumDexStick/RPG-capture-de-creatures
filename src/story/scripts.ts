import type { Game } from './game'; import type { Npc } from '../scenes/world';
export type Script = (g: Game, n?: Npc) => Promise<any>;
export const SCRIPTS: Record<string, Script> = {};
export const def = (o: Record<string, Script>) => Object.assign(SCRIPTS, o);
