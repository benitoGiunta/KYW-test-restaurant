# Révision raw-skills · Yang Guo Fu · passe 2 (ciblée : F0, F1, F2)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 titre Le malatang rogné | corrigé | corps forcé à 6rem retiré ; affiche bornée à `min(520px, 40%)` ; colonne du titre en conteneur, `min(6rem, 22cqi)` (`src/pages/malatang.astro`) | Range de chaque mot à 821, 900, 1024, 1100, 1180, 1440 : tout dans la boîte, 95 px au moins avant l'affiche ; surtitre sur une ligne ; captures 821 et 1024 |
| F1-1 « COMPTOIR » rogné | corrigé | colonne du titre en conteneur, `min(var(--t-affiche), 20cqi)` dès 821 px (`src/pages/carte.astro`) | 821, 900, 1000, 1024, 1440 : 104 px au moins avant la photo ; captures 821 et 1024 |
| F2-1 niveau d'épices 3 coupé | corrigé | sous 400 px, colonnes `flex: 1 1 0`, ronds 2 et 3 à 76 et 88 px ; entre 821 et 1100 px, écart réduit (3 px sortaient à 821) (`src/pages/malatang.astro`) | mesure en mouvement réduit : rond 3 à 305/320, 323/344, 336/360, 792/821 px |

Build `pnpm build:site` : exit 0, 5 pages. F3 non traités (hors périmètre). Pas de QA complète.
