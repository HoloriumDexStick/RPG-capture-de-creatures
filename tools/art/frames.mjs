// Les 104 Nimbes : fiches écrites par nimbe.py (assets/acteur/<Nom>.meta) et mesures communes aux planches.
import fs from 'node:fs'; const dir = new URL('../../assets/acteur/', import.meta.url);
/** gestes de combat, dans l'ordre des planches */
export const CLIPS = ['idle', 'tic', 'tic2', 'atk', 'mag', 'hit', 'ko', 'win', 'faible'];
/** cellule d'exploration (doublée dans les planches), accordée à src/render/sprite.ts */
export const MW = 88, MH = 80;
/** durées et repères de chaque Nimbe, par nom */
export const NIMBES = Object.fromEntries(fs.readdirSync(dir).filter(f => f.endsWith('.meta')).sort().map(f => [f.slice(0, -5).normalize('NFC'), JSON.parse(fs.readFileSync(new URL(f, dir)))]));
