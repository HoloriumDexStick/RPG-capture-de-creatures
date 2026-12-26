// Fond vivant des pages : ciel teinté par l'heure, brumes qui défilent, Grand Cadran qui tourne, étoiles et lueurs qui montent.
import { S } from '../core/state'; import { phaseAt, Phase } from '../render/env';
const W = 320, H = 180, TEINTE: Record<Phase, [string, string, string]> = { aube: ['#4a2f66', '#231a48', '#e89ac0'], zenith: ['#39408a', '#1b1c4c', '#8ab4f0'], crepuscule: ['#55305c', '#221542', '#f09a70'], nuit: ['#262a68', '#110d2c', '#8a8af0'] };
const alea = (n: number) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); }, rgb = (c: string) => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const cache = new Map<Phase, { base: HTMLCanvasElement; brume: HTMLCanvasElement[] }>();
const toile = (w = W, h = H) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
/** bruit périodique en x : la brume défile sans raccord visible */
const bruit = (x: number, y: number, p: number, s: number) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, f = (a: number, b: number) => alea(((a % p + p) % p) * 13.7 + b * 71.3 + s * 311), e = (t: number) => t * t * (3 - 2 * t); return (f(i, j) * (1 - e(u)) + f(i + 1, j) * e(u)) * (1 - e(v)) + (f(i, j + 1) * (1 - e(u)) + f(i + 1, j + 1) * e(u)) * e(v); };
function decor(ph: Phase) {
  let d = cache.get(ph); if (d) return d; const [a, b, k] = TEINTE[ph].map(rgb), base = toile(), g = base.getContext('2d')!, im = g.createImageData(W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const t = Math.min(1, Math.hypot((x - 150) / 230, (y - 50) / 150)), q = Math.floor(t * 14 + ((x + y * 2) % 4) / 4) / 14, o = (y * W + x) * 4; for (let c = 0; c < 3; c++) im.data[o + c] = a[c] + (b[c] - a[c]) * Math.min(1, q); im.data[o + 3] = 255; } g.putImageData(im, 0, 0);
  const brume = [0, 1].map(n => { const c = toile(), G = c.getContext('2d')!, m = G.createImageData(W, H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const v = bruit(x / 40, y / (n ? 26 : 34), 8, n) * .65 + bruit(x / 16, y / 12, 20, n + 5) * .35, e = Math.max(0, v - .5) * 2.4 * (n ? y / H : 1 - y / H * .6), o = (y * W + x) * 4, q = Math.floor(e * 7 + ((x + y) % 2) * .5) / 7; m.data[o] = k[0]; m.data[o + 1] = k[1]; m.data[o + 2] = k[2]; m.data[o + 3] = Math.min(1, q) * (n ? 70 : 52); } G.putImageData(m, 0, 0); return c; });
  cache.set(ph, d = { base, brume }); return d;
}
function peint(g: CanvasRenderingContext2D, t: number) {
  const ph = phaseAt(S.g.hour), { base, brume } = decor(ph), k = TEINTE[ph][2]; g.globalAlpha = 1; g.drawImage(base, 0, 0);
  for (let i = 0; i < 80; i++) { const x = (alea(i) * W + t * (.4 + alea(i + 90) * .9)) % W | 0, y = alea(i + 200) * H | 0, s = .25 + .6 * Math.abs(Math.sin(t * (.4 + alea(i + 7)) + i)); g.globalAlpha = s; g.fillStyle = ['#cfc4ff', '#fff0b0', '#ffffff'][i % 3]; g.fillRect(x, y, 1, 1); if (i % 13 === 0) { g.globalAlpha = s * .6; g.fillRect(x - 1, y, 3, 1); g.fillRect(x, y - 1, 1, 3); } }
  // le Grand Cadran, immense, à demi sorti de l'écran
  const cx = 262, cy = 168, a = t * .035; const pt = (r: number, w: number, c: string, al: number, z = 1) => { g.globalAlpha = al; g.fillStyle = c; g.fillRect(Math.round(cx + Math.cos(w) * r), Math.round(cy + Math.sin(w) * r), z, z); };
  for (const [r, al, sens] of [[128, .34, 1], [121, .16, 1], [92, .22, -1], [54, .2, 1]] as number[][]) for (let i = 0, n = Math.round(r * 6.2832); i < n; i++) if (r !== 92 || i % 6 < 4) pt(r, i / n * 6.2832 + a * sens, k, al);
  for (let i = 0; i < 48; i++) { const w = a + i / 48 * 6.2832, L = i % 12 === 0 ? 14 : i % 4 === 0 ? 8 : 4; for (let q = 0; q < L; q++) pt(119 - q, w, i % 12 === 0 ? '#ffe28a' : k, i % 12 === 0 ? .5 : .28, i % 12 === 0 ? 2 : 1); }
  for (let q = -10; q < 88; q++) pt(q, -t * .11, '#ffe28a', .16, q > 60 ? 1 : 2); for (let q = -8; q < 50; q++) pt(q, t * .02 + 2, '#ffe28a', .13, 2);
  brume.forEach((c, n) => { const x = Math.floor(t * (n ? 5 : -2.6)) % W; g.globalAlpha = 1; g.drawImage(c, x, 0); g.drawImage(c, x + (x > 0 ? -W : W), 0); });
  for (let i = 0; i < 16; i++) { const d = 9 + alea(i + 31) * 9, u = (t / d + alea(i + 60)) % 1, x = alea(i + 77) * W + Math.sin(t * .6 + i * 2) * 9 | 0, y = H + 6 - u * (H + 12) | 0, s = Math.sin(u * Math.PI); g.fillStyle = i % 3 ? '#ffe28a' : k; g.globalAlpha = s * .14; g.fillRect(x - 2, y - 1, 5, 3); g.fillRect(x - 1, y - 2, 3, 5); g.globalAlpha = s * .8; g.fillRect(x, y, 1, 1); }
  const f = t % 11; if (f < .7) for (let q = 0; q < 14; q++) { g.globalAlpha = (1 - q / 14) * (1 - f / .7); g.fillStyle = '#fff'; g.fillRect(40 + alea(Math.floor(t / 11)) * 200 + f * 130 - q * 2 | 0, 12 + f * 46 - q * .7 | 0, 1, 1); }
  g.globalAlpha = 1;
}
/** toile animée à placer en premier enfant d'une page ; elle s'arrête quand la page se ferme ou passe dessous */
export function fond() { const c = toile(), g = c.getContext('2d')!; c.className = 'fond'; let vu = false; const f = () => { if (!c.isConnected) { if (vu) clearInterval(id); return; } vu = true; const L = document.querySelectorAll('.full:not(.ferme)'); if (L[L.length - 1] === c.parentElement) peint(g, performance.now() / 1000); }, id = setInterval(f, 66); peint(g, performance.now() / 1000); return c; }
