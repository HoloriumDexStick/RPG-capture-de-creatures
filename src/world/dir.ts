export type Dir = 'n' | 's' | 'e' | 'o';
export const DV: Record<Dir, [number, number]> = { n: [0, -1], s: [0, 1], e: [1, 0], o: [-1, 0] };
export const dirOf = (dx: number, dz: number): Dir => Math.abs(dx) > Math.abs(dz) * 1.05 ? (dx > 0 ? 'e' : 'o') : dz > 0 ? 's' : 'n';
export const opp: Record<Dir, Dir> = { n: 's', s: 'n', e: 'o', o: 'e' };
