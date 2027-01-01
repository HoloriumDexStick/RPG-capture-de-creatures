// Générique de fin : il défile devant Clairval, au petit matin. Une touche l'accélère, « retour » le passe.
import { h, st, open, close, figure, wait, nomNimbe } from './kit'; import { S } from '../core/state'; import { nomDe } from '../creatures/creature'; import { SPECIES } from '../data/species'; import { GEN } from './generique-texte';
export function generique(suit: (t: number) => void): Promise<void> {
  return new Promise(async res => {
    const d = Object.values(S.g.dex), T = Math.floor(S.g.time / 60), bloc = (titre: string, L: string[]) => h('div', 'gb', h('div', 'gold big', titre), ...L.map(t => h('div', '', t)));
    const rouleau = h('div', 'rouleau', h('div', 'gt', 'NIMBES'), h('div', 'gs', 'Le Cadran Brisé'), ...GEN.map(([t, L]) => bloc(t, L)),
      h('div', 'gb', h('div', 'gold big', 'Avec toi, jusqu’au matin'), h('div', 'geq', ...S.g.team.map(c => h('div', 'col c', figure(c.sp, 1, { prisme: c.prisme, anim: true }), nomNimbe(nomDe(c), c.prisme, ''))))),
      bloc('Ton voyage', [`${S.g.day} jours passés à Cadrane`, `${T >= 60 ? Math.floor(T / 60) + ' h ' : ''}${T % 60} min, toutes bien à l’heure`, `${d.filter(x => x.vu).length} Nimbes rencontrés, ${d.filter(x => x.pris).length} devenus tes amis, sur ${SPECIES.length}`]), h('div', 'gf', 'Demain, il fera beau.'));
    const el = h('div', 'lay generique', h('div', 'gv'), rouleau); let vite = false, passe = false; const l = open(el, { key: a => { if (a === 'ok') vite = !vite; if (a === 'annuler') passe = true; return true; } });
    await wait(60); const H = rouleau.scrollHeight, V = el.clientHeight, D = H - V * .1, W = 34; let y = 0, t0 = performance.now(); await new Promise<void>(f => { const pas = (t: number) => { const dt = Math.min(.5, (t - t0) / 1000); t0 = t; y += dt * W * (vite ? 5 : 1); st(rouleau, { transform: `translateY(${Math.round(V - y)}px)` }); suit(Math.min(1, y / D)); if (passe || y > D - V * .42) return f(); requestAnimationFrame(pas); }; requestAnimationFrame(pas); });
    if (!passe) await wait(vite ? 900 : 3600); el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 700 }).onfinish = () => { close(l); res(); };
  }); }
