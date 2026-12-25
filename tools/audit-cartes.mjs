// Contrôle des décors : objets qui se chevauchent, plantés sur un chemin, dans l'eau, au bord d'une falaise ou devant une porte. Usage : node tools/audit-cartes.mjs [carte]
import fs from 'node:fs'; import { fileURLToPath } from 'node:url'; import esbuild from 'esbuild';

globalThis.location = { search: '' }; (0, eval)(fs.readFileSync(new URL('../dist/ressources.js', import.meta.url), 'utf8'));
const p = f => fileURLToPath(new URL('../' + f, import.meta.url)), out = await esbuild.build({ stdin: { contents: "export * from './src/data/regions'; export * as maps from './src/data/maps'; export { groundY } from './src/world/types'; export * as B from './src/world/builder'", resolveDir: p(''), loader: 'ts' }, bundle: true, write: false, format: 'esm', logLevel: 'error' }), D = await import('data:text/javascript;base64,' + Buffer.from(out.outputFiles[0].contents).toString('base64'));
const G = JSON.parse(fs.readFileSync(p('assets/meta.json'))).ground, only = process.argv[2]; let tot = 0;
for (const id in D.maps.MAPS) { if (only && id !== only) continue; const m = D.maps.getMap(id), L = [], k = (x, z) => Math.floor(z) * m.w + Math.floor(x), P = m.props.filter(q => (q.r ?? 0) > 0); if (only) console.log(Object.keys(m), JSON.stringify(m.props[0]));
  const cat = {}; const add = (c, t) => { (cat[c] ??= []).push(t); tot++; };
  P.forEach((q, i) => { for (const o of P.slice(i + 1)) { const d = Math.hypot(q.x - o.x, q.z - o.z); if (d < (q.r + o.r) * .92 && Math.abs((q.y ?? 0) - (o.y ?? 0)) < .4) add('chevauchement', `${q.id}/${o.id} ${q.x.toFixed(1)},${q.z.toFixed(1)}`); }
    const t = k(q.x, q.z), g = G[m.ground[t]] ?? m.ground[t]; if (m.water[t] && !/nenu|roseau|rocher|pilot|barque|ponton/.test(q.id)) add("dans l'eau", `${q.id} ${q.x.toFixed(1)},${q.z.toFixed(1)}`); if (/chemin|terre|sentier|pave|dalle/.test(g) && /arbre|chene|sapin|pin|bouleau|cerisier|buisson|souche|rocher|champi/.test(q.id)) add('sur un chemin', `${q.id} ${q.x.toFixed(1)},${q.z.toFixed(1)} (${g})`);
    const r = Math.min(.45, q.r), h = m.height[t]; if (!m.indoor) for (const [a, b] of [[r, 0], [-r, 0], [0, r], [0, -r]]) if (m.height[k(q.x + a, q.z + b)] < h || m.ramp[k(q.x + a, q.z + b)]) { add('au bord du vide ou sur un escalier', `${q.id} ${q.x.toFixed(1)},${q.z.toFixed(1)}`); break; }
    for (const w of m.warps) if (q.x > w.x - .3 && q.x < w.x + w.w + .3 && q.z > w.z - .3 && q.z < w.z + w.d + 1.2) add('devant un passage', `${q.id} ${q.x.toFixed(1)},${q.z.toFixed(1)}`); });
  console.log(`${id} (${m.w}×${m.h}, ${m.props.length} objets)`, Object.keys(cat).length ? '' : '✓'); for (const c in cat) console.log(`  ${c} : ${cat[c].length}  ${cat[c].slice(0, only ? 99 : 9).join(' · ')}`); }
console.log(tot, 'points à examiner');
