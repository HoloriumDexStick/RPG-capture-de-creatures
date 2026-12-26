// Carte du monde : position des régions sur le dessin (640x360 ; assets/monde.png, produit par tools/art/monde.mjs) et routes entre elles.
// `liens` : [région voisine, points de passage…] pour que la route suive la terre. `r` : portée du brouillard levé.
export interface Region { id: string; nom: string; x: number; y: number; r: number; niv: string; liens: [string, ...[number, number][]][] }
/** un pixel de la carte du monde = 2 cases de jeu : chaque lieu y reste petit, le reste du continent garde de la place pour la suite */
export const ECHELLE = 2;
export const REGIONS: Region[] = [
  { id: 'clairval', nom: 'Clairval', x: 210, y: 126, r: 46, niv: '', liens: [['plaine'], ['verger']] },
  { id: 'plaine', nom: 'Plaine des Rosées', x: 208, y: 172, r: 58, niv: '3-6', liens: [['lagune'], ['desert'], ['verger', [236, 156], [258, 146], [286, 150]]] },
  { id: 'verger', nom: 'Vergers de Rosépine', x: 312, y: 122, r: 54, niv: '6-9', liens: [['foret', [352, 124], [374, 132], [384, 152], [394, 180]]] },
  { id: 'foret', nom: 'Sylvombre', x: 438, y: 190, r: 56, niv: '8-16', liens: [['grotte'], ['marais']] },
  { id: 'grotte', nom: 'Grotte des Échos', x: 458, y: 142, r: 32, niv: '12-17', liens: [['cretes']] },
  { id: 'cretes', nom: 'Crêtes d’Ardoise', x: 480, y: 88, r: 58, niv: '15-22', liens: [['neige']] },
  { id: 'desert', nom: 'Désert d’Ambrelune', x: 86, y: 176, r: 62, niv: '20-29', liens: [['volcan', [94, 206], [84, 236]]] },
  { id: 'lagune', nom: 'Côte de Nacre', x: 212, y: 275, r: 66, niv: '19-30', liens: [] },
  { id: 'marais', nom: 'Marais de Fangeline', x: 436, y: 272, r: 60, niv: '25-31', liens: [] },
  { id: 'volcan', nom: 'Mont Fournaise', x: 92, y: 276, r: 58, niv: '32-38', liens: [] },
  { id: 'neige', nom: 'Névé d’Aubegivre', x: 576, y: 92, r: 54, niv: '36-42', liens: [] },
  { id: 'ruines', nom: 'Le Grand Cadran', x: 112, y: 62, r: 34, niv: '42-48', liens: [] },
];
export const REG_OF: Record<string, string> = {};
