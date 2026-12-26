// Carte du monde : position des régions sur le dessin (640x360 ; assets/monde.png, produit par tools/art/monde.mjs), réseau des routes et des villes.
// `r` : portée du brouillard levé. `route` : une route entre deux villes, sans Veilleuse.
export interface Region { id: string; nom: string; x: number; y: number; r: number; niv: string; route?: boolean; liens: [string, ...[number, number][]][] }
/** un pixel de la carte du monde = 2 cases de jeu : chaque lieu y reste petit, le reste du continent garde de la place pour la suite */
export const ECHELLE = 2;
export const REGIONS: Region[] = [
  { id: 'clairval', nom: 'Clairval', x: 222, y: 110, r: 46, niv: '', liens: [['plaine'], ['verger']] },
  { id: 'plaine', nom: 'Plaine des Rosées', x: 222, y: 178, r: 58, niv: '3-6', liens: [['lagune'], ['desert'], ['verger', [250, 152], [286, 152]]] },
  { id: 'verger', nom: 'Vergers de Rosépine', x: 316, y: 113, r: 54, niv: '6-9', liens: [['petales']] },
  { id: 'petales', nom: 'Route des Pétales', x: 358, y: 118, r: 40, niv: '8-11', route: true, liens: [['foret', [386, 126], [389, 142], [400, 156], [414, 182]]] },
  { id: 'foret', nom: 'Sylvombre', x: 440, y: 196, r: 56, niv: '8-16', liens: [['grotte'], ['marais', [440, 222]]] },
  { id: 'grotte', nom: 'Grotte des Échos', x: 462, y: 142, r: 32, niv: '12-17', liens: [['cretes', [464, 112]]] },
  { id: 'cretes', nom: 'Crêtes d’Ardoise', x: 462, y: 84, r: 58, niv: '15-22', liens: [['neige', [492, 110], [560, 112]]] },
  { id: 'desert', nom: 'Désert d’Ambrelune', x: 80, y: 176, r: 62, niv: '20-29', liens: [['volcan']] },
  { id: 'lagune', nom: 'Côte de Nacre', x: 222, y: 272, r: 66, niv: '19-30', liens: [] },
  { id: 'marais', nom: 'Marais de Fangeline', x: 440, y: 282, r: 60, niv: '25-31', liens: [] },
  { id: 'volcan', nom: 'Mont Fournaise', x: 80, y: 280, r: 58, niv: '32-38', liens: [] },
  { id: 'neige', nom: 'Névé d’Aubegivre', x: 592, y: 112, r: 54, niv: '36-42', liens: [] },
  { id: 'ruines', nom: 'Le Grand Cadran', x: 112, y: 62, r: 34, niv: '42-48', liens: [] },
];
export const REG_OF: Record<string, string> = {};
