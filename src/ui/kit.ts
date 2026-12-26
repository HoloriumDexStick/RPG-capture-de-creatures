// Kit d'interface : mise à l'échelle, couches modales, navigation clavier/souris/manette unifiée.
import { prismeURL } from '../render/prisme';
import { CFG } from '../core/state';
import CSS from './style.css';
import { PACK, url } from '../core/assets';
import { TYPES, TypeId } from '../data/types'; import { BY } from '../data/species';
import { STATUS, StatusId } from '../data/moves';
import { pressed, mouse } from '../core/input';
import { sound } from '../core/audio';
import { modeleDe } from '../render/variantes';
export let root: HTMLElement; export let scale = 1; export let VW = 640, VH = 360;
export type Kid = Node | string | number | null | undefined | false | Kid[];
export function h(tag: string, cls = '', ...kids: Kid[]): HTMLElement { const [t, id] = tag.split('#'), e = document.createElement(t || 'div'); if (id) e.id = id; if (cls) e.className = cls; add(e, ...kids); return e; }
export function add(e: Node, ...kids: Kid[]) { for (const k of kids) if (Array.isArray(k)) add(e, ...k); else if (k !== null && k !== undefined && k !== false) e.appendChild(k instanceof Node ? k : document.createTextNode(String(k))); return e; }
export const st = (e: HTMLElement, s: Partial<CSSStyleDeclaration>) => { for (const k in s) if (k.startsWith('--')) e.style.setProperty(k, String((s as any)[k])); else (e.style as any)[k] = (s as any)[k]; return e; };
export async function initUI() {
  const ff = new FontFace('Cadran', `url(data:font/ttf;base64,${PACK.font})`); await ff.load(); (document as any).fonts.add(ff); document.head.append(Object.assign(document.createElement('style'), { textContent: CSS })); root = h('div#ui'); document.body.append(root);
  const im = new Image(); im.src = url((PACK as any).ui); await im.decode(); for (let i = 0; i < 6; i++) { const c = document.createElement('canvas'); c.width = c.height = 32; c.getContext('2d')!.drawImage(im, -i * 32, 0); root.style.setProperty('--f' + i, `url(${c.toDataURL()})`); } root.style.setProperty('--vig', `url(${url((PACK as any).vignettes)})`); root.style.setProperty('--pictos', `url(${url((PACK as any).pictos)})`); root.style.setProperty('--signes', `url(${url((PACK as any).signes)})`); /* planche trop lourde pour une variable CSS (2 Mo au plus) : on passe par une adresse courte */ root.style.setProperty('--icons', `url(${courte(url((PACK as any).icons))})`);
  const c = document.createElement('canvas'); c.width = 320; c.height = 180; const g = c.getContext('2d')!; for (let i = 0; i < 90; i++) { g.fillStyle = ['#8a7ad8', '#fff0b0', '#ffffff'][i % 3]; g.globalAlpha = .2 + Math.random() * .6; const x = Math.random() * 320 | 0, y = Math.random() * 180 | 0; g.fillRect(x, y, 1, 1); if (i % 11 === 0) { g.fillRect(x - 1, y, 3, 1); g.fillRect(x, y - 1, 1, 3); } } root.style.setProperty('--stars', `url(${c.toDataURL()})`); addEventListener('resize', fit); fit();
}
/** taille des dialogues : toujours un nombre entier de points d'écran par pixel de la police */
export const taille = () => root.style.setProperty('--dt', 10 * Math.max(1, Math.round((CFG.grand ? 1.45 : 1.05) * scale)) / scale + 'px');
export function fit() { const w = innerWidth, H = innerHeight; scale = Math.max(.75, Math.min(w / 640, H / 360)); scale = scale >= 1 ? Math.floor(scale * 2) / 2 : scale; VW = w / scale; VH = H / scale; st(root, { width: VW + 'px', height: VH + 'px', transform: `scale(${scale})` }); taille(); }
// ---- couches
export interface Layer { el: HTMLElement; cancel?: () => void; sel?: HTMLElement; tick?: () => void; block: boolean; key?: (a: string) => boolean; free?: boolean }
export const layers: Layer[] = [];
export const busy = () => layers.some(l => l.block);
export const topLayer = () => layers[layers.length - 1];
export function open(el: HTMLElement, o: { cancel?: () => void; block?: boolean; key?: Layer['key']; tick?: () => void; first?: HTMLElement; free?: boolean } = {}): Layer { const l: Layer = { el, cancel: o.cancel, block: o.block ?? true, key: o.key, tick: o.tick, free: o.free }; if (l.block && !l.free) topLayer()?.sel?.classList.remove('sel'); root.append(el); layers.push(l); refresh(l, o.first); return l; }
export function close(l: Layer) { const i = layers.indexOf(l); if (i >= 0) layers.splice(i, 1); /* fermeture brève : un double inerte s'efface à la place du calque */ if (l.block && l.el.isConnected && !l.el.classList.contains('sec')) { const g = l.el.cloneNode(true) as HTMLElement; l.el.querySelectorAll('canvas').forEach((c, k) => g.querySelectorAll('canvas')[k].getContext('2d')?.drawImage(c, 0, 0)); g.classList.add('ferme'); g.inert = true; l.el.replaceWith(g); setTimeout(() => g.remove(), 120); } else l.el.remove(); const t = topLayer(); if (t) refresh(t, t.sel?.isConnected ? t.sel : undefined, true); }
const navs = (l: Layer) => [...l.el.querySelectorAll<HTMLElement>('.nav')].filter(e => e.offsetParent !== null);
export function refresh(l: Layer, first?: HTMLElement, quiet = true) { const n = navs(l); if (!n.length) return; const w = first && n.includes(first) ? first : l.sel && n.includes(l.sel) ? l.sel : n[0]; select(l, w, quiet); }
export function select(l: Layer, e: HTMLElement, quiet = false) { if (l.sel !== e) { l.sel?.classList.remove('sel'); if (!quiet) sound('curseur'); } l.sel = e; e.classList.add('sel'); e.scrollIntoView({ block: 'nearest' }); (e as any)._f?.(); }
export function nav(e: HTMLElement, click: () => void, focus?: () => void) { e.classList.add('nav', 'ui-hit'); (e as any)._f = focus; (e as any)._c = click; e.addEventListener('mousemove', () => { const l = layers.find(l => l.el.contains(e)); if (l && l === topLayer() && l.sel !== e && performance.now() - mouse.moved < 60) select(l, e); }); e.addEventListener('click', ev => { ev.stopPropagation(); const l = layers.find(l => l.el.contains(e)); if (l && l === topLayer()) { select(l, e, true); if (!e.classList.contains('off')) sound('ok'); else sound('refus'); click(); } }); return e; }
function move(l: Layer, dx: number, dy: number) { const n = navs(l); if (!n.length) return; const c = l.sel ?? n[0], a = c.getBoundingClientRect(), ax = a.left + a.width / 2, ay = a.top + a.height / 2; let best: HTMLElement | null = null, bd = 1e9, wrap: HTMLElement | null = null, wd = -1e9; for (const e of n) { if (e === c) continue; const b = e.getBoundingClientRect(), x = b.left + b.width / 2 - ax, y = b.top + b.height / 2 - ay; const ov = dx ? Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) : Math.min(a.right, b.right) - Math.max(a.left, b.left), f = dx ? x * dx : y * dy, s = Math.abs(dx ? y : x); if (f > 3) { const d = f + (ov > 2 ? 0 : s * 2.6 + 20); if (d < bd) { bd = d; best = e; } } else if (f < -3 && ov > 2 && -f > wd) { wd = -f; wrap = e; } } const t = best ?? (dy ? wrap : null); if (t) select(l, t); }
let rep = { a: '', t: 0 };
import { held } from '../core/input';
export function updateUI() { const l = topLayer(); if (!l || l.free) return; l.tick?.(); if (layers[layers.length - 1] !== l) return; const now = performance.now(); for (const [a, x, y] of [['haut', 0, -1], ['bas', 0, 1], ['gauche', -1, 0], ['droite', 1, 0]] as [string, number, number][]) { let go = pressed(a); if (go) rep = { a, t: now + 320 }; else if (rep.a === a && held(a) && now > rep.t) { go = true; rep.t = now + 85; } if (go) { if (!l.key?.(a)) move(l, x, y); return; } } if (pressed('ok')) { if (!l.key?.('ok') && l.sel) { sound(l.sel.classList.contains('off') ? 'refus' : 'ok'); (l.sel as any)._c?.(); } return; } for (const a of ['menu', 'carte']) if (l.key && pressed(a) && l.key(a)) return; if (pressed('annuler')) { if (l.key?.('annuler')) return; if (l.cancel) { sound('annuler'); l.cancel(); } } }
// ---- éléments
export const btn = (t: Kid, click: () => void, o: { off?: boolean; focus?: () => void; cls?: string } = {}) => { const e = h('div', 'bt ' + (o.cls ?? '') + (o.off ? ' off' : ''), t); return nav(e, o.off ? () => { } : click, o.focus); };
/** pictogramme 11x11 teinté par la couleur du texte */
/** nom d'un Nimbe ; une robe prismatique a son nom irisé suivi d'une étoile irisée */
export const nomNimbe = (nom: string, prisme?: boolean, cls = 'wh'): Kid[] => prisme ? [h('span', cls.replace('wh', '') + ' pri', nom), Object.assign(st(picto('etoile'), {}), { className: 'pic prs', title: 'Prismatique' })] : [h('span', cls, nom)];
export const picto = (n: string, col = '') => st(h('i', 'pic'), { '--n': (PACK.meta as any).pictos.indexOf(n), ...(col && { color: col }) } as any, );
/** pastille de type : toujours le picto sur sa couleur et le nom écrit, partout dans le jeu */
export const typeTag = (t: TypeId) => { const e = h('span', 'ty', picto(t), TYPES[t].nom); e.style.setProperty('--c', TYPES[t].col); return e; };
export const stTag = (s?: StatusId | null) => s ? st(h('span', 'stt', STATUS[s].nom), { background: STATUS[s].col }) : null;
/** coût en Éclat : une goutte de lumière par point */
export const cout = (n: number) => n ? h('span', 'cou', Array.from({ length: n }, () => h('i'))) : h('span', 'dim', 'Gratuit');
/** case d'information : pictogramme, intitulé, valeur */
export const tuile = (p: string, t: string, ...v: Kid[]) => h('div', 'tu', picto(p, '#e0ae5c'), h('div', 'g1', h('div', 'dim', t), h('div', 'row wh', ...v)));
/** jauge : vie (couleur selon l'état), ou x = expérience, 's' = mesure neutre */
export const bar = (k: number, x: boolean | 's' = false) => { const p = Math.max(0, Math.min(1, k)); return h('div', 'bar' + (x === 's' ? ' s' : x ? ' x' : ''), st(h('i', x ? '' : p < .22 ? 'b' : p < .5 ? 'g' : ''), { width: (p > 0 ? Math.max(1.5, p * 100) : 0) + '%' })); };
const urls = new Map<string, string>();
export function sheetURL(k: 'creature' | 'hd', n: string) { const id = k + n; let u = urls.get(id); if (!u) { const b = atob(PACK[k][n]), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); u = URL.createObjectURL(new Blob([a], { type: 'image/png' })); urls.set(id, u); } return u; }
/** vignette d'un Nimbe (32 px pour k = .5) */
export const icon = (sp: string, k = .5, o: { prisme?: boolean; sil?: boolean } = {}) => { const z = k * 2, i = (PACK.meta as any).vignettes.indexOf(sp), P = !!o.prisme && !o.sil && i >= 0; const e = st(h('div', 'ic' + (o.sil ? ' sil' : '')), i < 0 ? {} : { width: 32 * z + 'px', height: 32 * z + 'px', backgroundSize: `auto ${32 * z}px`, backgroundPosition: P ? '0 0' : `${-32 * z * i}px 0` }); if (P) habille(e, sp, 'vignette'); return e; };
/** pose la robe prismatique sur une image de Nimbe (rien ne s'affiche avant qu'elle soit prête) */
function habille(e: HTMLElement, sp: string, quoi: 'creature' | 'vignette') { const r = prismeURL(sp, quoi); if (r.u) e.style.backgroundImage = `url(${r.u})`; else { e.style.backgroundImage = 'none'; void r.p.then(u => { e.style.backgroundImage = `url(${u})`; }); } }
/** portrait de face animé (128 px × k) */
export function figure(sp: string, k = 1, o: { sil?: boolean; prisme?: boolean; anim?: boolean } = {}) { const e = st(h('div', 'px' + (o.sil ? ' sil' : '')), { width: 128 * k + 'px', height: 128 * k + 'px', backgroundImage: `url(${sheetURL('creature', sp)})`, backgroundSize: `${2048 * k}px ${320 * k}px`, imageRendering: 'pixelated' }); if (o.prisme && !o.sil) habille(e, sp, 'creature'); if (o.anim !== false && !o.sil) { let i = 0; const t = setInterval(() => { if (!e.isConnected && i > 3) { clearInterval(t); return; } i++; e.style.backgroundPosition = `${-(i % 6) * 128 * k}px 0`; }, 190 + 60 * Math.log2(1 + (BY[sp]?.taille ?? 1))); } return e; }
/** portrait animé, buste entier (96 ou 116 sur 112) : cligne, et parle tant que `parle(true)` ; humeur 'joie' | 'peine' | 'colere' */
export type Humeur = '' | 'joie' | 'peine' | 'colere';
export function face(look: string, k = 1, hum: Humeur = '') { if (!PACK.hd[look + '_p']) look = modeleDe(look); if (!PACK.hd[look + '_p']) look = 'fermier'; const L = !look.startsWith('heros') ? 116 : 96, e = st(h('div', 'px'), { width: L * k + 'px', height: 112 * k + 'px', backgroundImage: `url(${sheetURL('hd', look + '_p')})`, backgroundSize: `${12 * L * k}px ${112 * k}px` }); let parle = false, n = 0, cl = 8 + Math.random() * 14; const pose = (i: number) => { e.style.backgroundPosition = `${-L * k * i}px 0`; }, repos = { '': 0, joie: 4, peine: 6, colere: 7 }[hum]; pose(repos); const t = setInterval(() => { if (!e.isConnected && n > 2) return clearInterval(t); n++; if (parle) return pose(hum === 'joie' ? [5, 4][n & 1] : hum && n % 3 === 0 ? repos : [2, 3, 0, 3, 2, 0][n % 6]); if (--cl < 0) { pose(hum ? repos : 1); cl = 14 + Math.random() * 22; } else pose(repos); }, 110); return Object.assign(e, { parle: (v: boolean) => { parle = v; } }); }
const courte = (d: string) => { const [t, b] = d.split(','), s = atob(b), a = new Uint8Array(s.length); for (let i = 0; i < a.length; i++) a[i] = s.charCodeAt(i); return URL.createObjectURL(new Blob([a], { type: t.slice(5, t.indexOf(';')) })); };
/** case d'un objet dans la planche : seize par rangée */
export const caseObjet = (id: string) => { const i = (PACK.meta as any).icons.indexOf(id); return [i % 16, Math.floor(i / 16)]; };
export const itemIcon = (id: string, k = 1) => { const [x, y] = caseObjet(id), n = Math.ceil((PACK.meta as any).icons.length / 16); return st(h('div', 'it'), { backgroundPosition: `${-24 * k * x}px ${-24 * k * y}px`, width: 24 * k + 'px', height: 24 * k + 'px', backgroundSize: `${384 * k}px ${24 * k * n}px` }); };
export const wait = (ms: number) => new Promise<void>(r => setTimeout(r, ms));
export function toast(...k: Kid[]) { root.querySelectorAll('.toast').forEach((e, i) => ((e as HTMLElement).style.top = 26 + (i + 1) * 28 + 'px')); const e = h('div', 'toast pl', ...k); root.append(e); setTimeout(() => e.remove(), 2600); }
/** remplace le contenu d'un élément (ignore null/false) */
export function put(e: Element, ...k: Kid[]) { e.replaceChildren(); add(e, ...k); }

/** somme d'argent, milliers séparés */
/** petit signe peint : monnaie, heures, énergie, anneau, aiguille */
const SIGNES = ['eclat', 'aube', 'zenith', 'crepuscule', 'nuit', 'energie', 'anneau', 'aiguille', 'eclats', 'equipe', 'boites', 'combat', 'sac', 'luminaire', 'carte', 'journal', 'sauver', 'charger', 'reglages', 'titre', 'nature'];
export const signe = (n: string, z = 14) => st(h('i', 'sig'), { width: z + 'px', height: z + 'px', backgroundPosition: `${-SIGNES.indexOf(n) * z}px 0`, backgroundSize: `auto ${z}px` });
export const argent = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, ' ') + ' éclat' + (n > 1 ? 's' : '');
