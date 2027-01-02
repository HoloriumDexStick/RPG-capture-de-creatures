# TECHNIQUE

TypeScript, rendu WebGL par Three.js, assemblage par esbuild. Aucune ressource externe : `dist/` contient `index.html` et `jeu.js` (le jeu), `editeur.html` et `editeur.js` (l’éditeur de cartes) et les fichiers `ressources*.js` (images et police en base64, découpées par lots de 16 Mo), et fonctionne sans serveur.

## Organisation

| Dossier | Rôle |
|---|---|
| `src/data` | Données pures : espèces, capacités, types, objets, rencontres, dresseurs, quêtes, musiques, cartes |
| `src/creatures` | Un Nimbe : statistiques, expérience, évolutions |
| `src/battle` | Moteur de combat et d’accueil, sans aucun rendu : il renvoie une liste d’événements |
| `src/world` | Construction des cartes (`builder.ts`) et types du monde |
| `src/scenes` | Exploration, mise en scène du combat, progression |
| `src/render` | Terrain, décors, bâtiments, sprites, ciel, particules, post-traitement |
| `src/ui` | Boîte à outils d’interface, menus, dialogues, affichage |
| `src/story` | Chef d’orchestre (`game.ts`) et scripts par acte |
| `src/editeur` | Éditeur de cartes : `plan.ts` (gestes, sans affichage), `vue.ts` (plan vu de dessus), `vignettes.ts` (images tirées des vrais modèles), `catalogue.ts` (rayons et noms français), `essai.ts` (jouer la carte), `main.ts` (écran) |
| `src/core` | Boucle, entrées, audio, sauvegardes, hasard, ressources |
| `dessins` | Dessins d'origine (Nimbes, personnages, objets, interface, carte) : la seule source à retoucher |
| `assets` | Images fabriquées par `tools/art` à partir de `dessins` et du code |
| `tools/art` | Fabrique de graphismes |
| `tools` | Assemblage, tests, documents, essais |

## Graphismes

Le parti pris est décrit dans [ART.md](ART.md). Deux chaînes, selon ce que l'on dessine :

- **décor** (code) : `arbres.mjs`, `ecorce.mjs` (écorce commune à tous les troncs), `palmier.mjs`, `rue.mjs` (extérieur), `mobilier.mjs` (intérieur) et `props.mjs` (petite nature) sculptent des volumes que `voxel.mjs` convertit en cubes fins ; `ground.mjs` peint les sols et les murs ; `monde.mjs` la carte du monde. Tout est refait par `npm run art`, qui ne recalcule que ce qui a changé ;
- **vivants, objets, interface** (planches) : `nimbe.py`, `personnage.py`, `accroupi.py`, `objets.py`, `lanternes.py` et `interface.py` lisent `dessins/` et écrivent dans `assets/`. `natif.py` ramène un dessin à sa vraie grille de pixels.

| Pour refaire… | Commande |
|---|---|
| un Nimbe | `python3 tools/art/nimbe.py <nom>` |
| un personnage | `python3 tools/art/personnage.py <nom>` |
| plans de pièces, en couleurs vives | `python3 tools/art/pieces.py <dossier de sortie> [noms]` |
| la vapeur des nuages (une minute) | `python3 tools/art/vapeur.py` |
| les lanternes, puis les icônes du sac | `python3 tools/art/lanternes.py && python3 tools/art/objets.py` |
| les cadres et jauges | `python3 tools/art/interface.py` |
| le décor et la carte du monde | `npm run art` |

Ensuite, toujours : `npm run build`.

Une rivière se déclare par sa source et ses méandres (`river`), un pont par sa case et son axe (`pont`) : berges, courant, cascades et hauteur du tablier en découlent.

## Ajouter…

