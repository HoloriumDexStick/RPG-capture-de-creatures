# Règles du projet NIMBES

Répondre au propriétaire du projet **en français, avec des mots simples**.

## Exigence de qualité (à ne jamais oublier)
- Le niveau atteint est un **plancher**. Une amélioration améliore l'aspect demandé **sans rien abîmer autour** ; on ne revient jamais à un rendu plus simple.
- Lire la demande au plus près. « Recentrer les visages » ne veut pas dire « montrer le corps entier ». Garder ce qui plaît, ne changer que le défaut signalé.
- Tout ce qui se voit est **regardé** en jeu (capture d'écran) avant d'être livré : cadrage, débordements, alignements, échelles, textures.
- Qualité avant quantité. Ne jamais annoncer comme fait ce qui ne l'est pas.

## Échelles et matières
- 1 unité = 1 case ≈ 1 m. Un Veilleur mesure **1,7 u** : tout objet est dessiné par rapport à lui (assise 0,44 ; comptoir 0,95 ; barrière 1,0 ; porte 2,1 ; réverbère 2,9 ; banc de deux places 1,9 de long).
- Grain commun : 64 pixels par unité, comme les personnages. Mobilier d'extérieur : `tools/art/rue.mjs` ; d'intérieur : `mobilier.mjs`.
- Un Nimbe garde la même stature de face, de dos et de profil (clé `tailles`, calculée dans `tools/art/build.mjs`).

## Cartes
- **Avant toute carte, lire `docs/CARTES.md` et suivre ses étapes dans l'ordre.** Chaque problème trouvé (par le propriétaire ou un contrôle) ajoute aussitôt une ligne à son carnet, avec un contrôle automatique quand il se mesure. Le plan nu (`node tools/formes.mjs dossier carte…`) doit être beau avant de poser le moindre décor.
- Jamais une simple route droite : au moins deux chemins entre deux points importants, des boucles, des raccourcis à sens unique (`saut`), des coins cachés récompensés, des détours facultatifs.
- La géographie commande : relief, eau, bois, puis routes, puis habitants. Aucun mur invisible. On arrive toujours du côté d'où l'on vient (sortir par le bas = arriver par le haut). Un escalier a deux bords, une sortie de grotte laisse entrer le jour. La carte du monde ne dévoile rien de l'histoire. Après un changement de carte, `npm run art` remet la carte du monde à jour.
- Une grotte dépose toujours le joueur devant la sortie par laquelle il est entré. Un coffre vidé disparaît. Le contour des continents (`dessins/carte/continents.png`) est le tracé du propriétaire : ne pas le remplacer.
- **Un obstacle ferme pour de bon** : ronces, rocher fêlé, tourbillon, feu ou eau barrent un vrai cul-de-sac, vu depuis le chemin, sans aucun détour (`barre` dans `outils.ts`), avec un trésor plus rare derrière. Au moins un par route et par grotte ; `node tools/test.mjs progression` le prouve.
- **Le chemin principal résiste aussi** : la route directe se voit, mais elle est coupée par le terrain (falaise, lave d'un bord à l'autre, saut). La lave et l'eau ne contournent jamais poliment un sentier, et elles ont **une source et une fin visibles** (cratère, chute, bassin, mer) : jamais une bande qui entre par un bord et sort par l'autre sans raison. Depuis l'entrée, sans rien résoudre, une route ou une grotte n'ouvre guère plus d'un tiers de sa surface (`tailler` dans `outils.ts`, test `progression`).
- Une grotte a des **étages**, comme une route Victoire : terrasses (`strates`), échelles (`niche`), crevasses où l'on tombe (`crevasse`), et des recoins qu'on n'atteint que d'un autre étage. Une paroi reste basse devant le héros : elle ne le cache jamais.
- **Rien d’inutile** : un pont ou une passerelle ne couvre que l’eau et une case d’appui par rive (`portee`, `tabliers` dans `builder.ts`) ; une clôture ferme quelque chose, un chemin mène quelque part, une barque touche l’eau ; un objet se voit et a sa raison d’être là où il est, sinon on ne le pose pas. Le test `cartes` en vérifie une partie.
- Un meuble ne cache ni porte ni façade, ne déborde pas d'un talus ; un banc se présente de face (`tools/decor.mjs`). Un talus vu de dos porte sa crête de pierres (`crete`). Les repères de la carte sont sur les Veilleuses (`repere`).
- Les Nimbes évolués restent rares dans la nature (`PART` dans `encounters.ts`) : aucun sous son niveau d'évolution, environ 4 % vers le niveau 15, 10 % à partir du niveau 35, 1 % pour une dernière forme. Un sauvage sort de l'herbe ou de l'eau, jamais du ciel. Les légendaires ferment le Luminaire.
- **La mer est un terrain** : du large où l'on nage librement, des îlots, et des courants en labyrinthe (`remous`) qui mènent quelque part sans jamais retenir. Le sens d'un courant se lit d'un coup d'œil ; la limite est une barrière de récifs irrégulière (`recifs`).
- **Une salle de Gardien ou de légendaire a un axe** : porte, allée, escalier, maître des lieux, colonnes et statues s'y alignent ou se répondent de chaque côté (liste dans `tools/test.mjs`, à compléter à chaque nouvelle salle).
- Une **Veilleuse** sert seulement à voyager. On se soigne et on dort au **gîte** (`gite` : toit framboise), on achète à la **boutique** (`boutique` : toit turquoise, auvent rayé). Un de chaque par **ville**, toujours la même façade sans médaillon, jamais ces toits ailleurs. Aucun soin sur les routes : entre deux villes, une ou deux cartes de route et des lieux annexes, comme dans Pokémon.
- Après une défaite, on se réveille au gîte de la dernière ville traversée : l'hôte soigne, un dixième des éclats est perdu (`lost` dans `game.ts`).
- Les maisons suivent leur pays : grecques à Ambrelune, romaines à Fournaise et aux Thermes (`style` dans `antique.ts`). Le gîte et la boutique gardent leur toit et leur auvent partout.
- **Chaque pays a son intérieur** (`pays` dans `room`), et les pièces varient de forme (`pans`). Aucune façade vide : toute maison s’ouvre sur quelqu’un et une raison d’entrer.
- **Le lieu d’un légendaire en impose tout au long du chemin** : vu de loin, un mécanisme lié à son heure, de moins en moins de monde, une dernière salle vide (tableau dans `docs/FEUILLE_DE_ROUTE.md`).
- Un comptoir touche le mur : on ne passe jamais à côté (`accueil` dans `interieurs.ts`).
- **Aucune texture coupée par un trait** : deux matières se rejoignent par un bord irrégulier (rive, talus, mur de grotte, pente, haie). Le sol, l'eau et la forêt continuent au-delà de la carte (`elargir`, `lisiere`). Une chute d'eau tombe d'un seul front (`chutes`).
- **Aucun raccord bâclé** : une cascade est une seule eau, de la source au bassin (`cascade`, `chutes`, écume au pied, langues d'eau en haut) ; l'eau ne remonte jamais ; une falaise s'arrête au ras d'un escalier ; une crête de roche relie les pans de talus ; rien n'est pris dans un mur. Toute carte touchée est photographiée de près et **regardée pan par pan** avant livraison : `node tools/raccords.mjs dossier carte…` ; le test `cartes` en vérifie une partie.
- **Toujours visible** : un coffre, un panneau, un habitant, un chemin ne se cachent jamais derrière un arbre, une maison ou un relief (`cachette`, `clairs` dans `builder.ts`). Si le héros passe derrière un monument, la caméra se relève ; rien ne devient transparent. Un nouvel arbre haut reçoit sa taille dans `CIME`.
- **Dessin propre** : ni doublon, ni entaille d'une case, ni plante dans une maison, ni porte dans l'eau, ni végétation en rangs (même au-delà du bord : `prolonge`, `lisiere` dans `types.ts`). Le test `cartes` (« dessin ») le refuse ; un défaut signalé par le propriétaire devient un nouveau contrôle, essayé d'abord sur le défaut lui-même.
- En combat, les Nimbes ont les pattes sur un sol normal : jamais dans la lave ni l'eau (`arenas.ts`).
- Sur la carte du monde, un lieu reste **petit** (`ECHELLE` dans `regions.ts` : 1 pixel = 2 cases) ; le reste du continent garde de la place pour la suite. Un escalier ne se prend que par ses deux bouts (`flanc`), le héros ne marche jamais dans la roche (`recul`). Une entrée de grotte est une ombre noire pleine.
- Plan du monde validé (`docs/FEUILLE_DE_ROUTE.md`) : chaque ville, chaque route et chaque lieu annexe est une carte. Une route n'est **jamais droite** : elle zigzague, monte et redescend un vrai relief (étages de 2 niveaux), et offre plusieurs passages ; modèle : `petales.ts`. Deux routes ne se croisent que dans un lieu rond et nommé. Sur la carte du monde, aucune grande zone vide : chaque pays a ses couleurs, ses essences et ses repères.
- Une énigme est montrée une fois en facile, puis combinée ; toujours recommençable, l’identifiant est unique dans tout le jeu, et `node tools/test.mjs énigmes` prouve qu’elle a une solution. Une alcôve a ses cloisons visibles ; un étage n’a pas de porte sur la rue.
- **Formes naturelles** : rien ne descend tout droit de haut en bas, aucune étagère horizontale, aucun plan en miroir. Rivières, falaises et chemins partent en biais, tournent, se rejoignent ou se croisent. Dessiner en diagonale dès le départ, puis plier la carte (`pli` dans `builder.ts`). Seul ce qui est bâti reste régulier (tombeau, salins, digues, salle de Gardien). Le test `cartes` (« forme ») le refuse.
- **Un mécanisme nouveau par lieu**, jamais empilé : glace de nuit (`gel`), courant, croûte `tiede`, wagonnet et aiguilles (`rail`), radeau de tourbe et sa corde (`radeau`, `amarre`, `fondriere`), nacelle, dresseurs en `ronde` ou au `guet`, lumière et grandes lianes (`verriere`, `liane`, `bassin` : toute la carte change d’un coup), chant des cristaux (`note`, `chant` : toujours jouable sans le son, par la couleur et le nombre de pointes), brume et follets (`voile`, `fanal`), troupeau de nuages et cors (`corne`, `combe` : un seul troupeau, il porte ou il libère le creux), ponts suspendus (`corde`), boule de neige qui grossit et bouche une crevasse (`boule`, `faille` : les blocs se posent après `done()`), grande salle de glace (`gel` sans condition dans la neige : entrée large de trois cases, retour toujours possible), pierre d’aube et fleurs de verre (`aurore`, `givrine`, `clos` : la lumière avance d’un cran à chaque pas ; un seul long chemin, jamais gagné en piétinant). grande aiguille du Cadran (`travee`, `moyeu` : un seul pont, quatre heures), lave qui fige à l’ombre des obélisques (`obelisque`, `heliostat`, `gnomon` : un anneau d’or = un pas ; un seul miroir couche toutes les ombres de la carte). Une erreur ramène au départ de l'énigme, sans perte. Aucun Nimbe sauvage n'apparaît sur ces pistes. La cascade se gèle avec le Givre, la brume se lève avec le Sceau de la Brume.
- **Une carte n'est jamais un carré vide** : on pose d'abord la masse (forêt, roche, eau), puis on y creuse le chemin (`sylve` dans `outils.ts`, après chemins et maisons). Chaque route a un détour imposé, un raccourci qui se gagne et un dresseur inévitable. Aucun arbre ne cache le héros sur un chemin.
- **Un lieu a sa palette, tenue partout** : essences, buissons, sol, falaises, décor de combat, carte du monde (modèle : Bois des Songes). Les très grands arbres se dressent derrière une clairière, jamais devant ; au cœur d'un fourré, une `_cime` légère suffit. Un champignon vient en bouquet inégal, couleurs sourdes : jamais lisse ni à pois réguliers.
- **Un cristal est taillé** (`gemme`, `bouquet`, `gangue`, `bloc` dans `tools/art/gemmes.mjs`) : facettes planes, arêtes vives, pointe de travers, **une seule matière par bouquet** du pied sombre à la pointe claire, tailles très inégales, gangue de roche. Jamais de pointe ronde, d’arc-en-ciel, d’éventail régulier ni de blanc brûlé. **Le thème d’un lieu est dans ses murs, son sol et sa lumière**, pas dans des bibelots posés : une couleur dominante, une roche éteinte de la même teinte, des filons dans la paroi (`veine`). **Jamais de cristaux éparpillés** : quelques gisements serrés au pied d’une paroi (`gisement` dans `builder.ts`), du sol nu entre eux ; un cristal qui sert (note) a son socle.
- **Les Cimes** (biome `cimes`) : roche bleu clair veinée de blanc, alpage, sentier doré, genévriers et arolles, mer de nuages tout autour. Ni terre brune, ni herbe sèche.
- **L’Arbre qui rêve** (`arbre_reve`) est unique : une seule carte le porte, aucun autre arbre n’a sa taille ni ses couleurs or et corail. Un décor immense ouvre la vue (`VUES` dans `builder.ts`) : on le voit en entier, sinon il ne sert à rien. Tout tronc a une écorce en vrai relief, dont les fibres suivent le bois (`ecorcer` dans `tools/art/ecorce.mjs`), jamais des traits peints ; sur le grand arbre, une liane y pose de vraies feuilles au ras du bois, en touffes inégales, jamais des boules. Quand un détail déplaît, l’**améliorer**, pas le supprimer.
- Vérifier le plan vu de dessus **et** la vue du joueur.
- À chaque livraison de cartes, **envoyer au propriétaire** l’image de chaque carte entière avec sa place sur la carte du monde, et la vue d’ensemble : `node tools/plans.mjs dossier carte…` puis `node tools/plans.mjs dossier monde carte…` (dossier hors du dépôt).

## Interface
- Le nom de celui qui parle a sa ligne à lui, séparée du texte. Aucun texte ne chevauche ni ne sort de son cadre.
- Une jauge se comprend au dessin : une rangée d'icônes peintes (anneaux d'or, cristaux bleus) plutôt qu'un mot. En combat, ni « Anneau », ni « Énergie », ni le type de l'adversaire ne sont écrits. Un portrait n'est jamais coupé par son cadre. Vocabulaire : **Énergie** (coût des capacités), **Anneau** (protection au-dessus de la tête), **éclats** (argent), **Nimbe** (la créature), **Ardeur** (points d'entraînement, 250 par statistique et 500 en tout), **objet tenu**, **Prismatique** (robe rare).

