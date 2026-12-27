// Accès aux ressources embarquées (images et police en base64, voir tools/build.mjs).
import * as THREE from 'three';
export interface Rect { x: number; y: number; w: number; h: number; pad: number }
export interface Vox { n: number; r: number; o: number[]; p: string; d: string; e?: number; c?: number[][] }
interface Pack { cartes?: string[]; vox: Record<string, Vox>; feuilles: string; creature: Record<string, string>; marche: Record<string, string>; /** personnages, et leurs portraits (_p) */ hd: Record<string, string>; /** plans de pièces des modèles à variantes */ pieces: Record<string, string>; ground: string; build: string; details: string; props: string; font: string; logo?: string; meta: { tailles?: Record<string, number[]>; ground: string[]; build: string[]; props: Record<string, number[]>; acteurs: Record<string, Record<string, { s: number; d: number[]; hit?: number }>> } }
export const PACK: Pack = (globalThis as any).NIMBES_ASSETS;
/** planche de combat d'une espèce redessinée : images de face (f) et de dos (d), rectangles rognés [x, y, l, h, ox, oy] */
export interface Planche { f: string; d: string; rf: number[][]; rd: number[][] }
const planches = new Map<string, Promise<Planche>>();
/** charge (une fois) dist/nimbes/<espèce>.js */
export function planche(nom: string): Promise<Planche> { let p = planches.get(nom); if (!p) { p = new Promise((ok, ko) => { const s = document.createElement('script'); s.src = `nimbes/${nom.normalize('NFD').replace(/[^\w]/g, '')}.js`; s.onload = () => { const q = (globalThis as any).NIMBES_PLANCHES?.[nom]; if (q) ok(q); else { planches.delete(nom); ko(new Error('Planche vide : ' + nom)); } }; s.onerror = () => { planches.delete(nom); ko(new Error('Planche introuvable : ' + nom)); }; document.head.append(s); }); planches.set(nom, p); } return p; }
export const url = (b64: string) => 'data:image/png;base64,' + b64;
const imgs = new Map<string, Promise<HTMLImageElement>>();
export function image(b64: string): Promise<HTMLImageElement> {
  let p = imgs.get(b64); if (!p) { p = new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => { imgs.delete(b64); ko(new Error('Image illisible')); }; i.src = url(b64); }); imgs.set(b64, p); if (imgs.size > 160) imgs.delete(imgs.keys().next().value); } return p;
}
const texs = new Map<string, Promise<THREE.Texture>>();
export function pixelTexture(im: TexImageSource | HTMLImageElement, repeat = false) { const t = new THREE.Texture(im as any); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace; t.premultiplyAlpha = false; if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; return t; }
export function texture(b64: string, repeat = false) { const k = (repeat ? 'r' : '') + b64.slice(-60) + b64.length; let p = texs.get(k); if (!p) { p = image(b64).then(i => pixelTexture(i, repeat)); texs.set(k, p); } return p; }
const garde: THREE.Texture[] = [];
/** grande planche de combat : seules les seize dernières restent dans la carte graphique (une planche y pèse jusqu'à 7 Mo) ; une planche plus ancienne y revient d'elle-même */
export async function grande(b64: string) { const t = await texture(b64), i = garde.indexOf(t); if (i >= 0) garde.splice(i, 1); garde.push(t); if (garde.length > 16) garde.shift()!.dispose(); return t; }
export function prop(name: string): Rect { const r = PACK.meta.props[name]; if (!r) throw new Error('Décor inconnu : ' + name); return { x: r[0], y: r[1], w: r[2], h: r[3], pad: r[4] }; }
/** Texture-tableau : une couche par type de sol. */
export async function layers(b64: string, n: number, mips = true) {
  const im = await image(b64), c = document.createElement('canvas'); c.width = 64; c.height = 64 * n; const g = c.getContext('2d', { willReadFrequently: true })!; g.drawImage(im, 0, 0);
  const t = new THREE.DataArrayTexture(new Uint8Array(g.getImageData(0, 0, 64, 64 * n).data.buffer), 64, 64, n); t.format = THREE.RGBAFormat; t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.NearestFilter; t.minFilter = mips ? THREE.NearestMipmapLinearFilter : THREE.NearestFilter; t.generateMipmaps = mips; t.anisotropy = 4; t.needsUpdate = true; return t;
}
export const G = (n: string) => { const i = PACK.meta.ground.indexOf(n); if (i < 0) throw new Error('Sol inconnu : ' + n); return i; };
