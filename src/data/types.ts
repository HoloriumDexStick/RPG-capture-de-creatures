import type { Phase } from '../render/env';
export type TypeId = 'fauve' | 'seve' | 'braise' | 'onde' | 'roche' | 'rafale' | 'foudre' | 'givre' | 'venin' | 'songe' | 'ombre' | 'lueur' | 'rouage';
/** phase : heure du Cadran qui exalte ce type */
export const TYPES: Record<TypeId, { nom: string; col: string; phase?: Phase; fort: TypeId[]; faible: TypeId[]; nul?: TypeId[] }> = {
  fauve: { nom: 'Fauve', col: '#c49a6c', fort: [], faible: ['roche', 'rouage'] },
  seve: { nom: 'Sève', col: '#5fb04e', phase: 'aube', fort: ['onde', 'roche'], faible: ['seve', 'braise', 'rafale', 'venin'] },
  rafale: { nom: 'Rafale', col: '#7fc8c0', phase: 'aube', fort: ['seve', 'venin'], faible: ['roche', 'foudre', 'rouage'] },
  givre: { nom: 'Givre', col: '#8ad0f0', phase: 'aube', fort: ['seve', 'rafale', 'roche'], faible: ['givre', 'braise', 'onde', 'rouage'] },
  braise: { nom: 'Braise', col: '#f0703a', phase: 'zenith', fort: ['seve', 'givre', 'rouage'], faible: ['braise', 'onde', 'roche'] },
  lueur: { nom: 'Lueur', col: '#f4cf5a', phase: 'zenith', fort: ['ombre', 'songe'], faible: ['lueur', 'braise', 'rouage'] },
  roche: { nom: 'Roche', col: '#a08a78', phase: 'zenith', fort: ['braise', 'rafale', 'foudre'], faible: ['seve', 'roche'] },
  foudre: { nom: 'Foudre', col: '#f8e04a', phase: 'crepuscule', fort: ['onde', 'rafale', 'rouage'], faible: ['foudre', 'seve', 'roche'] },
  venin: { nom: 'Venin', col: '#a05ac0', phase: 'crepuscule', fort: ['seve', 'fauve', 'onde'], faible: ['venin', 'roche', 'rouage'] },
  rouage: { nom: 'Rouage', col: '#b0885a', phase: 'crepuscule', fort: ['givre', 'roche', 'lueur'], faible: ['rouage', 'braise', 'onde'] },
  ombre: { nom: 'Ombre', col: '#5a4a8a', phase: 'nuit', fort: ['songe', 'lueur'], faible: ['ombre', 'fauve'] },
  songe: { nom: 'Songe', col: '#d07ad8', phase: 'nuit', fort: ['fauve', 'venin'], faible: ['songe', 'rouage', 'ombre'] },
  onde: { nom: 'Onde', col: '#4a90e0', phase: 'nuit', fort: ['braise', 'roche'], faible: ['onde', 'seve', 'givre'] },
};
export const TYPE_IDS = Object.keys(TYPES) as TypeId[];
export function efficacite(att: TypeId, def: TypeId[]) { let m = 1; for (const d of def) m *= TYPES[att].fort.includes(d) ? 1.6 : TYPES[att].faible.includes(d) ? .625 : 1; return m; }