- **un Nimbe** : une ligne dans `src/data/species.ts`, sa robe prismatique dans `src/data/prismes.ts`, puis dans `dessins/nimbes/<nom>/` : `tour.png` (cinq vues), un `.webp` animé par geste et `reglage.json` (taille, clips, durées, lumières, place). Lancer `python3 tools/art/nimbe.py <nom>`, `npm run art`, `npm run build`, `npm run docs` ;
- **un personnage** : ses planches et son `reglage.json` dans `dessins/personnages/<nom>/`, puis `python3 tools/art/personnage.py <nom>` et `npm run build` ; `look: '<nom>'` l’emploie ;
- **une variante de figurant** : une ligne dans `src/render/variantes.ts` (`VARIANTES` : couleur moyenne de chaque pièce), employée par `look: '<nom>:2'` et calculée à la première apparition. Les pièces sont peintes dans `dessins/pieces/` ; protocole dans [`PERSONNAGES.md`](PERSONNAGES.md) ;
- **une capacité** : une ligne dans `src/data/moves.ts` ;
- **une région** : un fichier dans `src/data/maps/`, déclaré dans `index.ts`, une table dans `encounters.ts`, sa place dans `src/data/regions.ts` ; un village a son `gite(…)`, sa `boutique(…)` et sa Veilleuse ;
- **une énigme** : `b.enigme(sorte, id, x, z)` et `b.porte(id, condition, aspect, cases)` sur la carte. Les règles sont dans `src/world/enigmes.ts` (sans affichage), la mise en scène dans `src/scenes/mecanismes.ts`. Une pièce résolue est notée `e_<id>`, l’heure d’un cadran `h_<domaine>` ; `domaine` relie plusieurs cartes à une même heure ;
- **une pièce** : `room(id, nom, w, d, { pays, pans })`. `pays` choisit murs, sols et meubles (`src/world/pays.ts`, dessins dans `tools/art/interieurs.mjs`) ; on pose toujours le meuble commun (`lit`, `table`…), il prend l’allure du pays. `pans` creuse ou avance les murs ;
- **un lieu profond** : `m.profond = { haut, bas, noir }` assombrit la lumière avec l’altitude et noie dans la brume ce qui est sous le héros. Un geyser d’aspect `souffle` est une bouche d’air : silencieux si `si` est faux, il peut aussi faire descendre ;
- **un geyser** : `b.enigme('geyser', id, x, z, { vers: [X, Z], si: 'e_vanne' })` soulève le héros jusqu’à `vers` ; il ne souffle que si `si` est vrai. Un sablier est un levier d’aspect `sablier` ;
- **la lave** : `b.lave(forme)`, un lac qui brille et qu’on ne traverse pas, même à dos de Nimbe ;
- **une croûte sur la lave** : `b.porte(id, condition, 'coulee', cases)` sur des cases de lave ; ouverte, elle devient un passage. Un `trou` posé dans la lave se comble avec un bloc ;
- **un étang qui gèle** : `b.enigme('gel', id, x, z, { si: 'h:nuit' })`, posé sur l’eau, prend tout le plan d’eau ; `b.ecueils(cases)` y pose les rochers qui arrêtent la glissade ;
- **une barge** : `b.barge(id, condition, x, z, l, p, hauteur)` pose un accostage sur l’eau ; la barge vient au seul accostage dont la condition est vraie, et sert de pont. À poser après les zones. Les leviers d’aspect `treuil` la commandent ; le test `énigmes` rejoue tous les réglages ;
- **un casier** : `b.casier(id, condition, x, z, haut)` est un bassin que l’on remplit ou vide. Il s’étend depuis sa case à tout le sol de même hauteur, jusqu’aux talus, à l’eau et aux portes ; `haut` est le niveau de l’eau quand il est plein. Ses escaliers plus bas que ce niveau sont noyés. Une vanne est un `levier` ; deux casiers de conditions contraires s’échangent l’eau. Aucun objet solide au milieu d’un passage ;
- **un pont-levis** : `b.levis(id, condition, x, z, l, p, hauteur)` se dresse sur son bord est et s’abaisse quand la condition est vraie. Le moulin (`roue_eau`) tourne tout seul ;
- **un courant** : `b.enigme('courant', id, x, z, { dir, vers: [X, Z] })` couvre le rectangle d’eau entre les deux points ; les rochers y arrêtent le nageur ;
- **un couloir de vent** : `b.vent(id, x, z, largeur, hauteur, dir, si?)`, un courant à pied sec ; un rocher y arrête le marcheur, et le vent se retourne quand `si` devient vrai. Poser une `manche_air` à côté : elle s’oriente seule ;
- **un radeau de tourbe** : `b.fondriere(forme)` pose une eau où l’on ne nage pas, `b.enigme('radeau', id, x, z)` un radeau de 2 × 2 cases (coin en haut à gauche), `b.enigme('amarre', id, x, z, { air: 'radeau', vers: [x, z] })` la corde qui le ramène. Le héros le lance en marchant vers le large ; il file jusqu’à une rive, une souche (`souche_noyee`) ou un autre radeau. Sa place dure tant que l’on reste sur la carte. Calculs dans `enigmes.ts` (`lance`, `hale`, `escales`), rejoués en entier par le test `énigmes` ;
- **une grande aiguille** : `b.enigme('cadran', id, x, z, { aspect: 'moyeu' })` au centre, et un passage par heure, `b.travee(id, 'h:nuit', x, z, l, p, haut, 'grande')`. Le même `travee` en `'lumiere'` est un pont qui apparaît quand sa condition est remplie. Une carte qui a son heure à elle porte `m.domaine` et `m.heure` (le drapeau `h_<domaine>` garde l’heure choisie) ;
- **un carillon** : des `note` et un `chant` d’aspect `cloche` ;
- **une arène de lieu** : une fonction dans `LIEUX` (`src/data/arenas.ts`), choisie par `decor` ; `rideau` (`nuees.ts`) dresse des nuages derrière ;
- **une pierre d’aube** : `b.enigme('aurore', id, x, z, { vers: [x, z] })` et ses rangs de fleurs, `b.enigme('porte', …, { aspect: 'givrine', air: id, si: 'e_' + id, quand: [premier pas, dernier pas] })`. Un décor qui suit le jardin porte `show: 'e_' + id`. `clos` (`verre.ts`) bâtit un jardin entier à partir d’une liste de passages ; `aube` (`enigmes.ts`) cherche le chemin, avec une marge de pas perdus ;
- **des ombres sur la lave** : `M.soleil = true` éclaire la carte d'aplomb ; `b.enigme('verriere', id, x, z, { aspect: 'heliostat', dir })` un grand miroir, qui couche toutes les ombres de la carte du même côté ; `b.enigme('liane', id, x, z, { aspect: 'obelisque', long })` un obélisque dont l'ombre fige `long` cases de lave (sol `lave_midi`). Un obélisque qui roule : un `bloc` d'aspect `gnomon_2`, `gnomon_3` ou `gnomon_4`, et une liane qui porte `air: 'identifiant du bloc'`. `serres` (`tools/test.mjs`) essaie tous les réglages. Un relief long à calculer passe par `fige(b, forme)` (`outils.ts`) ;
- **une ombre qui répond aux pas** : `b.enigme('ombre', id, x, z, { aspect: 'miroir' | 'contraire', salle: [x0, z0, x1, z1], vers: [X, Z], lunes: [[x, z], …] })` : l'ombre part de `x, z`, le joueur entre par `vers`, et chaque pas du joueur dans la salle en fait faire un à l'ombre, de l'autre côté. Elle s'arrête contre les murs. Une fois passée sur toutes les `lunes`, elle s'efface et `e_id` est posé. Tout est dans `repond`, `frole` et `mene` (`src/world/enigmes.ts`) ; `mene` cherche la solution la plus courte et le test `énigmes` demande entre 14 et 90 pas ;
- **une ville éteinte** : `M.eteint = true` éteint toutes les fenêtres, sauf celles d'une maison qui porte `lampe: true` ; les nuages (toutes les cartes) sont une vapeur calculée d'avance (`python3 tools/art/vapeur.py` → `assets/vapeur.png` : rouge = soleil ou lune, vert = lueur du ciel, bleu = épaisseur), colorée selon l'heure par `teinte` dans `nuees.ts` ;
- **de la foudre** : `b.enigme('foudre', id, x, z, { vers: [X, Z], rythme: [n, d] })` deux piliers qui se renvoient un éclair après `n` anneaux, décalé de `d` ; `n = 1` ne s'arrête jamais. `b.enigme('abri', id, x, z)` une pierre sèche, où l'on revient. Un `bloc` d'aspect `cuivre` posé sur sa `dalle`, dans le rang de l'éclair, le coupe pour de bon. Tout est dans `charge`, `arcs`, `touche` (`src/world/enigmes.ts`), dessiné par `src/render/foudre.ts` ; le test `énigmes` mesure la marge de chaque passage ;
- **une boule de neige** : `b.enigme('boule', id, x, z)` dans une salle dont le sol mêle `poudreuse` (elle grossit) et `neige_tassee` (elle roule sans grossir) ; `b.enigme('trou', id, x, z, { aspect: 'faille' })` la crevasse qu’elle bouche à partir de la taille `GROSSE` (7 cases de neige). `essai` (`enigmes.ts`) prouve qu’il y a une solution ;
- **une verrière et ses lianes** : `verriere: true` dans les options de la carte met un toit de verre (ombre des fers au sol, soleil du côté ouvert). `b.bassin(forme)` pose une eau où l’on ne nage pas ; `b.enigme('verriere', id, x, z, { dir })` une manivelle (aspect `heliostat` : un miroir, en plein air) ; `b.enigme('liane', id, x, z)` une liane qui pousse de six cases vers le jour et fait un pont. Pour une liane qui se déplace : un `bloc` d’aspect `bac`, et une liane avec `air: 'identifiant du bac'`. Le côté choisi est gardé dans `e_<première manivelle>` et vaut pour toute la carte. `serres()` dans `tools/test.mjs` rejoue toutes les situations
- **l’image des nuages** : `tools/art/nuages.mjs` peint `assets/nuages.png` (un tapis qui se répète, six nuages debout) ; `src/render/nuees.ts` les fait dériver ;
- **un troupeau de nuages** : `cimes(b, replats, combes)` (`nuages.ts`) pose des sommets sur une mer de nuages. `b.combe(id, cor, x, z, haut)` fait d’un creux une combe que le troupeau remplit au niveau `haut` quand on sonne `cor` (une liste de cors : la combe où il dort tant qu’aucun n’a sonné ; liste vide : toujours pleine). `b.enigme('corne', id, x, z, { air })` un cor ; tous ceux d’un même `air` partagent le troupeau ; `si: 'autre cor'` en fait le jumeau ;
- **un pont suspendu** : `b.corde(id, x, z, 'eo' | 'ns', longueur, haut, si?)`, large de deux cases ; le vide reste dessous, et une rive de deux cases est posée à chaque bout ;
- **un wagonnet** : `b.rail(id, points, si?)` pose une voie, `b.enigme('wagon', id, x, z, { dir })` le chariot. Poussé, il suit la voie jusqu’au bout et enfonce l’éboulis (porte d’aspect `eboulis`, dont `si` est `e_` + son propre nom) placé sur la dernière case ; sinon il revient. Une aiguille est un levier d’aspect `aiguille` : le premier tronçon de chaque branche porte la condition `si` ;
- **une nacelle** : un geyser d’aspect `nacelle`, avec un `vers` à un autre étage. Il en faut deux pour l’aller et le retour, et un levier d’aspect `treuil` pour les débloquer ;
- **un arbre à pousser** : `b.fut(id, x, z, dir)`, deux cases de front et cinq cases de vide, rives au même niveau. Il ne se pousse que depuis son pied ;
- **un chant de cristal** : des `b.enigme('note', id, x, z, { ton: 0 à 4 })` et un maître `b.enigme('chant', id, x, z, { air: 'id1 id2 id3', txt })`. Rendu juste, il note `e_<id du chant>`, que lit la condition d’une porte (aspect `cristal`). `pli: 1` demande l’air à l’envers. Le test `énigmes` vérifie que chaque note s’atteint tant que la porte est fermée ;
- **un labyrinthe de courants** : `remous(b, id, zone, bassins, liens, lit)` (`outils.ts`) creuse des bassins calmes reliés par des courants à sens unique et ferme le reste de rochers. Ses morceaux s’appellent `id_0`, `id_1`… et le test `énigmes` les juge d’un bloc. `b.recifs(ondes)` borde la mer, après les sorties : plus `ondes` est grand, plus la barrière avance en vagues ;
- **une croûte tiède** : des `b.enigme('tiede', id + n, x, z)` côte à côte, à parcourir d’un seul trait ; réussie, elle note `e_<première plaque>`. Le test `énigmes` cherche la solution de la glace, du courant et de la croûte, et refuse un piège sans issue ;
- **un fanal et sa brume** : une nappe `voile` couvre un rectangle (`vers`) tant que `si` n’est pas vrai ; les `fanal` portent un follet, le premier avec `pli: 1`. Le follet éclaire `CLARTE` cases, s’éteint dans l’eau et la `vase` (`mouille`), et une passerelle baissée garde au sec. Règles dans `src/world/enigmes.ts`, dessin de la brume dans `src/render/nappes.ts`, preuve dans `tools/test.mjs` (`fanaux`) ;
- **un dresseur qui bouge** : `move: 'guet'` (il tourne la tête) ou `move: 'ronde'` avec `ronde: [[x, z], …]` en ligne droite et à plat ;
- **une cascade à geler** : `b.cascade(id, x, z, forme_du_haut, côté du trésor)` creuse d’un seul tenant la source, la chute et le bassin ; relier ensuite le bassin à la rivière voisine s’il y en a une. Une rivière qui descend tombe toute seule (`chutes`), et un filet d’eau d’une seule case se raccorde seul à son bassin (`maille` dans `src/render/terrain.ts`) ; **une nappe de brume** : `b.block(id, 'brume', cases)`. Le Sceau de chaque obstacle est dans `BARRAGES` (`src/world/types.ts`) ;
- **une route taillée dans la roche** : `tailler(b, [[forme, niveau]…], toit, semis)` ; tout ce qui n’est pas dans une forme devient falaise. `node tools/test.mjs progression` limite la part ouverte dès l’entrée ;
- **un bois plein** : `sylve(b, clairières, arbres, bas)` ferme tout ce qui n’est ni sentier (élargi d’une case), ni escalier, ni herbes hautes, ni clairière ; les premiers rangs au sud d’un chemin et au pied d’un talus restent bas. `haie(b, forme)` pose un mur de haie taillée. À appeler après les chemins, les maisons et la bordure ;
- **les raccords** : `done()` nettoie chaque carte (`roches`, `raccords`) : aucun objet dans un mur, aucun arbre sur un escalier, aucun coffre derrière une paroi. `node tools/raccords.mjs dossier [carte…]` photographie les cartes de près, pan par pan : à regarder avant chaque livraison ;
- **la pliure** : `.pli([[x, z, rx, rz, angle]…], …[x0, z0, x1, z1])` juste avant `.done()` (`src/world/pli.ts`) fait tourner le terrain autour de quelques centres, une fois la carte écrite. Escaliers, maisons, ponts, passages, obstacles, coffres, habitants et énigmes se déplacent d'un bloc ; le reste se courbe entre eux ; les rectangles donnés en plus (salle de Gardien) restent d'équerre. `PLIS` donne la nouvelle place d'un point : les passages des autres cartes s'y réfèrent, on continue donc d'écrire les coordonnées du plan d'origine. Le test `cartes` (« forme ») mesure le résultat.
- **les formes** : `node tools/formes.mjs dossier [carte…]` dessine le plan nu d'une carte et mesure ses lignes droites, ses biais et sa symétrie. Le procédé complet est dans [`CARTES.md`](CARTES.md) ;
- **la visibilité** : `cachette(m, x, z, arbres)` (`builder.ts`) calcule la part d'un sujet cachée au joueur par le relief, les maisons et les arbres. `clairs()` s'en sert à la fin de `range()` pour dégager coffres, panneaux, habitants et chemins ; en jeu, `camera()` (`world.ts`) relève la vue quand le héros est caché. La taille des houppiers est dans `CIME` : un nouvel arbre haut doit y figurer ;
- **la propreté** : `polir()` efface les entailles d'une case, `uniques()` les doublons et les plantes dans les maisons, `crete()` n'empile jamais deux pierres ;
- **les écrans** : `node tools/ecrans.mjs dossier 1366x768` ouvre chaque menu, signale tout texte coupé, hors de l'écran ou qui en chevauche un autre, et le photographie ;
- **Ponts** : `pont(x, z, axe)` puis `done()` : `portee` mesure l’eau et choisit `pont_ns` ou `pont_eo` (suffixe 5, 6, 8 ; sans suffixe, 7), `tabliers` retire les planches de `bridge` posées en pleine terre et rend le sol d’origine. Un décor que `deco` n’a pas pu poser est noté dans `m.oublis`, que le test refuse.
- **un étage de grotte** : `strates(b, [[forme, niveau]…])` pose les terrasses (la dernière l’emporte) et leurs parois ; `niche` creuse une échelle vers une autre carte, `crevasse` un trou où l’on tombe (`chute` sur le passage). Deux terrasses doivent se toucher pour qu’un escalier les relie ;
- **un cul-de-sac fermé** : `b.block(id, 'ronces' | 'rocher_fele' | 'tempete' | 'feu', cases)` à son seul accès, un coffre derrière ; `barre(b, zone, cases_ouvertes, décors, niveau)` referme le reste par une rangée de rochers. `node tools/test.mjs progression` refuse un obstacle qu’on peut contourner ;
- **un décor qui change avec l’histoire** : `show` sur un objet ou une lumière prend la même condition qu’un habitant (phare éteint ou allumé) ; elle est relue à l’entrée dans la carte. `dort: true` : un habitant dort debout, sans se tourner ;
- **une scène** : une fonction dans un fichier de `src/story/`, importé par `tout.ts`.

