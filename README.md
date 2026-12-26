# NIMBES — Le Cadran Brisé

RPG d’exploration et de capture de créatures en pixel art 2,5D, entièrement en français, solo et hors ligne.

![La Plaine des Rosées](docs/capture-plaine.png)

| Maison | Combat |
|---|---|
| ![Maison](docs/capture-maison.png) | ![Combat](docs/capture-combat.png) |

Le Grand Cadran qui règle les heures de Cadrane s’est brisé. Autour de chaque heure vivent les **Nimbes**, des créatures couronnées d’un anneau de lumière. Tu es Veilleur : tu les accueilles dans tes lanternes, tu réunis les Sceaux et tu empêches Noctar d’arrêter le temps sur la nuit.

Tout est original : univers, créatures, graphismes, musiques et sons sont produits par le code de ce dépôt. Une exception : les dessins sources du héros (nouveau standard, en validation) viennent d’un générateur d’images, à partir de descriptions écrites pour ce projet, puis sont convertis, corrigés et assemblés ici (voir `ART.md`, § 12).

## Jouer sous Windows

1. Récupère le dépôt (bouton **Code → Download ZIP** sur GitHub, ou `git clone`) et décompresse-le.
2. Double-clique sur **`JOUER.bat`**. Le jeu s’ouvre dans sa propre fenêtre avec Edge ou Chrome, déjà présents sur Windows. Rien à installer, aucune connexion nécessaire.
   Pour voir et essayer tout de suite les 103 Nimbes, choisis **Démo : tous les Nimbes** (jamais enregistrée automatiquement).
3. Autre possibilité : ouvre `dist/index.html` dans un navigateur récent.

Pour rejouer une ancienne version, suis les liens de [VERSIONS.md](VERSIONS.md) : chaque version est complète et prête à lancer.

Les sauvegardes sont conservées par le navigateur : utilise toujours le même et le même dossier. Le menu Sauvegarder permet aussi d’exporter une partie.

## Commandes

| Action | Clavier | Souris |
|---|---|---|
| Se déplacer | Flèches ou ZQSD (position WASD) | maintenir le clic |
| Parler, ouvrir, valider | Entrée ou E | clic |
| Courir / pas de loup | Maj / Ctrl ou C | |
| Menu / carte | Tab ou I / M | |
| Annuler | Échap ou Retour | |

Toutes les touches se changent dans **Réglages**.

## L’idée centrale : le Cadran

Un combat se joue au tour par tour sous un cadran à quatre heures. Il avance tous les trois tours, et l’heure en cours **exalte** trois types : dégâts accrus et coût réduit. L’**Aiguille**, une fois par combat, le tourne d’un cran.

- **Éclat** : l’énergie des capacités, qui revient à chaque tour.
- **Nimbe** : l’anneau de chaque créature. Des coups efficaces le fissurent ; brisé, son porteur est sonné, plus fragile et bien plus facile à accueillir.
- **Heure du monde** : elle passe aussi pendant l’exploration et change les Nimbes que l’on croise.

## Développer

Node 20 ou plus : `npm install`, puis `npm run build` (produit `dist/`), `npm test`, `npm run check`, `npm run art` (graphismes), `npm run docs` (bestiaire).

Voir [ART.md](ART.md) (charte artistique), [VERSIONS.md](VERSIONS.md), [ROADMAP.md](ROADMAP.md), [BESTIARY.md](BESTIARY.md) et [TECHNICAL.md](TECHNICAL.md).
