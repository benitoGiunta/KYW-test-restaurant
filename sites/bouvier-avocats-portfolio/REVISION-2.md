# Révision 2 (portfolio, avocats-v3)

F0 : aucun. F1-1 et F2-1 corrigés ; F3 hors périmètre de cette révision.

| Finding | Décision | Changement | Preuve |
|---|---|---|---|
| F1-1 voisines coupées ou dans le fondu | corrigé | `Roue.astro` : pastille placée sur l'arc par translation, ligne inclinée du quart de l'angle ; un cran n'est affiché que si sa ligne entière, extrémité droite comprise (largeur mesurée), tient entre 4 % et 96 % de la hauteur. `base.css` : origine de rotation à la pastille. La phrase choisie réduit son corps si elle recouvre ses voisines (défaut apparu avec la nouvelle géométrie sur la phrase de 81 signes) | mesure caractère par caractère, 38 positions, à 801x700, 1024x700, 1280x720, 1366x768, 1100x800, 1440x900, 1920x1080 : 0 cran coupé, 0 chevauchement, 17,2 px au minimum, 0 erreur ; captures 1024 et 1440 |
| F2-1 roue réduite à trois phrases | corrigé | angles 7° et 3° sous 480 px de haut, 10° et 3,5° au-delà | au moins 2 voisines de chaque côté sur les 38 positions aux sept tailles (3 dès 1366x768, sauf 1280x720 et moins : 2) |

Vérifié aussi : Début, Fin et flèche haute gardent un focus visible à 1280 et 390 ; aucun débordement horizontal.
Contrôle métier : 3 alertes « préférentiel », justifiées (libellés de l'annuaire, cf. REVUE-2). Image OG conservée : aucun texte du premier écran n'a changé.
