// Construit dist/ : index.html + jeu.js + ressources*.js (jouable par double-clic, sans serveur).
import { fileURLToPath } from 'node:url';
import fs from 'node:fs'; import { createHash } from 'node:crypto'; import esbuild from 'esbuild';
const R = new URL('../', import.meta.url), p = f => new URL(f, R), b64 = f => fs.readFileSync(p(f)).toString('base64'), dir = d => Object.fromEntries(fs.readdirSync(p(d)).filter(f => f.endsWith('.png')).sort().map(f => [f.slice(0, -4), b64(d + '/' + f)]));
fs.mkdirSync(p('dist/'), { recursive: true });
const pack = { creature: dir('assets/creature'), marche: dir('assets/marche'), hd: dir('assets/hd'), pieces: dir('dessins/pieces'), ground: b64('assets/ground.png'), build: b64('assets/build.png'), feuilles: b64('assets/feuilles.png'), vox: Object.fromEntries(fs.readdirSync(p('assets/vox')).sort().map(f => [f.slice(0, -5), JSON.parse(fs.readFileSync(p('assets/vox/' + f)))])), details: b64('assets/details.png'), props: b64('assets/props.png'), font: b64('assets/cadran.ttf'), meta: JSON.parse(fs.readFileSync(p('assets/meta.json'))) };
// planches de combat : un fichier par espèce, chargé seulement quand elle entre en scène (balise <script> : fonctionne aussi par double-clic)
const slug = n => n.normalize('NFD').replace(/[^\w]/g, ''), J = f => JSON.parse(fs.readFileSync(p(f))); fs.rmSync(p('dist/nimbes/'), { recursive: true, force: true }); fs.mkdirSync(p('dist/nimbes/')); let po = 0;
for (const n in pack.meta.acteurs) { const t = `(globalThis.NIMBES_PLANCHES??={})[${JSON.stringify(n)}]=${JSON.stringify({ f: b64(`assets/acteur/${n}.png`), d: b64(`assets/acteur/dos_${n}.png`), rf: J(`assets/acteur/${n}.json`), rd: J(`assets/acteur/dos_${n}.json`) })};`; po += t.length; fs.writeFileSync(p(`dist/nimbes/${slug(n)}.js`), t); }
pack.monde = b64('assets/monde.png'); pack.large = b64('assets/large.png'); for (const f of ['logo', 'ui', 'icons', 'pictos', 'vignettes', 'signes', 'nuages', 'vapeur']) if (fs.existsSync(p(`assets/${f}.png`))) pack[f] = b64(`assets/${f}.png`);
// cartes faites avec l'éditeur : tout fichier posé dans cartes/ entre dans le jeu
pack.cartes = fs.existsSync(p('cartes/')) ? fs.readdirSync(p('cartes/')).filter(f => f.endsWith('.json')).sort().map(f => fs.readFileSync(p('cartes/' + f), 'utf8')) : [];
// images des Nimbes et des personnages : plusieurs fichiers de 16 Mo au plus (un hébergeur refuse les fichiers trop gros)
for (const f of fs.readdirSync(p('dist/'))) if (/^ressources.*\.js$/.test(f)) fs.rmSync(p('dist/' + f));
const LOTS = ['creature', 'marche', 'hd'], parts = [[]]; let plein = 0, poids = 0;
for (const k of LOTS) { for (const n in pack[k]) { const t = `A.${k}[${JSON.stringify(n)}]=${JSON.stringify(pack[k][n])};\n`; if (plein + t.length > 16e6) { parts.push([]); plein = 0; } parts.at(-1).push(t); plein += t.length; } pack[k] = {}; }
const fichiers = ['ressources.js', ...parts.map((_, i) => `ressources-${i + 1}.js`)];
fs.writeFileSync(p('dist/ressources.js'), `globalThis.NIMBES_ASSETS=${JSON.stringify(pack)};globalThis.NIMBES_LOTS=${parts.length};`);
parts.forEach((L, i) => fs.writeFileSync(p(`dist/ressources-${i + 1}.js`), `{const A=globalThis.NIMBES_ASSETS;\n${L.join('')}}`)); for (const f of fichiers) poids += fs.statSync(p('dist/' + f)).size;
const V = JSON.parse(fs.readFileSync(p('package.json'))).version;
const colle = (src, out) => esbuild.build({ entryPoints: [fileURLToPath(p(src))], bundle: true, minify: true, format: 'iife', target: 'es2021', outfile: fileURLToPath(p(out)), define: { VERSION: JSON.stringify(V) }, loader: { '.css': 'text' }, legalComments: 'none', logLevel: 'warning' });
await colle('src/main.ts', 'dist/jeu.js'); await colle('src/editeur/main.ts', 'dist/editeur.js');
// page d'explication si un fichier manque ; règles de sécurité : rien ne peut être chargé d'ailleurs ni envoyé ailleurs, seul ce petit script est permis dans la page
const SECOURS = `addEventListener('error',function(e){var s=e.target;if(s&&s.tagName==='SCRIPT'&&s.src&&!/nimbes\\/[^/]*$/.test(s.src))NIMBES_PANNE('Il manque le fichier « '+s.src.split('/').pop()+' ». Garde le dossier « dist » complet, ou télécharge le jeu de nouveau.')},true);function NIMBES_PANNE(t){if(document.getElementById('panne'))return;var d=document.createElement('div');d.id='panne';d.textContent=t;document.body.appendChild(d)}`;
const REGLES = `default-src 'none'; script-src 'self' file: 'sha256-${createHash('sha256').update(SECOURS).digest('base64')}'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; base-uri 'none'; form-action 'none'`;
const page = (nom, titre, script) => fs.writeFileSync(p('dist/' + nom), `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${REGLES}"><title>${titre}</title><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;height:100%;background:#0d0a1c;overflow:hidden}#panne,.perdu::after{position:fixed;inset:0;z-index:99;display:flex;align-items:center;justify-content:center;padding:12vw;text-align:center;font:20px/1.5 'Segoe UI',sans-serif;color:#ffe9b0;background:#0d0a1c}.perdu::after{content:'L’image a été interrompue par l’ordinateur. Le jeu reprend dans un instant…'}</style><script>${SECOURS}</script></head>
<body><noscript>NIMBES a besoin de JavaScript : active-le dans ton navigateur, puis recharge la page.</noscript>${fichiers.map(f => `<script src="${f}"></script>`).join('')}<script src="${script}"></script></body></html>
`);
page('index.html', 'NIMBES — Le Cadran Brisé', 'jeu.js'); page('editeur.html', 'NIMBES — Éditeur de cartes', 'editeur.js');
console.log('v' + V, 'jeu.js', (fs.statSync(p('dist/jeu.js')).size / 1e6).toFixed(2), `Mo · ressources (${fichiers.length} fichiers)`, (poids / 1e6).toFixed(2), 'Mo · nimbes/', (po / 1e6).toFixed(2), 'Mo');
