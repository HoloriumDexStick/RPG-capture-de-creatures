// Carte du monde : position des régions sur le dessin (640x360 ; assets/monde.png, produit par tools/art/monde.mjs), réseau des routes et des villes.
// `r` : portée du brouillard levé. `route` : une route entre deux villes, sans Veilleuse.
export interface Region { id: string; nom: string; x: number; y: number; r: number; niv: string; route?: boolean; liens: [string, ...[number, number][]][] }
/** un pixel de la carte du monde = 2 cases de jeu : chaque lieu y reste petit, le reste du continent garde de la place pour la suite */
export const ECHELLE = 2;
export const REGIONS: Region[] = [
  { id: 'clairval', nom: 'Clairval', x: 222, y: 110, r: 46, niv: '', liens: [['gue'], ['verger']] },
  { id: 'gouffre', nom: 'Le Gouffre', x: 217, y: 62, r: 34, niv: '5-36', liens: [['clairval']] },
  { id: 'gue', nom: 'Route du Vieux Gué', x: 222, y: 143, r: 30, niv: '3-5', route: true, liens: [['plaine']] },
  { id: 'plaine', nom: 'Plaine des Rosées', x: 222, y: 178, r: 58, niv: '3-6', liens: [['saules', [216, 197]], ['dunes'], ['ruchers', [238, 154], [262, 152], [272, 166]]] },
  { id: 'ruchers', nom: 'Route des Ruches', x: 294, y: 146, r: 34, niv: '6-9', route: true, liens: [['verger', [272, 128]], ['rosepine', [310, 130]]] },
  { id: 'verger', nom: 'Vergers de Rosépine', x: 266, y: 112, r: 40, niv: '6-9', route: true, liens: [['rosepine']] },
  { id: 'rosepine', nom: 'Rosépine', x: 318, y: 110, r: 40, niv: '', liens: [['petales']] },
  { id: 'petales', nom: 'Route des Pétales', x: 362, y: 124, r: 40, niv: '8-11', route: true, liens: [['grandmidi', [388, 146], [383, 156]]] },
  { id: 'grandmidi', nom: 'Grand-Midi', x: 407, y: 158, r: 42, niv: '', liens: [['gorge']] },
  { id: 'gorge', nom: 'Route de la Gorge', x: 423, y: 200, r: 34, niv: '9-15', route: true, liens: [['foret']] },
  { id: 'foret', nom: 'Sylvombre', x: 477, y: 204, r: 56, niv: '8-16', liens: [['grotte', [486, 170], [474, 152]], ['futs', [472, 222], [463, 226]]] },
  { id: 'grotte', nom: 'Grotte des Échos', x: 462, y: 142, r: 32, niv: '12-17', liens: [['cretes', [464, 112]]] },
  { id: 'cretes', nom: 'Crêtes d’Ardoise', x: 462, y: 84, r: 58, niv: '15-22', liens: [['neige', [492, 110], [560, 112]]] },
  { id: 'dunes', nom: 'Route des Dunes', x: 144, y: 176, r: 44, niv: '22-27', route: true, liens: [['ambrelune']] },
  { id: 'ambrelune', nom: 'Ambrelune', x: 80, y: 176, r: 48, niv: '', liens: [['scories']] },
  { id: 'scories', nom: 'Route des Scories', x: 76, y: 227, r: 44, niv: '25-32', route: true, liens: [['fournaise']] },
  { id: 'saules', nom: 'Route des Saules', x: 195, y: 212, r: 34, niv: '18-22', route: true, liens: [['saulnoy']] },
  { id: 'saulnoy', nom: 'Saulnoy', x: 234, y: 212, r: 38, niv: '', liens: [['salines'], ['ajoncs']] },
  { id: 'salines', nom: 'Route des Salines', x: 228, y: 240, r: 34, niv: '19-23', route: true, liens: [['lagune']] },
  { id: 'ajoncs', nom: 'Route des Ajoncs', x: 270, y: 230, r: 34, niv: '21-25', route: true, liens: [['belleanse']] },
  { id: 'belleanse', nom: 'Belle-Anse', x: 302, y: 244, r: 40, niv: '', liens: [] },
  { id: 'corniche', nom: 'Route de la Corniche', x: 268, y: 268, r: 34, niv: '23-27', route: true, liens: [['belleanse']] },
  { id: 'lagune', nom: 'Côte de Nacre', x: 222, y: 275, r: 66, niv: '19-30', liens: [['corniche']] },
  { id: 'passe', nom: 'La Passe des Courants', x: 326, y: 300, r: 40, niv: '25-29', route: true, liens: [] },
  { id: 'baie', nom: 'Baie-des-Grues', x: 374, y: 300, r: 42, niv: '25-28', liens: [['grandvent', [383, 284]], ['digues', [402, 304]]] },
  { id: 'digues', nom: 'Route des Digues', x: 420, y: 298, r: 36, niv: '26-29', route: true, liens: [['marais', [436, 294], [446, 280]]] },
  { id: 'futs', nom: 'Route des Grands Fûts', x: 451, y: 230, r: 32, niv: '24-28', route: true, liens: [['carrefour', [444, 240]]] },
  { id: 'carrefour', nom: 'Trois-Chemins', x: 431, y: 253, r: 36, niv: '26-29', liens: [['grandvent', [412, 254]], ['carriers']] },
  { id: 'grandvent', nom: 'Route du Grand Vent', x: 388, y: 262, r: 36, niv: '25-28', route: true, liens: [] },
  { id: 'marais', nom: 'Fangeline', x: 468, y: 288, r: 50, niv: '26-31', liens: [] },
  { id: 'carriers', nom: 'Route des Carriers', x: 462, y: 256, r: 34, niv: '27-30', route: true, liens: [['rochelande']] },
  { id: 'rochelande', nom: 'Rochelande', x: 491, y: 248, r: 34, niv: '28-31', liens: [['cristal']] },
  { id: 'cristal', nom: 'Caverne de Cristal', x: 486, y: 233, r: 22, niv: '29-34', liens: [] },
  { id: 'fournaise', nom: 'Fournaise', x: 70, y: 280, r: 58, niv: '30-36', liens: [] },
  { id: 'neige', nom: 'Névé d’Aubegivre', x: 592, y: 112, r: 54, niv: '36-42', liens: [] },
  { id: 'ruines', nom: 'Le Grand Cadran', x: 112, y: 62, r: 34, niv: '42-48', liens: [] },
];
export const REG_OF: Record<string, string> = {};
