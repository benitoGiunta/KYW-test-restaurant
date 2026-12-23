# ETAT · avocats-svs portfolio (phase 1 sur 3, 23/12/2026)

## Fait
- Gabarit avocats-d13 copié et adapté (DESIGN.md). Données dans `src/data/site.ts`.
- 14 pages : accueil, 7 matières, avocats, honoraires et aide juridique, rendez-vous, contact, mentions, 404.
- Accent framboise du logo, favicon, og.jpg. Build OK (`dist/avocats-svs/portfolio/`).
- Grep déontologie : « spécialis » (titre de Me Versailles, sourcé annuaire) et « 2032% » (encodage d'URL de la carte) seulement.

## Reste
- Phase motion : `src/motion/*` hérite de d13 (9 affiches à l'origine, portraits retirés) : vérifier lamelles, sommaire à 7, vitrine à initiales, pastille.
- QA navigateur (captures, audit, contrastes, débordements à 390 px, noms de matière longs sur les affiches, clics de l'en-tête, pied KYW) ; vérifier le CSS devenu inutile (portraits, appui).
- og.jpg et favicon à contrôler visuellement (police système dans l'OG).
- RAPPORT.md, `pnpm index`.

## Décisions et hypothèses
- Barreau « Namur-Dinant » (filtre NAM de l'annuaire) ; BAJ de Namur d'après la déontologie § 6.
- « Avocate » pour Aurélie Caruso et Manon Willems (prénoms).
- Numéro 0841 non repris ; compte de tiers non affiché.
- Textes de matière : information générale, sans engagement du cabinet.
- Code de déontologie : lien vers https://avocats.be.
