// Les quatre moments du jour, et l'heure « d'ici » : certains lieux vivent à une autre heure que le reste du monde.
export type Phase = 'aube' | 'zenith' | 'crepuscule' | 'nuit';
export const PHASES: Phase[] = ['aube', 'zenith', 'crepuscule', 'nuit'];
export const phaseAt = (h: number): Phase => h >= 5 && h < 9 ? 'aube' : h >= 9 && h < 17 ? 'zenith' : h >= 17 && h < 21 ? 'crepuscule' : 'nuit';
export const PHASE_HOUR: Record<Phase, number> = { aube: 6.4, zenith: 12.5, crepuscule: 18.9, nuit: 23.5 };
/** heure imposée par le lieu où l'on se trouve ; null = l'heure du monde */
export const ici: { heure: number | null } = { heure: null };
/** avance de `pas` heures vers `but`, par le plus court chemin autour du cadran */
export const versHeure = (h: number, but: number, pas: number) => { let d = (but - h) % 24; if (d > 12) d -= 24; if (d < -12) d += 24; return Math.abs(d) <= pas ? but : (h + Math.sign(d) * pas + 24) % 24; };
