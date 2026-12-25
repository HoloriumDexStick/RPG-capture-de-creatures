// Construit dist/ : index.html + jeu.js + ressources.js (jouable par double-clic, sans serveur).
import { fileURLToPath } from 'node:url';
import fs from 'node:fs'; import esbuild from 'esbuild';
const R = new URL('../', import.meta.url), p = f => new URL(f, R), b64 = f => fs.readFileSync(p(f)).toString('base64'), dir = d => Object.fromEntries(fs.readdirSync(p(d)).filter(f => f.endsWith('.png')).sort().map(f => [f.slice(0, -4), b64(d + '/' + f)]));
fs.mkdirSync(p('dist/'), { recursive: true });
const pack = { creature: dir('assets/creature'), marche: dir('assets/marche'), human: dir('assets/human'), hd: dir('assets/hd'), ground: b64('assets/ground.png'), build: b64('assets/build.png'), feuilles: b64('assets/feuilles.png'), vox: Object.fromEntries(fs.readdirSync(p('assets/vox')).sort().map(f => [f.slice(0, -5), JSON.parse(fs.readFileSync(p('assets/vox/' + f)))])), details: b64('assets/details.png'), props: b64('assets/props.png'), font: b64('assets/cadran.ttf'), meta: JSON.parse(fs.readFileSync(p('assets/meta.json'))) };
// planches de combat : un fichier par espèce, chargé seulement quand elle entre en scène (balise <script> : fonctionne aussi par double-clic)
const slug = n => n.normalize('NFD').replace(/[^\w]/g, ''), J = f => JSON.parse(fs.readFileSync(p(f))); fs.rmSync(p('dist/nimbes/'), { recursive: true, force: true }); fs.mkdirSync(p('dist/nimbes/')); let po = 0;
for (const n in pack.meta.acteurs) { const t = `(globalThis.NIMBES_PLANCHES??={})[${JSON.stringify(n)}]=${JSON.stringify({ f: b64(`assets/acteur/${n}.png`), d: b64(`assets/acteur/dos_${n}.png`), rf: J(`assets/acteur/${n}.json`), rd: J(`assets/acteur/dos_${n}.json`) })};`; po += t.length; fs.writeFileSync(p(`dist/nimbes/${slug(n)}.js`), t); }
for (const f of ['logo', 'ui', 'icons', 'pictos', 'vignettes']) if (fs.existsSync(p(`assets/${f}.png`))) pack[f] = b64(`assets/${f}.png`);
fs.writeFileSync(p('dist/ressources.js'), 'globalThis.NIMBES_ASSETS=' + JSON.stringify(pack) + ';');
const V = JSON.parse(fs.readFileSync(p('package.json'))).version;
const r = await esbuild.build({ entryPoints: [fileURLToPath(p('src/main.ts'))], bundle: true, minify: true, format: 'iife', target: 'es2021', outfile: fileURLToPath(p('dist/jeu.js')), define: { VERSION: JSON.stringify(V) }, loader: { '.css': 'text' }, legalComments: 'none', metafile: true, logLevel: 'warning' });
fs.writeFileSync(p('dist/index.html'), `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><title>NIMBES — Le Cadran Brisé</title><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;height:100%;background:#0d0a1c;overflow:hidden}</style></head>
<body><script src="ressources.js"></script><script src="jeu.js"></script></body></html>
`);
console.log('v' + V, 'jeu.js', (fs.statSync(p('dist/jeu.js')).size / 1e6).toFixed(2), 'Mo · ressources.js', (fs.statSync(p('dist/ressources.js')).size / 1e6).toFixed(2), 'Mo · nimbes/', (po / 1e6).toFixed(2), 'Mo');
