// Carte du monde : position des régions sur le dessin (640x360 ; assets/monde.png, produit par tools/art/monde.mjs) et routes entre elles.
// `liens` : [région voisine, points de passage…] pour que la route suive la terre. `r` : portée du brouillard levé.
export interface Region { id: string; nom: string; x: number; y: number; r: number; niv: string; liens: [string, ...[number, number][]][] }
export const REGIONS: Region[] = [
  { id: 'clairval', nom: 'Clairval', x: 208, y: 118, r: 46, niv: '', liens: [['plaine'], ['verger'], ['ruines']] },
  { id: 'plaine', nom: 'Plaine des Rosées', x: 212, y: 184, r: 58, niv: '3-6', liens: [['lagune'], ['desert'], ['verger', [292, 188], [306, 176], [306, 150]]] },
  { id: 'verger', nom: 'Vergers de Rosépine', x: 318, y: 118, r: 54, niv: '6-9', liens: [['foret', [372, 122], [380, 150], [396, 182]]] },
  { id: 'foret', nom: 'Sylvombre', x: 440, y: 184, r: 56, niv: '8-16', liens: [['grotte', [458, 150]], ['marais']] },
  { id: 'grotte', nom: 'Grotte des Échos', x: 456, y: 128, r: 32, niv: '12-17', liens: [['cretes', [458, 104]]] },
  { id: 'cretes', nom: 'Crêtes d’Ardoise', x: 478, y: 82, r: 58, niv: '15-22', liens: [['neige']] },
  { id: 'desert', nom: 'Désert d’Ambrelune', x: 94, y: 182, r: 62, niv: '20-29', liens: [['volcan', [96, 214], [82, 236]]] },
  { id: 'lagune', nom: 'Côte de Nacre', x: 222, y: 264, r: 66, niv: '19-30', liens: [] },
  { id: 'marais', nom: 'Marais de Fangeline', x: 448, y: 264, r: 60, niv: '25-31', liens: [] },
  { id: 'volcan', nom: 'Mont Fournaise', x: 90, y: 268, r: 58, niv: '32-38', liens: [] },
  { id: 'neige', nom: 'Névé d’Aubegivre', x: 566, y: 92, r: 54, niv: '36-42', liens: [] },
  { id: 'ruines', nom: 'Le Grand Cadran', x: 208, y: 64, r: 34, niv: '42-48', liens: [] },
];
export const REG_OF: Record<string, string> = {};
