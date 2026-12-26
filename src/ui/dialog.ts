import { Humeur, h, st, open, close, nav, btn, face, figure, itemIcon, Layer, Kid, refresh, root, scale, VW, VH } from './kit';
import { CFG } from '../core/state'; import { sound } from '../core/audio'; import { pressed } from '../core/input';
let cur: { l: Layer; box: HTMLElement } | null = null;
export const closeDialog = () => { if (cur) { close(cur.l); cur = null; } };
/** expression du portrait, déduite de la réplique */
const SOMBRES = ['eteigneur', 'noctar', 'rival'];
const humeur = (t: string, look: string): Humeur => /hélas|perdu|disparu|désolé|peur|pleur|triste|malade|inquiet|éteint/i.test(t) ? 'peine' : /!/.test(t) ? SOMBRES.includes(look) ? 'colere' : 'joie' : '';
/** affiche une réplique ; look = portrait humain, ou « * » + espèce pour un Nimbe */
const connus = new Map<string, string>();
/** le portrait d'un nom déjà présenté est retrouvé tout seul ; `presente` l'enregistre à l'avance */
export const presente = (nom: string, look: string) => { connus.set(nom, look); };
export function say(name: string | null, text: string, look?: string, hold = false): Promise<void> {
  /* « # » + objet : l'objet reçu est montré en grand */ const ob = look?.[0] === '#' ? look.slice(1) : ''; if (ob) look = undefined; else if (name && look) connus.set(name, look); else if (name) look = connus.get(name); if (cur) { close(cur.l); cur = null; } const po = look && look[0] !== '*' ? face(look, .68, humeur(text, look)) : null; return new Promise(ok => {
    const tx = h('div', 'tx'), nx = h('div', 'nx'), box = h('div', 'dlg fr' + (look || ob ? ' por' : ''), ob ? h('div', 'po obt', itemIcon(ob, 2.5)) : null, look ? h('div', 'po', look[0] === '*' ? figure(look.slice(1), .62) : po!) : null, name ? h('div', 'nm', name) : null, tx, nx); nx.style.display = 'none'; tx.append(h('i', '', text)); let i = 0, t = performance.now(), fin = false; const sp = [38, 24, 14, 0][CFG.texte];
    const all = () => { i = text.length; tx.textContent = text; fin = true; po?.parle(false); nx.style.display = hold ? 'none' : ''; if (hold) done(); }, done = () => { if (l !== cur?.l) return; if (!hold) { close(l); cur = null; } ok(); }, adv = () => { if (!fin) all(); else if (!hold) { sound('curseur'); done(); } };
    po?.parle(sp > 0); const l = open(h('div', 'lay', box), { key: a => { if (a === 'ok' || a === 'annuler') { adv(); return true; } return true; }, tick: () => { if (fin) return; if (!sp) return all(); const n = Math.min(text.length, Math.floor((performance.now() - t) / sp)); if (n > i) { if (n % 3 === 0) sound('texte'); i = n; tx.replaceChildren(text.slice(0, i), h('i', '', text.slice(i))); if (i >= text.length) all(); } } }); cur = { l, box }; box.classList.add('ui-hit'); box.addEventListener('click', adv);
  });
}
export async function ask<T>(name: string | null, text: string, opts: [string, T][], look?: string, cancel?: T): Promise<T> { await say(name, text, look, true); const r = await choose(opts, cancel); closeDialog(); return r; }
/** menu de choix ; `pres` : l'élément cliqué, le menu s'ouvre contre lui */
export function choose<T>(opts: [string, T][], cancel?: T, pres?: HTMLElement): Promise<T> { return new Promise(ok => { const end = (v: T) => { close(l); ok(v); }; const c = h('div', 'cho fr col', opts.map(([t, v]) => btn(t, () => end(v)))); if (cur) c.style.bottom = cur.box.offsetHeight + 14 + 'px'; const l = open(h('div', 'lay', c), { cancel: cancel !== undefined ? () => end(cancel) : undefined }); if (pres?.isConnected) { const R = root.getBoundingClientRect(), q = pres.getBoundingClientRect(), k = scale, w = c.offsetWidth, H = c.offsetHeight, x = (q.right - R.left) / k, gauche = q.width / k > 120 ? x - 26 : x + 3; st(c, { right: 'auto', bottom: 'auto', left: Math.round(gauche + w > VW - 6 ? (q.left - R.left) / k - w - 3 : gauche) + 'px', top: Math.round(Math.max(6, Math.min(VH - H - 6, (q.top - R.top) / k + 4))) + 'px' }); } }); }
export const confirm = (q: string, oui = 'Oui', non = 'Non') => ask(null, q, [[oui, true], [non, false]], undefined, false);
