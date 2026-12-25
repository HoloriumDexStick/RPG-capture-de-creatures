export interface Trainer { nom: string; look: string; team: [string, number][]; ai: number; or: number; intro: string; fin: string; apres: string; needle?: boolean; music?: string; don?: [string, number]; biome?: string }
export const TRAINERS: Record<string, Trainer> = {};
export const T = (id: string, nom: string, look: string, team: string, or: number, intro: string, fin: string, apres: string, o: Partial<Trainer> = {}) => { TRAINERS[id] = { nom, look, team: team.split(' ').map(t => { const [s, l] = t.split(':'); return [s, +l]; }), ai: 1, or, intro, fin, apres, ...o }; };
// Plaine des Rosées
T('pl1', 'Tom, apprenti', 'enfant_a', 'Grignotin:4', 80, 'Mon Grignotin a mangé trois lanternes ce matin. Il est en pleine forme !', 'Il digérait encore, ça ne compte pas.', 'Observe le Cadran, en haut : quand l’heure plaît à ton Nimbe, il frappe plus fort.');
T('pl2', 'Odile, promeneuse', 'enfant_b', 'Plumiau:5 Chenillume:5', 120, 'Le vent se lève ! C’est l’heure des plumes.', 'Le vent est retombé…', 'Brise le Nimbe d’une créature, l’anneau au-dessus de sa tête : elle sera sonnée et bien plus facile à accueillir.');
T('pl3', 'Hector, meunier', 'fermier', 'Marcaillou:6 Grignotin:6', 160, 'Je mouds du grain, et parfois des Veilleurs trop pressés.', 'Bien moulu !', 'Si tu n’as plus d’Éclat, souffle un tour. Même le moulin s’arrête entre deux vents.');
// Vergers
T('ve1', 'Aline, apicultrice en herbe', 'enfant_b', 'Abeillon:7 Abeillon:7', 180, 'Mes abeilles t’ont repéré !', 'Elles sont vexées, maintenant.', 'Abeillon reconnaît les gens qui sentent la rose. Toi, tu sens l’herbe.');
T('ve2', 'Rémi, cueilleur', 'fermier', 'Chenillume:7 Plumiau:8 Grignotin:8', 220, 'Une pomme si tu gagnes. Un trognon sinon.', 'La voilà, ta pomme… Tiens, plus que le trognon.', 'Les Hiboulette dorment le jour dans les vieux troncs. Reviens à la nuit.');
T('et1', 'Éteigneur Brun', 'eteigneur', 'Suiechat:7 Louvio:7', 260, 'Les abeilles font trop de lumière. Ordre de Noctar : on éteint les ruches.', 'Tch. La nuit viendra quand même.', 'Laisse-moi, je réfléchis à ma vie.', { music: 'rival' });
T('et2', 'Éteigneuse Vesper', 'eteigneur', 'Loirgueil:8 Suiechat:8', 300, 'Une lanterne ? Comme c’est… vieillot.', 'Noctar saura ton nom.', 'Une nuit sans fin, tu imagines ? Plus de réveils.', { music: 'rival' });
