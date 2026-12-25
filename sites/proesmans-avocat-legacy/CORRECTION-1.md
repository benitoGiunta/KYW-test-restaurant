# Correction 1 · Proesmans Avocats · legacy (24/12/2026)

Anti-slop : avant 6/2 → après 6/2 (Impeccable 4.13.20). Signalements gardés (ANTISLOP.md) : `cream-palette`, `cramped-padding` sur « nav ».

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| L1 | lisibilite (mineur) | corrige | Lien e-mail de la fiche avocat : hauteur 26 px portée à 44 px (`.faits dd > a`, `src/styles/page.css`). | Mesure Playwright 390 et 1440 px : 44 px ; `data/review/proesmans-avocat/captures/legacy-01.webp` ; capture accueil desktop et mobile regardée. |

Contrôles : build OK, scan brouillon 0, contrôle métier sans ALERTE, 2 pages (structure voulue : site d'une page et Mentions). Aucune valeur `a_verifier` ajoutée.
