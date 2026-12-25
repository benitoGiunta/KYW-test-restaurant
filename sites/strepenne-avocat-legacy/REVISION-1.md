# Révision 1 · Laurent Strepenne, avocat · legacy

Revue traitée : REVUE-1.md. Révision ciblée (F0, F1, F2). Aucun F0 dans la revue.

| id | décision | changement | preuve |
|---|---|---|---|
| F1-1 | corrigé | `page.css` : tête et liste des matières en pleine largeur jusqu'à 68rem (avant : 60rem) | 137 largeurs de 320 à 1920 (pas de 3 px entre 940 et 1140) : 0 mot coupé, 0 débordement ; capture 1024 |
| F2-1 | corrigé | `page.css` : `.secteurs li` au corps `--text-title`, interligne 1,3, marges `--space-lg` | secteurs = matières à 390, 961, 1024, 1100, 1440 (20 à 25,2 px), h2 à 28 à 47,7 px |
| F2-2 | corrigé | `index.astro` : sous-titre « Celles de Laurent Strepenne. » supprimé, règle CSS retirée | absent du DOM aux 5 largeurs |
| F2-3 | corrigé | `mentions-legales.astro` + `page.css` : une ligne par coordonnée, liens `inline-flex` de 44 px | hauteur 44 px à 320, 360, 390, 844x390, 900, 1024, 1440 ; 0 débordement ; adresse et deux téléphones au premier écran à ces tailles |

F3-1 à F3-6 : hors du périmètre de cette révision, non traités.

Contrôles : build passé ; contrôle métier : une ALERTE « préférentiel », justifiée (fiche annuaire, voir REVUE-1) ; sloplint 0 FAIL (accueil et Mentions, sans `--render`). Le texte du premier écran de l'accueil ne change pas : `og.jpg` conservée.
