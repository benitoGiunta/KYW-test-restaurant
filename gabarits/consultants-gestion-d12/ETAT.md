# ETAT · consultants-gestion-d12 « Roadshow »

## Phase 1 (structure et contenu) : TERMINÉE
- Toutes les pages (15), DESIGN.md, données et voix. Build OK ; controle-gabarit : 0 FAIL, 7 WARN.
- Composants propres : `Rangee.astro` (scroll-snap, glisser, boutons, flèches, index IO, trait), `Portrait.astro` (refait : borne + alt), `data/planches.ts` (textes, découpage des déroulés).
- Vérifié en capture 1440 et 390 : h1, rangée aux planches 01, 05, 08 R-Medic (index synchronisé), 0 erreur console.

## WARN justifiés
- page-pauvre (6) : fiches peu documentées (évaluation, montage, reporting, conseil stratégique, transmission familiale) et acquisition ; le cahier les veut courtes, sans remplissage (acquisition : revérifier le compte).
- contraste /contact/ (bureaux) : faux positif probable, planches claires vérifiées en capture et par style calculé.

## Reste
- Phase 2 : signature (le cahier dit « la planche roadshow arrive au centre » : aujourd'hui elle arrive en tête de rangée ; centrer à 1440 et 390 sans perdre la planche 01 à 0 %), états hover/focus/actif des planches, entrées M1, chorégraphie tactile 390, planche étalon oci. Le bas des planches 01-07 est vide au milieu (matière à composer). Position 100 % de la capture = R-Medic.
- Phase 2b : pages intérieures (les rangées de /cabinet et /etudes-de-cas ont des planches très hautes ; méthode de /cabinet en 3 + 2).
- Phase 3 : apercu.png, FICHE.md, RAPPORT.md.

## Pièges
- `capture`/scripts : index par `[data-aller="n"]` (0 = planche 01).
- Les champs du formulaire V2 sont regroupés en trois planches par script (`/proposition`), sans toucher `Formulaire.astro`.
- Serveur utilisé : port 4612 (arrêté).
