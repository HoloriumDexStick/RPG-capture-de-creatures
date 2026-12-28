import { MB, R, room } from '../../world/builder'; import { alcove, escalier } from './outils';
/**
 * Hôtel des Falaises : on y sonne les étages au cordon, et chaque cordon ouvre une porte en en fermant une autre.
 *  - la réception : un cordon, une grille, pour comprendre ;
 *  - le premier : le cordon de la chambre 12 cache le suivant ; il faut défaire ce que l'on a fait ;
 *  - le second : trois cordons, dont un qui n'aime pas les deux autres. Au bout, la chambre du gardien du phare.
 */
const mur = (b: MB, id: string, x: number, y = 1.5) => b.prop(id, x, 3.04, { y: 1 + y, r: 0 });
const piece = (id: string, nom: string, sub: string, w: number, d: number, sortie = false) => { const ex = Math.min(8, w - 1), b = room(id, nom, w, d, { exit: ['corniche', 66.5, 19.9], ex, wall: 'f_brique', floor: 'plancher', music: 'lagune', sub, amb: 'mer' }); if (!sortie) { const i = b.i(ex, d + 3); b.m.warps.length = 0; b.m.solid[i] = 1; b.m.ground[i] = b.m.void!; b.m.height[i] = 0; } return b; };
export const hotel_falaises = () => {
  const b = piece('hotel_falaises', 'Hôtel des Falaises', 'Complet depuis onze ans', 17, 9, true); b.prop('tapis_long', 8.5, 9.6, { r: 0 }).prop('tapis_long', 8.5, 6.8, { r: 0 }).prop('comptoir', 2.52, 5.3).prop('comptoir_r', 3.72, 4.32, { r: 0, rot: 0 }).prop('malles', 1.9, 10.4).prop('malles', 15.6, 10.4).prop('table', 13.4, 8).prop('chaise_e', 12.2, 8).prop('chaise_o', 14.6, 8).prop('plante', 1.6, 7.8).prop('plante', 16.8, 7).prop('horloge', 8.5, 3.35).prop('lampe', 11.4, 3.7).prop('armoire', 5.4, 3.5); for (const z of [3, 4]) b.m.solid[b.i(3, z)] = 1;
  mur(b, 'tableau_cles', 2.2, 1.5); mur(b, 'tableau', 6.7, 1.5); mur(b, 'fenetre', 10.4, 1.4);
  b.enigme('levier', 'ho_l1', 11, 6, { txt: 'Un cordon de service. L’étiquette dit : « Escalier. Tirer franchement. »' }); alcove(b, 14, 'ho_p1', 'e_ho_l1', 'grille'); escalier(b, 14, 'haut', 'hotel_etage', 2.5, 5.4);
  return b.npc({ id: 'receptionniste', look: 'marchande:3', x: 2, z: 4, talk: 'receptionniste' }).npc({ id: 'groom', look: 'enfant_a:3', x: 7, z: 8, talk: 'groom', move: 'flane' }).npc({ id: 'client_ho', look: 'nomade', x: 13, z: 6, dir: 's', talk: 'client_hotel' }).chest('hot1', 16, 4, 'infusion', 2).done();
};
export const hotel_etage = () => {
  const b = piece('hotel_etage', 'Premier étage', 'Chambres 12, 13, 14. La 13 n’existe pas.', 19, 7); escalier(b, 2, 'bas', 'hotel_falaises', 14.5, 5.4);
  alcove(b, 6, 'ho_p2', 'e_ho_l2', 'grille').enigme('levier', 'ho_l3', 6, 3, { txt: 'Le cordon de la chambre 12. Il commande l’escalier, si l’autre veut bien.' }); alcove(b, 9, 'ho_p3', '!e_ho_l2', 'grille').chest('hot2', 9, 3, 'eclat_sagesse', 3); alcove(b, 12, 'ho_p4', 'e_ho_l3', 'grille').chest('hot3', 12, 3, 'elixir', 1);
  b.enigme('levier', 'ho_l2', 17, 7, { txt: 'Un cordon à deux nœuds. Quand il ouvre la 12, il ferme le reste.' }); alcove(b, 16, 'ho_p5', '!e_ho_l2 & e_ho_l3', 'grille'); escalier(b, 16, 'haut', 'hotel_etage2', 2.5, 5.4);
  b.prop('tapis_long', 9.5, 7, { r: 0 }).prop('tapis_long', 5, 7, { r: 0 }).prop('tapis_long', 14, 7, { r: 0 }).prop('plante', 4.2, 3.7).prop('plante', 14.2, 3.7).prop('malles', 1.9, 9).prop('table', 18.6, 9).prop('chandelier', 10.8, 9.2).prop('chandelier', 1.6, 6.4); mur(b, 'portrait', 4.2, 1.5); mur(b, 'fenetre', 7.6, 1.4); mur(b, 'fenetre', 10.6, 1.4); mur(b, 'portrait', 14.2, 1.5);
  return b.npc({ id: 'ho1', look: 'marchand:3', x: 7, z: 7, dir: 'e', trainer: 'ho1', sight: 4 }).npc({ id: 'femme_chambre', look: 'mere:2', x: 13, z: 6, talk: 'femme_chambre' }).done();
};
export const hotel_etage2 = () => {
  const b = piece('hotel_etage2', 'Second étage', 'Prière de ne pas sonner', 19, 7); escalier(b, 2, 'bas', 'hotel_etage', 16.5, 5.4);
  b.enigme('levier', 'ho_l4', 5, 7, { txt: 'Le premier cordon : il ouvre à droite ce qu’il ferme à gauche.' }); alcove(b, 7, 'ho_p6', '!e_ho_l4', 'grille').enigme('levier', 'ho_l5', 7, 3, { txt: 'Le deuxième cordon. La chambre 24 ne le supporte pas.' }); alcove(b, 10, 'ho_p7', 'e_ho_l4 & e_ho_l5', 'grille').enigme('levier', 'ho_l6', 10, 3, { txt: 'Le troisième cordon : celui de la chambre 24.' });
  alcove(b, 13, 'ho_p8', '!e_ho_l4 & e_ho_l6', 'grille').chest('hot4', 13, 3, 'breloque_onde', 1); alcove(b, 17, 'ho_p9', 'e_ho_l4 & !e_ho_l5 & e_ho_l6', 'grille').prop('passage', 17.5, 3.14, { r: 0, rot: 0 }).warp(17.1, 3.1, .8, .7, 'hotel_chambre', 5.5, 7.4, 'n', { sound: 'porte' });
  b.sign(15, 6, 'Chambre 24.\nOccupant : É. Vigie, gardien de phare en retraite.\nPremier cordon tiré, deuxième relâché, troisième tiré. NE PAS SONNER.');
  b.prop('tapis_long', 9.5, 7, { r: 0 }).prop('tapis_long', 14, 7, { r: 0 }).prop('plante', 4.6, 3.7).prop('plante', 15.2, 3.7).prop('malles', 18.6, 9).prop('chandelier', 8, 9.2).prop('chandelier', 1.6, 6.4).prop('globe', 12, 9); mur(b, 'fenetre', 8.6, 1.4); mur(b, 'portrait', 11.6, 1.5); mur(b, 'portrait', 4.6, 1.5);
  return b.npc({ id: 'ho2', look: 'ancienne:2', x: 11, z: 7, dir: 'o', trainer: 'ho2', sight: 4 }).done();
};
export const hotel_chambre = () => {
  const b = room('hotel_chambre', 'Chambre 24', 10, 5, { exit: ['hotel_etage2', 17.5, 5.4], ex: 5, wall: 'f_brique', music: 'lagune', sub: 'La fenêtre donne sur le phare', amb: 'mer' }); b.prop('tapis_long', 5.5, 6.4, { r: 0 }).prop('lit', 1.9, 4.4).prop('telescope', 8.6, 4.2).prop('bureau', 9.4, 6.6).prop('etagere', 4, 3.45).prop('malles', 1.9, 7.2).prop('ancre', 7, 3.8).prop('lampe', 10.4, 4); mur(b, 'fenetre', 8.4, 1.4); mur(b, 'carte_ciel', 5.8, 1.4);
  return b.npc({ id: 'eloi', look: 'ancien:4', x: 6, z: 4, dir: 's', talk: 'eloi' }).chest('hot5', 3, 7, 'abysse', 5).done();
};
