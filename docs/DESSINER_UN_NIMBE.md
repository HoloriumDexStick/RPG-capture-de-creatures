# Dessiner un être vivant de Cadrane

Ce guide décrit la méthode employée pour les espèces **redessinées** et pour les personnages. Il sert de standard aux suivantes.
État exact, espèce par espèce : `BESTIAIRE.md`.

## Ce qui n'allait pas (constat sur la v0.3.0)

| Défaut | Cause | Remède |
|---|---|---|
| aspect « pâte à modeler » | volumes lisses, ombrés en dégradés réguliers | relief orienté : poil, plumes, écailles, plis, laine, écorce, qui cassent la lumière et la silhouette |
| mêmes corps, accessoires différents | pattes en tubes, tête ronde commune | un squelette par famille, des proportions par espèce |
| membres flottants | pieds placés à l'œil | pied posé d'abord, genou et coude calculés ensuite (cinématique inverse) |
| regards vides | même œil pour tous | iris, pupille, paupière et inclinaison propres |
| dessins flous en combat | rendus petits puis agrandis | dessin à la taille d'affichage : 1 pixel du dessin ≈ 2 pixels d'écran en 720p |

## Ordre de travail

1. **L'animal réel.** Nommer son modèle (pangolin, bourdon, loir…) et sa posture : digitigrade, plantigrade, onguligrade, rampant, dressé.
2. **Le squelette.** Hauteur du garrot, attaches des membres, longueur de chaque os. Outils : `ik`, `patte`, `foulee`, `doigts`.
3. **Les masses.** Cage thoracique, bassin, encolure ; la ligne du dos raconte le caractère.
4. **La tête.** Crâne, museau, mâchoire articulée, oreilles creuses, yeux.
5. **La matière.** `peau(poil(...))`, `ecaille`, `laine`, `pli`, `ecorce` ; puis mèches, plaques ou plumes réellement posées.
6. **L'idée Nimbe.** Un seul trait fantastique, intégré à l'anatomie (mousse du garrot, queue-braise, dalles d'ardoise).
7. **Contrôle à taille réelle**, de face, de dos, de profil, puis en jeu.

```bash
node tools/art/voir.mjs planche.png Sangliroc 2 vues
```

```bash
node tools/art/voir.mjs planche.png Sangliroc 1 atk front 7
```

## Familles présentes

| Famille | Espèces |
|---|---|
| onguligrade | Mousselin, Marcaillou, Sangliroc |
| digitigrade | Louvio, Suiechat |
| plantigrade cuirassé | Tisonnet |
| rongeur dressé | Grignotin, Loirgueil |
| oiseau | Plumiau, Hiboulette |
| insecte volant | Abeillon |
| rampant annelé | Chenillume |
| amphibien | Lotlune, Têtarseau |
| champignon marcheur | Champidou |

## Neuf gestes par espèce

`idle` (respirer, regarder), `tic` et `tic2` (deux manies), `atk` et `mag` (deux façons d'attaquer), `hit`, `ko`, `win`,
`faible` (sous un quart des points de vie). S'y ajoutent marche, course et repos vus de face, de dos et de profil.

- Une attaque = anticipation lente (0,4 à 1 s), frappe brève, tenue, récupération souple. `npm test` le vérifie.
- Un geste appartient à une espèce : si on peut l'échanger avec un voisin, il est à refaire.
- Apparition, accueil dans la lanterne, évolution et disparition sont joués par la scène (lumière, silhouette, déplacement) et sont communs à toutes les espèces.

## Personnages

`tools/art/humains2.mjs`. Un squelette commun, mais chacun a sa taille (1,08 à 1,92), sa carrure, son ventre, son dos plus ou moins voûté,
son visage (mâchoire, nez, paupières, sourcils, rides, taches), sa coiffure, la coupe de ses vêtements et sa façon de se tenir.

- En jeu : repos, marche, course, geste de la main ; trois orientations.
- En dialogue : portrait qui cligne, parle, et prend l'air joyeux, inquiet ou fâché selon la réplique.

## Grille de refus

Un seul « non » et on recommence : est-ce beau ? l'anatomie tient-elle ? les proportions ? la silhouette se reconnaît-elle en noir ?
le détail sert-il la forme ? le mouvement est-il propre à l'espèce ? est-ce au niveau d'un jeu vendu ?
