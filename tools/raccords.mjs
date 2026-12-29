// Contrôle des raccords : node tools/raccords.mjs dossier [carte…] — photos rapprochées de chaque carte, par pans de 46 × 28 cases, en plein jour et grottes éclairées. À regarder une par une avant toute livraison.
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import esbuild from 'esbuild';
const R = path.resolve(import.meta.dirname, '..'), { chromium } = createRequire(import.meta.url)('playwright'), [, , sortie = 'raccords', ...voulu] = process.argv; fs.mkdirSync(sortie, { recursive: true });
globalThis.window = globalThis; globalThis.location = { search: '' }; globalThis.NIMBES_ASSETS = { meta: JSON.parse(fs.readFileSync(R + '/assets/meta.json', 'utf8')), cartes: [] };
const o = await esbuild.build({ stdin: { contents: "export * from './src/data/maps'", resolveDir: R, loader: 'ts' }, bundle: true, write: false, format: 'esm', logLevel: 'error' }), D = await import('data:text/javascript;base64,' + Buffer.from(o.outputFiles[0].contents).toString('base64'));
const L = voulu.length ? voulu : Object.keys(D.MAPS).filter(i => { const m = D.getMap(i); return !m.indoor || m.dark; });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files'] });
const photo = ({ cx, cz, dark }) => {
  const c = app.cur, k = c.cam, A = 55 * Math.PI / 180, F = 6, d = 46 / k.aspect / 2 / Math.tan(F / 2 * Math.PI / 180), y = 1.5, X = 36; c.camera = () => { }; k.fov = F; k.near = d - 60; k.far = d + 60; k.position.set(cx, y + Math.sin(A) * d, cz + Math.cos(A) * d); k.lookAt(cx, y, cz); k.updateProjectionMatrix(); k.updateMatrixWorld(); c.scene.fog = null;
  const s = c.env.sun, v = s.position.clone().sub(s.target.position).normalize(); s.target.position.set(cx, 0, cz); s.position.set(cx, 0, cz).addScaledVector(v, 60); s.target.updateMatrixWorld(); s.updateMatrixWorld(); Object.assign(s.shadow.camera, { left: -X, right: X, top: X, bottom: -X, near: 1, far: 160 }); s.shadow.camera.updateProjectionMatrix(); s.shadow.needsUpdate = true;
  if (dark) { c.env.hemi.intensity = 5; c.env.hemi.color.set('#c8d0ff'); c.env.hemi.groundColor.set('#8a86b0'); } app.post.quality.dof = false; app.post.final.uniforms.vig.value = 0; app.post.render(c.scene, k, 1.08); return app.post.r.domElement.toDataURL('image/jpeg', .9);
};
const une = async id => {
  const m = D.getMap(id), p = await b.newPage({ viewport: { width: 1500, height: 780 } }); p.on('pageerror', e => console.log(id, e.message)); await p.goto(`file://${R}/dist/index.html?map=${id}&x=${m.spawn.x}&z=${m.spawn.z}&h=12&dev=Mousselin:12`); await p.waitForFunction(() => window.ready, null, { timeout: 90000 });
  const nx = Math.ceil(m.w / 44), nz = Math.ceil(m.h / 26); for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const cx = nx > 1 ? 23 + (m.w - 46) * i / (nx - 1) : m.w / 2, cz = nz > 1 ? 13 + (m.h - 26) * j / (nz - 1) : m.h / 2, u = await p.evaluate(photo, { cx, cz, dark: !!m.dark || id === 'lucioles' }); fs.writeFileSync(`${sortie}/${id}_${j}${i}_x${Math.round(cx - 23)}_z${Math.round(cz - 13)}.jpg`, Buffer.from(u.split(',')[1], 'base64')); }
  await p.close(); console.log(id);
};
await Promise.all([0, 1, 2, 3].map(async () => { while (L.length) await une(L.shift()); })); await b.close();
