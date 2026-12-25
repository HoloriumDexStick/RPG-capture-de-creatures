# TECHNIQUE

TypeScript, rendu WebGL par Three.js, assemblage par esbuild. Aucune ressource externe : `dist/` contient `index.html`, `jeu.js` et `ressources.js` (images et police en base64), et fonctionne sans serveur.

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

Chaque Nimbe, personnage ou décor est une petite sculpture mathématique (champs de distance) rendue en pixel art : palette réduite, contour, ombrage à étapes, poses animées. `npm run art` ne refait que ce qui a changé (cache par empreinte). Le jeu place ces images dans un décor 3D à texels alignés, avec lumière dynamique, ombres, flou de profondeur et halo.

## Ajouter…

- **un Nimbe** : une ligne dans `src/data/species.ts`, une sculpture dans `tools/art/creatures/`, puis `npm run art && npm run build && npm run docs` ;
- **une capacité** : une ligne dans `src/data/moves.ts` ;
- **une région** : un fichier dans `src/data/maps/`, déclaré dans `index.ts`, et une table dans `encounters.ts` ;
- **une scène** : une fonction dans un fichier de `src/story/`, importé par `tout.ts`.

`npm test` signale toute référence manquante, tout lieu inaccessible et tout combat bloqué.

## Sauvegardes

`localStorage`, quatre emplacements (dont un automatique), somme de contrôle, copie de secours du fichier précédent et migration des champs absents. Export et import en texte.

## Essais rapides

`dist/index.html?map=plaine&x=38&z=30&h=9&dev=Mousselin:12,Louvio:7&s=seve,roche` place directement le joueur : carte, position, heure, équipe, sceaux.
