# Révision 1 · legacy · André et Ghesquiere (24/12/2026)

Révision ciblée des F2 (un seul). Les sept F3 de `REVUE-1.md` sont hors périmètre et restent ouverts.

| Id | Décision | Ce qui a été changé | Preuve |
|---|---|---|---|
| R1 (F2) | corrigé | `src/styles/page.css` : sous 21rem, `.marque` passe à 1.0625rem (17 px) | Mesure Playwright sur `/`, mentions et 404 : à 320 px, 12 px de chaque côté, 16 px entre le nom et « Menu », `scrollWidth` sans excès, cibles de 44 px ou plus ; 336, 337, 360 et 390 px sans dépassement. Capture de l'en-tête à 320 px. |

Build réussi. Contrôle métier : aucune ligne ALERTE.
