// Jeu d'acteur des Nimbes en combat : clips par espèce (acteurs) ou gestes communs, même interface.
import { PACK, texture } from '../core/assets'; import { app } from '../core/app'; import { Sprite } from './sprite';
export type Clip = 'idle' | 'tic' | 'atk' | 'mag' | 'hit' | 'ko' | 'win';
interface C { f: number[]; d: number[]; hit: number }
/** doivent rester accordés à tools/art/frames.mjs (COMMUN, AW, AH, AC) */
const AW = 168, AH = 152, AC = 12, COMMUN: Record<Clip, C> = { idle: { f: [0, 1, 2, 3, 4, 5], d: [150, 150, 150, 150, 150, 150], hit: 0 }, tic: { f: [6, 0, 6, 0], d: [90, 120, 90, 60], hit: 0 }, atk: { f: [7, 8, 8, 9], d: [280, 130, 140, 170], hit: 1 }, mag: { f: [7, 7, 8, 9, 9], d: [260, 170, 170, 150, 140], hit: 2 }, hit: { f: [10, 10, 11], d: [70, 190, 170], hit: 0 }, ko: { f: [10, 12, 13], d: [170, 170, 700], hit: 0 }, win: { f: [14, 15], d: [230, 230], hit: 0 } };
export class Acteur {
  s!: Sprite; C!: Record<Clip, C>; clip: Clip = 'idle'; i = 0; t = 0; vit = 1; fige = false; private r = 0; private w = 128; private row = 0; private last = performance.now(); private onHit?: () => void; private onEnd?: () => void; private boucle = 0;
  static async cree(nom: string, dos: boolean) {
    const a = new Acteur(), M = PACK.meta.acteurs?.[nom];
    if (M && PACK.acteur[nom]) { a.C = Object.fromEntries(Object.entries(M).map(([k, q]) => [k, { f: q.d.map((_, i) => q.s + i), d: q.d, hit: q.hit ?? 0 }])) as Record<Clip, C>; const n = M.win.s + M.win.d.length; a.w = AW; a.row = dos ? Math.ceil(n / AC) : 0; a.s = new Sprite(await texture(PACK.acteur[nom]), AW, AH, { pad: 14, stretch: 1.06, shadow: 1 }); a.mesure(AW, AH, 14); }
    else { a.C = COMMUN; a.row = dos ? 1 : 0; a.s = new Sprite(await texture(PACK.creature[nom]), 128, 128, { pad: 6, stretch: 1.06, shadow: 1 }); a.mesure(128, 128, 6); }
    a.t = Math.random() * 90; a.dessine(); return a;
  }
  /** hauteur du sommet du sprite au repos, en unités : l'auréole s'y pose */
  haut = 2.6;
  private mesure(W: number, H: number, pad: number) { const f = this.C.idle.f[0], im = this.s.tex.image as CanvasImageSource, x = this.w === AW ? (f % AC) * W : f * W, y = (this.w === AW ? Math.floor(f / AC) + this.row : this.row) * H, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true })!; g.drawImage(im, x, y, W, H, 0, 0, W, H); const d = g.getImageData(0, 0, W, H).data; for (let j = 0; j < H; j++) { let n = 0; for (let i = 0; i < W; i++) if (d[(j * W + i) * 4 + 3] > 128) n++; if (n > 5) { this.haut = (H - pad - j) / 32 * 1.06; return; } } }
  private dessine() { const f = this.C[this.clip].f[this.i]; if (this.w === AW) this.s.frame((f % AC) * AW, (Math.floor(f / AC) + this.row) * AH); else this.s.frame(f * 128, this.row * 128); }
  /** joue un clip ; `coup` se résout à l'image d'impact, `fin` à la dernière */
  joue(k: Clip, o: { fige?: boolean; boucle?: number } = {}) { this.onHit?.(); this.onEnd?.(); this.clip = k; this.i = 0; this.t = 0; this.fige = !!o.fige; this.boucle = o.boucle ?? 0; this.last = performance.now(); this.dessine(); const coup = new Promise<void>(ok => { this.onHit = ok; }), fin = new Promise<void>(ok => { this.onEnd = ok; }); if (!this.C[k].hit) this.touche(); return { coup, fin }; }
  private touche() { this.onHit?.(); this.onHit = undefined; }
  /** temps (ms) avant l'image d'impact */
  avant(k: Clip) { return this.C[k].d.slice(0, this.C[k].hit).reduce((a, b) => a + b, 0); }
  reste(k: Clip) { return this.C[k].d.slice(this.C[k].hit).reduce((a, b) => a + b, 0); }
  avance() {
    const n = performance.now(); this.t += Math.min(400, n - this.last) * app.slow * this.vit; this.last = n; const c = this.C[this.clip]; let g = 0;
    while (this.t >= c.d[this.i] && g++ < 40) { this.t -= c.d[this.i]; if (this.i < c.f.length - 1) { this.i++; if (this.i === c.hit) this.touche(); } else { if (this.fige) { this.t = 0; this.fin(); break; } this.i = 0; if (this.clip === 'idle') { if (++this.r > 1 && Math.random() < .34) { this.clip = 'tic'; this.r = 0; } } else if (this.boucle > 0) this.boucle--; else { this.clip = 'idle'; this.fin(); } break; } } this.dessine();
  }
  private fin() { this.touche(); this.onEnd?.(); this.onEnd = undefined; }
  dispose() { this.fin(); this.s.dispose(); }
}
