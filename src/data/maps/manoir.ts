import { MB, R, room } from '../../world/builder'; import { alcove as niche, escalier } from './outils';
const alcove = (b: MB, x: number, id?: string, si?: string, aspect = 'tenture') => niche(b, x, id, si, aspect);
/**
 * Manoir des Soupirs : à chaque coup de pendule, la maison revient à une autre heure. Une porte s'ouvre, un escalier s'efface.
 *  - le hall : la grande pendule choisit l'heure ; l'aile s'ouvre au zénith, l'escalier de l'étage à l'aube et à la brune, la cave la nuit… si l'on a levé le verrou ;
 *  - l'étage : une petite pendule, et le levier de la cave, que l'on n'atteint qu'à l'aube ;
 *  - la bibliothèque : un chariot de livres à pousser ; la cave : deux pierres, deux trous, et celle qui a volé le balancier.
 */
const mur = (b: MB, id: string, x: number, y = 1.5) => b.prop(id, x, 3.04, { y: 1 + y, r: 0 });
const piece = (id: string, nom: string, sub: string, w: number, d: number, o: { dark?: number; floor?: string; wall?: string; sortie?: boolean } = {}) => { const ex = 8, b = room(id, nom, w, d, { exit: ['gorge', 19.5, 67.9], ex: Math.min(ex, w - 1), wall: o.wall ?? 'f_brique', ...(o.floor || o.wall ? {} : { pays: 'soir' }), floor: o.floor, music: 'ruines', sub, dark: o.dark }); b.m.domaine = 'manoir'; if (!o.sortie) { const i = b.i(Math.min(ex, w - 1), d + 3); b.m.warps.length = 0; b.m.solid[i] = 1; b.m.ground[i] = b.m.void!; b.m.height[i] = 0; } return b; };
const PENDULE = 'La pendule bat sans jamais avancer. Sur quelle heure la remettre ?';
export const manoir = () => {
  const b = piece('manoir', 'Manoir des Soupirs', 'La maison recommence', 16, 9, { sortie: true }); b.prop('tapis_long', 8.5, 9.6, { r: 0 }).prop('tapis_long', 8.5, 6.8, { r: 0 }).prop('horloge', 8.5, 3.35, { s: 1.25 }).enigme('cadran', 'ma_c0', 9, 4, { txt: PENDULE });
  alcove(b, 2, 'ma_aile', 'h:zenith').prop('passage', 2.5, 3.14, { r: 0, rot: 0 }).warp(2.1, 3.1, .8, .7, 'manoir_aile', 2.5, 5.4, 'n', { sound: 'porte' }); alcove(b, 14, 'ma_esc', '!h:zenith & !h:nuit'); escalier(b, 14, 'haut', 'manoir_etage', 12.5, 5.4); alcove(b, 5, 'ma_cave', 'h:nuit & e_ma_levier', 'grille'); escalier(b, 5, 'bas', 'manoir_cave', 3.5, 5.4); alcove(b, 11, 'ma_v0', 'h:crepuscule').chest('man1', 11, 3, 'veilleuse_poche', 1);
  b.prop('chandelier', 6.6, 6).prop('chandelier', 10.4, 6).prop('chandelier', 1.7, 10.8).prop('chandelier', 15.4, 10.8).prop('table', 3.6, 8.4).prop('chaise_e', 2.3, 8.4).prop('chaise_o', 4.9, 8.4).prop('armoire', 15.4, 6.6).prop('globe', 13.4, 9.4); mur(b, 'portrait', 3.6, 1.4); mur(b, 'portrait', 12.6, 1.4);
  return b.sign(6, 10, 'Règlement de la maison.\nMidi : la lecture. La brune et l’aube : les chambres. La nuit : la cave, verrou levé.').npc({ id: 'dame_ma', look: 'sorciere:2', x: 12, z: 7, talk: 'dame_manoir' }).done();
};
export const manoir_etage = () => {
  const b = piece('manoir_etage', 'L’étage des Soupirs', 'Quelqu’un vient de refermer une porte', 14, 7, {}); escalier(b, 12, 'bas', 'manoir', 14.5, 5.4); b.prop('horloge', 8, 3.35).enigme('cadran', 'ma_c1', 9, 4, { txt: PENDULE }); alcove(b, 2, 'ma_v1', 'h:aube').enigme('levier', 'ma_levier', 2, 3); alcove(b, 5, 'ma_v2', 'h:crepuscule').chest('man2', 5, 3, 'eclat_sagesse', 2);
  b.prop('tapis_long', 7.5, 7, { r: 0 }).prop('lit', 2, 7.4).prop('lit', 4.2, 7.4).prop('armoire', 14.2, 6).prop('chandelier', 6.6, 9).prop('chandelier', 10.6, 9).prop('bureau', 12.6, 8.4).prop('tabouret', 12.6, 7.6); mur(b, 'portrait', 3.6, 1.4); mur(b, 'portrait', 6.6, 1.4); mur(b, 'portrait', 10.6, 1.4);
  return b.npc({ id: 'ma1', look: 'ancienne:2', x: 7, z: 6, dir: 'e', trainer: 'ma1', sight: 4 }).done();
};
export const manoir_aile = () => {
  const b = piece('manoir_aile', 'La bibliothèque', 'Les livres se rangent seuls, mal', 14, 8, { dark: .34 }); alcove(b, 2).prop('passage', 2.5, 3.14, { r: 0, rot: 0 }).warp(2.1, 3.1, .8, .7, 'manoir', 2.5, 5.4, 'n', { sound: 'porte' }); alcove(b, 12, 'ma_v3', 'e_ma_dalle').chest('man3', 12, 3, 'pendule', 1);
  b.enigme('bloc', 'ma_char', 5, 7, { aspect: 'chariot' }).enigme('dalle', 'ma_dalle', 9, 8, { txt: 'Un déclic, sous la dalle. Un rideau glisse au fond de la salle.' }); for (const [x, z] of [[5, 3.5], [7, 3.5], [9, 3.5], [13.9, 6.8], [11.9, 9.6], [13.9, 9.6], [3, 10]]) b.prop('etagere', x, z); b.prop('chandelier', 1.7, 7).prop('chandelier', 10.4, 6).prop('chandelier', 10.6, 10.4).prop('echelle', 9.9, 3.6);
  return b.zone(1, 'manoir', R(3, 5, 12, 6)).npc({ id: 'ma2', look: 'archiviste', x: 8, z: 9, dir: 'n', trainer: 'ma2', sight: 3 }).done();
};
export const manoir_cave = () => {
  const b = piece('manoir_cave', 'La cave du manoir', 'C’est ici que le temps s’est coincé', 20, 11, { dark: .56, floor: 'ruine', wall: 'f_mur' }); escalier(b, 3, 'haut', 'manoir', 5.5, 5.4);
  // deux fossés coupent la cave ; chacun se comble d'une pierre
  for (const x of [8, 14]) b.each(R(x, 3, 1, 11), i => { b.m.solid[i] = 1; b.m.height[i] = 0; b.m.ground[i] = b.m.void!; }); for (const [x, z] of [[8, 8], [14, 6]]) { b.m.solid[b.i(x, z)] = 0; b.m.height[b.i(x, z)] = 1; b.paint(R(x, z, 1, 1), 'ruine'); }
  b.enigme('trou', 'ma_t1', 8, 8).enigme('bloc', 'ma_b1', 5, 6, { aspect: 'pierre' }).enigme('trou', 'ma_t2', 14, 6, { txt: 'La pierre comble le fossé. Au fond de la cave, quelqu’un a sursauté.' }).enigme('bloc', 'ma_b2', 11, 9, { aspect: 'pierre' });
  b.prop('tonneau', 1.7, 10).prop('tonneau', 1.7, 11.2).prop('tonneau', 2.8, 11.6).prop('caisse', 11.5, 3.7).prop('jarre', 13.4, 12.4).prop('torche', 6.6, 3.5).prop('torche', 12.4, 3.6).prop('torche', 16, 3.6).prop('torche', 20, 3.6).prop('engrenage', 18, 4, { s: 1.2 }).prop('colonne_brisee', 19.4, 11.4).prop('chandelier', 10, 12.4).prop('chandelier', 6.4, 12.6);
  return b.zone(1, 'manoir', (x, z) => z > 4 && x !== 8 && x !== 14 && x < 15 && z < 13).npc({ id: 'et10', look: 'eteigneur', x: 18, z: 6, dir: 'o', trainer: 'et10', talk: 'voleuse_balancier', sight: 3, show: '!t_et10' }).chest('man4', 10, 4, 'argent', 3).chest('man5', 20, 9, 'breloque_ombre', 1).spawn(3, 6).done();
};
