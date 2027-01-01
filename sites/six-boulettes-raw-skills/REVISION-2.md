# Révision 2 · 6Boulettes raw-skills (ciblée, phase de test)

Revue 2 : 0 F0, 2 F1, 0 F2. Les 6 F3 ne sont pas traités (hors périmètre).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1.1 nom sur prix (accueil, 320-360) | corrigé | sous 24 rem, prix sous le nom, bol sur deux rangs (`src/styles/global.css`) | 0 intersection nom/prix à 320, 340, 360, 375, 390, 768, 1440 ; nom contenu dans sa ligne ; scrollWidth = largeur ; capture à 320 |
| F1.2 potage et bon cadeau sous « Desserts » | corrigé | seconde liste sous « Et aussi », photo du potage à côté (`src/pages/carte.astro`, `global.css`) | « Desserts faits maison » : 6 desserts seuls ; « Et aussi » : potage 3,90 € et bon cadeau (sans prix, absent du dossier) ; captures à 390 et 1440 ; scrollWidth = largeur aux 7 largeurs |

Build : `scripts/q.sh revision-build pnpm build:site sites/six-boulettes-raw-skills`, OK (5 pages).
Pas de QA complète ni de publication.
