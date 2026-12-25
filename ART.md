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
1/32 d'unité ; aucune texture n'est agrandie. Les Nimbes de combat sont rendus dans une cellule de 168 × 152.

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

## 7. Intérieurs

Coupe de maison de poupée : murs épais, soubassement, poteaux et sablières, seuil et marche. Chaque pièce raconte un usage
par **zones** (dormir, manger, se chauffer ; étudier, observer). Les chaises regardent la table, le lit est adossé, la lunette
est près de la fenêtre. La lumière des fenêtres entre pour de bon et suit l'heure.

## 8. Créatures : des êtres, pas des images

Chaque espèce de référence possède sept clips, joués de face et de dos :

| Clip | Images | Rôle |
|---|---|---|
| `idle` | 16 à 18 | respiration, regard, oreilles, queue, clignement |
| `tic` | 16 à 18 | une manie propre à l'espèce (brouter, hurler, grignoter, se cacher dans son seau…) |
| `atk` / `mag` | 12 à 15 | **anticipation lente → frappe brève → récupération souple** |
| `hit` / `ko` / `win` | 6 / 10 / 10 à 16 | réaction, abandon, joie |

- L'attaque dit qui on est : le faon se cabre et charge des bois, le pangolin roule en boule, l'axolotl fouette de la queue.
- Oreilles, queue, feuilles et eau suivent le corps **en retard** (ressort amorti calculé, jamais dessiné à la main).
- En combat, l'angle de rendu est déduit de la position réelle des deux adversaires et de la caméra : **ils se regardent**.

## 9. Du croquis au jeu

1. Étudier des références · 2. écrire l'intention en une phrase · 3. plusieurs essais · 4. les comparer côte à côte ·
5. garder, pousser · 6. intégrer · 7. regarder **dans le jeu**, de jour et de nuit · 8. corriger ou jeter.

Grille de refus — un seul « non » et on recommence :

- [ ] La silhouette se lit en une seconde, à la taille du jeu.
- [ ] On voit l'épaisseur, le dessus, le flanc, le contact au sol.
- [ ] La lumière vient du même côté que chez les voisins.
- [ ] L'élément a une raison d'être là.
- [ ] Un être vivant n'est jamais parfaitement immobile.
- [ ] Rien ne ressemble à un motif répété.

## 10. Outils

Tout est produit par du code versionné (`npm run art`) : aucun fichier d'une bibliothèque tierce, chaque image peut être refaite.
`sculpt.mjs` sculpte et rend en pixels, `voxel.mjs` transforme une sculpture en volume, `anime.mjs` calcule les poses.
