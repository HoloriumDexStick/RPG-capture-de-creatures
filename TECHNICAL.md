# TECHNIQUE

TypeScript, rendu WebGL par Three.js, assemblage par esbuild. Aucune ressource externe : `dist/` contient `index.html`, `jeu.js` et les fichiers `ressources*.js` (images et police en base64, découpées par lots de 16 Mo), et fonctionne sans serveur.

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
| `src/core` | Boucle, entrées, audio, sauvegardes, hasard, ressources |
| `tools/art` | Fabrique de graphismes |

## Graphismes

Le parti pris est décrit dans [ART.md](ART.md). Tout part de sculptures mathématiques (champs de distance, `sculpt.mjs`), exploitées de deux façons :

- **décor** : `voxel.mjs` les convertit en volumes de cubes de 1/32 u (faces fusionnées, normales lissées, occlusion précalculée), instanciés par secteur dans `src/render/voxels.ts` ; les feuillages sont des bouquets de cartes (`arbres.mjs`) ; les pièces ont leur coque dans `src/render/rooms.ts` ;
- **vivants** : elles sont rendues en sprites. `acteurs.mjs` contient les sculptures articulées et les clips des espèces de référence, `anime.mjs` interpole les images-clés puis ajoute l’inertie, `src/render/acteur.ts` joue le tout en combat. Les autres espèces utilisent les gestes communs de `frames.mjs`.

`npm run art` ne refait que ce qui a changé (cache par empreinte). Toucher `sculpt.mjs`, `kit.mjs` ou `frames.mjs` refait les cent espèces : compter une douzaine de minutes.

Une rivière se déclare par sa source et ses méandres (`river`), un pont par sa case et son axe (`pont`) : berges, courant, cascades et hauteur du tablier en découlent.

## Ajouter…

- **un Nimbe** : une ligne dans `src/data/species.ts`, une sculpture dans `tools/art/creatures/`, puis `npm run art && npm run build && npm run docs` ;
- **son jeu d’acteur** : une entrée dans `tools/art/acteurs.mjs` avec sept clips (`idle tic atk mag hit ko win`) ; `npm test` vérifie anticipation, impact et récupération ;
- **un Nimbe en grain fin** (les 104 espèces) : `tour.png` (cinq vues), un `.webp` animé par geste et `reglage.json` (taille, clips, durées, lumières, place du Nimbe) dans `tools/art/fin/creatures/<nom>/`, puis `python3 tools/art/fin/nimbe.py <nom>`, `npm run art` et `npm run build`. L’outil écrit les planches de combat, d’exploration, des menus et la vignette ; le fichier `assets/acteur/<Nom>.meta` signale à `npm run art` de ne plus recalculer cette espèce depuis sa sculpture ;
- **un personnage** : ses planches et son `reglage.json` dans `tools/art/fin/<nom>/`, puis `python3 monter.py <nom>` depuis `tools/art/fin` et `npm run build` ; `look: '<nom>'` l’emploie ;
- **une variante de figurant** : une ligne dans `src/render/variantes.ts` (teintes visées, teinte d’arrivée), employée par `look: '<nom>:2'` ; elle est calculée à la première apparition ;
- **une capacité** : une ligne dans `src/data/moves.ts` ;
- **une région** : un fichier dans `src/data/maps/`, déclaré dans `index.ts`, et une table dans `encounters.ts` ;
- **une scène** : une fonction dans un fichier de `src/story/`, importé par `tout.ts`.

`npm test` signale toute référence manquante, tout lieu inaccessible et tout combat bloqué.

## Sauvegardes

`localStorage`, quatre emplacements (dont un automatique), somme de contrôle, copie de secours du fichier précédent et migration des champs absents. Export et import en texte.

## Essais rapides

`dist/index.html?map=plaine&x=38&z=30&h=9&dev=Mousselin:12,Louvio:7&s=seve,roche` place directement le joueur : carte, position, heure, équipe, sceaux.
