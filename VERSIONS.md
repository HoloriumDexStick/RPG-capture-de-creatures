# VERSIONS

Chaque version contient `dist/`, donc une copie jouable telle quelle : télécharger la version, puis double-cliquer sur `JOUER.bat`.

Chaque version a reçu son tag Git annoté au moment de sa sortie. L’environnement de développement n’étant pas autorisé à envoyer des tags sur GitHub, voici le commit exact de chacune ; ouvrir le lien puis **Code → Download ZIP** donne la version correspondante.

| Version | Commit |
|---|---|
| v0.1.0 | [`8f2b5d9b7b`](https://github.com/HoloriumDexStick/RPG-capture-de-creatures/tree/8f2b5d9b7b621b57fb16df36a1d19bde55608f3d) |
| v0.2.0 | le commit « v0.2.0 » de cette branche |

## v0.2.0 — La forêt qui se souvient

- **Sylvombre** : grande forêt à explorer, hameau, sentier des champignons bleus, clairière de l’Ancien.
- **Grotte des Échos** : première zone obscure, éclairée par la lanterne et les cristaux.
- **Ysaure**, première Gardienne, et le Sceau de Sève, qui tranche les ronces.
- Trois quêtes secondaires, neuf duels dont une revanche de Sacha, deux intérieurs.
- Un Nimbe garde toujours une attaque gratuite ; le menu de combat propose d’abord une action possible.
- Image plus nette au loin, grottes mieux lisibles, bord des cartes masqué.

Vérifié : tests automatiques, puis duels et quêtes de la région joués automatiquement jusqu’à leur récompense.

## v0.1.0 — Les premières lueurs

Première version jouable du début à la fin de l’acte I.

- **Monde** : Clairval, la Plaine des Rosées, les Vergers de Rosépine et 6 intérieurs. Cycle jour/nuit continu, relief, eau, lumières et ombres.
- **100 Nimbes** sculptés et animés, avec types, statistiques, capacités, rareté, caractère et évolutions. Seuls ceux des trois premières régions se rencontrent dans cette version ; les autres attendent leurs régions (voir `BESTIARY.md`).
- **Combat** : Cadran à quatre heures, Aiguille, Éclat, bris de Nimbe, 13 types, altérations, capacités physiques et spéciales.
- **Accueil** : neuf lanternes aux effets différents, chances affichées.
- **Histoire** : l’Observatoire, le premier compagnon, le rival Sacha, les Éteigneurs, quatre quêtes.
- **Interface** : titre, équipe, fiches, sac, Luminaire, carte, journal, boutique, Phare, réglages, quatre emplacements de sauvegarde, touches configurables.
- **Musique et sons** synthétisés par le jeu.

Vérifié : tests automatiques (données, cartes, 500 combats simulés, sauvegardes, évolutions) et parties jouées dans Chromium sous Linux. `JOUER.bat` n’a pas pu être essayé sur un vrai poste Windows depuis l’environnement de développement.

Limites connues : l’histoire s’arrête à l’orée de Sylvombre, et les routes de l’ouest et du sud de la Plaine sont fermées.
