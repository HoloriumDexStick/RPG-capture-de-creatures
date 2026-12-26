import { RUE } from './rue.mjs';
// Fabrique tous les sprites -> assets/ (avec cache et workers). Usage : npm run art
import { fileURLToPath } from 'node:url';
import fs from 'node:fs'; import os from 'node:os'; import crypto from 'node:crypto'; import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import { loadCreatures, frame, acte, marche, listePoses, metaActeur, vignette, ranger, BF, WF, NC, MW, MH } from './frames.mjs'; import { GENS, GESTES_H, dessiner, portrait } from './pnj.mjs'; import * as etalon from './heros_main.mjs'; import { heros, HUMEURS } from './heros.mjs'; import { Sculpt2, render2 } from './sculpt2.mjs'; import { REPOS } from './anime.mjs'; import { PROPS } from './props.mjs'; import { Sculpt, render } from './sculpt.mjs'; import { pose } from './kit.mjs'; import { Img } from './png.mjs'; import { voxelize } from './voxel.mjs'; import { ARBRES, FEUILLES, feuillage } from './arbres.mjs'; import { MOBILIER } from './mobilier.mjs';
const root = new URL('../../', import.meta.url), A = new URL('assets/', root), rd = f => fs.readFileSync(new URL(f, import.meta.url), 'utf8');
export const HW = 64, HH = 84, PW = 96, PH = 112;
/** personnages déjà passés au nouveau standard */
const ETALON = { heros_a: 1 };
const sculptOf = (d, a) => { const b = new Sculpt(); d.draw(b, a); return b; };
// décors en volume : tout sauf la végétation basse, qui reste en touffes
const PLAT = new Set(['herbe', 'herbe2', 'herbe_seche', 'herbe_marais', 'herbe_neige', 'herbe_cendre', 'herbe_reve', 'ble']);
/** objets que le monde peut faire pivoter librement : modelés aussi de dos */
const DOS = new Set(['limon', 'raie', 'raie_aile', 'lanterne', 'banc', 'panneau', 'poteau', 'coffre', 'coffre_ouvert', 'tonneau', 'caisse', 'barque', 'casier', 'filet', 'souche', 'roseaux', 'fleurs', 'fleurs_b', 'fleurs_r', 'fougere', 'algues', 'coquillage', 'petits_champi', 'nenuphar']);
/** petite végétation, posée par centaines : grain de 32, comme l'herbe */
const FIN = new Set(['roseaux', 'algues', 'fougere', 'fleurs', 'fleurs_b', 'fleurs_r', 'petits_champi', 'nenuphar', 'coquillage']);
const VOX = {}; for (const n in PROPS) if (!PLAT.has(n) && !RUE[n]) VOX[n] = { draw: PROPS[n].draw }; for (const n in MOBILIER) VOX[n] = { draw: MOBILIER[n] }; for (const n in RUE) VOX[n] = { draw: RUE[n], rue: 1 }; for (const n in ARBRES) VOX[n] = { draw: ARBRES[n].tronc, arbre: 1 };
/** Nimbes assemblés par tools/art/fin/nimbe.py : leurs planches et leurs durées sont fournies, on ne les recalcule pas */
export const FINS = Object.fromEntries(fs.readdirSync(new URL('acteur/', A)).filter(f => f.endsWith('.meta')).map(f => [f.slice(0, -5).normalize('NFC'), JSON.parse(fs.readFileSync(new URL('acteur/' + f, A)))]));
const TOUT = await loadCreatures(), D = n => TOUT[n.replace('dos_', '')];
const jobs = {
  vox: async n => { const S = new Sculpt(); VOX[n].draw(S, pose({})); const v = voxelize(S, { dos: DOS.has(n), res: FIN.has(n) ? 32 : 64, doux: FIN.has(n) }), A = ARBRES[n]; if (A) { v.e = Object.keys(FEUILLES).indexOf(A.essence); v.c = A.cartes().map(([x, y, z, s, N, l, k]) => { const h = Math.hypot(...N) || 1; return [x, y, z, s, N[0] / h, N[1] / h, N[2] / h, l, k].map(q => +q.toFixed(3)); }); } return { png: () => JSON.stringify(v), w: v.n, h: v.d.length }; },
  creature: async n => { const c = (await loadCreatures())[n], im = new Img(BF * NC, BF * 2 + WF); ['front', 'back'].forEach((v, y) => { for (let i = 0; i < NC; i++) im.blit(frame(c, v, i), i * BF, y * BF); }); ['wd', 'wu', 'ws'].forEach((v, k) => { for (let i = 0; i < 4; i++) im.blit(frame(c, v, i), (k * 4 + i) * WF, BF * 2); }); return im; },
  acteur: async n => { const v = n.startsWith('dos_') ? 'back' : 'front', L = listePoses(D(n)).map(a => acte(D(n), v, a)); const R = ranger(L, listePoses(D(n)).map((a, i) => n + ' ' + a.clip + ' ' + i)), im = new Img(R.w, R.h); for (const i of R.pos) { const [x, y, w, h, ox, oy] = R.r[i]; for (let q = 0; q < h; q++) for (let p = 0; p < w; p++) { const s = ((oy + q) * L[i].w + ox + p) * 4, t = ((y + q) * im.w + x + p) * 4; for (let k = 0; k < 4; k++) im.d[t + k] = L[i].d[s + k]; } } fs.writeFileSync(new URL(`acteur/${n}.json`, A), JSON.stringify(R.r)); return im; },
  marche: async n => { const c = (await loadCreatures())[n], im = new Img(MW * 24, MH * 3); ['wd', 'wu', 'ws'].forEach((v, y) => { for (let i = 0; i < 24; i++) im.blit(marche(c, v, i), i * MW, y * MH); }); return im; },
  ico: async n => vignette(D(n)),
  human: async n => { const N = GESTES_H.length, im = new Img(HW * N, HH * 3 + PH); ['s', 'n', 'e'].forEach((v, l) => GESTES_H.forEach((a, i) => (ETALON[n] ? etalon.dessiner(v, etalon.GESTES[i]) : dessiner(n, v, a)).dans(im, i * HW, l * HH))); const E = ETALON[n]; for (let h = 0; h < (E ? HUMEURS.length : 8); h++) (E ? heros(h) : portrait(n, h)).dans(im, h * PW, HH * 3); return im; },
  prop: async n => { const p = PROPS[n], w = Math.ceil(p.w * 32), h = Math.ceil(p.h * 32); return render(sculptOf(p, pose({})), { w, h, pitch: 28, scale: 32, base: h - Math.min(14, p.w * 5), outline: !p.soft }); },
};
if (!isMainThread) parentPort.on('message', async ([k, n, out]) => { const im = await jobs[k](n); fs.writeFileSync(out, im.png()); parentPort.postMessage([k, n, im.w, im.h]); });
else {
  const C = await loadCreatures(), base = rd('sculpt.mjs').replace(/^export function (sd|local)/gm, 'function $1') + rd('color.mjs') + rd('kit.mjs'), cf = new URL('.cache.json', A), old = fs.existsSync(cf) ? JSON.parse(fs.readFileSync(cf)) : {}, now = {}, q = [];
  for (const d of ['ico', 'marche', 'acteur', 'creature', 'human', 'prop', 'vox']) fs.mkdirSync(new URL(d, A), { recursive: true });
  const add = (k, n, src) => { const h = crypto.createHash('md5').update(base + src).digest('hex').slice(0, 12), f = new URL(`${k}/${n}.${k === 'vox' ? 'json' : 'png'}`, A); now[k + '/' + n] = h; if (old[k + '/' + n] !== h || !fs.existsSync(f)) q.push([k, n, fileURLToPath(f)]); };
  // Le fichier entier entre dans la clé : une aide locale modifiée invalide ses créatures.
  const files = {}; for (const f of fs.readdirSync(new URL('creatures/', import.meta.url))) for (const n of Object.keys((await import(new URL('creatures/' + f, import.meta.url))).default)) files[n] = rd('creatures/' + f).split(/^export default/m)[0];
  const mot = ['sculpt2.mjs', 'anime.mjs', 'squelette.mjs', 'moteur/sdf.c'].map(rd).join('');
  // espèces redessinées : la clé couvre le moteur, le squelette, les aides du fichier et le dessin ; les gestes ne touchent que les planches de combat
  const cle = n => mot + rd('especes/' + C[n].fichier).split(/^export default/m)[0] + C[n].draw + C[n].ech;
  for (const n in C) if (!FINS[n]) add('creature', n, C[n].v2 ? 'c1' + cle(n) : 'v1' + files[n] + C[n].draw + C[n].fill);
  for (const n in C) if (!FINS[n]) add('ico', n, 'i1' + (C[n].v2 ? cle(n) + C[n].vig : files[n] + C[n].draw));
  for (const n in C) if (C[n].v2 && !FINS[n]) { for (const k of ['', 'dos_']) add('acteur', k + n, 'a1' + cle(n) + JSON.stringify(C[n].clips)); add('marche', n, 'm1' + cle(n) + JSON.stringify(C[n].clips.idle)); }
  const hs = ['trait', 'corps', 'visage', 'pnj', 'pnj2'].map(f => rd(f + '.mjs')).join(''); for (const n in GENS) add('human', n, ETALON[n] ? 'h4' + ['plume', 'heros', 'heros_main'].map(f => rd(f + '.mjs')).join('') : 'h3' + hs);
  for (const n in PROPS) add('prop', n, rd('props.mjs').split('export const PROPS')[0] + (n === 'palmier' ? rd('palmier.mjs') : '') + PROPS[n].draw + PROPS[n].w + PROPS[n].h + PROPS[n].soft);
  const mo = f => rd(f).split(/^export const (?:MOBILIER|ARBRES|PROPS|RUE)/m)[0]; for (const n in VOX) add('vox', n, rd('voxel.mjs') + (DOS.has(n) ? 'dos' : '') + (FIN.has(n) ? '32doux' : '') + (VOX[n].rue ? mo('rue.mjs') + (/^rocher/.test(n) ? n + (rd('rue.mjs').match(/^  rocher: .*?^  rocher_gres.*?$/ms) ?? '')[0] : '') + RUE[n] : VOX[n].arbre ? rd('arbres.mjs').replace(/^  \.\.\.E\(.*$/gm, '') + ARBRES[n].tronc + ARBRES[n].cartes + (n === 'palmier' ? rd('palmier.mjs') : '') : MOBILIER[n] ? mo('mobilier.mjs') + MOBILIER[n] + (n.startsWith('chaise') ? rd('mobilier.mjs').split('const chaise =')[1] : '') : mo('props.mjs') + VOX[n].draw));
  console.log(q.length, 'planches à produire'); const T = Date.now(); let done = 0;
  await Promise.all(Array.from({ length: Math.min(os.cpus().length, q.length) }, () => new Promise((ok, ko) => { const w = new Worker(new URL(import.meta.url)); const nx = () => { const j = q.shift(); if (j) w.postMessage(j); else { w.terminate(); ok(); } }; w.on("message", ([k, n]) => { done++; old[k + "/" + n] = now[k + "/" + n]; if (done % 8 === 0) fs.writeFileSync(cf, JSON.stringify(old)); nx(); }); w.on('error', e => { console.log('ERREUR', e.message); ok(); }); nx(); })));
  fs.writeFileSync(cf, JSON.stringify(now, null, 0)); console.log(done, 'faites en', ((Date.now() - T) / 1000).toFixed(1), 's');
}
if (isMainThread) { // étapes rapides : sols, bâtiments, police, atlas des décors
  const { GROUND, BUILD, strip, details } = await import('./ground.mjs'), { ttf } = await import('./font.mjs'), w = (f, d) => fs.writeFileSync(new URL(f, A), d);
  w('ground.png', strip(GROUND).png()); w('build.png', strip(BUILD).png()); w('details.png', details().png()); w('cadran.ttf', ttf()); w('feuilles.png', feuillage().png());
  const { decodeProps } = await import('./atlas.mjs'); const { img, meta } = decodeProps(new URL('prop/', A), PROPS); w('props.png', img.png()); 
  // vignettes : le visage, cadré à la main pour chaque Nimbe (tetes.json : centre x, centre y, côté, dans la première pose), puis cerné
  { const { decodePNG: decode } = await import('./atlas.mjs'), TETES = JSON.parse(fs.readFileSync(new URL('tetes.json', import.meta.url))), N = Object.keys(TOUT), T = 64, im = new Img(N.length * T, T); N.forEach((n, i) => {
    const s = decode(fs.readFileSync(new URL(`acteur/${n}.png`, A))), [sx, sy, sw, sh] = JSON.parse(fs.readFileSync(new URL(`acteur/${n}.json`, A)))[0], [cx, cy, c] = TETES[n], k = T / c, o = new Img(T, T), pas = 4;
    for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) { let r = 0, g = 0, b = 0, a = 0; for (let q = 0; q < pas; q++) for (let p = 0; p < pas; p++) { const X = Math.floor(cx - c / 2 + (x + (p + .5) / pas) / k), Y = Math.floor(cy - c / 2 + (y + (q + .5) / pas) / k); if (X < 0 || Y < 0 || X >= sw || Y >= sh) continue; const j = ((sy + Y) * s.w + sx + X) * 4, al = s.d[j + 3] / 255; r += s.d[j] * al; g += s.d[j + 1] * al; b += s.d[j + 2] * al; a += al; } if (a / pas / pas > .45) o.set(x, y, r / a | 0, g / a | 0, b / a | 0, 255); }
    im.blit(o, i * T, 0); }); w('vignettes.png', im.png()); }
  const ui = await import('./ui.mjs'); w('ui.png', ui.frames().png()); const { pictos } = await import('./pictos.mjs'), pi = pictos(); w('pictos.png', pi.im.png()); w('logo.png', ui.logo().png());
  const src = (await import('esbuild')).default, ts = await src.build({ entryPoints: [fileURLToPath(new URL('../../src/data/items.ts', import.meta.url))], bundle: true, write: false, format: 'esm' }), { ITEMS } = await import('data:text/javascript;base64,' + Buffer.from(ts.outputFiles[0].contents).toString('base64')), ic = { map: JSON.parse(fs.readFileSync(new URL('icons.ordre.json', A))) }; if (ic.map.join() !== Object.keys(ITEMS).join()) console.warn('Les objets ont changé : relancer python3 tools/art/fin/objets.py'); // icons.png vient des planches peintes : tools/art/fin/objets.py
  // tailles : au repos comme en marche, de face, de dos et de profil, un même Nimbe garde la même stature à l'écran
  const { decodePNG: lirePNG } = await import('./atlas.mjs'), tailles = {}, med = L => L.sort((a, b) => a - b)[L.length >> 1]; for (const n in TOUT) { const f = new URL(`marche/${n}.png`, A); if (!fs.existsSync(f)) continue; const im = lirePNG(fs.readFileSync(f)), W = im.w / 24, H = im.h / 3, haut = (v, a) => med([0, 1, 2, 3, 4, 5, 6, 7].map(i => { let t = H, b = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (im.d[((v * H + y) * im.w + (a + i) * W + x) * 4 + 3] > 40) { if (y < t) t = y; b = y; } return b - t + 1; })), R = [0, 1, 2].map(v => haut(v, 16)), M = [0, 1, 2].map(v => haut(v, 0)), g = Math.cbrt(R[0] * R[1] * R[2]), k = R.map((h, v) => g / h * (v < 2 ? .985 : 1.02)); tailles[n] = [...k, ...k.map((q, v) => q * (R[v] / M[v]) ** .7)].map(q => +Math.max(.78, Math.min(1.28, q)).toFixed(3)); }
  w('meta.json', JSON.stringify({ tailles,  icons: ic.map, pictos: pi.noms, vignettes: Object.keys(TOUT), ground: Object.keys(GROUND), build: Object.keys(BUILD), props: meta, acteurs: Object.fromEntries(Object.entries(await loadCreatures()).filter(([n, c]) => c.v2 || FINS[n]).map(([n, c]) => [n, FINS[n] ?? metaActeur(c)])) }));
}
