// Cartes de l'éditeur : format de fichier, nettoyage à la lecture, et passage de la carte à dessiner à la carte à jouer.
import type { MapData, PropInst, NpcDef, Building, Warp, Chest, Obstacle, Sign, Light } from './types';
import { MB, R, RAD, lueur, bras, LIT } from './builder';
import { SORTES, ASPECTS, Enigme } from './enigmes';
import { PACK, G } from '../core/assets';
import { ITEMS } from '../data/items'; import { BY } from '../data/species'; import { TABLES, Enc } from '../data/encounters'; import { TRAINERS, Trainer } from '../data/trainers'; import { VARIANTES, modeleDe } from '../render/variantes';
type Couche = 'height' | 'ground' | 'side' | 'water' | 'ramp' | 'solid' | 'zone' | 'path';
export const COUCHES: Couche[] = ['height', 'ground', 'side', 'water', 'ramp', 'solid', 'zone', 'path'];
/** décors fabriqués à la fin : ils ne sont jamais dans la carte à dessiner */
const FAITS = new Set(['bloc', 'cloture_e', 'cloture_s', 'veilleuse']);
export const copie = <T>(o: T): T => structuredClone(o);

/** carte du jeu → carte à dessiner : on retire tout ce qui se refabrique seul (crêtes, lumières des lampes, poteaux des panneaux…) */
export function epurer(src: MapData): MapData {
  const m = copie(src); m.signs.forEach(s => { const p = m.props.find(p => ['panneau', 'poteau', 'pupitre'].includes(p.id) && p.x === s.x && p.z === s.z); s.bois = p?.id ?? ''; if (p) { s.rot = p.rot; s.flip = p.flip; m.props.splice(m.props.indexOf(p), 1); } });
  const L = m.props.filter(p => LIT[p.id]).map(p => ({ x: p.x, z: p.z, c: LIT[p.id][0] })); m.buildings.filter(b => b.sign === 'gite').forEach(b => L.push({ x: b.x + 3, z: b.z + 4.9, c: 0xffe0a0 }));
  m.lights = m.lights.filter(l => !l.jour); for (const q of L) { let b = -1, d = 1.6; m.lights.forEach((l, i) => { const e = Math.hypot(q.x - l.x, q.z - l.z); if (l.c === q.c && e < d) { d = e; b = i; } }); if (b >= 0) m.lights.splice(b, 1); }
  m.props = m.props.filter(p => !FAITS.has(p.id) && p.tag !== 'crete'); const b = MB.sur(m); for (const q of m.buildings) b.each(R(q.x, q.z, q.w, q.d), i => { m.solid[i] = 0; }); return m;
}
/** carte à dessiner → carte à jouer */
export function achever(src: MapData): MapData {
  const m = copie(src), b = MB.sur(m); for (const q of m.buildings) { b.each(R(q.x, q.z, q.w, q.d), i => { m.solid[i] = 1; m.path[i] = 0; }); if (q.sign === 'gite') m.lights.push({ x: q.x + 3, z: q.z + 4.9, y: 2.4, c: 0xffe0a0, i: 9, r: 6, night: true }); }
  for (const s of m.signs) if (s.bois) m.props.push({ id: s.bois, x: s.x, z: s.z, r: RAD[s.bois] ?? .3, rot: s.rot ?? 0, flip: s.flip }); for (const v of m.beacons) m.props.push({ id: 'veilleuse', x: v.x, z: v.z, r: RAD.veilleuse });
  for (const p of m.props) { const l = lueur(p.id, p.x, p.z, m.indoor); if (!l) continue; if (p.id === 'lanterne') { p.rot ??= 0; bras(p, l); } m.lights.push(l); }
  b.crete(); b.longs(); b.lisses(); return b.degage();
}
/** un fichier contient une carte, ou un lot : la carte et les maisons où elle mène */
export function lireLot(t: string): MapData[] { let f: any; try { f = JSON.parse(t); } catch { throw new Error('ce n’est pas un fichier de carte'); } if (f?.nimbes_lot !== 1) return [lire(t)]; if (!Array.isArray(f.cartes) || !f.cartes.length || f.cartes.length > 80) throw new Error('lot de cartes illisible'); return f.cartes.map((c: any) => lire(JSON.stringify(c))); }
export const ecrireLot = (L: MapData[]) => `{"nimbes_lot":1,"cartes":[\n${L.map(ecrire).join(',\n')}\n]}`;
/** dresseurs et rencontres de la carte rejoignent ceux du jeu */
export function inscrire(m: MapData) { Object.assign(TRAINERS, m.dresseurs ?? {}); Object.assign(TABLES, m.tables ?? {}); return m; }

