// Carte du monde : position des régions sur la peinture (640x360, assets/monde.webp) et routes entre elles.
// `liens` : [région voisine, points de passage…] pour que la route suive la terre. `r` : portée du brouillard levé.
export interface Region { id: string; nom: string; x: number; y: number; r: number; niv: string; liens: [string, ...[number, number][]][] }
export const REGIONS: Region[] = [
  { id: 'clairval', nom: 'Clairval', x: 206, y: 84, r: 36, niv: '', liens: [['plaine'], ['verger', [213, 116], [246, 137], [284, 146]], ['ruines']] },
  { id: 'plaine', nom: 'Plaine des Rosées', x: 212, y: 142, r: 50, niv: '3-6', liens: [['lagune', [206, 176], [208, 200]], ['desert', [160, 142]]] },
  { id: 'verger', nom: 'Vergers de Rosépine', x: 322, y: 159, r: 52, niv: '6-9', liens: [['foret', [376, 156], [410, 146]]] },
  { id: 'foret', nom: 'Sylvombre', x: 446, y: 142, r: 54, niv: '8-16', liens: [['grotte'], ['marais', [462, 178]]] },
  { id: 'grotte', nom: 'Grotte des Échos', x: 431, y: 104, r: 26, niv: '12-17', liens: [['cretes']] },
  { id: 'cretes', nom: 'Crêtes d’Ardoise', x: 462, y: 72, r: 58, niv: '15-22', liens: [['neige', [508, 86], [540, 76]]] },
  { id: 'desert', nom: 'Désert d’Ambrelune', x: 104, y: 126, r: 60, niv: '20-29', liens: [['volcan', [112, 170], [120, 196]]] },
  { id: 'lagune', nom: 'Côte de Nacre', x: 244, y: 216, r: 66, niv: '19-30', liens: [] },
  { id: 'marais', nom: 'Marais de Fangeline', x: 492, y: 222, r: 66, niv: '25-31', liens: [] },
  { id: 'volcan', nom: 'Mont Fournaise', x: 118, y: 242, r: 62, niv: '32-38', liens: [] },
  { id: 'neige', nom: 'Névé d’Aubegivre', x: 566, y: 56, r: 62, niv: '36-42', liens: [] },
  { id: 'ruines', nom: 'Le Grand Cadran', x: 206, y: 40, r: 40, niv: '42-48', liens: [] },
];
export const REG_OF: Record<string, string> = {};