- Un objet du sac reste sobre : pas d'ornements inutiles. Les neuf lanternes sont la même lanterne (`tools/art/lanternes.py`).

- Un type s'affiche **toujours** avec son image et son nom (`typeTag`). Toute valeur seule dans sa case commence par une majuscule.
- Le nom d'un Nimbe passe par `nomNimbe` : irisé et suivi d'une étoile s'il est prismatique. Un Nimbe reçu se montre dans un cadre, jamais posé sur la carte.
- Cadres : seuls les coins sont dessinés (`tools/art/ui.mjs`), bords et fond viennent du CSS ; jamais d'image étirée. Une liste montre des lignes entières (`cran`). Regarder aussi en 1366×768 et en écran large : `node tools/ecrans.mjs dossier 1366x768`.
- Rien de l'interface ne s'affiche avant que son décor soit prêt.
- Un nouveau champ de sauvegarde s'ajoute aussi dans `assainit` (`src/core/state.ts`), sinon il est effacé à la lecture.
- Une seule sauvegarde, pas de bouton Charger. Le menu Pause montre la carte du joueur, pas l'équipe.
- Les chiffres des objets suivent leur équivalent Pokémon (tableau dans `docs/TECHNIQUE.md`).

## Mouvements
- Un personnage immobile est debout, les deux pieds au sol : jamais une image de marche.
- Capture : la lanterne se tient au-dessus du Nimbe, aspire sa lumière, luit, puis tombe au sol. Elle ne tourne pas.

