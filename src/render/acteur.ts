// Jeu d'acteur des Nimbes en combat : clips par espèce (acteurs) ou gestes communs, même interface.
import { PACK, texture, grande, planche } from '../core/assets'; import { app } from '../core/app'; import { Sprite } from './sprite'; import { BY } from '../data/species';
export type Clip = 'idle' | 'tic' | 'tic2' | 'faible' | 'atk' | 'mag' | 'hit' | 'ko' | 'win';
interface C { f: number[]; d: number[]; hit: number }
/** doivent rester accordés à tools/art/frames.mjs (COMMUN, AW, AH, AC) */
const AW = 320, AH = 296, SOL = 44, PPU = 44, COMMUN: Record<Clip, C> = { idle: { f: [0, 1, 2, 3, 4, 5], d: [150, 150, 150, 150, 150, 150], hit: 0 }, tic: { f: [6, 0, 6, 0], d: [90, 120, 90, 60], hit: 0 }, tic2: { f: [6, 0], d: [110, 60], hit: 0 }, faible: { f: [11, 11, 0, 11], d: [420, 380, 120, 300], hit: 0 }, atk: { f: [7, 8, 8, 9], d: [280, 130, 140, 170], hit: 1 }, mag: { f: [7, 7, 8, 9, 9], d: [260, 170, 170, 150, 140], hit: 2 }, hit: { f: [10, 10, 11], d: [70, 190, 170], hit: 0 }, ko: { f: [10, 12, 13], d: [170, 170, 700], hit: 0 }, win: { f: [14, 15], d: [230, 230], hit: 0 } };
/** gestes d'une espèce, lus dans la fiche : tous les gestes communs doivent y être */
/** souffle au repos : la durée d'un cycle suit la taille de l'espèce (m), battements d'ailes compris ; les attaques gardent leur rythme */
const LENT: Partial<Record<Clip, number>> = { tic: 1.3, tic2: 1.3, win: 1.15 };
export function souffle(C: Record<Clip, C>, nom: string) { const g = Math.log2(1 + (BY[nom]?.taille ?? 1)), T = C.idle.d.reduce((a, b) => a + b, 0), but = T < 700 ? Math.min(1750, 720 + 330 * g) : Math.min(3900, 1750 + 700 * g), k = Math.max(1, but / T); return Object.fromEntries((Object.keys(C) as Clip[]).map(c => [c, { ...C[c], d: C[c].d.map(v => Math.round(v * (c === 'idle' ? k : c === 'faible' ? Math.max(1, k * .75) : LENT[c] ?? 1))) }])) as Record<Clip, C>; }
export const clipsDe = (M: any) => Object.fromEntries((Object.keys(COMMUN) as Clip[]).map(k => [k, { f: M[k].d.map((_: number, i: number) => M[k].s + i), d: M[k].d, hit: M[k].hit ?? 0 }])) as Record<Clip, C>;
export class Acteur {
  s!: Sprite; C!: Record<Clip, C>; clip: Clip = 'idle'; i = 0; t = 0; vit = 1; fige = false; private r = 0; private R: number[][] | null = null; private bas = false; private row = 0; private last = performance.now(); private onHit?: () => void; private onEnd?: () => void; private boucle = 0;
  static async cree(nom: string, dos: boolean) {
    const a = new Acteur(), M = PACK.meta.acteurs?.[nom];
    const P = M ? await planche(nom).catch(e => { console.error(e); return null; }) : null;
    if (M && P) { a.C = souffle(clipsDe(M), nom); a.R = dos ? P.rd : P.rf; a.s = new Sprite(await grande(dos ? P.d : P.f), AW, AH, { shadow: 1 }); const r = a.R[a.C.idle.f[0]]; { const [tx, ty] = (M as any)[dos ? 'td' : 'tf'] as [number, number]; a.tx = tx / PPU; a.haut = Math.max((ty + 26) / PPU, Math.min((AH - SOL - r[5]) / PPU, (ty + 58) / PPU)); } a.large = r[2] / PPU; a.s.shadow.scale.set(a.large * .42, a.large * .25, 1); a.neuf = true; }
    else { a.C = souffle(COMMUN, nom); a.row = dos ? 1 : 0; a.s = new Sprite(await texture(PACK.creature[nom]), 128, 128, { pad: 6, stretch: 1.06, shadow: 1 }); a.mesure(128, 128, 6); }
    if (BY[nom]?.arc) a.s.u.uArc.value = dos ? 1 : -1; a.t = Math.random() * 90; a.dessine(); return a;
  }
  /** hauteur du sommet du sprite au repos, en unités : l'auréole s'y pose */
  haut = 2.6; tx = 0; large = 2; /** espèce redessinée : taille propre, un pixel de planche = deux pixels d'écran en 720p */ neuf = false;
  /** à bout de forces : la respiration devient lourde */
  set faible(v: boolean) { if (this.bas === v) return; this.bas = v; if (this.clip === 'idle' || this.clip === 'faible') { this.clip = this.repos; this.i = 0; } }
  private get repos(): Clip { return this.bas ? 'faible' : 'idle'; }
  private mesure(W: number, H: number, pad: number) { const f = this.C.idle.f[0], im = this.s.tex.image as CanvasImageSource, x = f * W, y = this.row * H, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true })!; g.drawImage(im, x, y, W, H, 0, 0, W, H); const d = g.getImageData(0, 0, W, H).data; for (let j = 0; j < H; j++) { let n = 0; for (let i = 0; i < W; i++) if (d[(j * W + i) * 4 + 3] > 128) n++; if (n > 5) { this.haut = (H - pad - j) / 32 * 1.06; return; } } }
  private dessine() { const f = this.C[this.clip].f[this.i]; if (this.R) this.s.cell(this.R[f], AW, AH - SOL, PPU); else this.s.frame(f * 128, this.row * 128); }
  /** joue un clip ; `coup` se résout à l'image d'impact, `fin` à la dernière */
  joue(k: Clip, o: { fige?: boolean; boucle?: number } = {}) { this.onHit?.(); this.onEnd?.(); this.clip = k; this.i = 0; this.t = 0; this.fige = !!o.fige; this.boucle = o.boucle ?? 0; this.last = performance.now(); this.dessine(); const coup = new Promise<void>(ok => { this.onHit = ok; }), fin = new Promise<void>(ok => { this.onEnd = ok; }); if (!this.C[k].hit) this.touche(); return { coup, fin }; }
  private touche() { this.onHit?.(); this.onHit = undefined; }
  /** temps (ms) avant l'image d'impact */
  avant(k: Clip) { return this.C[k].d.slice(0, this.C[k].hit).reduce((a, b) => a + b, 0); }
  reste(k: Clip) { return this.C[k].d.slice(this.C[k].hit).reduce((a, b) => a + b, 0); }
  avance() {
    const n = performance.now(); this.t += Math.min(400, n - this.last) * app.slow * this.vit; this.last = n; const c = this.C[this.clip]; let g = 0;
    while (this.t >= c.d[this.i] && g++ < 40) { this.t -= c.d[this.i]; if (this.i < c.f.length - 1) { this.i++; if (this.i === c.hit) this.touche(); } else { if (this.fige) { this.t = 0; this.fin(); break; } this.i = 0; if (this.clip === this.repos) { if (!this.bas && ++this.r > 1 && Math.random() < .4) { this.clip = Math.random() < .5 ? 'tic' : 'tic2'; this.r = 0; } } else if (this.boucle > 0) this.boucle--; else { this.clip = this.repos; this.fin(); } break; } } this.dessine();
  }
  private fin() { this.touche(); this.onEnd?.(); this.onEnd = undefined; }
  dispose() { this.fin(); this.s.dispose(); }
}
