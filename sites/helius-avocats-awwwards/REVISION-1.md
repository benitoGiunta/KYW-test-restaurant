# Révision 1 · Helius Avocats · awwwards

| id | décision | changement | preuve |
|---|---|---|---|
| F0-1 | corrigé | `mentions.astro` : citation, date et « la présente Politique » retirées ; responsable du traitement avec les mots utiles de la politique | grep dist : « version du 01/07 » et « présente Politique » = 0 ; capture mentions 390 |
| F1-1 | corrigé | `.tete__tel` 44 px sous 60rem (`site.css`), `--header-h` 9rem (`tokens.css`) | 44 px sur 7 pages à 320, 390, 640, 844 ; en-tête 144 px, contenu à 129 px, h1 sous l'en-tête, 0 débordement |
| F2-1 | corrigé | méta description de `cabinet.astro` | grep dist |
| F2-2 | corrigé | texte Environnement (`site.ts`) : sujet masculin ajouté | grep dist |
| F2-3 | corrigé | heure de repos 0,2 -> 0,25 (centre de colonne) ; l'astre ignore pointeur et dérive (`ombre.ts`, `tokens.css`, `DESIGN.md`) | écart astre/anneau ≈ 1 px au repos, au survol et après survol + 8 s, à 1120 et 1440 |
| F2-4 | corrigé | « et nos relations » retiré ; noté dans `a_verifier` (`donnees.json`) | grep dist : « nos relations » = 0 |
| F2-5 | corrigé | `.hero__mot` borné à 30svh sous 60rem | h1 finit à 344 px (844x390) et 347 px (640x400) |

F3 non traités (hors périmètre de la révision ciblée). Build OK, contrôle métier sans ligne ALERTE. Image OG inchangée : aucun texte du premier écran modifié.
