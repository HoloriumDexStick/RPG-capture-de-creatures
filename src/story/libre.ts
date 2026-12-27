// Personnages écrits dans l'éditeur de cartes : ils parlent, soignent, vendent ou offrent un objet sans une ligne de code.
import { def } from './scripts'; import { S, nbSceaux } from '../core/state'; import { cry } from '../core/audio'; import { fonds } from '../data/butin';
def({
  async perso(g, n) {
    const d = n!.d.dit; if (!d) return; const nom = d.nom || n!.d.creature || 'Voyageur', f = 'don_' + g.w.m.id + '_' + n!.d.id, dire = async (L: string[]) => { for (const t of L) await g.say(nom, t, n!.d.creature ? '*' + n!.d.creature : n!.d.look); };
    if (n!.d.creature) cry(n!.d.creature); if (d.don && S.g.flags[f] && d.apres?.length) return dire(d.apres); await dire(d.phrases);
    if (d.role === 'soigne') return g.gite(n!); if (d.role === 'vend') return g.shop(nom, n!.d.look, d.vend?.length ? d.vend : fonds(nbSceaux()));
    if (d.don && !S.g.flags[f]) { S.g.flags[f] = 1; await g.give(...d.don); }
  },
});
