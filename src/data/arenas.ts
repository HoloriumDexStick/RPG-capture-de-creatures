// Décors de combat : une petite scène composée par biome.
import { MB, R, E, or } from '../world/builder'; import { G } from '../core/assets'; import type { MapData } from '../world/types';
type A = { g: string; alt: string; side: string; back: [string, number][]; low: [string, number][]; mid: [string, number][]; /** part des touffes basses (.8 : prairie serrée) */ d?: number; lake?: boolean; /** lave en contrebas : jamais sous les pattes */ lave?: boolean };
const D: Record<string, A> = {
  plaine: { g: 'herbe', alt: 'terre', side: 'f_terre', back: [['chene', 3], ['bouleau', 2], ['chene2', 2], ['cerisier', 1]], low: [['herbe', 6], ['herbe2', 5], ['fleurs', 2], ['fleurs_b', 1], ['fleurs_r', 1]], mid: [['buisson', 3], ['rocher2', 1]] },
  foret: { g: 'foret', alt: 'terre', side: 'f_terre', back: [['pin', 4], ['chene2', 3], ['chene', 2]], low: [['fougere', 5], ['herbe', 3], ['petits_champi', 2]], mid: [['souche', 1], ['champignon', 1], ['buisson', 2]] },
  montagne: { g: 'savane', alt: 'pierre', side: 'f_roche', back: [['pin', 3], ['rocher', 3]], low: [['herbe_seche', 5], ['fleurs_b', 1]], mid: [['rocher2', 3], ['buisson_sec', 1]] },
  grotte: { g: 'grotte', alt: 'pierre', side: 'f_grotte', back: [['stalagmite', 5], ['cristaux', 1], ['rocher', 2]], low: [['petits_champi', 2]], mid: [['rocher2', 2], ['cristaux', 1], ['stalagmite', 2]], d: .16 },
  cristal: { g: 'quartz', alt: 'grotte', side: 'f_quartz', back: [['bloc_cristal', 3], ['cristaux', 3], ['stalagmite', 2]], low: [['petits_champi', 1]], mid: [['cristaux', 2], ['cristal_flottant', 2], ['geode', 1]], d: .1 },
  carriere: { g: 'craie', alt: 'savane', side: 'f_craie', back: [['rocher_craie', 4], ['pin', 2], ['blocs_tailles', 1]], low: [['herbe_seche', 4], ['fleurs_b', 1]], mid: [['rocher_craie', 1], ['rocher2', 1]], d: .4 },
  desert: { g: 'sable', alt: 'savane', side: 'f_gres', back: [['cactus', 2], ['rocher_gres', 3], ['palmier', 1]], low: [['herbe_seche', 3]], mid: [['cactus2', 2], ['rocher2', 1], ['ossements', 1]] },
  lagune: { g: 'sable', alt: 'galets', side: 'f_gres', back: [['palmier', 3], ['corail', 1]], low: [['coquillage', 2], ['herbe', 2]], mid: [['corail', 2], ['rocher2', 1]], lake: true },
  cimes: { g: 'alpage', alt: 'eboulis', side: 'f_cime', back: [['rocher', 4], ['arolle', 2], ['genevrier', 3]], low: [['herbe', 4], ['etoile_neige', 4], ['fleurs', 1]], mid: [['genevrier', 3], ['rocher2', 2]] },
  tourbe: { g: 'sphaigne', alt: 'boue', side: 'f_tourbe', back: [['automne', 4], ['pin', 3]], low: [['linaigrette', 6], ['coussin', 5]], mid: [['tas_tourbe', 1], ['souche', 2]], lake: true },
  serre: { g: 'terreau', alt: 'carreaux', side: 'f_serre', back: [['chene2', 4], ['fougere_arbre', 1], ['bananier', 1]], low: [['fougere', 5], ['herbe', 3], ['orchidee', 2]], mid: [['monstera', 3], ['heliconia', 2]], d: .5, lake: true },
  marais: { g: 'boue', alt: 'foret', side: 'f_terre', back: [['saule_noir', 4], ['mort', 3]], low: [['herbe_marais', 7], ['roseaux', 3], ['petits_champi', 1]], mid: [['souche', 2], ['champignon', 1]], lake: true },
  volcan: { g: 'cendre', alt: 'pierre', side: 'f_basalte', back: [['charbon', 3], ['rocher_lave', 3]], low: [['herbe_cendre', 5]], mid: [['rocher_lave', 2], ['ossements', 1]], lave: true },
  thermes: { g: 'galets', alt: 'sable', side: 'f_gres', back: [['rocher_gres', 3], ['pin', 2]], low: [['herbe_seche', 3]], mid: [['rocher2', 2]], lake: true },
  neige: { g: 'neige', alt: 'glace', side: 'f_neve', back: [['pin_neige', 5], ['serac', 1]], low: [['herbe_neige', 4], ['houx_neige', 1]], mid: [['rocher_neige', 1], ['serac_bas', 1]] },
  ruines: { g: 'ruine', alt: 'laiton', side: 'f_mur', back: [['colonne', 4], ['colonne_brisee', 2], ['engrenage', 2]], low: [['herbe', 2]], mid: [['colonne_brisee', 1], ['engrenage', 1]] },
  reve: { g: 'reve', alt: 'sente_reve', side: 'f_reve', back: [['onirique', 4], ['glycine', 3], ['arbre_lune', 1]], low: [['herbe_reve', 6], ['buisson_reve', 2], ['fleurs_b', 1]], mid: [['champi_bleu', 2], ['buisson_reve', 1]] },
};
/** deux lieux composés à la main : le Cadran au-dessus des nuages, et la salle du balancier. Tout s'y répond de part et d'autre */
const LIEUX: Record<string, () => MapData> = {
  cadran: () => { const b = new MB('arene_lieu', '', 'ruines', 34, 24, { ground: 'dalle_ciel', side: 'f_cadran', seed: 151, music: '' }), M = b.m, ciel = (x: number, z: number) => z < 3.4 + 2.6 * ((x - 16.5) / 17) ** 2 * 1.6, n = G('nuee');
    b.each(ciel, i => { M.height[i] = 0; M.ground[i] = n; }); b.paint((x, z) => { const r = Math.hypot((x - 16.5) / 1.5, z - 12.5); return r > 4.6 && r < 5.9 || r > 9.4 && !ciel(x, z); }, 'email'); b.each(() => true, i => { M.path[i] = 1; });
    for (const s of [-1, 1]) b.prop('colonne_email', 16.5 + s * 5.4, 4.9).prop('colonne_email', 16.5 + s * 11, 7.4).prop('potelet', 16.5 + s * 8.2, 6, { r: .14 }).prop('potelet', 16.5 + s * 2.7, 4.3, { r: .14 }); return b.done(); },
  sans_ombre: () => { const b = new MB('arene_lieu', '', 'volcan', 34, 24, { ground: 'dalle_soleil', side: 'f_midi', seed: 157, music: '' }), M = b.m; b.level((x, z) => z < 2 + 3.4 * ((x - 16.5) / 15) ** 2, 4); b.each(() => true, i => { M.path[i] = 1; });
    b.prop('porte_soleil_on', 16.5, 3.4, { r: 0 }); for (const s of [-1, 1]) b.prop('lion_midi', 16.5 + s * 4.4, 4.2, { r: 0, rot: 0 }).prop('gnomon_2', 16.5 + s * 7.6, 4.9).prop('gnomon_3', 16.5 + s * 10.6, 6.4).prop('gnomon_4', 16.5 + s * 13.2, 8.6); b.light(16.5, 5, 4, 0xfff0c0, 12, 12); return b.done(); },
  coeur: () => { const b = new MB('arene_lieu', '', 'ruines', 34, 24, { ground: 'dalle_ciel', side: 'f_cadran', seed: 153, music: '' }), M = b.m; b.level((x, z) => z < 2 + 3.4 * ((x - 16.5) / 15) ** 2, 4); b.paint((x, z) => { const r = Math.hypot((x - 16.5) / 1.5, z - 12.5); return M.height[b.i(x, z)] === 1 && (r > 4.6 && r < 5.9 || r > 9.4); }, 'email'); b.each(() => true, i => { M.path[i] = 1; });
    b.prop('balancier', 16.5, 2.9, { r: 0, y: 1.4 }); for (const s of [-1, 1]) b.prop('poids_horloge', 16.5 + s * 4.6, 2.8, { r: 0, y: 1.3 }).prop('colonne_email', 16.5 + s * 8.2, 4.7).prop('colonne_email', 16.5 + s * 12.6, 8); for (const [n, x] of [['aube', 10.4], ['zenith', 13.6], ['soir', 19.4], ['nuit', 22.6]] as [string, number][]) b.prop(`heure_${n}_on`, x, 4.7 - .03 * (x - 16.5) ** 2 * .6, { r: .74 }); b.light(16.5, 4, 3, 0xffe2a0, 10, 11); return b.done(); },
};
const cache = new Map<string, MapData>();
export const arena = (biome: string) => {
  let m = cache.get(biome); if (m) return m; if (LIEUX[biome]) { m = LIEUX[biome](); m.props = m.props.filter(p => !/^(buisson|rocher|herbe)/.test(p.id)) /* rien ne pousse sur une horloge */; cache.set(biome, m); return m; } const a = D[biome] ?? D.plaine, b = new MB('arene_' + biome, '', biome === 'grotte' || biome === 'cristal' ? 'ruines' : biome, 34, 24, { ground: a.g, side: a.side, seed: 31 + biome.length * 7, music: '' });
  b.paint(or(E(20.5, 9.5, 3.4, 1.9, .3), E(12.5, 15.6, 3.8, 2.1, .3)), a.alt); if (a.lake) b.lake(or(E(4, 7, 5, 3, .4), E(30, 5, 6, 3.4, .4), E(27, 18, 4, 2.2, .3)), 'galets'); else b.level(or(R(0, 0, 34, 3), E(2, 6, 5, 4, .4), E(33, 6, 5, 4, .4)), 2);
  const lave = or(E(6.5, 8.6, 3.6, 1.5, .35), E(14, 7.4, 2.6, .9, .35), E(28, 8.4, 3.2, 1.3, .35), E(20.6, 14.4, 2.4, 1, .35));
  const mid = or(R(8, 12, 9, 12), R(16, 7, 10, 9), R(11, 8, 13, 16)); b.each(mid, i => { b.m.path[i] = 1; });
  b.scatter(a.back, .55, or(R(0, 0, 34, 5), R(0, 0, 5, 13), R(29, 0, 5, 13)), { sep: 1, edge: true, sc: [1, 1.35] }).scatter(a.mid, .07, R(3, 5, 28, 12), { gap: 1 }).scatter(a.low, a.d ?? .8, or(R(0, 5, 9, 9), R(25, 4, 9, 14), R(9, 5, 8, 3))); b.each(mid, i => { b.m.path[i] = 0; }); b.scatter(a.low, a.d ? .05 : .13, R(6, 6, 22, 11)); b.m.props = b.m.props.filter(p => !(p.z > 15.5 && (p.r ?? 0) > .2)); if (a.lave) { b.paint(lave, 'lave'); b.m.props = b.m.props.filter(p => !lave(Math.floor(p.x), Math.floor(p.z)) && !lave(Math.floor(p.x), Math.floor(p.z + .7))); } m = b.done(); cache.set(biome, m); return m;
};
