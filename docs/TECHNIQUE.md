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
| `dessins` | Dessins d'origine (Nimbes, personnages, objets, interface, carte) : la seule source à retoucher |
| `assets` | Images fabriquées par `tools/art` à partir de `dessins` et du code |
| `tools/art` | Fabrique de graphismes |
| `tools` | Assemblage, tests, documents, essais |

## Graphismes

Le parti pris est décrit dans [ART.md](ART.md). Deux chaînes, selon ce que l'on dessine :

- **décor** (code) : `arbres.mjs`, `palmier.mjs`, `rue.mjs` (extérieur), `mobilier.mjs` (intérieur) et `props.mjs` (petite nature) sculptent des volumes que `voxel.mjs` convertit en cubes fins ; `ground.mjs` peint les sols et les murs ; `monde.mjs` la carte du monde. Tout est refait par `npm run art`, qui ne recalcule que ce qui a changé ;
- **vivants, objets, interface** (planches) : `nimbe.py`, `personnage.py`, `accroupi.py`, `objets.py`, `lanternes.py` et `interface.py` lisent `dessins/` et écrivent dans `assets/`. `natif.py` ramène un dessin à sa vraie grille de pixels.

| Pour refaire… | Commande |
|---|---|
| un Nimbe | `python3 tools/art/nimbe.py <nom>` |
| un personnage | `python3 tools/art/personnage.py <nom>` |
| les lanternes, puis les icônes du sac | `python3 tools/art/lanternes.py && python3 tools/art/objets.py` |
| les cadres et jauges | `python3 tools/art/interface.py` |
| le décor et la carte du monde | `npm run art` |

Ensuite, toujours : `npm run build`.

Une rivière se déclare par sa source et ses méandres (`river`), un pont par sa case et son axe (`pont`) : berges, courant, cascades et hauteur du tablier en découlent.

## Ajouter…

- **un Nimbe** : une ligne dans `src/data/species.ts`, sa robe prismatique dans `src/data/prismes.ts`, puis dans `dessins/nimbes/<nom>/` : `tour.png` (cinq vues), un `.webp` animé par geste et `reglage.json` (taille, clips, durées, lumières, place). Lancer `python3 tools/art/nimbe.py <nom>`, `npm run art`, `npm run build`, `npm run docs` ;
- **un personnage** : ses planches et son `reglage.json` dans `dessins/personnages/<nom>/`, puis `python3 tools/art/personnage.py <nom>` et `npm run build` ; `look: '<nom>'` l’emploie ;
- **une variante de figurant** : une ligne dans `src/render/variantes.ts` (teintes visées, teinte d’arrivée), employée par `look: '<nom>:2'` ; elle est calculée à la première apparition ;
- **une capacité** : une ligne dans `src/data/moves.ts` ;
- **une région** : un fichier dans `src/data/maps/`, déclaré dans `index.ts`, une table dans `encounters.ts`, sa place dans `src/data/regions.ts` ; un village a son `gite(…)`, sa `boutique(…)` et sa Veilleuse ;
- **une scène** : une fonction dans un fichier de `src/story/`, importé par `tout.ts`.

`npm test` signale toute référence manquante, tout lieu inaccessible et tout combat bloqué.

## Sauvegardes

`localStorage`, quatre emplacements (dont un automatique), somme de contrôle, copie de secours du fichier précédent et migration des champs absents. Export et import en texte.

## Essais rapides

`dist/index.html?map=plaine&x=38&z=30&h=9&dev=Mousselin:12,Louvio:7&s=seve,roche` place directement le joueur : carte, position, heure, équipe, sceaux.
