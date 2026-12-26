import { Humeur, h, st, open, close, nav, btn, face, figure, Layer, Kid, refresh } from './kit';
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
  if (name && look) connus.set(name, look); else if (name) look = connus.get(name); if (cur) { close(cur.l); cur = null; } const po = look && look[0] !== '*' ? face(look, 1, humeur(text, look)) : null; return new Promise(ok => {
    const tx = h('div', 'tx'), nx = h('div', 'nx'), box = h('div', 'dlg fr' + (look ? ' por' : ''), look ? h('div', 'po', look[0] === '*' ? st(figure(look.slice(1), .68), { left: '-2px' }) : po!) : null, name ? h('div', 'nm', name) : null, tx, nx); nx.style.display = 'none'; tx.append(h('i', '', text)); let i = 0, t = performance.now(), fin = false; const sp = [38, 24, 14, 0][CFG.texte];
    const all = () => { i = text.length; tx.textContent = text; fin = true; po?.parle(false); nx.style.display = hold ? 'none' : ''; if (hold) done(); }, done = () => { if (l !== cur?.l) return; if (!hold) { close(l); cur = null; } ok(); }, adv = () => { if (!fin) all(); else if (!hold) { sound('curseur'); done(); } };
    po?.parle(sp > 0); const l = open(h('div', 'lay', box), { key: a => { if (a === 'ok' || a === 'annuler') { adv(); return true; } return true; }, tick: () => { if (fin) return; if (!sp) return all(); const n = Math.min(text.length, Math.floor((performance.now() - t) / sp)); if (n > i) { if (n % 3 === 0) sound('texte'); i = n; tx.replaceChildren(text.slice(0, i), h('i', '', text.slice(i))); if (i >= text.length) all(); } } }); cur = { l, box }; box.classList.add('ui-hit'); box.addEventListener('click', adv);
  });
}
export async function ask<T>(name: string | null, text: string, opts: [string, T][], look?: string, cancel?: T): Promise<T> { await say(name, text, look, true); const r = await choose(opts, cancel); closeDialog(); return r; }
export function choose<T>(opts: [string, T][], cancel?: T): Promise<T> { return new Promise(ok => { const end = (v: T) => { close(l); ok(v); }; const c = h('div', 'cho fr col', opts.map(([t, v]) => btn(t, () => end(v)))); if (cur) c.style.bottom = cur.box.offsetHeight + 14 + 'px'; const l = open(h('div', 'lay', c), { cancel: cancel !== undefined ? () => end(cancel) : undefined }); }); }
export const confirm = (q: string, oui = 'Oui', non = 'Non') => ask(null, q, [[oui, true], [non, false]], undefined, false);
