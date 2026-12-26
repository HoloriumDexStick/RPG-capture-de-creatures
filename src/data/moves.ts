import type { TypeId } from './types';
export type StatK = 'atk' | 'def' | 'esp' | 'res' | 'vit' | 'pre';
export type StatusId = 'brulure' | 'venin' | 'torpeur' | 'engourdi' | 'ebloui' | 'racines';
export type Eff = { k: 'st'; s: StatusId; p: number } | { k: 'mod'; qui: 'soi' | 'foe'; st: StatK; n: number; p?: number } | { k: 'soin'; v: number } | { k: 'drain'; v: number } | { k: 'recul'; v: number } | { k: 'multi'; a: number; b: number } | { k: 'cadran'; n: number } | { k: 'nimbe'; n: number } | { k: 'garde' } | { k: 'eclat'; qui: 'soi' | 'foe'; n: number } | { k: 'purge' } | { k: 'phasebonus' } | { k: 'nimbesoi'; n: number } | { k: 'charge' };
export interface Move { id: string; nom: string; type: TypeId; cat: 'phy' | 'spe' | 'sta'; pow: number; acc: number; cost: number; prio?: number; crit?: number; eff: Eff[]; desc: string; /** capacité physique lancée de loin, sans traverser le terrain */ loin?: boolean }
export const MOVES: Record<string, Move> = {};
const M = (id: string, nom: string, type: TypeId, cat: Move['cat'], pow: number, acc: number, cost: number, desc: string, eff: Eff[] = [], o: Partial<Move> = {}) => { MOVES[id] = { id, nom, type, cat, pow, acc, cost, desc, eff, ...o }; };
const st = (s: StatusId, p: number): Eff => ({ k: 'st', s, p }), foe = (s: StatK, n: number, p?: number): Eff => ({ k: 'mod', qui: 'foe', st: s, n, p }), soi = (s: StatK, n: number, p?: number): Eff => ({ k: 'mod', qui: 'soi', st: s, n, p });
// Fauve
M('charge', 'Charge', 'fauve', 'phy', 40, 100, 0, 'Percute la cible de tout son poids.');
M('griffe', 'Griffes vives', 'fauve', 'phy', 55, 100, 2, 'Lacère la cible. Coup critique fréquent.', [], { crit: 2 });
M('hurlement', 'Hurlement', 'fauve', 'sta', 0, 100, 1, 'Un cri de meute qui augmente l’Attaque de deux crans.', [soi('atk', 2)]);
M('ruee', 'Ruée sauvage', 'fauve', 'phy', 95, 90, 5, 'Charge furieuse qui blesse un peu l’attaquant.', [{ k: 'recul', v: .2 }]);
M('feinte', 'Feinte', 'fauve', 'phy', 40, 100, 1, 'Frappe avant tout le monde.', [], { prio: 1 });
M('lechouille', 'Pansement', 'fauve', 'sta', 0, 100, 3, 'Lèche ses plaies : rend 40 % des PV.', [{ k: 'soin', v: .4 }]);
M('crocs', 'Crocs', 'fauve', 'phy', 70, 100, 3, 'Une morsure franche qui entame parfois la Défense.', [foe('def', -1, .3)]);
M('piste', 'Flair', 'fauve', 'sta', 0, 100, 1, 'Remonte la piste de la cible : Précision +1, Vitesse +1.', [soi('pre', 1), soi('vit', 1)]);
// Sève
M('feuillard', 'Feuillard', 'seve', 'phy', 40, 100, 0, 'Gifle la cible d’une feuille souple.', [], { loin: true });
M('graines', 'Volée de graines', 'seve', 'phy', 22, 95, 2, 'Tire de 2 à 5 graines dures.', [{ k: 'multi', a: 2, b: 5 }], { loin: true });
M('photosynthese', 'Photosynthèse', 'seve', 'sta', 0, 100, 3, 'Rend 35 % des PV, bien plus à l’Aube et au Zénith.', [{ k: 'soin', v: .35 }, { k: 'phasebonus' }]);
M('racinage', 'Racinage', 'seve', 'sta', 0, 90, 2, 'Des racines immobilisent la cible et la drainent.', [st('racines', 1)]);
M('rosee', 'Lame de rosée', 'seve', 'spe', 70, 100, 3, 'Une goutte d’aube tranchante. Rend un peu de PV.', [{ k: 'drain', v: .3 }]);
M('canopee', 'Chute de canopée', 'seve', 'phy', 100, 90, 6, 'Abat une forêt entière sur la cible.', [{ k: 'nimbe', n: 1 }], { loin: true });
M('liane', 'Fouet de liane', 'seve', 'phy', 65, 100, 2, 'Une longue liane claque sur la cible.', [], { loin: true });
M('floraison', 'Floraison', 'seve', 'sta', 0, 100, 2, 'Des fleurs s’ouvrent à ses pieds : Résistance +1 et 20 % des PV.', [soi('res', 1), { k: 'soin', v: .2 }]);
// Braise
M('flammeche', 'Flammèche', 'braise', 'spe', 40, 100, 0, 'Projette une petite flamme.', [st('brulure', .1)]);
M('tison', 'Croc-tison', 'braise', 'phy', 65, 95, 2, 'Une morsure portée au rouge. Brûle parfois.', [st('brulure', .25)]);
M('fournaise', 'Fournaise', 'braise', 'spe', 80, 100, 4, 'Un souffle de haut-fourneau.', [st('brulure', .2)]);
M('trempe', 'Trempe', 'braise', 'sta', 0, 100, 2, 'Chauffe puis durcit son corps : Attaque et Défense +1.', [soi('atk', 1), soi('def', 1)]);
M('eruption', 'Éruption', 'braise', 'spe', 115, 85, 7, 'Libère un torrent de lave. Baisse sa propre Magie.', [soi('esp', -1)]);
M('cendres', 'Voile de cendres', 'braise', 'sta', 0, 95, 1, 'Aveugle la cible : Précision −2.', [foe('pre', -2)]);
M('braises', 'Pluie de braises', 'braise', 'spe', 22, 95, 2, 'De 2 à 5 braises tombent du ciel.', [{ k: 'multi', a: 2, b: 5 }]);
M('feufollet', 'Feu follet', 'braise', 'sta', 0, 85, 2, 'Trois flammes violettes tournent autour de la cible et la brûlent.', [st('brulure', 1)]);
// Onde
M('giclee', 'Giclée', 'onde', 'spe', 40, 100, 0, 'Un jet d’eau bien visé.');
M('ressac', 'Ressac', 'onde', 'phy', 65, 100, 2, 'Frappe comme une vague. Ralentit parfois.', [foe('vit', -1, .3)]);
M('maree', 'Grande marée', 'onde', 'spe', 85, 100, 4, 'Une vague que la lune gonfle.');
M('brume', 'Bain de brume', 'onde', 'sta', 0, 100, 2, 'Soigne les altérations et rend 25 % des PV.', [{ k: 'purge' }, { k: 'soin', v: .25 }]);
M('maelstrom', 'Maelström', 'onde', 'spe', 110, 85, 6, 'Un tourbillon qui brise les anneaux.', [{ k: 'nimbe', n: 1 }]);
M('ecume', 'Bouclier d’écume', 'onde', 'sta', 0, 100, 1, 'Se protège ce tour-ci et regagne 1 point d’Anneau.', [{ k: 'garde' }, { k: 'nimbesoi', n: 1 }], { prio: 3 });
M('bulles', 'Chapelet de bulles', 'onde', 'spe', 55, 100, 1, 'Des bulles qui éclatent au contact. Ralentissent parfois.', [foe('vit', -1, .3)]);
M('geyser', 'Geyser', 'onde', 'spe', 75, 90, 3, 'L’eau jaillit sous la cible. Anneau −1.', [{ k: 'nimbe', n: 1 }]);
// Roche
M('caillou', 'Jet de caillou', 'roche', 'phy', 40, 100, 0, 'Lance une pierre.', [], { loin: true });
M('eboulis', 'Éboulis', 'roche', 'phy', 75, 90, 3, 'Des rochers dévalent sur la cible.', [foe('vit', -1, .3)], { loin: true });
M('carapace', 'Carapace', 'roche', 'sta', 0, 100, 1, 'Durcit sa peau : Défense +2.', [soi('def', 2)]);
M('fissure', 'Fissure', 'roche', 'phy', 55, 100, 3, 'Ébrèche l’anneau adverse (−2).', [{ k: 'nimbe', n: 2 }], { loin: true });
M('meteore', 'Météore', 'roche', 'phy', 115, 80, 6, 'Arrache une étoile au ciel.', [st('engourdi', .2)], { loin: true });
M('sables', 'Sables mouvants', 'roche', 'spe', 60, 100, 2, 'Englue la cible dans le sable.', [foe('vit', -1, .6)]);
M('pointes', 'Pointes de pierre', 'roche', 'phy', 65, 95, 2, 'Des pointes sortent du sol. Coup critique fréquent.', [], { crit: 2, loin: true });
M('seisme', 'Secousse', 'roche', 'phy', 90, 100, 5, 'Le sol se soulève par vagues.', [], { loin: true });
// Rafale
M('brise', 'Brise', 'rafale', 'spe', 40, 100, 0, 'Un souffle cinglant.');
M('pique', 'Piqué', 'rafale', 'phy', 60, 100, 2, 'Fond sur la cible avant qu’elle ne réagisse.', [], { prio: 1 });
M('cisaille', 'Vent cisaille', 'rafale', 'spe', 75, 95, 3, 'Des lames d’air. Coup critique fréquent.', [], { crit: 2 });
M('danse', 'Danse du vent', 'rafale', 'sta', 0, 100, 2, 'Vitesse +2 et Attaque +1.', [soi('vit', 2), soi('atk', 1)]);
M('cyclone', 'Cyclone', 'rafale', 'spe', 105, 85, 6, 'Une tempête qui chasse aussi l’Énergie adverse.', [{ k: 'eclat', qui: 'foe', n: -2 }]);
M('girouette', 'Girouette', 'rafale', 'sta', 0, 100, 2, 'Le vent tourne : avance le Cadran d’une phase.', [{ k: 'cadran', n: 1 }]);
M('plumes', 'Volée de plumes', 'rafale', 'phy', 22, 95, 2, 'Lance de 2 à 5 plumes comme des fléchettes.', [{ k: 'multi', a: 2, b: 5 }], { loin: true });
M('bourrasque', 'Bourrasque', 'rafale', 'spe', 60, 100, 2, 'Un coup de vent plein de poussière. Gêne souvent la vue.', [foe('pre', -1, .5)]);
// Foudre
M('etincelle', 'Étincelle', 'foudre', 'spe', 40, 100, 0, 'Une décharge légère.', [st('engourdi', .1)]);
M('morsurevolt', 'Croc galvanique', 'foudre', 'phy', 65, 95, 2, 'Mord avec des crocs chargés.', [st('engourdi', .25)]);
M('arc', 'Arc voltaïque', 'foudre', 'spe', 85, 100, 4, 'Un éclair bondissant.', [st('engourdi', .1)]);
M('survolt', 'Survoltage', 'foudre', 'sta', 0, 100, 0, 'Convertit la tension de l’air en 4 points d’Énergie.', [{ k: 'eclat', qui: 'soi', n: 4 }]);
M('orage', 'Colère d’orage', 'foudre', 'spe', 115, 80, 7, 'La foudre s’abat. Engourdit souvent.', [st('engourdi', .35)]);
M('statique', 'Champ statique', 'foudre', 'sta', 0, 95, 2, 'Engourdit la cible à coup sûr.', [st('engourdi', 1)]);
M('boulefoudre', 'Boule de foudre', 'foudre', 'spe', 75, 95, 3, 'Une boule crépitante qui explose au contact.', [st('engourdi', .15)]);
M('aimant', 'Aimantation', 'foudre', 'sta', 0, 100, 1, 'Un champ magnétique alourdit la cible : Vitesse −2.', [foe('vit', -2)]);
// Givre
M('frimas', 'Frimas', 'givre', 'spe', 40, 100, 0, 'Une haleine glacée.');
M('stalactite', 'Stalactite', 'givre', 'phy', 70, 95, 3, 'Plante un pic de glace.', [{ k: 'nimbe', n: 1 }]);
M('blizzard', 'Blizzard', 'givre', 'spe', 105, 80, 6, 'Un mur de neige. Engourdit parfois.', [st('engourdi', .3)]);
M('gelure', 'Gelure', 'givre', 'spe', 65, 100, 2, 'Le froid ralentit la cible.', [foe('vit', -1, 1)]);
M('manteau', 'Manteau de neige', 'givre', 'sta', 0, 100, 2, 'Défense et Résistance +1.', [soi('def', 1), soi('res', 1)]);
M('verglas', 'Verglas', 'givre', 'phy', 45, 100, 1, 'Glisse et frappe la première.', [], { prio: 1 });
M('grele', 'Grêle', 'givre', 'spe', 22, 95, 2, 'De 2 à 5 grêlons rebondissent sur la cible.', [{ k: 'multi', a: 2, b: 5 }]);
M('miroirglace', 'Miroir de glace', 'givre', 'sta', 0, 100, 2, 'Se protège ce tour-ci derrière une glace polie. Résistance +1.', [{ k: 'garde' }, soi('res', 1)], { prio: 3 });
// Venin
M('crachat', 'Crachat', 'venin', 'spe', 40, 100, 0, 'Un jet corrosif.', [st('venin', .15)]);
M('crochets', 'Crochets', 'venin', 'phy', 65, 100, 2, 'Une morsure venimeuse.', [st('venin', .35)]);
M('spores', 'Nuée de spores', 'venin', 'sta', 0, 80, 2, 'Plonge la cible dans la torpeur.', [st('torpeur', 1)]);
M('miasmes', 'Miasmes', 'venin', 'sta', 0, 95, 1, 'Empoisonne la cible. Le mal s’aggrave à chaque tour.', [st('venin', 1)]);
M('acide', 'Bain d’acide', 'venin', 'spe', 85, 100, 4, 'Ronge la Résistance.', [foe('res', -1, .4)]);
M('fleau', 'Fléau pourpre', 'venin', 'phy', 105, 90, 6, 'Un assaut toxique dévastateur.', [st('venin', .4)]);
M('toile', 'Toile gluante', 'venin', 'sta', 0, 95, 1, 'La cible s’empêtre : Vitesse −2.', [foe('vit', -2)]);
M('dard', 'Dard', 'venin', 'phy', 45, 100, 1, 'Un aiguillon tiré avant tout le monde. Empoisonne parfois.', [st('venin', .15)], { prio: 1, loin: true });
// Songe
M('berceuse', 'Berceuse', 'songe', 'sta', 0, 75, 2, 'Un chant qui plonge dans la torpeur.', [st('torpeur', 1)]);
M('reverie', 'Rêverie', 'songe', 'spe', 45, 100, 0, 'Une pensée étrange heurte la cible.');
M('miroir', 'Miroir d’âme', 'songe', 'spe', 75, 100, 3, 'Trouble l’esprit : Magie adverse −1 parfois.', [foe('esp', -1, .4)]);
M('devoreve', 'Dévore-rêve', 'songe', 'spe', 80, 100, 4, 'Absorbe l’énergie : rend la moitié des dégâts.', [{ k: 'drain', v: .5 }]);
M('presage', 'Présage', 'songe', 'sta', 0, 100, 2, 'Magie +1, Résistance +1.', [soi('esp', 1), soi('res', 1)]);
M('cauchemar', 'Grand cauchemar', 'songe', 'spe', 110, 85, 6, 'L’effroi pur. Brise les anneaux.', [{ k: 'nimbe', n: 1 }]);
M('papillons', 'Nuée de papillons', 'songe', 'spe', 60, 100, 2, 'Des papillons de rêve. Éblouissent parfois.', [st('ebloui', .2)]);
M('moutons', 'Compte-moutons', 'songe', 'sta', 0, 100, 1, 'Des moutons de brume sautent par-dessus la cible, qui n’a plus le cœur à se battre : Attaque −2.', [foe('atk', -2)]);
// Ombre
M('griffombre', 'Griffombre', 'ombre', 'phy', 45, 100, 0, 'Une griffe surgie du noir.');
M('embuscade', 'Embuscade', 'ombre', 'phy', 60, 100, 2, 'Frappe la première depuis l’ombre.', [], { prio: 1 });
M('eclipse', 'Éclipse', 'ombre', 'sta', 0, 100, 2, 'Appelle la nuit : règle le Cadran sur Nuit.', [{ k: 'cadran', n: 9 }]);
M('noirceur', 'Rayon noir', 'ombre', 'spe', 85, 100, 4, 'Un trait de ténèbres.', [foe('res', -1, .2)]);
M('vorace', 'Voracité', 'ombre', 'phy', 75, 100, 3, 'Dévore 2 points d’Énergie adverse.', [{ k: 'eclat', qui: 'foe', n: -2 }]);
M('neant', 'Morsure du néant', 'ombre', 'phy', 110, 85, 6, 'Efface un pan de lumière.', [{ k: 'nimbe', n: 1 }]);
M('mainsombre', 'Mains d’ombre', 'ombre', 'spe', 65, 100, 2, 'Des mains sortent du sol et serrent. Défense adverse −1 parfois.', [foe('def', -1, .3)]);
M('suaire', 'Suaire', 'ombre', 'sta', 0, 100, 1, 'Un voile glacé tombe sur la cible : Magie −2.', [foe('esp', -2)]);
// Lueur
M('lueurette', 'Rai de lumière', 'lueur', 'spe', 40, 100, 0, 'Un fin rayon doré.');
M('eblouir', 'Éblouir', 'lueur', 'sta', 0, 95, 1, 'La cible, éblouie, rate souvent ses attaques.', [st('ebloui', 1)]);
M('prisme', 'Prisme', 'lueur', 'spe', 75, 100, 3, 'Décompose la lumière. Éblouit parfois.', [st('ebloui', .25)]);
M('aurore', 'Aurore', 'lueur', 'sta', 0, 100, 2, 'Règle le Cadran sur Zénith et rend 15 % des PV.', [{ k: 'cadran', n: 8 }, { k: 'soin', v: .15 }]);
M('couronne', 'Couronne solaire', 'lueur', 'spe', 110, 90, 6, 'Un halo de soleil pur.', [{ k: 'nimbe', n: 1 }]);
M('halo', 'Halo protecteur', 'lueur', 'sta', 0, 100, 2, 'Regagne 2 points d’Anneau et Résistance +1.', [{ k: 'nimbesoi', n: 2 }, soi('res', 1)]);
M('etoiles', 'Pluie d’étoiles', 'lueur', 'spe', 60, 100, 2, 'De petites étoiles filantes. Coup critique fréquent.', [], { crit: 2 });
M('lanterne', 'Lanterne intérieure', 'lueur', 'sta', 0, 100, 2, 'Allume sa propre lumière : Magie +2.', [soi('esp', 2)]);
// Rouage
M('engrenage', 'Engrenage', 'rouage', 'phy', 25, 100, 0, 'Deux roues dentées frappent tour à tour.', [{ k: 'multi', a: 2, b: 2 }]);
M('foret', 'Foret', 'rouage', 'phy', 75, 95, 3, 'Perce les défenses. Anneau −1.', [{ k: 'nimbe', n: 1 }]);
M('remontage', 'Remontage', 'rouage', 'sta', 0, 100, 1, 'Remonte son ressort : Vitesse +2.', [soi('vit', 2)]);
M('balancier', 'Balancier', 'rouage', 'phy', 85, 100, 4, 'Un pendule massif. Recule le Cadran d’une phase.', [{ k: 'cadran', n: -1 }]);
M('marteau', 'Marteau-pilon', 'rouage', 'phy', 115, 80, 6, 'Un coup de forge démesuré.', [foe('def', -1, .3)]);
M('contretemps', 'Contretemps', 'rouage', 'spe', 65, 100, 3, 'Désaccorde l’adversaire : Énergie −1.', [{ k: 'eclat', qui: 'foe', n: -1 }]);
M('ressort', 'Coup de ressort', 'rouage', 'phy', 50, 100, 2, 'Se détend d’un coup et frappe le premier.', [], { prio: 1 });
M('vapeur', 'Jet de vapeur', 'rouage', 'spe', 70, 100, 3, 'Une vapeur brûlante. Brûle parfois.', [st('brulure', .2)]);
// Signatures
M('verdoiement', 'Verdoiement', 'seve', 'spe', 90, 100, 5, 'Fait éclore un printemps. Rend 30 % des dégâts.', [{ k: 'drain', v: .3 }, st('racines', .2)]);
M('forgeage', 'Forgeage éternel', 'braise', 'phy', 90, 100, 5, 'Un poing de magma. Défense +1.', [soi('def', 1)]);
M('lunaison', 'Lunaison', 'onde', 'spe', 90, 100, 5, 'La lune se brise en pluie. Avance le Cadran.', [{ k: 'cadran', n: 1 }]);
M('heureaube', 'Première Heure', 'seve', 'spe', 100, 100, 5, 'Règle le Cadran sur Aube après avoir frappé.', [{ k: 'cadran', n: 7 }]);
M('heurezenith', 'Heure Haute', 'braise', 'spe', 105, 95, 5, 'Règle le Cadran sur Zénith après avoir frappé.', [{ k: 'cadran', n: 8 }]);
M('heuresoir', 'Heure Pourpre', 'foudre', 'spe', 100, 100, 5, 'Règle le Cadran sur Crépuscule après avoir frappé.', [{ k: 'cadran', n: 10 }]);
M('heurenuit', 'Dernière Heure', 'ombre', 'phy', 110, 95, 5, 'Règle le Cadran sur Nuit après avoir frappé.', [{ k: 'cadran', n: 9 }]);
M('horsdutemps', 'Hors du temps', 'rouage', 'spe', 120, 90, 6, 'Une seconde qui n’existe pas. Vide l’Énergie adverse.', [{ k: 'eclat', qui: 'foe', n: -4 }]);
export const STATUS: Record<StatusId, { nom: string; col: string; ab: string; desc: string }> = {
  brulure: { nom: 'Brûlure', col: '#f0703a', ab: 'BRÛ', desc: 'Perd 1/14 des PV par tour, Attaque réduite d’un tiers.' }, venin: { nom: 'Poison', col: '#a05ac0', ab: 'POI', desc: 'Dégâts croissants à chaque tour.' }, torpeur: { nom: 'Torpeur', col: '#8a90c8', ab: 'TOR', desc: 'Ne peut pas agir pendant 1 à 3 tours.' },
  engourdi: { nom: 'Engourdi', col: '#e8c83a', ab: 'ENG', desc: 'Vitesse divisée par deux, 25 % de risque de ne pas agir.' }, ebloui: { nom: 'Ébloui', col: '#f8e8a0', ab: 'ÉBL', desc: 'Rate souvent ses attaques pendant 3 tours.' }, racines: { nom: 'Enraciné', col: '#5fb04e', ab: 'RAC', desc: 'Ne peut être rappelé et perd 1/12 des PV par tour.' },
};

/** capacités uniques : une seule espèce, un Nimbe légendaire, sait chacune d'elles */
export const UNIQUES = ['heureaube', 'heurezenith', 'heuresoir', 'heurenuit', 'horsdutemps'];
