// Contrôle du placement des meubles d'extérieur : ce qui gêne une porte, cache une façade, déborde d'un talus ou empiète sur un voisin.
const demi = { puits: [.75, .75], banc: [.95, .3], etal: [1.35, .6], charrette: [.95, .45], jardiniere: [.55, .25], statue: [.5, .5], tente: [1.2, .9], meule: [.7, .6], tonneau: [.32, .32], caisse: [.36, .36], sac: [.3, .3], jarre: [.3, .3], brasero: [.4, .4], lanterne: [.25, .25], borne: [.28, .26], torche: [.15, .15], lampion: [.3, .2], flotteurs: [.35, .25], souche_lampe: [.28, .28], oriflamme: [.2, .2], parasol: [.15, .15], casier: [.35, .35], filet: [1, .2], barque: [1.45, .6], epouvantail: [.4, .2], carillon: [.3, .2], nichoir: [.25, .2], cairn: [.35, .3], colonne: [.4, .38], colonne_brisee: [.6, .4], conque: [.75, .75], poteau: [.4, .2], panneau: [.5, .2], phare: [1.2, 1.2], cloche: [.5, .5] };
/** ce qui est assez haut ou assez large pour masquer une maison */
const GROS = new Set(['puits', 'etal', 'charrette', 'statue', 'tente', 'meule', 'conque', 'filet', 'barque', 'colonne', 'parasol']);
const EAU = new Set(['barque', 'filet', 'casier', 'flotteurs']);
export function malPlaces(m) {
  const out = [], K = (x, z) => Math.floor(z) * m.w + Math.floor(x), dans = (x, z) => x >= 0 && z >= 0 && x < m.w && z < m.h, M = m.props.filter(p => demi[p.id]);
  const coins = (p, marge = 0) => { const [a, b] = demi[p.id], s = p.s ?? 1, g = (p.rot ?? 0) * Math.PI / 180, c = Math.cos(g), n = Math.sin(g), L = a * s + marge, l = b * s + marge, r = []; for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) r.push([p.x + c * i * L + n * j * l, p.z - n * i * L + c * j * l]); return r; };
  for (const p of M) {
    const dire = (q, d) => out.push({ map: m.id, id: p.id, x: +p.x.toFixed(2), z: +p.z.toFixed(2), rot: p.rot ?? 0, q, d }), h = m.height[K(p.x, p.z)];
    for (const b of m.buildings) { const f = b.z + b.d, porte = b.x + (b.door ?? Math.floor(b.w / 2)) + .5, [a] = demi[p.id], dx = p.x - porte, dz = p.z - f; if (b.door !== undefined && b.door < 0) continue;
      if (Math.abs(dx) < .75 + a && dz > -.2 && dz < 2.6) dire('devant la porte', `${b.wall} ${b.x},${b.z}`); else if (GROS.has(p.id) && p.x > b.x - .6 && p.x < b.x + b.w + .6 && dz > -.2 && dz < (Math.abs(dx) < 2 ? 5 : 2.2)) dire('masque la façade', `${b.wall} ${b.x},${b.z}`); }
    if (!EAU.has(p.id) && !m.indoor) { const C = coins(p, .14); if (C.some(([x, z]) => !dans(x, z) || m.height[K(x, z)] !== h || m.ramp[K(x, z)] || m.water[K(x, z)] || m.glisse?.[K(x, z)] || m.pont?.[K(x, z)])) dire('au bord d’un talus, de l’eau ou d’un escalier'); }
    if (p.id === 'banc') { if (Math.abs(p.rot ?? 0) > 12) dire('banc vu de bout'); }
    for (const q of M) if (q !== p && M.indexOf(q) > M.indexOf(p)) { const A = coins(p), B = coins(q), X = L => [Math.min(...L.map(v => v[0])), Math.max(...L.map(v => v[0])), Math.min(...L.map(v => v[1])), Math.max(...L.map(v => v[1]))], a = X(A), b = X(B), ox = Math.min(a[1], b[1]) - Math.max(a[0], b[0]), oz = Math.min(a[3], b[3]) - Math.max(a[2], b[2]); if (ox > .12 && oz > .12) dire('empiète', q.id + ' ' + q.x.toFixed(1) + ',' + q.z.toFixed(1)); }
    for (const w of m.warps) if (p.x > w.x - demi[p.id][0] && p.x < w.x + w.w + demi[p.id][0] && p.z > w.z - 1.2 && p.z < w.z + w.d + 1.2) dire('dans un passage', w.to);
  }
  return out;
}
