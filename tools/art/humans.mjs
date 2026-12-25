// Personnages paramétriques (joueur, PNJ, gardiens). 1 unité ~ 32 px.
import { sin, cos, max, abs, tuft, leaf, mix, TAU } from './kit.mjs';
const SK = ['#f6cfa8', '#e0a878', '#b97a50', '#8a5236', '#f9dcc4'];
export function human(b, a, o) {
  const sk = SK[o.skin ?? 0], top = o.top ?? '#3f6fb0', tr = o.trim ?? '#f2d27a', pa = o.pants ?? '#4a4260', bo = o.boots ?? '#5a3a30', ha = o.hair ?? '#5a3626', w = a.walk, y = .62 + abs(sin(a.t * TAU)) * .03 * w + (1 - w) * a.s * .008, L = o.robe;
  b.sym(s => { const z = sin(a.t * TAU) * s * .15 * w, u = max(0, cos(a.t * TAU) * s) * .07 * w; b.cap([s * .085, y - .1, 0], [s * .09, .16 + u, z], .085, .075, pa, { k: .02 }); b.cap([s * .09, .19 + u, z], [s * .09, .07 + u, z], .085, .08, bo, { k: .01 }); b.ell([s * .09, .055 + u, z + .05], [.08, .055, .12], bo, { k: .02 }); });
  // buste
  b.cap([0, y - .04, 0], [0, y + .2, 0], L ? .2 : .175, .15, top, { k: .03, pat: l => o.stripe && ((l.Y * 9) % 1 + 1) % 1 < .35 ? o.stripe : abs(l.X) < .028 && l.z > 0 && o.open ? o.open : null });
  if (L) b.cyl([0, y - .22, 0], .24, .24, top, { top: .68, r: .03, k: .05, pat: l => l.y < -.78 ? tr : o.open && abs(l.x) < .16 && l.z > 0 ? o.open : null });
  else { b.cyl([0, y - .09, 0], .205, .085, top, { top: .88, r: .02, k: .03, pat: l => l.y < -.4 ? tr : null }); b.tor([0, y + .0, 0], .172, .027, o.belt ?? '#6a4630', { k: .01 }); b.box([0, y + .0, .19], [.035, .032, .015], tr, { r: .008, k: 0 }); }
  if (o.apron) b.fin([[-.12, y + .16, .165], [.12, y + .16, .165], [.15, y - .2, .23], [-.15, y - .2, .23]], .012, o.apron, { k: .01 });
  // bras
  b.sym(s => { const g = sin(a.t * TAU) * -s * .16 * w, h = [s * .25, y - .07 + a.atk * .35 * (s > 0), .04 + g + a.atk * .25 * (s > 0)]; b.cap([s * .165, y + .17, 0], [s * .235, y + .04, g * .5], .075, .068, o.sleeve ?? top, { k: .03 }); b.cap([s * .235, y + .04, g * .5], h, .068, .055, o.short ? sk : o.sleeve ?? top, { k: .02 }); b.ell(h, .06, o.glove ?? sk, { k: .01 }); });
  if (o.cape) { const f = a.s * .03 + w * .08; b.fin([[-.17, y + .24, -.1], [.17, y + .24, -.1], [.27, y - .15, -.21 - f], [.25, y - .4, -.24 - f * 2], [.08, y - .37, -.25 - f * 2], [0, y - .42, -.25 - f * 2], [-.09, y - .37, -.25 - f * 2], [-.25, y - .4, -.24 - f * 2], [-.27, y - .15, -.21 - f]], .03, o.cape, { pat: l => l.e < .035 ? tr : null, k: .03 }); b.sym(s => b.ell([s * .16, y + .21, -.02], [.1, .06, .11], o.cape, { k: .03 })); }
  if (o.scarf) { b.tor([0, y + .245, 0], .115, .055, o.scarf, { k: .02 }); const f = a.s * .05 + w * .1; b.tube([[-.05, y + .24, -.13], [-.1, y + .16 + f, -.26], [-.16, y + .08 + f * 1.5, -.36]], [.05, .06], o.scarf, { k: .02, pat: l => l.t > .8 ? tr : null }); }
  if (o.bag) { b.ell([0, y + .07, -.2], [.15, .16, .09], o.bag, { k: .02 }); b.box([0, y + .12, -.28], [.1, .05, .03], mix(o.bag, '#2a1a20', .3), { k: .01 }); b.sym(s => b.cap([s * .11, y + .24, .05], [s * .12, y + .02, .15], .022, .022, o.bag, { k: 0 })); }
  // tête
  b.at([0, y + .49, .01], [a.s * 1.5, 0, 0], q => {
    q.ell([0, 0, 0], [.225, .22, .21], sk, { k: .04 }); q.sym(s => { q.ell([s * .22, -.03, 0], [.035, .05, .035], sk, { k: .01 }); q.eye([s * .095, -.035, .19], [s * .4, 0, 1], [.044, .062], { col: o.eye ?? '#4a6a9a', st: o.sleepy ? 'closed' : 'cute' }); q.ell([s * .14, -.1, .15], [.03, .018, .02], mix(sk, '#e8705a', .4), { k: .01 }); });
    if (!o.beard) q.mouth([0, -.125, .19], [0, 0, 1], .03); else { q.ell([0, -.15, .1], [.17, .13, .12], o.beard, { k: .04, fur: .15 }); if (o.long) q.cap([0, -.2, .13], [0, -.42, .12], .12, .03, o.beard, { k: .04, fur: .12 }); }
    const H = { k: .04, fur: .1 };
    if (o.hs !== 'bald') { q.ell([0, .06, -.035], [.248, .21, .235], ha, { ...H, pat: undefined }); }
    const cut = () => { q.sym(s => { q.ell([s * .11, .12, .135], [.12, .075, .1], ha, { ...H, rot: [0, 0, s * 24] }); }); };
    switch (o.hs) {
      case 'bald': break;
      case 'spiky': cut(); for (const [x, yy, z, r] of [[0, .3, -.02, 0], [.13, .27, -.06, -28], [-.13, .27, -.06, 28], [.2, .16, -.12, -55], [-.2, .16, -.12, 55], [0, .22, -.2, 0], [.06, .26, .1, -12]]) q.cap([x * .6, yy * .55, z], [x * 1.45, yy * 1.12, z * 1.5], .1, .015, ha, H); break;
      case 'long': cut(); q.cap([0, .02, -.14], [0, -.36 - a.s * .01, -.17 - w * .04], .2, .12, ha, H); q.sym(s => q.cap([s * .2, .05, .03], [s * .2, -.22, .05], .06, .03, ha, H)); break;
      case 'bun': cut(); q.ell([0, .29, -.08], [.12, .11, .12], ha, H); q.cap([.0, .29, -.08], [.17, .36, -.02], .015, .012, tr, { k: 0 }); break;
      case 'tail': cut(); q.tube([[0, .13, -.2], [0, .12, -.36], [a.s * .04 + w * a.s * .05, -.1, -.4], [a.s * .06, -.26, -.36]], t => .06 + .06 * sin(t * 3) + .01, ha, H); q.tor([0, .13, -.24], .05, .025, tr, { rot: [80, 0, 0], k: 0 }); break;
      case 'twin': cut(); q.sym(s => { q.tube([[s * .2, .14, -.06], [s * .36, .14, -.08], [s * .4, -.06, -.08], [s * .36, -.22, -.06]], t => .055 + .05 * sin(t * 3), ha, H); q.ell([s * .22, .14, -.06], .045, tr, { k: 0 }); }); break;
      case 'curly': tuft(q, [0, .13, -.03], .26, 16, ha, { sy: .8, sz: .48, k: .02 }); break;
      case 'mohawk': for (let i = 0; i < 5; i++) { const g = -.5 + i * .5; q.cap([0, cos(g) * .2 + .03, -sin(g) * .2], [0, cos(g) * .42 + .03, -sin(g) * .4 - .03], .06, .02, o.hair2 ?? ha, H); } break;
      default: cut(); q.ell([0, -.03, -.12], [.215, .17, .14], ha, H);
    }
    if (o.hat === 'straw') { q.cyl([0, .13, 0], .4, .018, '#e8c878', { r: .015, pat: l => ((l.x * l.x + l.z * l.z) * 6) % 1 < .3 ? '#c99c4a' : null, k: .01 }); q.ell([0, .16, 0], [.22, .17, .22], '#e8c878', { k: .02, pat: l => l.y < .28 && l.y > 0 ? tr : null }); }
    if (o.hat === 'hood') { q.ell([0, .05, -.05], [.29, .27, .26], o.hatc ?? top, { k: .03, pat: l => l.z > .52 && l.y < .45 && abs(l.x) < .7 ? { c: mix(sk, '#2a1a30', .0), d: 0 } : null }); q.cap([0, .2, -.12], [0, .27, -.33], .15, .03, o.hatc ?? top, { k: .06 }); }
    if (o.hat === 'cap') { q.ell([0, .11, -.02], [.25, .17, .24], o.hatc ?? tr, { k: .02 }); q.ell([0, .09, .2], [.17, .025, .14], mix(o.hatc ?? tr, '#2a1a30', .3), { k: .01, rot: [8, 0, 0] }); }
    if (o.hat === 'wizard') { q.cyl([0, .13, 0], .38, .02, o.hatc ?? top, { r: .018, k: .01 }); q.tube([[0, .14, 0], [0, .38, -.02], [.08 + a.s * .02, .58, -.1], [.2 + a.s * .03, .62, -.16]], [.23, .02], o.hatc ?? top, { k: .02, pat: l => l.t < .16 ? tr : null }); }
    if (o.hat === 'fur') { tuft(q, [0, .13, -.02], .27, 14, o.hatc ?? '#e8e2dc', { sy: .55, sz: .42, k: .02 }); q.sym(s => q.ell([s * .22, -.02, .02], [.07, .13, .08], o.hatc ?? '#e8e2dc', { fur: .2 })); }
    if (o.hat === 'crown') { q.tor([0, .17, 0], .2, .03, tr, { k: 0, gl: .1 }); for (let i = 0; i < 7; i++) { const g = i / 7 * TAU; q.cap([sin(g) * .2, .18, cos(g) * .2], [sin(g) * .23, .31, cos(g) * .23], .035, .006, tr, { k: 0, gl: .1 }); } }
    if (o.hat === 'horns') q.sym(s => q.tube([[s * .17, .16, 0], [s * .34, .24, 0], [s * .36, .42, .04]], [.06, .01], '#efe4c8', { k: .01 }));
    if (o.hat === 'band') { q.tor([0, .07, -.01], .232, .035, o.hatc ?? tr, { k: .01 }); }
    if (o.gog) q.sym(s => q.tor([s * .1, .1, .185], .055, .022, '#8a6a4a', { rot: [80, 0, 0], k: 0 }).ell([s * .1, .1, .19], [.045, .045, .02], '#8fe0e8', { k: 0, gl: .2 }));
    if (o.glasses) q.sym(s => q.tor([s * .095, -.035, .205], .058, .011, '#5a4a5a', { rot: [84, 0, 0], k: 0 }));
    if (o.mask) { q.ell([0, -.03, .06], [.21, .2, .165], o.mask, { k: .01, pat: l => l.y > .25 && abs(l.x) < .15 ? tr : null }); q.eyes.length -= 0; q.sym(s => q.eye([s * .09, -.02, .215], [s * .3, 0, 1], [.045, .03], { st: 'glow', col: o.eye ?? '#c08aff' })); }
  });
  if (o.staff) { const g = -sin(a.t * TAU) * .16 * w, x = .3; b.cap([x, .05, .08 + g], [x, 1.12, .06 + g], .022, .022, '#7a5236', { k: 0 }); if (o.staff === 'lantern') { b.cap([x, 1.12, .06 + g], [x, 1.14, .2 + g], .018, .018, '#7a5236', { k: 0 }); b.ell([x, .99 + a.s * .01, .21 + g], [.065, .08, .065], '#ffd67a', { em: 1, k: 0 }); b.cyl([x, 1.08 + a.s * .01, .21 + g], .06, .02, '#5a4a40', { k: 0 }); } else { b.tor([x, 1.24, .06 + g], .1, .02, tr, { rot: [90, 0, 0], k: 0, gl: .1 }); b.ell([x, 1.24, .06 + g], .05, o.staff, { em: 1, k: 0 }); } }
  if (o.lamp) { const h = [-.25, y - .1, .1 - sin(a.t * TAU) * -.12 * w]; b.cyl([h[0] - .02, h[1] - .13, h[2]], .055, .06, '#ffd67a', { em: 1, r: .02, k: 0 }); b.cyl([h[0] - .02, h[1] - .055, h[2]], .065, .018, '#6a4a3a', { k: 0 }); b.cyl([h[0] - .02, h[1] - .2, h[2]], .065, .018, '#6a4a3a', { k: 0 }); }
}
export const HUMANS = {
  heros_a: { skin: 0, hair: '#7a3f2a', hs: 'spiky', top: '#2f5f8a', trim: '#f0c860', pants: '#3c3a5a', scarf: '#e0533d', bag: '#a8703a', lamp: 1, open: '#e8dcc0' },
  heros_b: { skin: 0, hair: '#e8b04a', hs: 'tail', top: '#2f6a6a', trim: '#f0c860', pants: '#4a3a5a', scarf: '#e0533d', bag: '#a8703a', lamp: 1, open: '#e8dcc0', eye: '#3f8f6a' },
  archiviste: { skin: 1, hair: '#e8e4ee', hs: 'bun', robe: 1, top: '#5b4a8a', trim: '#f0c860', open: '#efe6d2', glasses: 1, cape: '#3c3468' },
  rival: { skin: 2, hair: '#2c2440', hs: 'mohawk', hair2: '#e8e0f4', top: '#8a2f4a', trim: '#e8d8b0', pants: '#2e2a3e', cape: '#4a2038', eye: '#d8943a' },
  mere: { skin: 0, hair: '#7a3f2a', hs: 'long', robe: 1, top: '#c8705a', trim: '#f4e2b8', apron: '#f4ead6' },
  fermier: { skin: 1, hair: '#8a5a34', hs: 'short', top: '#d8c090', trim: '#8a6a3a', pants: '#4a6a8a', hat: 'straw', short: 1, beard: '#8a5a34' },
  enfant_a: { skin: 0, hair: '#d8783a', hs: 'curly', top: '#5aa05a', trim: '#f4e2b8', pants: '#6a4a3a', short: 1, small: 1 },
  enfant_b: { skin: 3, hair: '#2a1a24', hs: 'twin', top: '#e8b84a', trim: '#d8583a', pants: '#5a3a6a', small: 1 },
  ancien: { skin: 0, hair: '#e4e0dc', hs: 'bald', robe: 1, top: '#6a7a5a', trim: '#d8c88a', beard: '#efece4', long: 1, staff: 'lantern' },
  marchand: { skin: 2, hair: '#2a1c20', hs: 'short', top: '#a8503a', trim: '#f0c860', pants: '#5a4030', hat: 'cap', hatc: '#3a7a6a', beard: '#2a1c20', apron: '#e8d2a0' },
  pecheur: { skin: 1, hair: '#c8c0b0', hs: 'short', top: '#4a7a9a', stripe: '#eef2f0', trim: '#e8e0c8', pants: '#3a4a5a', hat: 'cap', hatc: '#e8e4d8', beard: '#d8d2c4' },
  mineur: { skin: 0, hair: '#4a3024', hs: 'short', top: '#7a6a5a', trim: '#c89a4a', pants: '#4a4048', hat: 'cap', hatc: '#e0a83a', beard: '#6a3f28', gog: 1, glove: '#6a4a34' },
  nomade: { skin: 3, hair: '#1c1420', hs: 'short', robe: 1, top: '#e0c08a', trim: '#3a8a9a', hat: 'hood', hatc: '#d8a85a', scarf: '#3a8a9a' },
  sorciere: { skin: 4, hair: '#5a7a4a', hs: 'long', robe: 1, top: '#4a3a5a', trim: '#8ac05a', hat: 'wizard', eye: '#8a5ac0' },
  forgeron: { skin: 3, hair: '#1c1418', hs: 'mohawk', hair2: '#e0502a', top: '#5a4a48', trim: '#e0782a', pants: '#3a3036', apron: '#7a4a30', short: 1, glove: '#4a342c' },
  montagnard: { skin: 4, hair: '#a8b8c8', hs: 'long', top: '#6a8aa8', trim: '#f0ece8', pants: '#4a5068', hat: 'fur', scarf: '#d86a5a' },
  eteigneur: { skin: 4, hair: '#1c1428', robe: 1, top: '#2c2444', trim: '#7a5ac0', hat: 'hood', hatc: '#2c2444', mask: '#e4dcec', cape: '#1e1832', hs: 'bald' },
  noctar: { skin: 4, hair: '#d8d4ec', hs: 'long', robe: 1, top: '#1c1836', trim: '#b89ae8', open: '#4a3a7a', cape: '#120f26', staff: '#a070ff', hat: 'crown', eye: '#a070ff' },
  g_seve: { skin: 2, hair: '#3a6a3a', hs: 'curly', robe: 1, top: '#5a8a4a', trim: '#f0d88a', open: '#e8e0b8', hat: 'horns', staff: '#a8f070', eye: '#5a9a4a' },
  g_roche: { skin: 1, hair: '#8a4a2a', hs: 'mohawk', top: '#8a7a6a', trim: '#e0a84a', pants: '#4a4050', cape: '#a85a3a', beard: '#8a4a2a', glove: '#5a4438' },
  g_onde: { skin: 3, hair: '#4ab0c0', hs: 'twin', robe: 1, top: '#3a7ab0', trim: '#f4f0e0', open: '#8adae0', scarf: '#f0a88a', staff: '#7ae8f8', eye: '#3aa0b0' },
  g_sable: { skin: 2, hair: '#1c1420', hs: 'tail', top: '#e8d0a0', trim: '#e0a030', pants: '#b05a3a', cape: '#d87a3a', hat: 'band', hatc: '#e0a030', eye: '#e0a030' },
  g_venin: { skin: 4, hair: '#7a4a9a', hs: 'bun', robe: 1, top: '#4a5a3a', trim: '#b0e04a', open: '#7a4a8a', hat: 'wizard', hatc: '#5a3a6a', eye: '#a0d040', staff: '#c0f050' },
  g_braise: { skin: 3, hair: '#f0a030', hs: 'spiky', top: '#a83a2a', trim: '#f8c850', pants: '#3a2a34', apron: '#5a3a34', gog: 1, glove: '#4a3430', eye: '#f08030' },
  g_givre: { skin: 4, hair: '#e8f4ff', hs: 'long', robe: 1, top: '#7ab0d8', trim: '#ffffff', open: '#c8e8f8', cape: '#e8f0f8', hat: 'crown', staff: '#b0f0ff', eye: '#5ab0e0' },
};
export default Object.fromEntries(Object.entries(HUMANS).map(([n, o]) => [n, { o, draw: (b, a) => b.at([0, 0, 0], null, q => human(q, a, o), o.small ? .78 : 1) }]));
