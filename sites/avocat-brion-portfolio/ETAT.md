# État (phase 1 sur 3, construction-1, 24/12/2026)

## Fait
- Gabarit d13 copié et adapté ; `src/data/site.ts`, pages : accueil, 10 matières, avocat, honoraires, rendez-vous, contact, mentions, 404 (17 pages).
- Build OK (`dist/avocat-brion/portfolio/`), grep déontologie § 9 : 0 occurrence. Favicon, OG, theme-color.

## Reste
- Phase 2 : motion (panneau à 10 affiches : bascule, sommaire à 10 colonnes à contrôler, rideau).
- Phase 3 : QA navigateur (1440/1024/390/320 : en-tête avec téléphone, sommaire, pastille contre pied KYW, titres longs, marques « RDV » et « 5000 »), clics d'en-tête, audit, RAPPORT.md.
- CSS mort du gabarit (vitrine, portraits, barème) à retirer.
- `pnpm index` et push (non faits dans cette phase ; commit local fait).

## Décisions et hypothèses
- Adresse : BCE (Chaussée de Charleroi 63/002), à confirmer ; l'ancienne adresse du site n'est affichée nulle part.
- Pas de « spécialiste » : « domaine de prédilection » pour famille, divorce, pénal.
- Pas de JSON-LD d'horaires ni de géolocalisation.
- Phrases générales des huit matières sans texte du cabinet (et divorce par consentement mutuel / désunion irrémédiable) : à faire relire en revue.
- Photo de Namur : auteur et licence inconnus, à vérifier avant mise en ligne réelle.
