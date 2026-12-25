# Révision 1 · Boplaw awwwards (revue passe 1 : F0 0, F1 2, F2 3)

| Id | Décision | Ce qui a été changé | Preuve |
|---|---|---|---|
| F1-1 | corrigé | `pages/index.astro` : « Droit de la famille, des biens, de la construction et des sociétés ; droit commercial, social et pénal ; roulage, bail, responsabilité et assurances. » (espaces insécables avant « ; ») | captures 320 et 1440 |
| F1-2 | corrigé | `pages/honoraires.astro` : le bloc « Les tarifs » porte le barème (au-dessus des montants) et les provisions (dessous), « peut varier » ; phrases déplacées, pas dupliquées ; rien sur la TVA | texte du bloc relevé à 320 et 1440, tableau à 304 px de droite pour 320 |
| F2-1 | corrigé | `data/site.ts` : « Droit pénal » ajouté aux matières de Me Dassonville (source : annuaire, matière préférentielle) | `#dassonville` contient « Droit pénal » ; point toujours à confirmer par le cabinet (`RAPPORT.md`, données) |
| F2-2 | corrigé | `pages/index.astro` : l'adresse précède la phrase de présentation ; `styles/site.css` : haut du hero resserré sous 40 rem de large et 48 rem de haut (corps au jeton `--t-body`, 17 px au moins) | adresse 497-523 px à 320x640, 510-537 à 360x640, 574-601 à 390x844 ; débordement 0 |
| F2-3 | corrigé | `.mentions .seuls a` et `.coordonnees .seul` : boîte de 44 px ; dans la liste des avocats, l'e-mail passe sur sa ligne ; liens de prose inchangés | 44 px au moins à 320, 390, 768, 1024, 1440 ; débordement 0 |

F3 : hors périmètre de cette révision ciblée.

- Image OG inchangée : elle ne reprend aucun texte modifié (titre, BOPLAW, adresse).
- Build : réussi. Contrôle métier : aucune ligne ALERTE.
