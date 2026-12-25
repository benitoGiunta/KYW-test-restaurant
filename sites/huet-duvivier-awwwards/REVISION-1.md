# Révision 1 · Huet-Duvivier awwwards (revue passe 1)

Portée : F1 et F2 (aucun F0). F3 non traités, hors de la liste demandée.

| id | décision | ce qui a été changé | preuve |
|---|---|---|---|
| F1-1 | corrige | `index.astro` : portrait du hero en `figure` avec légende « Me Nathalie Duvivier » ; `og.jpg` porte la même légende | capture 1440 ; légende mesurée à 1280x720 (y 675 à 702, dans le premier écran), à 1440x900 (775 à 803), sous le portrait à 320 et 390 |
| F2-1 | corrige | cadre `.cadre { overflow: clip }` non transformé autour des images révélées à l'échelle (hero, duo, portraits du cabinet) | `scrollWidth` = largeur et `scrollX` = 0 à 100 ms et 2,5 s, sans défiler, accueil et cabinet à 320, 390, 640, 844, 900, 1440 ; portraits du cabinet 357 px à 390, 384 px à 1440 |
| F2-2 | corrige | « Prendre rendez-vous » du hero mène à `rendez-vous/` (« Écrire au cabinet » garde le `mailto:`) | `href` mesuré aux 4 largeurs |
| F2-3 | corrige | `matieres.astro` : cases retirées, la phrase reste ; champ `situations` retiré de `site.ts` | 0 liste dans les 5 fiches, capture 1440 |
| F2-4 | corrige | `site.css` : montants lilas entre les trois marches au bureau ; `fil.ts` : `end: 'bottom 80%'` | liste centrée : `--fil` = 1 et 3 points à 1, accueil et cabinet à 390, 900, 1440 ; captures accueil 1440 et 390 |

Contrôle métier après build : 1 ALERTE « préférentiel », jugée non avérée par la revue (mention de l'annuaire, fiche de Me Duvivier).
`DESIGN.md` : signature mise à jour (montants, fin du tracé).