## Interdits
- Ajouter, retirer ou déplacer un objet dans `items.ts` sans relancer `python3 tools/art/objets.py` : les images se décaleraient.
- Une variante (`src/render/variantes.ts`) ne teinte que la pièce visée, jamais la peau, les bijoux ni les accessoires ; mêmes couleurs sur la planche et le portrait, au repos et en marche. Rien n'est deviné par la couleur : le plan de pièces (`dessins/pieces/`) dit quel pixel change. Un défaut se corrige dans le plan, puis on suit le protocole de `docs/PERSONNAGES.md` (plan en couleurs vives, test `acteurs`, résultat regardé). Redessiner une planche oblige à refaire son plan.
- Ne pas modifier les planches du héros validé (`heros_a`) ni Prismosaure (variante A).
- Aucun objet humain sur les nouveaux Nimbes. À chaque évolution : silhouette, posture, proportions et couleurs changent, avec un élément spectaculaire nouveau.
- Ne pas déplacer ni regrouper les tags de version.

## Rangement
`dessins/` = dessins d'origine, seuls à retoucher ; `assets/` et `dist/` = fabriqués ; `docs/` = documents ; `cartes/` = cartes faites avec l'éditeur ; à la racine, seulement README, CLAUDE.md, JOUER.bat, EDITEUR.bat et la configuration. Un nouveau décor reçoit un nom et un rayon dans `src/editeur/catalogue.ts` : l'éditeur reste toujours à jour. Pas d'essais, d'anciennes versions ni de fichiers inutilisés dans le dépôt.

## Commandes
`npm run art` (dessins) → `npm run build` → `node tools/test.mjs <section>` (données, acteurs, combats, objets, prismatiques, sauvegardes, scripts, évolutions, cartes, énigmes, éditeur, gîtes, progression, histoire) → `npm run docs`. `npx tsc --noEmit` doit rester muet. `histoire` joue toute la partie tout seul : à relancer après toute scène, quête ou passage modifié. `dist/` est versionné.
