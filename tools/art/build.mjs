// Fabrique les décors et réunit toutes les planches -> assets/ (avec cache et workers). Usage : npm run art
// Les Nimbes, les personnages, les objets et les signes viennent des dessins : nimbe.py, personnage.py, objets.py, interface.py.
import { fileURLToPath } from 'node:url';
import fs from 'node:fs'; import os from 'node:os'; import crypto from 'node:crypto'; import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import { NIMBES } from './frames.mjs'; import { PROPS } from './props.mjs'; import { RUE } from './rue.mjs'; import { ENIGMES } from './enigmes.mjs'; import { ARBRES, FEUILLES, feuillage } from './arbres.mjs'; import { MOBILIER } from './mobilier.mjs';
import { Sculpt, render } from './sculpt.mjs'; import { pose } from './kit.mjs'; import { Img } from './png.mjs'; import { voxelize } from './voxel.mjs';
const root = new URL('../../', import.meta.url), A = new URL('assets/', root), rd = f => fs.readFileSync(new URL(f, import.meta.url), 'utf8');
// décors en volume : tout sauf la végétation basse, qui reste en touffes
const PLAT = new Set(['herbe', 'herbe2', 'herbe_seche', 'herbe_marais', 'herbe_neige', 'herbe_cendre', 'herbe_reve', 'ble']);
/** objets que le monde peut faire pivoter librement : modelés aussi de dos */
const DOS = new Set(['limon', 'raie', 'raie_aile', 'lanterne', 'banc', 'panneau', 'poteau', 'coffre', 'coffre_ouvert', 'tonneau', 'caisse', 'barque', 'casier', 'filet', 'souche', 'roseaux', 'fleurs', 'fleurs_b', 'fleurs_r', 'fougere', 'algues', 'coquillage', 'petits_champi', 'nenuphar', 'miroir', 'oculus']);
/** petite végétation, posée par centaines : grain de 32, comme l'herbe */
const FIN = new Set(['roseaux', 'algues', 'fougere', 'fleurs', 'fleurs_b', 'fleurs_r', 'petits_champi', 'nenuphar', 'coquillage']);
const VOX = {}; for (const n in PROPS) if (!PLAT.has(n)) VOX[n] = { draw: PROPS[n].draw }; for (const n in MOBILIER) VOX[n] = { draw: MOBILIER[n] }; for (const n in RUE) VOX[n] = { draw: RUE[n], rue: 1 }; for (const n in ENIGMES) VOX[n] = { draw: ENIGMES[n], enigme: 1 }; for (const n in ARBRES) VOX[n] = { draw: ARBRES[n].tronc, arbre: 1 };
const PLATS = Object.fromEntries(Object.entries(PROPS).filter(([n]) => PLAT.has(n)));
const jobs = {
  vox: async n => { const S = new Sculpt(); VOX[n].draw(S, pose({})); const v = voxelize(S, { dos: DOS.has(n), res: FIN.has(n) ? 32 : 64, doux: FIN.has(n) }), A = ARBRES[n]; if (A) { v.e = Object.keys(FEUILLES).indexOf(A.essence); v.c = A.cartes().map(([x, y, z, s, N, l, k]) => { const h = Math.hypot(...N) || 1; return [x, y, z, s, N[0] / h, N[1] / h, N[2] / h, l, k].map(q => +q.toFixed(3)); }); } return { png: () => JSON.stringify(v), w: v.n, h: v.d.length }; },
  prop: async n => { const p = PROPS[n], w = Math.ceil(p.w * 32), h = Math.ceil(p.h * 32); return render((() => { const b = new Sculpt(); p.draw(b, pose({})); return b; })(), { w, h, pitch: 28, scale: 32, base: h - Math.min(14, p.w * 5), outline: !p.soft }); },
};
if (!isMainThread) parentPort.on('message', async ([k, n, out]) => { const im = await jobs[k](n); fs.writeFileSync(out, im.png()); parentPort.postMessage([k, n, im.w, im.h]); });
else {
  const base = rd('sculpt.mjs').replace(/^export function (sd|local)/gm, 'function $1') + rd('color.mjs') + rd('kit.mjs'), cf = new URL('.cache.json', A), old = fs.existsSync(cf) ? JSON.parse(fs.readFileSync(cf)) : {}, now = {}, q = [];
  for (const d of ['prop', 'vox']) fs.mkdirSync(new URL(d, A), { recursive: true });
  const add = (k, n, src) => { const h = crypto.createHash('md5').update(base + src).digest('hex').slice(0, 12), f = new URL(`${k}/${n}.${k === 'vox' ? 'json' : 'png'}`, A); now[k + '/' + n] = h; if (old[k + '/' + n] !== h || !fs.existsSync(f)) q.push([k, n, fileURLToPath(f)]); };
  // une planche dont le dessin n'existe plus est retirée
  for (const [d, L] of [['prop', PLATS], ['vox', VOX]]) for (const f of fs.readdirSync(new URL(d + '/', A))) if (!L[f.replace(/\.\w+$/, '')]) fs.unlinkSync(new URL(d + '/' + f, A));
  for (const n in PLATS) add('prop', n, rd('props.mjs').split('export const PROPS')[0] + PROPS[n].draw + PROPS[n].w + PROPS[n].h + PROPS[n].soft);
  const mo = f => rd(f).split(/^export const (?:MOBILIER|ARBRES|PROPS|RUE|ENIGMES)/m)[0]; for (const n in VOX) add('vox', n, rd('voxel.mjs') + (DOS.has(n) ? 'dos' : '') + (FIN.has(n) ? '32doux' : '') + (VOX[n].rue ? mo('rue.mjs') + (/^rocher/.test(n) ? n + (rd('rue.mjs').match(/^  rocher: .*?^  rocher_gres.*?$/ms) ?? '')[0] : '') + RUE[n] : VOX[n].enigme ? mo('enigmes.mjs') + ENIGMES[n] : VOX[n].arbre ? rd('arbres.mjs').replace(/^  \.\.\.E\(.*$/gm, '') + ARBRES[n].tronc + ARBRES[n].cartes + (n === 'palmier' ? rd('palmier.mjs') : n === 'rosier' ? rd('enigmes.mjs') : '') : MOBILIER[n] ? mo('mobilier.mjs') + MOBILIER[n] + (n.startsWith('chaise') ? rd('mobilier.mjs').split('const chaise =')[1] : '') : mo('props.mjs') + VOX[n].draw));
  console.log(q.length, 'planches à produire'); const T = Date.now(); let done = 0;
  await Promise.all(Array.from({ length: Math.min(os.cpus().length, q.length) }, () => new Promise((ok, ko) => { const w = new Worker(new URL(import.meta.url)); let en = ''; const nx = () => { const j = q.shift(); if (j) { en = j[0] + '/' + j[1]; w.postMessage(j); } else { w.terminate(); ok(); } }; w.on("message", ([k, n]) => { done++; old[k + "/" + n] = now[k + "/" + n]; if (done % 8 === 0) fs.writeFileSync(cf, JSON.stringify(old)); nx(); }); w.on('error', e => { console.log('ERREUR', en, e.message); delete now[en]; process.exitCode = 1; ok(); }); nx(); })));
  fs.writeFileSync(cf, JSON.stringify(now, null, 0)); console.log(done, 'faites en', ((Date.now() - T) / 1000).toFixed(1), 's');
}
if (isMainThread) { // étapes rapides : sols, bâtiments, police, atlas des décors
  const { GROUND, BUILD, strip, details } = await import('./ground.mjs'), { ttf } = await import('./font.mjs'), w = (f, d) => fs.writeFileSync(new URL(f, A), d);
  w('ground.png', strip(GROUND).png()); w('build.png', strip(BUILD).png()); w('details.png', details().png()); w('cadran.ttf', ttf()); w('feuilles.png', feuillage().png());
  const { decodeProps } = await import('./atlas.mjs'); const { img, meta } = decodeProps(new URL('prop/', A), PLATS); w('props.png', img.png()); 
  // vignettes : le visage, cadré à la main pour chaque Nimbe (tetes.json : centre x, centre y, côté, dans la première pose), puis cerné
  { const { decodePNG: decode } = await import('./atlas.mjs'), TETES = JSON.parse(fs.readFileSync(new URL('tetes.json', import.meta.url))), N = Object.keys(NIMBES), T = 64, im = new Img(N.length * T, T); N.forEach((n, i) => {
    const s = decode(fs.readFileSync(new URL(`acteur/${n}.png`, A))), [sx, sy, sw, sh] = JSON.parse(fs.readFileSync(new URL(`acteur/${n}.json`, A)))[0], [cx, cy, c] = TETES[n], k = T / c, o = new Img(T, T), pas = 4;
    for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) { let r = 0, g = 0, b = 0, a = 0; for (let q = 0; q < pas; q++) for (let p = 0; p < pas; p++) { const X = Math.floor(cx - c / 2 + (x + (p + .5) / pas) / k), Y = Math.floor(cy - c / 2 + (y + (q + .5) / pas) / k); if (X < 0 || Y < 0 || X >= sw || Y >= sh) continue; const j = ((sy + Y) * s.w + sx + X) * 4, al = s.d[j + 3] / 255; r += s.d[j] * al; g += s.d[j + 1] * al; b += s.d[j + 2] * al; a += al; } if (a / pas / pas > .45) o.set(x, y, r / a | 0, g / a | 0, b / a | 0, 255); }
    im.blit(o, i * T, 0); }); w('vignettes.png', im.png()); }
  const ui = await import('./ui.mjs'); w('ui.png', ui.frames().png()); const { pictos } = await import('./pictos.mjs'), pi = pictos(); w('pictos.png', pi.im.png()); w('logo.png', ui.logo().png());
  const src = (await import('esbuild')).default, ts = await src.build({ entryPoints: [fileURLToPath(new URL('../../src/data/items.ts', import.meta.url))], bundle: true, write: false, format: 'esm' }), { ITEMS } = await import('data:text/javascript;base64,' + Buffer.from(ts.outputFiles[0].contents).toString('base64')), ic = { map: JSON.parse(fs.readFileSync(new URL('icons.ordre.json', A))) }; if (ic.map.join() !== Object.keys(ITEMS).join()) console.warn('Les objets ont changé : relancer python3 tools/art/objets.py'); // icons.png vient des planches peintes : tools/art/objets.py
  // tailles : au repos comme en marche, de face, de dos et de profil, un même Nimbe garde la même stature à l'écran
  const { decodePNG: lirePNG } = await import('./atlas.mjs'), tailles = {}, med = L => L.sort((a, b) => a - b)[L.length >> 1]; for (const n in NIMBES) { const f = new URL(`marche/${n}.png`, A); if (!fs.existsSync(f)) continue; const im = lirePNG(fs.readFileSync(f)), W = im.w / 24, H = im.h / 3, haut = (v, a) => med([0, 1, 2, 3, 4, 5, 6, 7].map(i => { let t = H, b = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (im.d[((v * H + y) * im.w + (a + i) * W + x) * 4 + 3] > 40) { if (y < t) t = y; b = y; } return b - t + 1; })), R = [0, 1, 2].map(v => haut(v, 16)), M = [0, 1, 2].map(v => haut(v, 0)), g = Math.cbrt(R[0] * R[1] * R[2]), k = R.map((h, v) => g / h * (v < 2 ? .985 : 1.02)); tailles[n] = [...k, ...k.map((q, v) => q * (R[v] / M[v]) ** .7)].map(q => +Math.max(.78, Math.min(1.28, q)).toFixed(3)); }
  w('meta.json', JSON.stringify({ tailles,  icons: ic.map, pictos: pi.noms, vignettes: Object.keys(NIMBES), ground: Object.keys(GROUND), build: Object.keys(BUILD), props: meta, acteurs: NIMBES }));
}
