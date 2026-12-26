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
- Jamais une simple route droite : au moins deux chemins entre deux points importants, des boucles, des raccourcis à sens unique (`saut`), des coins cachés récompensés, des détours facultatifs.
- La géographie commande : relief, eau, bois, puis routes, puis habitants. Aucun mur invisible. On arrive toujours du côté d'où l'on vient (sortir par le bas = arriver par le haut). Un escalier a deux bords, une sortie de grotte laisse entrer le jour. La carte du monde ne dévoile rien de l'histoire. Après un changement de carte, `npm run art` remet la carte du monde à jour.
- Une grotte dépose toujours le joueur devant la sortie par laquelle il est entré. Un coffre vidé disparaît. Le contour des continents (`tools/art/fin/monde_forme.png`) est le tracé du propriétaire : ne pas le remplacer.
- Un meuble ne cache ni porte ni façade, ne déborde pas d'un talus ; un banc se présente de face (`tools/decor.mjs`). Un talus vu de dos porte sa crête de pierres (`crete`). Les repères de la carte sont au milieu des villages (`repere`).
- Les Nimbes évolués restent rares dans la nature (`PART` dans `encounters.ts`, moins de 4 %). Un sauvage sort de l'herbe ou de l'eau, jamais du ciel. Les légendaires ferment le Luminaire.
- Vérifier le plan vu de dessus **et** la vue du joueur.

## Interface
- Le nom de celui qui parle a sa ligne à lui, séparée du texte. Aucun texte ne chevauche ni ne sort de son cadre.
- Une jauge se comprend au dessin : une rangée d'icônes peintes (anneaux d'or, cristaux bleus) plutôt qu'un mot. En combat, ni « Anneau », ni « Énergie », ni le type de l'adversaire ne sont écrits. Un portrait n'est jamais coupé par son cadre. Vocabulaire : **Énergie** (coût des capacités), **Anneau** (protection au-dessus de la tête), **éclats** (argent), **Nimbe** (la créature), **Ardeur** (points d'entraînement, 250 par statistique et 500 en tout), **objet tenu**, **Prismatique** (robe rare).

## Mouvements
- Un personnage immobile est debout, les deux pieds au sol : jamais une image de marche.
- Capture : la lanterne se tient au-dessus du Nimbe, aspire sa lumière, luit, puis tombe au sol. Elle ne tourne pas.

## Interdits
- Ajouter, retirer ou déplacer un objet dans `items.ts` sans relancer `python3 tools/art/fin/objets.py` : les images se décaleraient.
- Ne pas modifier les planches du héros validé (`heros_a`) ni Prismosaure (variante A).
- Aucun objet humain sur les nouveaux Nimbes. À chaque évolution : silhouette, posture, proportions et couleurs changent, avec un élément spectaculaire nouveau.
- Ne pas déplacer ni regrouper les tags de version.

## Commandes
`npm run art` (dessins) → `npm run build` → `node tools/test.mjs <section>` (données, acteurs, combats, objets, prismatiques, sauvegardes, scripts, évolutions, cartes, progression) → `npm run docs`. `npx tsc --noEmit` doit rester muet. `dist/` est versionné.
