# CARTES — le procédé

Comment on fabrique une carte de NIMBES, dans l’ordre. On le suit pour chaque nouvelle carte et pour chaque reprise. **Il grandit avec le jeu** : chaque problème trouvé ajoute une ligne au [carnet](#carnet-des-problèmes), et un contrôle quand il se mesure.

Les outils cités sont décrits dans [TECHNIQUE.md](TECHNIQUE.md) ; les lieux à venir dans la [feuille de route](FEUILLE_DE_ROUTE.md). Cartes à imiter : **Route des Pétales** (spirale), **Route des Saules** (rivière qui revient sur elle-même), **Route de la Gorge** (relief et torrent), **Thermes de Cendre** (deux eaux qui se rejoignent).

## 1. L’idée

- [ ] **Une phrase** résume le lieu : ce qu’on y voit, ce qu’on y fait, ce qu’on raconte en sortant. Sans cette phrase, on ne dessine pas.
- [ ] **Une seule nouveauté** : un mécanisme propre au lieu, montré sans danger, puis seul, puis combiné.
- [ ] **Une forme que les cartes voisines n’ont pas** : spirale, boucle en huit, éventail, gradins autour d’un creux, rivière en lacet, crête en diagonale…
- [ ] **Une palette** : essences, sols, falaises, lumière, décor de combat.
- [ ] Les entrées sont du côté indiqué par la carte du monde.

## 2. La masse et les lignes

On pose le plein avant le vide, et **en biais dès le premier trait**.

- [ ] La masse centrale (lac, colline, bois, gouffre) que l’on contourne.
- [ ] L’eau : une source, un lit qui tourne, une fin. Un affluent ou un bras qui la rejoint vaut mieux qu’un seul trait. Lit d’au moins 2 cases, sauf pour un gué d’énigme.
- [ ] Le relief : des étages qui se chevauchent et tournent autour de la masse, jamais des étagères l’une sous l’autre.
- [ ] Les chemins : ils montent en travers de la pente, se croisent et se rejoignent. Au moins deux façons d’aller d’un point important à l’autre, une boucle, un détour imposé, un raccourci qui se gagne.
- [ ] Pour une grotte : des salles de tailles différentes, reliées de travers ; jamais deux ailes jumelles.
- [ ] Ce qui est bâti reste d’équerre (salle de Gardien, tombeau, salins, digues, place d’une ville) et tranche sur le reste.

## 3. La pliure

- [ ] La carte écrite, on la courbe : `.pli([[x, z, rx, rz, angle]…], …salles à garder droites)` juste avant `.done()`. Deux tours de sens contraire donnent un S ; 45 à 60 degrés se voient, 20 ne se voient pas.
- [ ] Si la carte reste raide après la pliure, c’est le dessin de départ qui est à refaire : la pliure assouplit, elle ne rattrape pas un mauvais plan.

## 4. Le premier regard : le plan nu

`node tools/formes.mjs dossier carte` donne le plan sans décor et ses mesures. **On ne pose aucun décor tant que ce plan n’est pas beau.**

| Mesure | On vise | Le test refuse |
|---|---|---|
| contours en biais | 45 % ou plus | moins de 36 % |
| falaise toute droite | 10 cases ou moins | plus de 16 |
| rive toute droite | 6 cases ou moins | plus de 11 |
| plan en miroir | 50 % ou moins | plus de 62 % |

- [ ] En fermant à demi les yeux, on reconnaît une forme, pas des bandes ni une croix.
- [ ] Aucune eau coupée, aucun chemin qui finit sans raison.

## 5. Les blocages

- [ ] Depuis l’entrée, sans rien résoudre, environ un tiers de la carte est ouvert.
- [ ] La route directe se voit, mais le terrain la coupe.
- [ ] Au moins un obstacle de Sceau ferme un vrai cul-de-sac, visible depuis le chemin, avec un trésor plus rare derrière.
- [ ] Un dresseur ne s’évite pas ; les autres gardent un virage ou un bout de pont.
- [ ] Une erreur ramène au départ de l’énigme, sans perte.

## 6. Le décor

- [ ] Les bois et la roche remplissent tout ce qui n’est ni chemin ni clairière, et continuent au-delà du bord.
- [ ] Chaque objet a sa raison d’être là. Sinon on ne le pose pas.
- [ ] Rien ne cache un coffre, un panneau, un habitant, une porte ou le héros.
- [ ] Un coin caché récompense la curiosité.
- [ ] Toute maison s’ouvre sur quelqu’un.

## 7. Le contrôle

1. `npm run art`, `npm run build`, puis les tests `cartes`, `progression`, `énigmes`, `éditeur`, `gîtes`, `scripts` et `sauvegardes`.
2. **La carte entière** : `node tools/plans.mjs dossier carte`. La forme se lit-elle toujours, une fois habillée ?
3. **De près, pan par pan** : `node tools/raccords.mjs dossier carte`. On suit chaque rivière de sa source à sa fin, puis chaque falaise d’un bout à l’autre : c’est là que se cachent les coupures.
4. Un défaut trouvé se corrige **à la source** (l’outil commun), puis on repasse toutes les cartes que cet outil touche.
5. Un test qui passe ne suffit pas : ce qui déplaît à l’œil est un défaut.

## 8. La livraison

- [ ] Tous les tests passent sur la version finale.
- [ ] Le propriétaire reçoit l’image de **chaque** carte touchée et la vue du monde.
- [ ] On dit ce qui n’est pas encore au niveau.
- [ ] Le carnet ci-dessous est à jour.

## Carnet des problèmes

Une ligne par problème, qu’il vienne du propriétaire ou d’un contrôle. On essaie d’abord le contrôle sur le défaut lui-même : s’il ne le voit pas, il ne sert à rien.

| Vu en | Le problème | Ce qu’on fait maintenant | Contrôle |
|---|---|---|---|
| v0.6.1 | une route « à quatre passages » qui paraît toute droite | elle zigzague, monte et redescend un vrai relief | à l’œil |
| v0.11.0 | tout est accessible, il suffit de contourner | un obstacle ferme un vrai cul-de-sac (`barre`) | test `progression` |
| v0.13.0 | la lave s’écarte poliment du sentier | le terrain coupe la route directe | test `progression` |
| v0.13.1 | des coulées de lave venues de nulle part | une source et une fin visibles | à l’œil |
| v0.14.0 | des cartes comme des carrés vides | la masse d’abord, le chemin creusé dedans (`sylve`, `tailler`) | à l’œil |
| v0.18.0 | la porte d’une salle de Gardien n’est pas centrée | un axe : porte, allée, escalier, Gardien | test `cartes` |
| v0.18.7 | un raccord d’eau et de falaise bâclé | une cascade est une seule eau ; photos pan par pan | test `cartes` (raccords) |
| v0.18.8 | des ponts trop longs, des objets inutiles | un pont couvre l’eau et une case par rive | test `cartes` |
| v0.19.1 | des coffres et des habitants derrière un arbre | `clairs` dégage la vue ; doublons et entailles effacés | test `cartes` (dessin) |
| v0.20.0 | des étagères horizontales, une rivière de haut en bas | dessin en biais, puis pliure | test `cartes` (forme) |
| v0.20.0 | la pliure coupait une rivière (Ruches, Gorge) | `plier` rouvre le lit au plus court | en partie : l’eau qui ne se touche que par un coin ; le reste à l’œil |
| v0.20.0 | des langues d’eau et des pointes de terre d’une case | elles se retirent jusqu’à la rive | à l’œil |
| v0.20.0 | effacer une « miette » d’eau ouvrait un trésor fermé (Grotte des Échos) | relancer `progression` après toute retouche de l’eau | test `progression` |
| v0.20.0 | des grottes et des villes en miroir | deux moitiés qui ne se répondent pas | test `cartes` (forme) |
| v0.20.1 | des grottes faites de rectangles assemblés | une galerie est un ruban courbe (`ruban`), jamais une suite de `R` | test `cartes` (forme) |
| v0.20.1 | la pliure rouvrait un passage à côté d’une vanne (Marées) | toute cloison d’énigme va dans les zones à garder droites de `.pli` | test `progression` |
| v0.20.1 | des éclats de roche clairs dans le noir, au pied des grottes | une paroi s’éteint en s’éloignant du sol (`terrain.ts`) | à l’œil |
| v0.21.0 | un obstacle posé trop court laissait un tour d’une case à côté | poser l’obstacle sur toute la largeur du passage, calculée après la forêt et les falaises | test `progression` |
| v0.21.0 | le chemin d’un escalier traçait une bande claire sur un sol sombre | la terre d’un escalier reprend le sol du pays | à l’œil |
| v0.21.0 | un lampion juste devant un escalier | rien dans l’axe d’un escalier, à deux cases | à l’œil |
| v0.21.0 | un arbre d’un autre pays, trop vif pour un marais | une essence propre au lieu (`saule_noir`) | à l’œil |
| v0.22.0 | une ville annoncée au sud d’une autre sans aucune route entre les deux | avant un nouveau lieu, suivre du doigt chaque liaison du plan du monde | à l’œil, sur la vue du monde |
| v0.22.0 | des rochers posés sur une seule ligne en travers d’une rivière : on dirait un barrage | décaler chaque rocher, en biais | à l’œil |
| v0.22.0 | une lande plantée de grands pins serrés : le vent ne se voit plus | la végétation basse d’abord, les arbres par bouquets | à l’œil |
| v0.22.0 | un arbre dessiné couché, plat une fois debout | dessiner un objet qui bascule dans sa position debout, écorce sur toutes ses faces | à l’œil, dans les deux positions |
| v0.23.0 | des falaises en tranchées droites au sud d’une carte : le dernier rang se prolonge | donner à `tailler` le niveau du plateau au sud (dernier paramètre, `rase`) | à l’œil, sur les gros plans du bas |
| v0.23.0 | un escalier de descente qui butait sur un rebord : tout le bas de la ville était coupé | vérifier les hauteurs aux deux bouts de chaque escalier | test `cartes` (inaccessible) |
| v0.23.0 | une nacelle qui déposait le héros au pied de la paroi | départ et arrivée à deux étages différents | test `énigmes` (« ne change pas d’étage ») |
| v0.23.0 | des rochers et des marches gris au milieu d’une craie blonde | une matière de pays se tient partout : falaise, marches, crête, entrée de grotte, pavés, éboulis | à l’œil |
| v0.23.0 | un rail qui disparaissait quand on changeait l’aiguille | dessiner toute la voie, et ne raccorder que le côté choisi | à l’œil, dans les deux positions |
| v0.24.0 | une cloison qui laissait un trou au bout : on contournait la porte | fermer toutes les cases libres de la rangée, pas seulement celles de la forme dessinée ; ne pas plier (`pli`) une carte à cloisons d’une case | test `progression` (part ouverte dès l’entrée) |
| v0.24.0 | une salle dont l’escalier donnait sur une marche de trop | deux étages reliés par un escalier doivent se toucher : prolonger les deux sols jusqu’à lui | test `cartes` (PNJ inaccessible) |
| v0.24.0 | la lumière du jour décalée à côté de la sortie | la sortie (`warp`) fait exactement la largeur du passage | à l’œil |
| v0.24.1 | des cristaux en crayons de couleur : pointes rondes, teintes mélangées, blanc brûlé | un cristal se dessine avec `gemme`, `bouquet` et `gangue` (`tools/art/gemmes.mjs`) : facettes planes, une matière par bouquet, une grande pointe et des petites très inégales | test `données` (« cristal ») |
| v0.24.2 | des cristaux semés au hasard : un petit ici, trois là | un beau décor se pose en masse : quelques gisements serrés contre la paroi (`gisement`), du vide entre eux ; un objet qui sert a son socle | `cartes` |
| v0.24.1 | une grotte de cristal où les cristaux n’étaient que des bibelots posés par terre | le thème d’un lieu est dans ses murs, son sol et sa lumière : une couleur dominante, une roche éteinte de la même teinte, des filons dans la paroi (`veine`), de gros blocs, des petits | à l’œil |
| v0.24.0 | un lac de grotte réduit à des flaques | dans une petite nappe, la rive et l’îlot mangent l’eau : même matière que le sol, et un îlot petit | à l’œil |
| v0.25.0 | une fondrière de la même couleur que la terre : on ne voyait pas où marcher | ce qui arrête et ce qui porte se distinguent d’un coup d’œil : terre claire, eau sombre, une bordure nette et irrégulière entre les deux | à l’œil |
| v0.25.0 | un détroit oublié laissait un radeau passer d’une énigme à la suivante | une énigme de glissade se rejoue en entier, depuis chaque entrée, avec toutes les positions possibles | `énigmes` (« radeaux ») |
| v0.25.0 | de grands arbres devant la fondrière cachaient le radeau | aucun grand arbre dans les quatre rangs sous une énigme : des buissons | à l’œil |
| v0.26.0 | des vitres enfoncées d’un étage, ou décalées en marches, au bord d’une terrasse | un mur courbe prend la hauteur du sol le plus haut juste derrière lui | à l’œil |
| v0.26.0 | des nénuphars alignés, des buissons en rangs dehors | semer au hasard avec des écarts inégaux, jamais ligne par ligne | à l’œil |
| v0.26.0 | l’ombre de la verrière tombait aussi sur l’herbe, dehors | une lumière propre à un lieu couvert s’arrête à ses murs (`uToit`) | à l’œil |
| v0.26.0 | un pont de liane oublié aurait enfermé le joueur sur un îlot | une énigme qui déplace des ponts se rejoue en entier, et chaque situation garde un retour | `énigmes` (« lianes ») |
| v0.26.0 | une forêt de très gros arbres ralentissait la carte | dans une masse, un arbre très détaillé reste rare | à l’œil |
| v0.27.0 | le cor existait, on pouvait le sonner, mais rien ne le dessinait | toute pièce que l’on touche a son dessin (`vox` dans `mecanismes.ts`) | `énigmes` (« jamais dessinée ») |
| v0.27.0 | la Route des Nuages mettait 28 secondes à s’ouvrir | n’essayer que les réglages possibles : un seul troupeau, donc un seul cor à la fois | `cartes` (« à construire ») |
| v0.27.0 | au fond d’un creux de deux étages, le héros disparaissait derrière la paroi du sud | un gradin de roche au pied de chaque paroi tournée vers nous | `cartes` (« dessin ») |
| v0.27.0 | un îlot dessiné comme un rectangle dans les nuages | deux ovales qui se chevauchent, comme pour un étang | à l’œil |
| v0.27.0 | une crête nue et toute droite autour des combes | la semer de genévriers et de rochers, à écarts inégaux | à l’œil |
| v0.27.0 | un grand arbre devant un cor | aucun arbre haut devant un cor, un coffre ou un panneau | `cartes` pour coffres et panneaux ; à l’œil pour un cor |
| v0.27.0 | des nuages calculés à chaque image, trop lourds | préparer le relief une fois, puis le faire glisser (`tapis` dans `nuees.ts`) | à l’œil |
| v0.27.1 | des nuages comme un drap froissé, coupés net contre la roche | une matière molle se peint en volumes entiers (corps, bourgeons, ombre de contact), et des nuages debout cachent le raccord avec la falaise | à l’œil, de jour, au couchant et de nuit |
| v0.28.0 | les blocs d’une salle de boule de neige déplacés ou effacés par le décor semé au hasard | poser les pièces d’une énigme après `done()`, marquées `salle` | `énigmes` (chaque boule doit combler une faille) |
| v0.28.0 | deux rues au même escalier qui ne se touchent pas | au pied et en haut d’un escalier, ajouter une plaque de chaque niveau à la liste de `tailler` | `cartes`, `progression` |
| v0.28.0 | un plancher de glace en miroir dont on ne pouvait plus ressortir | une salle en miroir a deux sorties et une entrée large de trois cases ; chercher les colonnes avec le retour compris | `énigmes` (« piège le Veilleur ») |
| v0.28.0 | un escalier posé au bord de la glace, que l’on ne pouvait pas gravir | la première marche accueille celui qui s’arrête devant | `énigmes`, puis à l’essai en jeu |
| v0.28.0 | un bord de baie gelée bleu nuit, coupé droit | le lit d’un étang toujours gelé est en `glace`, et la glace passe sous la berge | à l’œil |
| v0.28.0 | des coraux et des buissons verts dans la neige | `houx_neige` et `serac_bas` les remplacent dans le biome `neige` | à l’œil |
| v0.29.0 | une énigme de temps gagnée en piétinant à l’entrée | un seul long chemin minuté, et des leurres ajoutés tant qu’il reste le seul | `énigmes` (« se gagne en piétinant ») |
| v0.29.0 | un jardin clos que l’on contournait par le bord | la haie du bas file jusqu’au vide, des deux côtés | `énigmes` (« on contourne le jardin ») |
| v0.29.0 | un cadre de récifs carré autour d’une île de falaises | pas de `recifs` quand aucune plage ne mène à l’eau ; quelques glaces serrées contre les falaises | à l’œil, sur le plan entier |
| v0.29.0 | un rocher fêlé de dix cases de large | ne barrer que le sentier ; la forêt ferme le reste | à l’œil |
| v0.30.0 | une cloche posée sur une case en contrebas : visible, mais hors de portée de la main | la poser au niveau du sol où l’on marche | `énigmes` (« hors de portée », hauteur comprise) |
| v0.30.0 | des ronces contournées par un couloir d’une case | prolonger le mur jusqu’au bord du vide | `progression` (« ne ferme rien ») |
| v0.30.0 | des fosses rebouchées toutes seules dans une salle sombre | les creuser après `done()` | à l’œil |
| v0.30.0 | un combat de fin dans un décor de grotte ordinaire | un lieu unique a son arène (`LIEUX` dans `arenas.ts`) | à l’œil |
| v0.31.0 | un coffre ou un habitant pris dans la falaise, une fois la carte pliée | `niches` le ramène sur une case libre et visible | `cartes` : à hauteur de main |
| v0.31.0 | un gisement ou un tas de sel posé au milieu d'un passage de deux cases | un objet plein se pose contre une paroi, jamais dans un goulet | `énigmes` : tout levier s'atteint à pied |
| v0.31.0 | un anneau de lave ouvert par le pli, une porte plus étroite que son passage | vérifier le tour complet **après** le pli ; la porte couvre tout le passage | `énigmes` : « se contourne » |
| v0.31.0 | un ruisseau coupé par un chemin tracé après le pont | tracer les chemins, puis l'eau, puis le pont | `cartes` : flaque isolée |
| v0.31.0 | le bord d'une terrasse de grotte tranché à la règle | rebord de roche irrégulier dans `terrain.ts` | à l'œil |
| v0.31.0 | deux cartes qui donnent le même nom à un obstacle ou à une scène | préfixe propre à chaque carte | `histoire` |
| v0.32.0 | une paroi dressée devant la première case d'un chemin d'ombre | la roche au sud d'un passage reste à sa hauteur, jamais relevée après coup | vue du joueur |
| v0.32.0 | une terrasse rétrécie qui perd le chemin arrivant par l'escalier | relancer le calcul de l'énigme après **chaque** retouche de la forme | `énigmes` : trésor et miroir atteints |
| v0.32.0 | un combat éclairé de nuit dans une salle où il est toujours midi | la lumière du combat suit celle de la carte (`soleil`) | à l'œil |
| v0.32.0 | un pont de lumière allumé, mais infranchissable : le calcul disait oui, le jeu disait non | traverser **à pied**, dans le vrai jeu, chaque passage qu'une énigme ouvre, jusqu'à la carte suivante | au clavier |
| v0.32.0 | une forme recalculée des millions de fois : trente secondes pour ouvrir la carte | `fige` calcule la forme une fois | `cartes` : temps d'ouverture |
| v0.33.0 | un sommet dessiné, avec ses escaliers, mais impossible à gravir : la marche du haut ne touchait pas son étage | un étage commence une case **derrière** le haut de l'escalier ; poser les escaliers du haut vers le bas | `cartes` : personnage inaccessible |
| v0.33.0 | des récifs pleins mais invisibles : on bute sur de l'eau | toute case fermée en mer porte un récif dessiné (`recifs`) | vue du joueur |
| v0.33.0 | un éclair contourné par la terrasse d'à côté | un passage gardé va d'un bord à l'autre du couloir, piliers compris | `énigmes` : chaque éclair ferme vraiment |
| v0.33.0 | le récif du large dessinait un cadre bien droit | son épaisseur varie beaucoup, il avance et recule dans la mer | pan par pan |
| v0.33.0 | en épaississant le récif du large, le seul chenal vers la première île s'est bouché | un chenal d'arrivée est tracé exprès, et l'on relance `énigmes` après toute retouche du récif | `énigmes` : tout s'atteint depuis l'arrivée |
| v0.33.0 | une rangée de pierres de rattrapage coupait la scène finale | la nef et les paliers de la dernière salle sont dégagés avant de finir | à l'œil |
| v0.34.0 | quatre villages posés en carré, deux par deux : un plan en miroir | on décale chaque lieu en hauteur et en largeur, et les chemins serpentent entre eux | vue d'ensemble |
| v0.34.0 | un morceau de ville recopié coupait ses maisons : l'une flottait dans le vide, une autre disparaissait | une maison recopiée est entière, avec une case devant sa porte, ou elle n'est pas là ; on avance le sol sous celles qui comptent (`souvenir`) | `cartes`, et à l'œil |
| v0.34.0 | un décor de combat au nom faux coupait le combat dès la première seconde, sans rien dire | chaque décor de combat est construit et vérifié | `combats` : décors |
| v0.34.0 | les maisons d'un décor de combat n'étaient jamais dessinées | tout nouveau décor de combat est regardé dans un vrai combat | vue du joueur |
| v0.34.0 | un pont de lumière s'arrêtait une case avant la rive ; personne ne l'avait vu, l'autre chemin restait ouvert | chaque pont est contrôlé à ses deux bouts, et traversé à pied | `énigmes` : deux rives |
| v0.34.0 | une dalle à atteindre, cachée par un réverbère | rien de haut dans les deux cases devant une dalle | `énigmes` : dalle cachée |
| v0.34.1 | des nuages de jour simplement teintés en bleu la nuit : une nappe pâle, plus claire que les villages | la nuit a ses propres couleurs ; le fond reste toujours plus sombre que les chemins et les lieux | vue du joueur et vue d'en haut |
| v0.34.2 | des nuages en boules cernées d'un trait : un dessin animé, pas des nuages | un nuage est un volume : lumière qui le traverse, bord flou et effiloché, masses très inégales (`vapeur.py`) ; jamais de contour | vue du joueur ; le test `données` compare l'image à ses mesures |

## À reprendre

Aucune carte connue pour l’instant. Restent ronds ou d’équerre exprès, et notés dans `MIROIR` et `LONG` (`tools/test.mjs`) : l’île du Phare, le Gouffre, Rosépine et la salle de Bastan, dans les Mines.
