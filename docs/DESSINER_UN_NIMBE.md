# Dessiner un Nimbe

Les cent quatre espèces ont leurs dessins. Ce guide sert à en corriger une ou à en ajouter une nouvelle. Fiches : [BESTIAIRE.md](BESTIAIRE.md).

## Ordre de travail

1. **L'animal réel.** Nommer son modèle (pangolin, bourdon, loir…) et sa posture.
2. **La silhouette.** On la reconnaît en noir, à la taille du jeu.
3. **Un seul trait fantastique**, qui pousse sur le corps : mousse du garrot, queue-braise, dalles d'ardoise. Aucun objet humain.
4. **La famille.** À chaque évolution : silhouette, posture, proportions et couleurs changent, avec un élément spectaculaire nouveau. Comparer les stades côte à côte avant d'animer.
5. **Les cinq vues** : face, trois quarts face, profil, trois quarts dos, dos, à la même stature.
6. **Les gestes**, puis le contrôle en jeu, de jour et de nuit.

## Le dossier d'un Nimbe : `dessins/nimbes/<nom>/`

| Fichier | Contenu |
|---|---|
| `tour.png` | les cinq vues, sur fond transparent |
| un `.webp` animé par geste | repos, attaques, coup reçu, fatigue, marche… |
| `reglage.json` | taille, clips, durées, lumières, place du Nimbe |

```bash
python3 tools/art/nimbe.py <nom>
```

```bash
npm run art && npm run build && npm run docs
```

Une espèce nouvelle demande aussi une ligne dans `src/data/species.ts`, sa robe prismatique dans `src/data/prismes.ts` et des lieux où la croiser dans `src/data/encounters.ts`. `npm test` signale ce qui manque.

## Les gestes

- Une attaque = anticipation lente, frappe brève, tenue, récupération souple.
- Un geste appartient à une espèce : si on peut l'échanger avec un voisin, il est à refaire.
- L'auréole n'est jamais dessinée sur la planche : le jeu la pose, elle peut donc se briser.
- Apparition, capture, évolution et disparition sont jouées par la scène et communes à toutes les espèces.

## Grille de refus

Un seul « non » et on recommence : est-ce beau ? l'anatomie tient-elle ? les proportions ? la silhouette se reconnaît-elle en noir ?
le détail sert-il la forme ? le mouvement est-il propre à l'espèce ? est-ce au niveau d'un jeu vendu ?
