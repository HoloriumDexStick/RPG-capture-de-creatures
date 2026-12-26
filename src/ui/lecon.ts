// Leçon affichée une seule fois : à quoi sert l'Anneau, au moment où l'on voit le premier s'ébrécher.
import { S } from '../core/state'; import { sound } from '../core/audio'; import { h, st, open, close, btn, signe } from './kit';
const anneaux = (n: number, max = 3) => h('div', 'row lan', Array.from({ length: max }, (_, i) => st(signe('anneau', 22), { filter: i < n ? '' : 'grayscale(1) brightness(.5)' })));
export function leconAnneau(): Promise<void> {
  if (S.g.flags.vu_anneau) return Promise.resolve(); S.g.flags.vu_anneau = 1; sound('ok');
  return new Promise(res => {
    const pas = (n: number, t: string, d: string) => h('div', 'row haut', anneaux(n), h('div', 'g1', h('div', 'gold', t), h('div', '', d)));
    const fin = () => { close(l); res(); };
    const l = open(h('div', 'fr lecon', h('div', 'gold big', 'L’Anneau, sa protection'), h('hr'),
      pas(3, 'Tant qu’il tient', 'Il flotte au-dessus de chaque Nimbe. Les petits anneaux à côté de sa vie disent combien de coups il supporte encore.'),
      pas(1, 'Il s’ébrèche', 'Chaque attaque « très efficace » lui en retire un ; deux si son type est à son heure forte.'),
      pas(0, 'Il se brise', 'Le Nimbe est sonné : il ne peut plus agir, il encaisse moitié plus de dégâts et, s’il est sauvage, il se laisse accueillir plus facilement.'),
      h('hr'), h('div', 'dim', 'Le tien fonctionne pareil : change de Nimbe avant qu’il ne se brise.'), h('div', 'row fin', btn('J’ai compris', fin))), { cancel: fin });
  });
}
