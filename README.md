# NIMBES — Le Cadran Brisé

RPG d’exploration et de capture de créatures en pixel art 2,5D, entièrement en français, solo et hors ligne.

![La Plaine des Rosées](docs/images/capture-plaine.png)

| Village | Gîte | Combat |
|---|---|---|
| ![Clairval](docs/images/capture-clairval.png) | ![Gîte](docs/images/capture-maison.png) | ![Combat](docs/images/capture-combat.png) |

Le Grand Cadran qui règle les heures de Cadrane s’est brisé. Autour de chaque heure vivent les **Nimbes**, des créatures couronnées d’un anneau de lumière. Tu es Veilleur : tu les accueilles dans tes lanternes, tu réunis les Sceaux et tu empêches Noctar d’arrêter le temps sur la nuit.

## Jouer sous Windows

1. Bouton vert **Code → Download ZIP** en haut de cette page, puis décompresse le fichier.
2. Double-clique sur **`JOUER.bat`**. Rien à installer, aucune connexion nécessaire : le jeu s’ouvre avec Edge ou Chrome.
3. Pour voir tout de suite les 104 Nimbes, choisis **Démo : tous les Nimbes** sur l’écran titre.

Les sauvegardes restent dans le navigateur : garde le même navigateur et le même dossier. Le menu Sauvegarder permet aussi d’exporter une partie. Pour rejouer une ancienne version : [docs/VERSIONS.md](docs/VERSIONS.md).

## Dessiner ses propres cartes

Double-clique sur **`EDITEUR.bat`** : l’éditeur de cartes s’ouvre dans sa propre fenêtre, avec tous les sols, décors, maisons, personnages et Nimbes du jeu.

![L’éditeur de cartes](docs/images/capture-editeur.png)

- **Peindre** : sol, relief (falaises, escaliers, pentes), eau (cascades et ponts), bois, hautes herbes, zones infranchissables.
- **Poser** : maisons avec leur intérieur, habitants, dresseurs, Nimbes, coffres, panneaux, passages entre cartes, entrées de grotte.
- **Voir en 3D** montre le vrai rendu, **Jouer** fait marcher dans la carte, **Vérifier** cherche ce qui coincerait.
- Tout s’enregistre seul sur l’ordinateur. **Télécharger** crée un fichier : posé dans `cartes/` puis suivi de `npm run build`, il entre dans le jeu.

## Où trouver quoi

| Je cherche… | C’est ici |
|---|---|
| **le jeu, prêt à lancer** | `JOUER.bat` (il ouvre le dossier `dist/`) |
| **l’éditeur de cartes** | `EDITEUR.bat` |
| la liste des créatures, avec images et statistiques | [docs/BESTIAIRE.md](docs/BESTIAIRE.md) |
| les personnages, leurs rôles et leurs variantes | [docs/PERSONNAGES.md](docs/PERSONNAGES.md) |
| ce qui a changé à chaque version | [docs/VERSIONS.md](docs/VERSIONS.md) |
| ce qui est prévu, et les cartes à venir | [docs/FEUILLE_DE_ROUTE.md](docs/FEUILLE_DE_ROUTE.md) |
| comment on fabrique une carte | [docs/CARTES.md](docs/CARTES.md) |
| les règles de dessin | [docs/ART.md](docs/ART.md) |
| comment ajouter un Nimbe | [docs/DESSINER_UN_NIMBE.md](docs/DESSINER_UN_NIMBE.md) |
| comment le code est rangé | [docs/TECHNIQUE.md](docs/TECHNIQUE.md) |

| Dossier | Ce qu’il contient |
|---|---|
| `dessins/` | **les dessins d’origine**, ceux que l’on retouche : `nimbes/<nom>/`, `personnages/<nom>/`, `pieces/` (plans de recoloration), `objets/`, `interface/`, `carte/` |
| `src/` | le programme : règles, histoire, cartes, affichage |
| `cartes/` | les cartes faites avec l’éditeur et ajoutées au jeu (dossier créé avec la première) |
| `tools/` | les outils qui fabriquent les images et vérifient le jeu |
| `assets/` | les images préparées pour le jeu, **fabriquées** à partir de `dessins/` : ne pas les modifier à la main |
| `dist/` | le jeu terminé, **fabriqué** lui aussi |
| `docs/` | les documents ci-dessus et leurs images |

## Commandes du jeu

| Action | Clavier | Souris |
|---|---|---|
| Se déplacer | Flèches ou ZQSD (position WASD) | maintenir le clic |
| Parler, ouvrir, valider | Entrée ou E | clic |
| Courir / pas de loup | Maj / Ctrl ou C | |
| Menu / carte | Tab ou I / M | |
| Annuler | Échap ou Retour | |

Toutes les touches se changent dans **Réglages**.

## Les idées du jeu

- **Le Cadran** : un combat se joue au tour par tour sous un cadran à quatre heures. Il avance tous les trois tours ; l’heure en cours rend trois types plus forts et moins coûteux. L’**Aiguille**, une fois par combat, le tourne d’un cran.
- **L’Énergie** paie les capacités et revient à chaque tour.
- **L’Anneau** au-dessus de la tête protège chaque Nimbe. Les coups efficaces le fissurent ; brisé, son porteur est sonné et bien plus facile à accueillir.
- **L’heure du monde** passe aussi pendant l’exploration et change les Nimbes que l’on croise.
- **Dans chaque ville** : un **gîte** (toit framboise) pour soigner et dormir, une **boutique** (toit turquoise, auvent rayé). Rien de tel sur les routes : il faut prévoir ses remèdes. Les **Veilleuses** servent à voyager de l’une à l’autre.

## Modifier le jeu

Il faut Node 20 ou plus.

```bash
npm install
```

```bash
npm run art && npm run build
```

`npm test` vérifie tout le jeu, `npm run check` le code, `npm run docs` refait le bestiaire. Détails dans [docs/TECHNIQUE.md](docs/TECHNIQUE.md).

## Origine des images

Univers, créatures, textes, musiques, sons et code sont originaux. Les personnages, les Nimbes, les objets et une partie de l’interface partent de planches produites par un générateur d’images (ElevenLabs) à partir de descriptions écrites pour ce projet ; elles sont ensuite converties, corrigées et animées ici. Les décors, les arbres, les maisons, les sols et la carte du monde sont sculptés ou dessinés par le code du dépôt.