`npm test` signale toute référence manquante, tout lieu inaccessible et tout combat bloqué.

## Éditeur de cartes

- L’éditeur emploie les mêmes ressources, les mêmes modèles et le même moteur que le jeu : un décor ajouté au jeu y apparaît après `npm run build`. Il lui faut seulement un nom et un rayon dans `src/editeur/catalogue.ts` ; `npm test` refuse un décor oublié.
- `src/world/carte.ts` traduit une carte du jeu en plan à modifier (`epurer`), un plan en carte jouable (`achever`), et lit ou écrit les fichiers (`lire`, `ecrire`, `lireLot`, `ecrireLot`). Tout fichier est nettoyé à la lecture ; un fichier abîmé est refusé avec une explication.
- **Ajouter une carte au jeu** : poser le fichier téléchargé dans `cartes/`, puis `npm run build`. Une carte qui porte le nom d’une carte du jeu la remplace ; une nouvelle doit encore être reliée par un passage depuis une carte existante.
- Les cartes de l’éditeur vivent dans la base `nimbes.editeur` du navigateur, séparée des parties. Un essai n’écrit jamais dans la partie du joueur.
- Un habitant créé dans l’éditeur suit le script `perso` (`src/story/libre.ts`) : il parle, soigne, vend ou offre.

