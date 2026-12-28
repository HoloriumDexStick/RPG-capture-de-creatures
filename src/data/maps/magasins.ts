import { MB, room } from '../../world/builder'; import { alcove, escalier } from './outils';
/**
 * Grands Magasins de Grand-Midi : quatre étages qui vivent à la même heure, celle que l'on choisit au cadran de l'ascenseur (rez-de-chaussée et deuxième étage).
 * Un rayon n'ouvre qu'à son heure, un escalier aussi : on choisit l'heure pour monter, puis une autre pour fouiller.
 */
const mur = (b: MB, id: string, x: number, y = 1.5) => b.prop(id, x, 3.04, { y: 1 + y, r: 0 });
const salle = (n: number, nom: string, sub: string, exit: [string, number, number]) => { const b = room('magasin' + n, nom, 14, 9, { exit, ex: 7, wall: 'f_brique', music: 'village', sub }); b.m.domaine = 'magasin'; return b; };
/** étage sans porte sur la rue : la sortie du bas est murée */
const etage = (n: number, nom: string, sub: string) => { const b = salle(n, nom, sub, ['grandmidi', 47, 35.9]); b.m.warps.length = 0; b.m.solid[b.i(7, 12)] = 1; b.m.ground[b.i(7, 12)] = b.m.void!; b.m.height[b.i(7, 12)] = 0; return b; };
const cadran = (b: MB, x: number, id: string) => b.prop('ascenseur', x + .5, 3.35, { r: 0, rot: 0 }).enigme('cadran', id, x + 2, 4, { txt: 'Le cadran de l’ascenseur. Il ne monte plus personne, mais il règle encore l’heure de toute la maison.' });
export const magasin0 = () => {
  const b = salle(0, 'Grands Magasins', 'Rez-de-chaussée : lanternes et parapluies', ['grandmidi', 47, 35.9]); b.prop('tapis_long', 7.5, 9.6, { r: 0 }).prop('tapis_long', 7.5, 6.6, { r: 0 });
  b.prop('comptoir', 2.52, 5.3).prop('comptoir_r', 3.72, 4.32, { r: 0, rot: 0 }); for (const z of [3, 4]) b.m.solid[b.i(3, z)] = 1; b.prop('rayon', 2, 3.5); cadran(b, 7, 'mg_c0');
  alcove(b, 13, 'mg_r0', '!h:nuit'); escalier(b, 13, 'haut', 'magasin1', 13.5, 5.4); alcove(b, 5, 'mg_v0', 'h:nuit').chest('mag1', 5, 3, 'argent', 4);
  b.prop('mannequin', 11.4, 6.4).prop('mannequin', 11.4, 8.4).prop('rayon', 4, 8.4).prop('rayon', 4, 10.8).prop('jardiniere', 13.6, 10.8).prop('chandelier', 1.6, 10.8).prop('chandelier', 11.4, 3.7); mur(b, 'fenetre', 11.4);
  return b.sign(10, 9, 'REZ-DE-CHAUSSÉE. Escalier du premier : fermé la nuit.\nPREMIER. Escalier du deuxième : ouvert à la brune et la nuit.\nDEUXIÈME. Escalier du toit : ouvert la nuit.').npc({ id: 'mch_lanternes', look: 'marchande:2', x: 2, z: 4, talk: 'mch_lanternes' }).npc({ id: 'liftier', look: 'garde', x: 11, z: 5, talk: 'liftier' }).npc({ id: 'mg1', look: 'villageoise:3', x: 4, z: 9, dir: 'e', trainer: 'mg1', sight: 3 }).done();
};
export const magasin1 = () => {
  const b = etage(1, 'Premier étage', 'Étoffes et chapeaux'); escalier(b, 13, 'bas', 'magasin0', 13.5, 5.4); alcove(b, 2, 'mg_r1', '!h:aube & !h:zenith'); escalier(b, 2, 'haut', 'magasin2', 2.5, 5.4);
  alcove(b, 5, 'mg_v1', 'h:aube').chest('mag2', 5, 3, 'foulard', 1); alcove(b, 8, 'mg_v2', 'h:zenith').chest('mag3', 8, 3, 'eclat_sagesse', 2);
  for (const [x, z] of [[4.5, 7.4], [6.5, 7.4], [8.5, 7.4], [4.5, 10.2], [6.5, 10.2]]) b.prop('mannequin', x, z); b.prop('tapis_long', 11.5, 7.6, { r: 0 }).prop('armoire', 10.8, 3.5).prop('table', 12.4, 9.8).prop('chaise_e', 11, 9.8).prop('chandelier', 1.6, 10.8).prop('plante', 14.4, 6.6); mur(b, 'portrait', 6.5, 1.4);
  return b.npc({ id: 'couturiere', look: 'marchande:7', x: 10, z: 6, talk: 'couturiere' }).npc({ id: 'mg2', look: 'enfant_b:2', x: 5, z: 9, dir: 'e', trainer: 'mg2', sight: 4 }).done();
};
export const magasin2 = () => {
  const b = etage(2, 'Deuxième étage', 'Jouets, malles et réserve'); escalier(b, 2, 'bas', 'magasin1', 2.5, 5.4); cadran(b, 5, 'mg_c2'); alcove(b, 13, 'mg_r2', 'h:nuit'); escalier(b, 13, 'haut', 'magasin3', 13.5, 5.4);
  alcove(b, 10, 'mg_v3', 'h:crepuscule').chest('mag4', 10, 3, 'loupe', 1); for (const z of [9, 11]) b.m.solid[b.i(14, z)] = 1; b.porte('mg_reserve', 'e_mg_dalle', 'grille', [[13, 10]]).chest('mag5', 14, 10, 'montre', 1); b.m.solid[b.i(13, 9)] = b.m.solid[b.i(13, 11)] = 1;
  b.enigme('bloc', 'mg_char', 6, 8, { aspect: 'chariot' }).enigme('dalle', 'mg_dalle', 10, 9, { txt: 'La dalle s’enfonce sous le chariot. Dans la réserve, une grille coulisse.' }); b.prop('caisse', 13.5, 9.5).prop('caisse', 13.5, 11.5).prop('caisse', 14.5, 9.5, { s: .9 }).prop('caisse', 14.5, 11.5, { s: .9 }).prop('caisse', 2, 10.8).prop('caisse', 3.1, 10.9, { s: .8 }).prop('globe', 1.8, 7.6).prop('tonneau', 8.4, 11.2); mur(b, 'fenetre', 8.6);
  return b.npc({ id: 'enfant_jouets', look: 'enfant_a:4', x: 4, z: 7, talk: 'enfant_jouets' }).npc({ id: 'mg3', look: 'marchand:4', x: 11, z: 6, dir: 's', trainer: 'mg3', sight: 3 }).done();
};
export const magasin3 = () => {
  const b = etage(3, 'Le toit', 'D’ici, on voit les cinq heures à la fois'); escalier(b, 13, 'bas', 'magasin2', 13.5, 5.4); b.prop('telescope', 4, 5.6).prop('cadran_sol', 7.5, 7.5, { r: 0 }).prop('chandelier', 1.7, 10.8).prop('chandelier', 13.6, 10.8).prop('jardiniere', 10, 3.6).prop('jardiniere', 6.4, 3.6).prop('table', 11.6, 9).prop('chaise_e', 10.3, 9).prop('plante', 1.6, 4); mur(b, 'carte_ciel', 8.2, 1.3); mur(b, 'fenetre', 4);
  return b.npc({ id: 'directrice', look: 'archiviste', x: 8, z: 5, talk: 'directrice' }).chest('mag6', 2, 8, 'heures', 3).done();
};
