// Contrôle des écrans du jeu : ouvre chaque menu dans une taille de fenêtre donnée, signale tout texte coupé ou qui se chevauche, et photographie. Usage : node tools/ecrans.mjs dossier [1366x768]
import fs from 'node:fs'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright'), [, , dossier = 'ecrans', taille = '1366x768'] = process.argv, [w, h] = taille.split('x').map(Number); fs.mkdirSync(dossier, { recursive: true });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files'] }), p = await b.newPage({ viewport: { width: w, height: h } }); let mal = 0;
p.on('pageerror', e => { mal++; console.log('  ✗ erreur', e.message); });
await p.goto(fileURLToPath(new URL('../dist/index.html', import.meta.url)).replace(/^/, 'file://') + '?map=clairval&x=29.5&z=28.6&h=10&s=seve,roche&dev=Prismosaure:40,Cervorêt:40*,Pangoforge:30,Sélénageoire:28,Chronimbe:50,Zéphalcon:36'); await p.waitForFunction(() => window.ready, null, { timeout: 60000 });
/** texte visible coupé par un cadre, sorti de l'écran, ou posé sur un autre texte du même écran */
const defauts = () => p.evaluate(() => {
  const R = document.querySelector('#ui') ?? document.body, F = [...document.querySelectorAll('.full')].pop() ?? R, D = [], L = [], W = document.createTreeWalker(F, NodeFilter.SHOW_TEXT);
  for (let n = W.nextNode(); n; n = W.nextNode()) {
    const t = n.textContent.trim(), e = n.parentElement; if (!t || !e) continue; const cs = getComputedStyle(e); if (cs.visibility === 'hidden') continue; let op = 1, defile = false; for (let a = e; a && a !== F; a = a.parentElement) { const c = getComputedStyle(a); op *= +c.opacity; if (/auto|scroll/.test(c.overflowY) || a.scrollHeight > a.clientHeight + 40) defile = true; } if (op < .2) continue;
    const g = document.createRange(); g.selectNodeContents(n); for (const r of g.getClientRects()) { if (r.width < 2 || r.height < 2) continue; if (r.left < -1 || r.right > innerWidth + 1 || !defile && (r.top < -1 || r.bottom > innerHeight + 1)) D.push(`hors de l'écran : « ${t.slice(0, 40)} »`);
      for (let a = e; a && a !== F; a = a.parentElement) { const c = getComputedStyle(a); if (c.display === 'inline' || c.overflow === 'visible' && !a.matches('.bt,.fr,.cr,.tu,.dlg')) continue; const q = a.getBoundingClientRect(); if (r.right > q.right + 2 || r.left < q.left - 2 || !defile && (r.bottom > q.bottom + 4 || r.top < q.top - 4)) { D.push(`coupé : « ${t.slice(0, 40)} »`); break; } }
      if (!defile) L.push([r, t, e]); }
  }
  for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const [a, t, e] = L[i], [c, u, f] = L[j]; if (e.contains(f) || f.contains(e)) continue; const X = Math.min(a.right, c.right) - Math.max(a.left, c.left), Y = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top); if (X > 3 && Y > Math.min(a.height, c.height) * .45) D.push(`se chevauchent : « ${t.slice(0, 30)} » et « ${u.slice(0, 30)} »`); }
  return [...new Set(D)];
});
const voir = async nom => { const d = await defauts(); mal += d.length; for (const x of d.slice(0, 6)) console.log(`  ✗ ${taille} ${nom} : ${x}`); await p.screenshot({ path: `${dossier}/${taille}_${nom.normalize('NFD').replace(/[^\w]/g, '')}.png` }); }, touche = async k => { await p.keyboard.down(k); await p.waitForTimeout(60); await p.keyboard.up(k); await p.waitForTimeout(500); };
await p.evaluate(() => { app.post.render = () => { }; /* les menus couvrent tout : inutile de redessiner le paysage */ for (const n of ['Tisonnet', 'Loirgueil', 'Hiboulette']) S.g.dex[n] = { vu: 3, pris: 1 }; Object.assign(S.g.bag, { argent: 4, or: 2, heures: 3, infusion: 2, miel: 1, poussiere: 3 }); S.g.quests.cadran = 5; G.menu(); }); await p.waitForTimeout(700); await voir('Pause');
for (const n of ['Équipe', 'Boîtes', 'Sac', 'Luminaire', 'Carte', 'Journal', 'Réglages']) {
  await p.evaluate(n => [...document.querySelectorAll('.pmn .bt')].find(e => e.textContent.includes(n))?.click(), n); await p.waitForTimeout(900); await voir(n);
  if (n === 'Équipe') { await touche('Enter'); await voir('Équipe choix'); await touche('Enter'); await p.waitForTimeout(500); await voir('Fiche'); await touche('ArrowRight'); await voir('Fiche 2'); await touche('ArrowRight'); await voir('Fiche 3'); }
  for (let k = 0; k < 4 && await p.evaluate(() => document.querySelectorAll('.full').length > 1); k++) await touche('Escape');
}
console.log(`[écrans ${taille}] ${mal ? mal + ' défaut(s)' : 'aucun défaut'}`); await b.close(); process.exit(mal ? 1 : 0);