## Sauvegardes

`localStorage`, une seule partie (`nimbes.save.partie`), somme de contrôle, copie de secours du fichier précédent et migration des champs absents. Export et import en texte. Les quatre emplacements d'avant la v0.5.8 ne sont jamais effacés : la plus récente de ces parties est reprise tant qu'aucune nouvelle sauvegarde n'existe. La démo n'écrit pas.

Toute partie lue passe par `assainit` (`src/core/state.ts`) et `saine` (`src/creatures/sain.ts`) : chaque valeur est ramenée dans les limites du jeu et **un champ inconnu est supprimé**. Un nouveau champ de sauvegarde doit donc y être ajouté. `World.sure` replace un joueur enregistré hors des chemins.

## Solidité et sécurité

- `runBattle` (`src/scenes/battle.ts`) entoure le combat : une erreur ferme tout et rend la main sur la carte. `World.load` libère toujours le verrou.
- `dist/index.html` porte une politique de sécurité (écrite par `tools/build.mjs`) : aucun accès réseau, aucun script ajouté. Un script en ligne doit y déclarer son empreinte.
- Une texture créée pour une carte ou un combat est libérée avec lui (`userData.fin`) ; seules les 16 dernières grandes planches de combat restent en mémoire (`grande`).
- Les objets en volume lourds sont rangés par petits carrés (`lourd` dans `voxels.ts`) pour ne dessiner que ceux de l'image.

