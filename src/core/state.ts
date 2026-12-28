// État de la partie, sauvegarde (une seule partie) et réglages.
import { Creature, make, heal, ARD_MAX, ARD_TOTAL } from '../creatures/creature';
import { BY } from '../data/species';
import { ITEMS } from '../data/items';
import { saine, own, nb, txt } from '../creatures/sain';
import type { Dir } from '../world/dir';
import { ici, phaseAt } from './heure';
export interface Save { v: number; nom: string; look: string; map: string; x: number; z: number; dir: Dir; hour: number; day: number; team: Creature[]; box: Creature[]; bag: Record<string, number>; or: number; flags: Record<string, any>; dex: Record<string, { /** robe montrée dans le Luminaire */ robe?: number; vu: number; pris: number; /** robe prismatique déjà accueillie */ prisme?: number }>; quests: Record<string, number>; suivi?: string; time: number; beacon: { map: string; x: number; z: number }; vus: Record<string, 1>; date?: number; stats: { combats: number; captures: number; pas: number; bris: number }; /** pas restants sous la protection d'un encens */ encens?: number; /** trouvailles déjà ramassées ce jour-là */ trouv?: { j: number; l: string[] } }
export const TEAM = 6;
export const fresh = (nom = 'Alba', look = 'heros_b'): Save => ({ v: 1, nom, look, map: 'maison', x: 6, z: 5, dir: 's', hour: 7.2, day: 1, team: [], box: [], bag: {}, or: 300, flags: {}, dex: {}, quests: {}, time: 0, beacon: { map: 'maison', x: 6, z: 5 }, vus: {}, stats: { combats: 0, captures: 0, pas: 0, bris: 0 } });
export const S: { g: Save } = { g: fresh() };
export const has = (i: string, n = 1) => (S.g.bag[i] ?? 0) >= n;
export const give = (i: string, n = 1) => { S.g.bag[i] = (S.g.bag[i] ?? 0) + n; };
export const take = (i: string, n = 1) => { S.g.bag[i] = Math.max(0, (S.g.bag[i] ?? 0) - n); if (!S.g.bag[i]) delete S.g.bag[i]; };
export const flag = (f: string) => S.g.flags[f];
/** l'heure qu'il est là où l'on se trouve */
export const heureIci = () => ici.heure ?? S.g.hour;
/** condition textuelle : "a & !b", "q:quete>=2", "i:objet" ou "h:nuit" (moment du jour, ici) */
export function cond(c?: string): boolean { if (!c) return true; return c.split('&').every(p => { p = p.trim(); const n = p[0] === '!'; if (n) p = p.slice(1); let v: boolean; const m = p.match(/^q:(\w+)([><=]+)(\d+)$/); if (m) { const a = S.g.quests[m[1]] ?? 0, b = +m[3]; v = m[2] === '>=' ? a >= b : m[2] === '<' ? a < b : m[2] === '==' ? a === b : a > b; } else if (p.startsWith('i:')) v = has(p.slice(2)); else if (p.startsWith('h:')) v = phaseAt(heureIci()) === p.slice(2); else v = !!S.g.flags[p]; return n ? !v : v; }); }
export const seen = (sp: string) => { (S.g.dex[sp] ??= { vu: 0, pris: 0 }).vu++; };
/** ajoute à l'équipe ou au Phare ; renvoie true si dans l'équipe */
/** chaque Nimbe garde son rang de capture (les anciennes parties sont numérotées à l'ouverture) */
export function numeroter() { const L = [...S.g.team, ...S.g.box]; let n = Math.max(0, ...L.map(c => c.no ?? 0)); for (const c of L) c.no ??= ++n; }
export function receive(c: Creature) { numeroter(); c.no = Math.max(0, ...[...S.g.team, ...S.g.box].map(c => c.no ?? 0)) + 1; (S.g.dex[c.sp] ??= { vu: 1, pris: 0 }).pris++; if (c.prisme) S.g.dex[c.sp].prisme = 1; if (S.g.team.length < TEAM) { S.g.team.push(c); return true; } S.g.box.push(c); return false; }
export const healAll = () => S.g.team.forEach(heal);
export const nbSceaux = () => ['seve', 'roche', 'onde', 'sable', 'brume', 'braise', 'givre'].filter(k => has('sceau_' + k)).length;
const KEY = 'nimbes.save.', store = { get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k: string, v: string) => { try { localStorage.setItem(k, v); return true; } catch { return false; } }, del: (k: string) => { try { localStorage.removeItem(k); } catch { } } };
/** une seule partie enregistrée, comme dans les jeux de poche ; `.bak` garde l'écriture précédente en cas de fichier abîmé */
const PARTIE = KEY + 'partie', ANCIENS = ['auto', '1', '2', '3'];
const sum = (s: string) => { let h = 5381; for (let i = 0; i < s.length; i++) h = h * 33 ^ s.charCodeAt(i); return (h >>> 0).toString(36); };
export function save() { if (S.g.flags.demo) return true; S.g.date = Date.now(); const d = JSON.stringify(S.g), old = store.get(PARTIE); if (old && entier(old)) store.set(PARTIE + '.bak', old); const ok = store.set(PARTIE, sum(d) + '|' + d); if (ok) dernier = Date.now(); alerte.f(ok); return ok; }
/** prévenu à chaque écriture : le joueur doit savoir si sa partie n'a pas pu être enregistrée */
export const alerte = { f: (_ok: boolean) => { } };
let dernier = Date.now();
/** vrai s'il s'est passé plus d'une minute de jeu depuis le dernier enregistrement */
export const aPerdre = () => !!S.g.flags.jeu && !S.g.flags.demo && Date.now() - dernier > 60000;
const entier = (t: string) => { const i = t.indexOf('|'); return i > 0 && sum(t.slice(i + 1)) === t.slice(0, i); };
/** le contrôle de somme repère un fichier abîmé, pas un fichier trafiqué : chaque valeur est donc vérifiée par `assainit` */
function parse(t: string | null): Save | null { if (!t || t.length > 2e7 || !entier(t)) return null; try { return assainit(migrate(JSON.parse(t.slice(t.indexOf('|') + 1)))); } catch { return null; } }
/** la partie enregistrée ; à défaut, la plus récente des anciens emplacements (qui restent intacts) */
export const peek = (): Save | null => parse(store.get(PARTIE)) ?? parse(store.get(PARTIE + '.bak')) ?? ANCIENS.map(k => parse(store.get(KEY + k)) ?? parse(store.get(KEY + k + '.bak'))).filter(g => g).sort((a, b) => (b!.date ?? 0) - (a!.date ?? 0))[0] ?? null;
export function load() { const g = peek(); if (!g) return false; S.g = g; dernier = Date.now(); return true; }
export const exportSave = () => { const d = JSON.stringify(S.g); return sum(d) + '|' + d; };
export const importSave = (t: string) => { const g = parse(t.trim()); if (g) S.g = g; return !!g; };
/** complète les anciennes sauvegardes avec les nouveaux champs */
function migrate(g: any): Save { const b = fresh(); for (const k in b) if (g[k] === undefined) g[k] = (b as any)[k]; for (const L of ['team', 'box']) g[L] = Array.isArray(g[L]) ? g[L].filter((c: Creature) => own(BY, c?.sp)) : []; for (const L of ['team', 'box']) for (const c of g[L] as Creature[]) { if (c.tenu && !ITEMS[c.tenu]) c.tenu = undefined; if (c.ard && c.ard.length !== 6) c.ard = undefined; if (c.ard) { let r = ARD_TOTAL; c.ard = c.ard.map(v => { const n = Math.max(0, Math.min(ARD_MAX, r, v || 0)); r -= n; return n; }); } } /* les repas ont disparu : chacun devient le remède qui rend autant */ for (const [a, b] of [['tartine', 'nectar'], ['soupe', 'nectar'], ['ragout', 'ambroisie'], ['gateau', 'elixir_royal']]) if (g.bag[a]) g.bag[b] = (g.bag[b] ?? 0) + g.bag[a]; for (const k in g.bag) if (!ITEMS[k]) delete g.bag[k]; /* les gîtes de la Plaine et des Vergers ont fermé : on se retrouve dehors, et l'on se réveille à Clairval */ const F: Record<string, [string, number, number]> = { gite_plaine: ['plaine', 47.5, 34], gite_verger: ['verger', 36.5, 31] }; if (F[g.map]) [g.map, g.x, g.z] = F[g.map]; if (F[g.beacon.map]) g.beacon = { map: 'gite_clairval', x: 5.5, z: 7 }; g.v = 1; return g; }
/** ne garde d'une sauvegarde que des valeurs possibles : un fichier abîmé, trafiqué ou venu d'une autre version ne doit jamais bloquer le jeu */
function assainit(g: any): Save {
  const b = fresh(), n = (v: any, max = 1e9, d = 0) => nb(v, 0, max, d), table = <T>(o: any, f: (v: any, k: string) => T | undefined): Record<string, T> => { const r: Record<string, T> = {}; if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) { if (k === '__proto__' || k.length > 60) continue; const q = f(v, k); if (q !== undefined) r[k] = q; } return r; }, lieu = (o: any, d: { map: string; x: number; z: number }) => typeof o?.map === 'string' && Number.isFinite(o.x) && Number.isFinite(o.z) ? { map: txt(o.map, 40), x: o.x, z: o.z } : d;
  const team = (g.team as any[]).map(saine), box = (g.box as any[]).map(saine), vus = new Set<string>(); for (const c of [...team, ...box]) { while (vus.has(c.uid)) c.uid += 'b'; vus.add(c.uid); } if (!team.length && box.length) team.push(box.shift()!); box.push(...team.splice(TEAM));
  const s: Save = { v: 1, nom: txt(g.nom, 10).trim() || b.nom, look: /^heros_[ab]$/.test(g.look) ? g.look : b.look, ...lieu(g, { map: b.map, x: b.x, z: b.z }), dir: ['n', 's', 'e', 'o'].includes(g.dir) ? g.dir : 's', hour: nb(g.hour, 0, 23.999, 8), day: Math.max(1, Math.floor(n(g.day, 1e6, 1))), team, box, bag: table(g.bag, (v, k) => own(ITEMS, k) && nb(v, 0, 99999, 0) >= 1 ? Math.floor(nb(v, 0, 99999, 0)) : undefined), or: Math.floor(n(g.or)), flags: table(g.flags, v => ['number', 'string', 'boolean'].includes(typeof v) ? v : undefined),
    dex: table(g.dex, (v, k) => own(BY, k) && v ? { vu: Math.floor(n(v.vu)), pris: Math.floor(n(v.pris)), ...(v.prisme ? { prisme: 1 } : {}), ...(v.robe ? { robe: 1 } : {}) } : undefined), quests: table(g.quests, v => Math.floor(n(v, 999))), time: n(g.time), beacon: lieu(g.beacon, b.beacon), vus: table(g.vus, v => v ? 1 as const : undefined), date: n(g.date, 8e15), stats: { combats: n(g.stats?.combats), captures: n(g.stats?.captures), pas: n(g.stats?.pas), bris: n(g.stats?.bris) } };
  if (typeof g.suivi === 'string') s.suivi = g.suivi; if (n(g.encens)) s.encens = n(g.encens, 1000); if (g.trouv && Array.isArray(g.trouv.l)) s.trouv = { j: n(g.trouv.j), l: g.trouv.l.filter((x: any) => typeof x === 'string').slice(0, 500) }; return s;
}
export interface Settings { musique: number; effets: number; bloom: boolean; flou: boolean; ombres: number; resolution: number; texte: number; grand: boolean; secousses: boolean; keys: Record<string, string[]>; course: boolean }
export const KEYS0: Record<string, string[]> = { haut: ['ArrowUp', 'KeyW'], bas: ['ArrowDown', 'KeyS'], gauche: ['ArrowLeft', 'KeyA'], droite: ['ArrowRight', 'KeyD'], ok: ['Enter', 'KeyE'], annuler: ['Escape', 'Backspace'], courir: ['ShiftLeft', 'ShiftRight'], furtif: ['ControlLeft', 'KeyC'], menu: ['Tab', 'KeyI'], carte: ['KeyM'] };
/** réglages lus du disque : chacun est vérifié, et un fichier illisible rend les réglages d'origine au lieu d'empêcher le jeu de démarrer */
export function reglages(t: string | null): Settings {
  const d: Settings = { musique: .6, effets: .8, bloom: true, flou: true, ombres: 2048, resolution: 1, texte: 2, grand: true, secousses: true, course: false, keys: JSON.parse(JSON.stringify(KEYS0)) }; let g: any; try { g = JSON.parse(t ?? '{}'); } catch { } if (!g || typeof g !== 'object') return d;
  for (const k of ['musique', 'effets'] as const) d[k] = nb(g[k], 0, 1, d[k]); for (const k of ['bloom', 'flou', 'grand', 'secousses', 'course'] as const) if (typeof g[k] === 'boolean') d[k] = g[k]; if ([0, 1024, 2048, 4096].includes(g.ombres)) d.ombres = g.ombres; d.resolution = nb(g.resolution, .25, 2, 1); if ([0, 1, 2, 3].includes(g.texte)) d.texte = g.texte;
  for (const k in KEYS0) { const L = Array.isArray(g.keys?.[k]) ? g.keys[k].filter((x: any) => typeof x === 'string' && x && x.length < 30).slice(0, 2) : []; if (L.length) d.keys[k] = L; } return d;
}
export const CFG: Settings = reglages(store.get('nimbes.cfg'));
export const saveCfg = () => store.set('nimbes.cfg', JSON.stringify(CFG));
export { make };
