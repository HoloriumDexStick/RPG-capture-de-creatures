// Petit serveur local facultatif : npm start (le jeu s'ouvre aussi directement par double-clic).
import { fileURLToPath } from 'node:url';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const D = fileURLToPath(new URL('../dist/', import.meta.url)), M = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8' }, P = +(process.env.PORT ?? 8080);
http.createServer((q, r) => { const f = path.normalize(path.join(D, decodeURIComponent(q.url.split('?')[0].replace(/\/$/, '/index.html')))); if (!f.startsWith(path.normalize(D)) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404).end('Introuvable'); return; } r.writeHead(200, { 'content-type': M[path.extname(f)] ?? 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(P, '127.0.0.1', () => console.log(`NIMBES : http://localhost:${P}`));
