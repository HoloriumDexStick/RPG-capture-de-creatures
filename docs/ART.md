# NIMBES — Charte artistique et technique

> Une règle avant toutes les autres : **rien n'entre dans le jeu parce que « ça marche »**.
> Un élément est validé quand il a l'air d'être *à sa place*, vu dans le jeu, à la taille du jeu.

## 1. L'image que nous cherchons

Un diorama de pixels : on doit avoir envie d'y poser la main. Le décor est un **vrai volume** éclairé par une vraie
lumière ; les êtres vivants sont des **dessins en pixels** posés dedans. C'est la famille « 2D-HD », avec notre
propre signature : la lumière du Cadran (aube rose, zénith doré, crépuscule cuivre, nuit indigo) teinte tout.

Ce que les références nous ont appris, et que nous appliquons :

| Référence étudiée | Ce que nous en retenons | Où c'est dans le jeu |
|---|---|---|
| Direction « HD-2D » ([Unreal, *Octopath Traveler*](https://www.unrealengine.com/en-US/spotlights/octopath-traveler-s-hd-2d-art-style-and-story-make-for-a-jrpg-dream-come-true), [*Octopath II*](https://www.unrealengine.com/developer-interviews/octopath-traveler-ii-builds-a-bigger-bolder-world-in-its-stunning-hd-2d-style)) | Personnages en pixels dans un monde réellement en 3D ; peu de rotation de caméra ; la lumière fait l'ambiance | Caméra fixe, ombres portées, profondeur de champ |
| *Dead Cells* ([80.lv](https://80.lv/articles/case-study-dead-cells-character-art-pipeline)) | Modeler en volume, rendre en pixels ; poser d'abord les poses-clés et leur rythme, les intervalles ensuite | `tools/art/acteurs.mjs`, `anime.mjs` |
| Végétation stylisée ([80.lv](https://80.lv/articles/stylized-nature-vegetation-animation-shaders)) | Cartes de feuilles en bouquets, normales empruntées à une sphère : de grandes masses de lumière, pas du bruit | `tools/art/arbres.mjs`, `src/render/voxels.ts` |

## 2. Perspective

| | Valeur | Pourquoi |
|---|---|---|
| Caméra d'exploration | champ 22°, plongée 39° | presque orthographique : les volumes se lisent, l'horizon reste hors champ |
| Caméra de combat | champ 27°, plongée ≈ 9° | à hauteur de Nimbe : présence et décor en profondeur |
| Lumière | vient du haut, à gauche et devant | tous les objets montrent un dessus clair, une face moyenne, un flanc droit sombre |

Un objet ne « fait » jamais semblant d'être en perspective : il est construit, la caméra s'en charge.

## 3. Proportions (1 unité ≈ 1 m ≈ une case)

Humain 1,7 · assise 0,42 · table 0,70 · dossier 1,0 · lit 1,2 × 1,9 · porte 1 × 1,9 · mur intérieur 2,95, épaisseur 0,3 ·
garde-corps 0,8 · chêne 4 à 5 · pont : 3 de large, 7 de portée, flèche 0,42.

## 4. Densité de pixels

**32 pixels par unité partout** : sols, murs, meubles, arbres, falaises, eau. Un meuble est un volume de cubes de
1/32 d'unité ; aucune texture n'est agrandie. Les Nimbes redessinés sont rendus en combat à 112–132 px par unité de sculpture, sans agrandissement.

## 5. Matière, couleur, lumière

- Chaque teinte est une **rampe de 7 tons** dont les ombres glissent vers le violet et les lumières vers le jaune.
- Matières reconnaissables sans légende : bois (veines dans le sens de la pièce), pierre (assises), laiton (reflet net), tissu (trame), verre, eau.
- Tout objet posé a : une **ombre portée**, une **occlusion au contact**, des arêtes éclairées.
- Contour sombre **uniquement** sur les êtres vivants : c'est lui qui les détache du décor.
- Peu de bruit : les détails se regroupent en masses. Si, en plissant les yeux, on ne lit plus la forme, on simplifie.

## 6. Lieux : la géographie d'abord

Un lieu se dessine dans cet ordre : relief → eau → chemins → bâtiments → végétation → détails. Chaque élément répond à
cinq questions : *pourquoi est-il là ? à quoi sert-il ? est-il cohérent avec le terrain ? utile au joueur ? bien intégré ?*

Exemple, la **Plaine des Rosées** : la Rosée naît d'une source sur le plateau du Vieux Chêne, tombe en deux cascades
dans l'étang des Lotus, traverse la plaine puis descend vers la mer. Les trois ponts existent parce que trois routes la
croisent. Les saules et les roseaux suivent la berge, les éboulis le pied des falaises, le pré clos le village.

Contrôle automatique : `node tools/audit-cartes.mjs` signale objets imbriqués, arbres sur un chemin, au bord du vide ou devant une porte.
La végétation semée au hasard cède toujours la place aux chemins, aux passages et aux objets utiles (`range()` dans `builder.ts`).

## 7. Intérieurs

Coupe de maison de poupée : murs épais, soubassement, poteaux et sablières, seuil et marche. Chaque pièce raconte un usage
par **zones** (dormir, manger, se chauffer ; étudier, observer). Les chaises regardent la table, le lit est adossé, la lunette
est près de la fenêtre. La lumière des fenêtres entre pour de bon et suit l'heure.

## 8. Créatures et personnages

Méthode, squelettes, gestes et grille de refus : [`DESSINER_UN_NIMBE.md`](DESSINER_UN_NIMBE.md). En résumé :

- anatomie d'abord, matière ensuite, un seul trait fantastique intégré au corps ;
- neuf gestes par espèce redessinée, propres à son caractère ;
- oreilles, queue, feuilles et eau suivent le corps **en retard** (ressort amorti calculé) ;
- en combat, l'angle de rendu est déduit de la position des deux adversaires et de la caméra : **ils se regardent** ;
- un sauvage sort de l'herbe ou de l'eau ; il n'apparaît jamais d'un coup.

### Nimbes en grain fin (les 104 espèces)

- Même grain que le héros : 64 px par unité en exploration, 44 en combat ; une seule palette par espèce, tirée de ses cinq vues de référence.
- L'auréole n'est jamais dessinée sur la planche : le jeu la pose, elle peut donc se briser.
- La lumière propre (goutte, croissant, bandes, anneaux, flamme) est marquée pixel par pixel ; elle seule brille la nuit, à chaque image du geste, sans clignoter. Les tons très clairs sont retenus pour ne pas brûler en plein soleil.
- Des pièces répétées (cristaux, plaques, épines) ne sont jamais toutes de la même taille ni de la même forme : une géante, une cassée, une fine, des petites, des angles différents.
- Une espèce peut avoir une lumière multicolore (`arc: true` dans `species.ts`, Prismosaure) : une seule teinte le jour, l’arc-en-ciel dans le noir, qui glisse lentement sur le corps.
- Un Nimbe à bout de forces s'endort en boule ; il n'est jamais montré blessé.
- **Une évolution change au premier coup d'œil** : silhouette, posture, proportions et couleurs, plus un élément spectaculaire nouveau. On garde les idées de la famille, jamais le même animal « en plus grand » ou « debout ». On compare les stades côte à côte avant d'animer.
- **Un Nimbe est un animal sauvage** : il ne tient, ne porte et n'enfile aucun objet fait ou posé par un humain (arme, livre, chapeau, écharpe, tissu, selle). Ce qui l'habille pousse sur lui : crête, plumage, collerette de peau, épines, mousse. La règle vaut pour les nouvelles espèces. Les objets des autres espèces déjà dessinées (Horlogarde, Minuitaure, Feufollaire, Sabrelin…) sont validés tels quels : ne pas les retirer.
- Volant ou marcheur : le dessin décide. Des pattes qui marchent touchent le sol (`anim: 'marche'` dans `species.ts`).

## 9. Interface « Cadran »

Un seul système pour tout le jeu (`src/ui/style.css`, `src/ui/kit.ts`) : encre bleu nuit, filet de laiton, coins coupés.

| Élément | Règle |
|---|---|
| Police | Cadran, 10 ou 20 px, jamais d'autre taille |
| Couleurs | cyan = toi, corail = l'adversaire, or = sélection et récompense |
| Pictogrammes | 11 × 11, une encre, dessinés dans `tools/art/pictos.mjs` |
| Boutons | même hauteur, même état choisi, flèche dorée au clavier |
| Combat | les bords seulement : ta plaque en bas à gauche, l'adversaire en haut à droite, commandes en bas à droite ; le centre appartient aux créatures |
| Cadran des heures | bandeau fin ; le grand cadran ne descend que lorsque l'heure change |

## 10. Du croquis au jeu

1. Étudier des références · 2. écrire l'intention en une phrase · 3. plusieurs essais · 4. les comparer côte à côte ·
5. garder, pousser · 6. intégrer · 7. regarder **dans le jeu**, de jour et de nuit · 8. corriger ou jeter.

Grille de refus — un seul « non » et on recommence :

- [ ] La silhouette se lit en une seconde, à la taille du jeu.
- [ ] On voit l'épaisseur, le dessus, le flanc, le contact au sol.
- [ ] La lumière vient du même côté que chez les voisins.
- [ ] L'élément a une raison d'être là.
- [ ] Un être vivant n'est jamais parfaitement immobile.
- [ ] Rien ne ressemble à un motif répété.

## 11. Outils

Liste et commandes : [`TECHNIQUE.md`](TECHNIQUE.md), « Graphismes ». Aucun fichier d'une bibliothèque tierce ; les dessins d'origine sont dans `dessins/`.

## 12. Standard des personnages (héros validé comme référence)

**Format** : 64 px par unité, donc un pixel du dessin = un pixel d’écran en 720p. Le héros mesure environ 93 px, soit trois têtes. Huit directions : cinq dessinées (face, 3/4 face, profil, 3/4 dos, dos), trois obtenues par miroir. La lanterne et la sacoche changent donc de côté vers la gauche : limite acceptée.

**Ce que le dessin doit réussir**
- une silhouette lisible en noir : mèche dressée, écharpe, manteau ouvert, bottes larges ;
- des vêtements en couches, avec volume et usure (genou rapiécé, sacoche, lanterne) ;
- un contour sombre teinté, jamais uniformément noir ;
- un visage expressif : 12 portraits (`docs/images/heros_expressions.png`) où seul le visage change.

**Animation** : respiration et clignement ; marche et course de 8 images par direction (`docs/images/heros_marche.gif`, `docs/images/heros_course.gif`). Contrôle obligatoire : les deux jambes alternent réellement, les bras s’opposent aux jambes, la course a deux phases de vol, les accessoires restent du bon côté.

**Fabrication, en toute transparence** : les planches sources (`dessins/personnages/heros_a/`) viennent d’un générateur d’images (ElevenLabs), à partir de descriptions écrites pour ce projet. Aucune image d’un autre artiste n’a été transmise. `tools/art/natif.py` et `personnage.py` les ramènent ensuite à une vraie grille de pixels et à une palette commune, détourent, corrigent les erreurs, remettent les images dans l’ordre et assemblent `assets/hd/`. Commande : `python3 tools/art/personnage.py heros_a`.

**Superposition des vêtements** : un vêtement porté au-dessus cache celui du dessous, sans qu’un pixel dépasse (col sous l’écharpe, cheveux sur la capuche). La consigne est écrite dans chaque demande, de l’intérieur vers l’extérieur, avec le côté exact de chaque accessoire. Toute planche qui y manque est refaite ou corrigée.

**Portraits** : les douze expressions sont demandées en une seule animation où tout est verrouillé sauf sourcils, paupières, joues et bouche. Une mèche ne bouge donc jamais d’une expression à l’autre.

**Réglages de `personnage.py`** (`reglage.json` de chaque personnage) : `taille`, `cellule`, `couleurs`, `portraits`, `paupieres` (avec `paupieres_finales`), `sous` (ligne de peau servant à la paupière), `repos` (reprend une image de marche), `greffe` (rend au repos un accessoire oublié), `gomme` (efface ce qui dépasse en haut), `poussiere` (points isolés), `tete` et `carrure` (même largeur de tête au repos et en marche), `corps` (mêmes couleurs au repos et en marche), `epaules` (dos trop étroit), `emprunt` et `remplace` (accessoire oublié par une vue), `efface`, `teint` et `regard` (retouches au pixel : planche, repos, yeux fermés). Rien ne doit toucher le haut d’une case : agrandir `cellule`.

**Contrôle** : tête de même largeur au repos et en marche (écart d’environ 8 % au plus) ; clignement relu agrandi sept fois ; accessoires suivis image par image ; vue de groupe dans le jeu.

Distribution complète, variantes et manques : [`PERSONNAGES.md`](PERSONNAGES.md).

## Effets des capacités

- Tout est lumière : énergie (`src/render/lumiere.ts`, 20 silhouettes calculées, en pixels), éclairs, tranches, ondes et étincelles (`src/render/fx.ts`). Jamais d’objet dessiné posé sur la scène.
- Une entrée par capacité dans `src/render/effets.ts`, jamais partagée ; un test le vérifie.
- Le cœur est clair, le bord garde la couleur de l’élément ; la créature touchée reste lisible hors de l’instant de l’impact.

## Objets et badges

- Les icônes viennent de planches peintes, dans `dessins/objets/`. `python3 tools/art/objets.py` les découpe et fabrique `assets/icons.png` (128 px par objet, dans l'ordre de `src/data/items.ts`).
- Une famille partage sa matière (laiton, verre, émail cerclé d'or), mais chaque objet a sa propre silhouette, reconnaissable en petit.
- Les neuf lanternes sont **la même lanterne**, sobre : changent le métal, le verre, la flamme et un petit signe sur le toit (`lanternes.py`). Pas d'ailes, de bijoux ni de volutes : un objet du sac reste un objet.
- Tout nouvel objet doit avoir son dessin : le script s'arrête s'il en manque un.

## Orientation et volume du décor
- Aucun objet n'est un simple panneau plat. La petite végétation est modelée à 32 px par unité avec une lumière douce (`doux` dans `voxel.mjs`) ; l'herbe est faite de cinq gerbes posées à des profondeurs différentes.
- Un objet a une orientation (`rot`, en degrés). Un arbre est seulement retourné, vers la gauche ou vers la droite, jamais de biais (il paraîtrait moins fourni) ; les rochers sont tournés au hasard, toujours pareil au même endroit ; un réverbère penche vers le chemin, un banc regarde le chemin ou l'eau, un panneau varie de ±35°. Un objet que l'on tourne a un dos (`DOS` dans `build.mjs`).
- La pierre a toujours des éclats, des fentes et de la mousse (`pierre` dans `rue.mjs`) : jamais une surface lisse.
- Le sol est mis à niveau sous chaque maison (`house`). Un panneau se place à côté du passage qu'il annonce, jamais devant ni contre un mur.
- Sur l'eau, le Veilleur est assis sur le dos de Nageombre ; il ne marche jamais sur l'eau. La monture (`raie`, `raie_aile`) et le Nimbe Nageombre partagent leurs repères : bleu nuit, ligne claire sur le dos, points cyan, bouts d'ailes clairs.
- Une pente à dévaler est du terrain, pas un objet. Elle est rare : retour rapide ou énigme.
- Dans une grotte, le sommet des murs est en roche et se fond dans l'ombre.
- Planches peintes de l'interface : `dessins/interface/`, découpées par `interface.py`. Les régions de la carte sont placées dans `src/data/regions.ts`.

## Robes prismatiques

`src/data/prismes.ts` donne pour chaque espèce ses couleurs maîtresses et ce qu'elles deviennent ; `src/render/prisme.ts` en tire une table de couleurs unique, appliquée par la carte graphique (combat, monde) et sur les images de l'interface. Une même idée par lignée ; les contours, les ombres et la lumière propre restent ceux du dessin. Ne jamais employer une simple rotation de teinte. Le contour prend la teinte de la zone qu'il borde et ne s'éclaircit jamais (`node tools/test.mjs prismatiques`).

## Carte du monde

- Le contour des continents est `dessins/carte/continents.png` (blanc = terre), tiré du tracé du propriétaire. Pour changer une côte, on retouche cette image, puis `npm run art`.
- Deux nuages cachent des lieux futurs ; rien n'est écrit dessus.

`tools/art/monde.mjs` (lancé par `npm run art`) dessine `assets/monde.png` en 640×360, un pixel pour deux cases (`ECHELLE`). Les régions bâties y sont tracées d'après leurs vraies cartes (sols, chemins, falaises, arbres, maisons, passages) : après toute modification d'une carte, relancer la commande. La moitié basse de l'image donne le pays de chaque pixel ; le jeu s'en sert pour réduire les terres inconnues à une silhouette. Style : aplats, petits dessins cernés, lumière d'en haut à gauche, aucune roche dans l'eau, rien qui dévoile l'histoire.

## Rochers et entrées de grotte

Ils reprennent la texture des falaises voisines (`falaise()` dans `tools/art/rue.mjs`). Une entrée de grotte est une butte du terrain (`antre()` dans `src/world/builder.ts`), pas un objet posé. Varier les lumières : lampions, torches, bornes, flotteurs, souches ; un réverbère n'a sa place que dans un village.

## Palmiers, capture et poses d'arrêt (v0.5.6)
- `tools/art/palmier.mjs` : tronc annelé en volume et palmes peintes sur cartes (96 × 120 pixels), même grain et même lumière que les feuillages d'`arbres.mjs`.
- `src/render/capture.ts` : toute la mise en scène de la capture ; `grains()` (`sprite.ts`) donne les couleurs réelles du Nimbe à sa poussière de lumière.
- Pose d'arrêt de profil : tirée de la planche debout, jamais d'une image de marche (`reglage.json` de chaque personnage).

## Gîtes, boutiques, arbres morts et bords de falaise (v0.5.7)
- **L’ouest est antique** (`src/render/antique.ts`) : Ambrelune est grecque (chaux éclatante, bleu, coupole ou fronton, frise à méandres), Fournaise et les Thermes sont romains (enduit ocre, soubassement rouge, arcades, tuiles rondes). Un style de maison = un pays.
- Un gîte et une boutique se reconnaissent de loin, partout pareils : toit framboise pour l'un ; toit turquoise et auvent rayé pour l'autre. Ces deux toits ne servent à rien d'autre, et la façade ne porte aucun médaillon.
- À l'intérieur, le comptoir touche le mur et fait un angle (`accueil` dans `interieurs.ts`) : on ne passe pas derrière, et rien ne se mêle à la personne qui accueille.
- Deux faces ne sont jamais dans le même plan (mur, plinthe, poutre, terrain) : c'est ce qui fait clignoter un intérieur quand on marche.
- Un arbre mort est un vrai arbre : racines, fût tordu, fourches de plus en plus fines, cime cassée, creux, champignons (`sec` et `ramure` dans `props.mjs`). Même écorce que les arbres vivants.
- Le sol qui retombe en haut d'une falaise garde le grain, la teinte et la lumière du dessus : aucun bord droit.

## Raccords (v0.5.10)
- Sols : `terrain.ts` mélange deux sols voisins au pixel, jamais d'un étage à l'autre. `buildTerrain(carte, marge)` prolonge le terrain au-delà du bord ; `lisiere()` y replante arbres et rochers, sauf dans l'axe des routes.
- Talus : pied évasé sur les côtés, rebord de touffes au nord. Grottes : `crete()` donne au sommet des murs un relief de blocs, `nuit` continue le noir autour de la carte.
- Haies : `haies.ts` construit un seul massif à partir des cases voisines, garni des bouquets de feuilles du chêne. Toute végétation haute utilise ces bouquets, jamais un volume lisse peint.
- `tools/art/monde.mjs` produit aussi `assets/large.png` (1120×680), la mer autour de la carte du monde.
