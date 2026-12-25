import fs from 'node:fs'; import { PROPS } from './props.mjs'; import { Sculpt, render } from './sculpt.mjs'; import { pose } from './kit.mjs'; import { Img } from './png.mjs';
const N = process.argv[3] ? process.argv.slice(3) : Object.keys(PROPS), im = new Img(1600, 440).fill(120, 150, 118); let x = 4, y = 4, rh = 0;
for (const n of N) { const p = PROPS[n], w = Math.ceil(p.w * 32), h = Math.ceil(p.h * 32), b = new Sculpt(); p.draw(b, pose({})); const s = render(b, { w, h, pitch: 28, scale: 32, base: h - Math.min(14, p.w * 5), outline: !p.soft }), k = 1; if (x + w > 1600) { x = 4; y += rh + 4; rh = 0; } im.blit(s, x, y, k); x += w + 4; rh = Math.max(rh, h); }
console.log(y + rh); fs.writeFileSync(process.argv[2], im.png());