// ---- fichier
const b64 = (a: number[]) => { let s = ''; for (let i = 0; i < a.length; i += 8192) s += String.fromCharCode(...a.slice(i, i + 8192)); return btoa(s); };
/** suites de cases identiques : [nombre, valeur] */
const serre = (a: ArrayLike<number>) => { const o: number[] = []; for (let i = 0; i < a.length;) { let n = 1; while (n < 255 && i + n < a.length && a[i + n] === a[i]) n++; o.push(n, a[i]); i += n; } return b64(o); };
const etend = (t: any, n: number, nom: string) => { const s = atob(String(t)), a = new Uint8Array(n); let k = 0; for (let i = 0; i + 1 < s.length; i += 2) { const c = s.charCodeAt(i); if (k + c > n) throw new Error(`couche « ${nom} » trop longue`); a.fill(s.charCodeAt(i + 1), k, k += c); } if (k !== n) throw new Error(`couche « ${nom} » incomplète`); return a; };
const r4 = (v: number) => Math.round(v * 1e4) / 1e4;
export function ecrire(m: MapData): string {
  const { props, flow, pont, glisse, zones, ...o } = m as any, noms = PACK.meta.ground, f: any = { nimbes: 1, ...o, void: m.void === undefined ? undefined : noms[m.void], zones, sols: noms };
  for (const k of COUCHES) f[k] = serre(m[k]); if (flow) f.flow = serre(Array.from(flow as Float32Array, v => Math.round(v * 127) + 128)); if (pont) f.pont = serre(pont); if (glisse) f.glisse = serre(glisse);
  if (!f.enigmes?.length) delete f.enigmes; f.props = {}; for (const p of m.props) { const l: any[] = [r4(p.x), r4(p.z), p.r === undefined ? null : r4(p.r), p.s === undefined ? null : r4(p.s), p.rot ?? null, p.flip === undefined ? null : +p.flip, p.y ?? null]; while (l.at(-1) === null) l.pop(); (f.props[p.id] ??= []).push(l); } return JSON.stringify(f);
}
const nb = (v: any, a: number, b: number, d = a) => typeof v === 'number' && Number.isFinite(v) ? Math.max(a, Math.min(b, v)) : d, txt = (v: any, n = 200) => typeof v === 'string' ? v.slice(0, n) : '', ID = /^[a-z0-9_]{1,60}$/i, DIR = ['n', 's', 'e', 'o'], possede = (o: object, k: any) => typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k);
export const allure = (l: any): l is string => typeof l === 'string' && !!PACK.hd[modeleDe(l)] && (!l.includes(':') || possede(VARIANTES, l));
/** relit un fichier de carte : chaque valeur est vérifiée, un fichier abîmé ou trafiqué est refusé avec une explication */
export function lire(t: string): MapData {
  if (t.length > 2e7) throw new Error('fichier trop lourd'); let f: any; try { f = JSON.parse(t); } catch { throw new Error('ce n’est pas un fichier de carte'); } if (!f || f.nimbes !== 1) throw new Error('ce n’est pas un fichier de carte');
  const w = f.w, H = f.h; if (![w, H].every(v => Number.isInteger(v) && v >= 6 && v <= 240)) throw new Error('taille de carte impossible'); if (!ID.test(f.id)) throw new Error('identifiant illisible');
  const n = w * H, L = (o: any, max = 20000): any[] => (Array.isArray(o) ? o : []).slice(0, max).filter(q => q && typeof q === 'object'), X = (v: any) => nb(v, -2, w + 2, w / 2), Z = (v: any) => nb(v, -2, H + 2, H / 2), dir = (d: any) => DIR.includes(d) ? d : undefined, C: any = {}, sols = PACK.meta.ground; for (const k of COUCHES) C[k] = etend(f[k], n, k);
  // les sols sont rangés par nom : une carte ancienne reste juste si la liste des sols grandit
  const noms: string[] = Array.isArray(f.sols) ? f.sols : sols, table = noms.map(s => Math.max(0, sols.indexOf(s))); for (const k of ['ground', 'side']) C[k] = C[k].map((v: number) => table[v] ?? 0); for (let i = 0; i < n; i++) { C.height[i] = Math.min(12, C.height[i]); if (C.ramp[i] > 4) C.ramp[i] = 0; C.water[i] = +!!C.water[i]; C.solid[i] = +!!C.solid[i]; if (C.path[i] > 2) C.path[i] = 2; }
  const props: PropInst[] = []; for (const id in f.props ?? {}) if (id !== '_' && (possede(PACK.vox, id) || possede(PACK.meta.props, id) || id === 'haie')) for (const q of L(f.props[id])) { const [x, z, r, s, rot, flip, y] = q, p: PropInst = { id, x: X(x), z: Z(z), r: nb(r, 0, 3) }; if (s != null) p.s = nb(s, .1, 5, 1); if (rot != null) p.rot = nb(rot, -7200, 7200, 0); if (flip != null) p.flip = !!flip; if (y != null) p.y = nb(y, -2, 20); props.push(p); }
  const phrases = (a: any) => (Array.isArray(a) ? a : []).slice(0, 30).map(s => txt(s, 600)).filter(Boolean), mapid = (v: any) => ID.test(v) ? v as string : '', objet = (v: any) => possede(ITEMS, v) ? v as string : 'baie', nombre = (v: any) => Math.floor(nb(v, 1, 99, 1)), lv = (v: any) => Math.floor(nb(v, 1, 60, 5));
  const m: MapData = { id: f.id, name: txt(f.name, 60) || 'Carte sans nom', sub: txt(f.sub, 90) || undefined, biome: txt(f.biome, 20), w, h: H, indoor: f.indoor ? true : undefined, dark: f.dark ? nb(f.dark, 0, .95) : undefined, music: txt(f.music, 20), amb: txt(f.amb, 20), ...C, props,
    buildings: L(f.buildings, 200).filter(b => PACK.meta.build.includes(b.wall) && PACK.meta.build.includes(b.roof)).map((b): Building => ({ x: X(b.x), z: Z(b.z), w: nb(b.w, 2, 20, 4), d: nb(b.d, 2, 14, 3), h: nb(b.h, 1, 12, 2.5), wall: b.wall, roof: b.roof, door: b.door === undefined ? undefined : nb(b.door, -1, 18), style: ['pignon', 'plat', 'tour'].includes(b.style) ? b.style : undefined, round: b.round !== false, stone: b.stone === false ? false : undefined, chimney: !!b.chimney, sign: ['gite', 'boutique'].includes(b.sign) ? b.sign : undefined })),
    warps: L(f.warps, 200).map((q): Warp => ({ x: X(q.x), z: Z(q.z), w: nb(q.w, .2, 60, 1), d: nb(q.d, .2, 60, 1), to: mapid(q.to), tx: nb(q.tx, 0, 240), tz: nb(q.tz, 0, 240), dir: dir(q.dir), ...(q.cond ? { cond: txt(q.cond, 120) } : {}), ...(q.msg ? { msg: txt(q.msg, 400) } : {}), ...(q.sound === 'porte' ? { sound: 'porte' } : {}) })),
    npcs: L(f.npcs, 200).filter(q => allure(q.look) || possede(BY, q.creature)).map((q, i): NpcDef => ({ id: mapid(q.id) || 'pnj' + i, look: allure(q.look) ? q.look : '', x: X(q.x), z: Z(q.z), dir: dir(q.dir) ?? 's', move: q.move === 'flane' ? 'flane' : 'fixe', ...(ID.test(q.talk) ? { talk: q.talk } : {}), ...(ID.test(q.trainer) ? { trainer: q.trainer } : {}), ...(q.sight ? { sight: nb(q.sight, 0, 12) } : {}), ...(q.show ? { show: txt(q.show, 120) } : {}), ...(q.name ? { name: txt(q.name, 40) } : {}), ...(possede(BY, q.creature) ? { creature: q.creature } : {}), ...(q.size ? { size: nb(q.size, .3, 4, 1) } : {}),
      ...(q.dit && typeof q.dit === 'object' ? { dit: { nom: txt(q.dit.nom, 40), phrases: phrases(q.dit.phrases), apres: phrases(q.dit.apres), role: ['soigne', 'vend'].includes(q.dit.role) ? q.dit.role : 'parle', ...(Array.isArray(q.dit.don) && possede(ITEMS, q.dit.don[0]) ? { don: [q.dit.don[0], nombre(q.dit.don[1])] as [string, number] } : {}), ...(Array.isArray(q.dit.vend) ? { vend: q.dit.vend.filter((k: any) => possede(ITEMS, k)).slice(0, 80) } : {}) } } : {}) })),
    chests: L(f.chests, 200).map((q, i): Chest => ({ id: mapid(q.id) || f.id + '_c' + i, x: X(q.x), z: Z(q.z), item: objet(q.item), n: nombre(q.n), hidden: !!q.hidden })), obstacles: L(f.obstacles, 400).filter(q => ['ronces', 'rocher_fele', 'feu'].includes(q.kind)).map((q, i): Obstacle => ({ id: mapid(q.id) || f.id + '_o' + i, kind: q.kind, x: X(q.x), z: Z(q.z) })),
    signs: L(f.signs, 200).map((q): Sign => ({ x: X(q.x), z: Z(q.z), text: txt(q.text, 600), bois: ['panneau', 'poteau', 'pupitre', ''].includes(q.bois) ? q.bois : 'panneau', rot: nb(q.rot, -360, 360, 0), flip: !!q.flip })), lights: L(f.lights, 200).map((q): Light => ({ x: X(q.x), z: Z(q.z), y: nb(q.y, 0, 12, 1.5), c: nb(q.c, 0, 0xffffff, 0xffe0a0), i: nb(q.i, 0, 30, 8), r: nb(q.r, 1, 20, 6), night: !!q.night })), beacons: L(f.beacons, 9).map(q => ({ x: X(q.x), z: Z(q.z), id: mapid(q.id) || f.id })),
    spawn: { x: X(f.spawn?.x), z: Z(f.spawn?.z) }, zones: {}, triggers: L(f.triggers, 200).filter(q => /^[\w-]{1,60}$|^msg:/.test(q.run)).map(q => ({ x: X(q.x), z: Z(q.z), w: nb(q.w, .2, 60, 1), d: nb(q.d, .2, 60, 1), run: txt(q.run, 600), ...(q.cond ? { cond: txt(q.cond, 120) } : {}), ...(q.once ? { once: txt(q.once, 80) } : {}) })) };
  for (const k in f.zones ?? {}) if (+k > 0 && +k < 256 && ID.test(f.zones[k])) m.zones[+k] = f.zones[k]; if (sols.includes(f.void)) m.void = G(f.void);
  if (f.pont && Array.isArray(f.ponts)) { m.pont = etend(f.pont, n, 'pont'); m.ponts = L(f.ponts, 60).map(q => ({ x: X(q.x), z: Z(q.z), w: nb(q.w, 1, 9, 3), d: nb(q.d, 1, 9, 7), axe: q.axe === 'eo' ? 'eo' as const : 'ns' as const })); } if (f.glisse) { m.glisse = etend(f.glisse, n, 'pentes').map(v => v > 4 ? 0 : v); m.sauts = L(f.sauts, 400).filter(q => dir(q.dir)).map(q => ({ x: Math.floor(X(q.x)), z: Math.floor(Z(q.z)), dir: q.dir })); }
  if (f.flow) m.flow = Float32Array.from(etend(f.flow, n * 2, 'courant'), v => (v - 128) / 127); if (Array.isArray(f.toits)) m.toits = f.toits.slice(0, 60).map((v: any) => Math.floor(nb(v, 0, n - 1)));
  if (f.tables) { m.tables = {}; for (const k in f.tables) if (ID.test(k) && !k.startsWith('__')) m.tables[k] = L(f.tables[k], 60).filter(e => possede(BY, e.sp)).map((e): Enc => { const a = lv(e.lv?.[0]); return { sp: e.sp, w: nb(e.w, 1, 100, 10), lv: [a, Math.max(a, lv(e.lv?.[1]))], libre: true, ...(e.eau ? { eau: true } : {}) }; }); }
  if (f.dresseurs) { m.dresseurs = {}; for (const k in f.dresseurs) if (ID.test(k) && !k.startsWith('__')) { const d = f.dresseurs[k] ?? {}; m.dresseurs[k] = { nom: txt(d.nom, 40) || 'Dresseur', look: allure(d.look) ? d.look : 'fermier', team: (Array.isArray(d.team) ? d.team : []).filter((q: any) => possede(BY, q?.[0])).slice(0, 6).map((q: any): [string, number] => [q[0], lv(q[1])]), ai: Math.floor(nb(d.ai, 1, 3)), or: Math.floor(nb(d.or, 0, 99999)), intro: txt(d.intro, 400), fin: txt(d.fin, 400), apres: txt(d.apres, 400) } as Trainer; if (!m.dresseurs[k].team.length) m.dresseurs[k].team = [['Grignotin', 5]]; } }
  const en = L(f.enigmes, 300).filter(q => SORTES.includes(q.sorte)).map((q, i): Enigme => ({ id: mapid(q.id) || f.id + '_e' + i, sorte: q.sorte, x: X(q.x), z: Z(q.z), ...((ASPECTS as any)[q.sorte]?.includes(q.aspect) ? { aspect: q.aspect } : {}), ...(q.si ? { si: txt(q.si, 200) } : {}), ...(dir(q.dir) ? { dir: q.dir } : {}), ...(q.pli === 1 || q.pli === 0 ? { pli: q.pli } : {}), ...(q.txt ? { txt: txt(q.txt, 400) } : {}) })); if (en.length) m.enigmes = en;
  if (f.heure !== undefined) m.heure = nb(f.heure, 0, 23.99, 12); if (ID.test(f.domaine ?? '')) m.domaine = f.domaine; if (f.ombre) m.ombre = nb(f.ombre, 0, .95); if (f.heures) m.heures = L(f.heures, 20).map(q => ({ x: X(q.x), z: Z(q.z), r: nb(q.r, 1, 200, 10), h: nb(q.h, 0, 23.99, 12) }));
  return m;
}
