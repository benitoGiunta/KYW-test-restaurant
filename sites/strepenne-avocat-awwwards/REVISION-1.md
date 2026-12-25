# Révision 1 · strepenne-avocat awwwards (25/12/2026)

Révision ciblée des trois F2 de REVUE-1.md (aucun F0 ni F1). Les F3 (4 à 10) sont hors du périmètre de cette passe.

| Finding | Décision | Changement | Preuve |
|---|---|---|---|
| F2-1 monogramme flou (Cabinet) | corrigé | Emblème retiré de `cabinet.astro` avec ses règles dans `site.css` ; le monogramme reste dans l'en-tête à petite taille. | Capture Cabinet 1440 et 390 ; `embleme` absent de `dist/` ; 0 débordement à 1440, 390, 320. |
| F2-2 citation amputée sans auteur | corrigé | `site.ts` : « Me Strepenne se met à votre service pour que… » (formulation de la revue, sans « expertise »). | Captures accueil et Cabinet ; « Je mets » absent de `dist/`. |
| F2-3 accueil répétitif | corrigé | `index.astro` : hero réduit à « Impôts directs et indirects » et au lien « Toutes les matières préférentielles » ; chapô de la 3e section sans redite des impôts. | Captures accueil 1440 et 390 ; lien haut de 46 à 48 px ; h1 au premier écran à 1440, 390 et 320. |

Build OK. Contrôle métier : les ALERTE « préférentiel » (dont les deux nouvelles phrases) reprennent le terme de la fiche annuaire de Me Strepenne, pour ses seules matières. `og.jpg` inchangée : elle ne montre aucun des textes modifiés.
