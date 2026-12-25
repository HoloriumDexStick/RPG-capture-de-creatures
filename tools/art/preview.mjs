// Aperçu : node tools/art/preview.mjs sortie.png Nom1 Nom2 ... [--k=3] [--full]
import fs from 'node:fs'; import { loadCreatures, frame } from './frames.mjs'; import { Img } from './png.mjs';
const [out, ...r] = process.argv.slice(2), names = r.filter(x => !x.startsWith('--')), opt = Object.fromEntries(r.filter(x => x.startsWith('--')).map(x => x.slice(2).split('=')));
const all = await loadCreatures(), k = +(opt.k ?? 2), list = names.length ? names : Object.keys(all), full = 'full' in opt, per = full ? 1 : +(opt.per ?? 5);
const cw = full ? 128 * 6 : 'back' in opt ? 256 + 64 : 128, chh = full ? 128 * 2 + 64 : 128, W = Math.min(per, list.length), H = Math.ceil(list.length / per), im = new Img(cw * W * k, chh * H * k).fill(108, 142, 118);
list.forEach((n, i) => { const X = (i % per) * cw * k, Y = (i / per | 0) * chh * k, c = all[n]; if (!c) { console.log('?', n); return; }
  if (full) { for (let f = 0; f < 6; f++) { im.blit(frame(c, 'front', f), X + f * 128 * k, Y, k); im.blit(frame(c, f < 3 ? 'back' : 'atk', f % 3 * 2), X + f * 128 * k, Y + 128 * k, k); im.blit(frame(c, ['wd', 'wu', 'ws'][f >> 1], f % 2), X + f * 64 * k, Y + 256 * k, k); im.blit(frame(c, ['wd', 'wu', 'ws'][f >> 1], 2 + f % 2), X + (f + 6) * 64 * k, Y + 256 * k, k); } }
  else { im.blit(frame(c, 'front', 0), X, Y, k); if ('back' in opt) { im.blit(frame(c, 'back', 0), X + 128 * k, Y, k); im.blit(frame(c, 'wd', 0), X + 256 * k, Y, k); im.blit(frame(c, 'ws', 1), X + 256 * k, Y + 64 * k, k); } } });
fs.writeFileSync(out, im.png());
