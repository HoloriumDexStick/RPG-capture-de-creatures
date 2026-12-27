import { CFG } from './state'; import { initAudio } from './audio';
const down = new Set<string>(), hit = new Map<string, number>(); export const mouse = { x: 0, y: 0, down: false, moved: 0, onUI: false, clicked: false, right: false };
/** l'éditeur de cartes garde le clavier pour lui tant qu'on n'essaie pas la carte */
export const clavier = { actif: true };
let capture: ((c: string) => void) | null = null, wait: (() => void)[] = [], pad: Record<string, boolean> = {}, padAxis = { x: 0, y: 0 };
export const listenKey = (f: ((c: string) => void) | null) => { capture = f; };
const actOf = (c: string) => Object.keys(CFG.keys).filter(a => CFG.keys[a].includes(c));
export function initInput() {
  addEventListener('keydown', e => { if (!clavier.actif) return; initAudio(); if (capture) { e.preventDefault(); const f = capture; capture = null; f(e.code); return; } if ((e.target as any)?.tagName === 'INPUT') { if (e.code !== 'Enter' && e.code !== 'Escape') return; } if (['Tab', 'Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Backspace'].includes(e.code)) e.preventDefault(); if (e.code === 'F11') return; if (!e.repeat) { down.add(e.code); actOf(e.code).forEach(a => hit.set(a, performance.now())); if (e.code === 'Space' && !actOf('Space').length) hit.set('ok', performance.now()); } });
  addEventListener('keyup', e => down.delete(e.code)); addEventListener('blur', () => { down.clear(); mouse.down = false; });
  addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.moved = performance.now(); }); addEventListener('mousedown', e => { if (!clavier.actif) return; initAudio(); mouse.onUI = !!(e.target as HTMLElement).closest?.('.ui-hit'); if (e.button === 0) { mouse.down = !mouse.onUI; mouse.clicked = !mouse.onUI; } if (e.button === 2) hit.set('annuler', performance.now()); }); addEventListener('mouseup', () => { mouse.down = false; }); addEventListener('contextmenu', e => e.preventDefault());
}
const PAD: Record<number, string> = { 0: 'ok', 1: 'annuler', 2: 'courir', 3: 'menu', 9: 'menu', 8: 'carte', 12: 'haut', 13: 'bas', 14: 'gauche', 15: 'droite', 5: 'courir', 4: 'furtif' };
export function pollPad() { const L = navigator.getGamepads?.(), g = L && (Array.from(L).find(p => p?.connected && p.mapping === 'standard') ?? Array.from(L).find(p => p?.connected)); if (!g) { if (padAxis.x || padAxis.y || Object.keys(pad).length) { pad = {}; padAxis = { x: 0, y: 0 }; } /* manette débranchée : plus rien n'est tenu */ return; } const [ax = 0, ay = 0] = g.axes; padAxis.x = Math.abs(ax) > .25 ? ax : 0; padAxis.y = Math.abs(ay) > .25 ? ay : 0; const st: Record<string, boolean> = {}; for (const i in PAD) if (g.buttons[i as any]?.pressed) st[PAD[i as any]] = true; if (padAxis.x < -.6) st.gauche = true; if (padAxis.x > .6) st.droite = true; if (padAxis.y < -.6) st.haut = true; if (padAxis.y > .6) st.bas = true; for (const a in st) if (!pad[a]) { hit.set(a, performance.now()); initAudio(); } pad = st; }
export const held = (a: string) => CFG.keys[a].some(k => down.has(k)) || !!pad[a];
/** vrai une seule fois par appui */
export const pressed = (a: string) => { const t = hit.get(a); if (t === undefined) return false; hit.delete(a); return performance.now() - t < 250; };
export const flush = () => { hit.clear(); mouse.clicked = false; };
export const axis = () => { let x = (held('droite') ? 1 : 0) - (held('gauche') ? 1 : 0), y = (held('bas') ? 1 : 0) - (held('haut') ? 1 : 0); if (padAxis.x || padAxis.y) { x = padAxis.x; y = padAxis.y; } return { x, y }; };
let layout: any = null; (navigator as any).keyboard?.getLayoutMap?.().then((m: any) => layout = m).catch(() => { });
export const keyName = (c: string) => ({ ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', Enter: 'Entrée', Escape: 'Échap', Backspace: 'Retour', ShiftLeft: 'Maj', ShiftRight: 'Maj dr.', ControlLeft: 'Ctrl', Tab: 'Tab', Space: 'Espace' } as any)[c]?.replace(/[↑↓←→]/, (s: string) => ({ '↑': 'Haut', '↓': 'Bas', '←': 'Gauche', '→': 'Droite' } as any)[s]) ?? (layout?.get(c)?.toUpperCase() || c.replace(/^(Key|Digit)/, ''));
