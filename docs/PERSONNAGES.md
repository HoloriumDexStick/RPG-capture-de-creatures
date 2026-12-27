# PERSONNAGES

Trente-quatre modèles au nouveau standard, plus quarante et une variantes de figurants. Aucun habitant n’utilise encore l’ancien format.
Chaque modèle comporte : cinq vues au repos, marche de huit images de face, de profil et de dos, clignement, douze expressions de portrait.

**Règle de conception** : on doit reconnaître quelqu’un à sa seule silhouette noire. Un trait de silhouette, un métier lisible, un défaut attachant.

![Expressions des personnages](images/personnages_expressions.png)

## Premiers rôles

| Personnage | Rôle | Silhouette | Tempérament |
|---|---|---|---|
| Le Veilleur (`heros_a`) | héros, référence du style | mèche dressée, écharpe rouge, manteau ouvert | curieux, volontaire |
| La Veilleuse (`heros_b`) | héroïne au choix | à elle | — |
| Naël (`rival`) | rival | crête noire à mèche blanche, manteau à deux pointes | impatient, fier, loyal au fond |
| Maëlle Orso (`archiviste`) | guide | chignon planté de plumes à écrire, lunettes rondes | vive, distraite, tendre sous l’ironie |
| Noctar (`noctar`) | grand adversaire | très grand, très mince, longs cheveux blancs | un deuil devenu majestueux ; courtois, terrifiant |
| Les Éteigneurs (`eteigneur`) | troupe de Noctar | manteau noir, étouffoir | zélés, souvent dépassés |

## Les sept Gardiens

Ysaure, Bastan et Oriane sont jouables. Les quatre autres sont **dessinés et animés mais pas encore dans l’histoire** : leur région n’existe pas encore. Leurs noms et équipes sont des propositions.

| Gardien | Lieu | Silhouette | Tempérament | Équipe |
|---|---|---|---|---|
| **Ysaure**, Plante | Sylvombre | chevelure en canopée, un nid dedans | patiente, amusée | Champidou, Cocolampe, Mousselin |
| **Bastan**, Roche | mines des Crêtes | bloc, barbe en trois tresses de pierre | presque muet | Gravelin, Quartzille, Taupignon, Sangliroc |
| **Oriane**, Eau | Côte de Nacre | vague de boucles turquoise | rire énorme, colères de tempête | Hippocorail, Crabastion, Médorage, Archipelte |
| *Dunya*, Sable | Désert d’Ambrelune | une seule tresse à anneaux d’or | duelliste, pas un mot de trop | Scarasol, Gerboisable, Saguerrier, Chacirage |
| *Célestin*, Poison | Marais de Fangeline | chapeau champignon géant, long corps voûté | chuchote, goûte tout, très poli | Mycélion, Ruchelle, Alligorge, Cobrazier |
| *Pétronille*, Feu | Mont Fournaise | cheveux en flamme, petite et trapue | parle trop fort, artificière à moitié sourde | Fourmilave, Flambrose, Pangoforge, Taurogne |
| *Ansgar*, Glace | Névé d’Aubegivre | capuche de fourrure en halo, barbe de glaçons | écoute la glace depuis quatre-vingts ans | Empergel, Lièvrost, Renardore, Mastoneige |

Équipe finale proposée pour Noctar : Vesperoup, Cadranuit, Calligrieuvre, Nébulours, Horlogarde. Naël garde Girouaile et Loirgueil, qu’on voit évoluer d’une rencontre à l’autre.

## Habitants

| Modèle | Qui | Variantes |
|---|---|---|
| `mere` | la mère du héros, **elle seule** | `:2` Marthe |
| `villageoise` | Lise | `:2` Ondine · `:3` Odile · `:4` Côte de Nacre |
| `ancien` | Vieil Anselme | `:2` Vieil Écho · `:3` Sire Granit · `:4` Côte de Nacre |
| `ancienne` | Mamie Jeanne | `:2` Doyenne Ardoise |
| `enfant_a` | Tilio | `:2` Pim, Martin · `:3` Tom, Jeannot · `:4` Nino, Basil |
| `enfant_b` | Rosalie | `:2` Capucine · `:3` Lison · `:4` Aline |
| `fermier` | Basile | `:2` Père Hector · `:3` Rémi |
| `apicultrice` | Dame Ruchelle | `:2` vendeuse de miel |
| `marchande` | Margaux | `:2` boutique · `:3` Gîte du Reflux · `:4` Gîte de la Place · `:7` Gîte des Mousses · `:8` Gîte du Piton · `:5` `:6` en réserve |
| `marchand` | Colporteur Mousse | `:2` Comptoir des mines · `:3` et `:4` Côte de Nacre |
| `pecheur` | Corentin | `:2` Yann · `:3` Loïc · `:4` Côte de Nacre |
| `garde` | Garde Aubin | `:2` Ronan · `:3` Côte de Nacre |
| `bucheronne` | Gwenn | |
| `sorciere` | Morgane | `:2` Arachnée |
| `montagnard` | Maxence | `:2` Aldric · `:3` Côte de Nacre |
| `nomade` | Nadir | `:2` en réserve |
| `fauconniere` | Isaure | `:2` Isolde · `:3` Côte de Nacre |
| `mineur` | Perrine | `:2` Bertille |
| `mineur_h` | Gontran | `:2` Firmin · `:3` Odon |
| `forgeronne` | Brune | |
| `forgeron` | Colin | |

Une variante change vêtements, cheveux ou barbe, jamais la silhouette : on évite donc de placer deux variantes d’un même modèle côte à côte. Elle s’écrit dans `src/render/variantes.ts` et ne pèse rien. Seule la pièce visée change de couleur : peau, lèvres, bijoux, clés, lunettes et accessoires gardent la leur.

## Reste à faire

- gestes propres (donner, lancer une lanterne, travailler) : les poses de geste sont fixes ;
- entrée en scène et poses de combat des Gardiens ;
- course dessinée pour les figurants : ils courent avec leur marche accélérée.