## Essais rapides

`dist/index.html?map=plaine&x=38&z=30&h=9&dev=Mousselin:12,Louvio:7&s=seve,roche` place directement le joueur : carte, position, heure, équipe, sceaux.


## Les chiffres des objets

Quand un objet a un équivalent dans Pokémon, il en reprend la valeur.

| Objet | Effet | Équivalent |
|---|---|---|
| Foulard, Monocle, Grelot d’obstination | ×1,5, une seule capacité | Bandeau, Lunettes, Mouchoir Choix |
| Orbe de braise | dégâts ×1,3, coûte 10 % des PV | Orbe Vie |
| Gourde sans fond | 1/16 des PV par tour | Restes |
| Ruban du dernier souffle | survit avec 1 PV | Ceinture Force |
| Cape de feutre | Résistance ×1,5, pas de soutien | Veste de Combat |
| Coquille d’enfance | défenses ×1,5 avant l’évolution | Évoluroc |
| Écorce d’épines | 1/6 des PV au contact | Casque Brut |
| Loupe d’artisan | ×1,2 si efficace | Ceinture Pro |
| Griffe d’ivoire | un cran de critique (1/24, 1/8, 1/2) | Lentilscope |
| Fiole de cou, Grelot de cristal | soin d’un quart, une altération | Baie Sitrus, Baie Prine |
| Plume hâtive | 20 % d’agir en premier | Vive Griffe |
| Plume d’élève | expérience ×1,5 | Œuf Chance |
| Médaillon porte-bonheur | éclats ×2 | Pièce Rune |
| Veilleuse de poche | précision ×1,1 | Loupe |
| Grosse racine | soins ×1,3 | Grosse Racine |
| Sangles | +8 d’Ardeur, Vitesse ÷2 | objets Pouvoir |
| Médaille d’ardeur | Ardeur ×2, Vitesse ÷2 | Bracelet Macho |
| Breloques | ×1,2 sur un type | Charbon, Eau Mystique… |
| Lanterne d’argent, d’or | ×1,5, ×2 | Super Ball, Hyper Ball |
| Lanterne d’éveil | ×5 au premier tour | Rapide Ball |
| Lanterne des heures | ×3 à la bonne heure | Sombre Ball |
| Lanterne-écho | ×3,5 si déjà accueilli | Bis Ball |
| Lanterne des profondeurs | ×3,5 sur le type Eau, ×3 en grotte | Filet Ball, Sombre Ball |

Double anneau, Réserve d’énergie, Montre fidèle, Marteau fêleur, Pendule d’exaltation, Ancre des heures et Lanterne fêlée jouent sur l’Anneau, l’Énergie ou le Cadran, qui n’existent pas dans Pokémon : leurs valeurs sont propres au jeu. Sources : Bulbapedia, Serebii, Pokémon Database.
