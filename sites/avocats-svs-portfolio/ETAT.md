# ETAT · avocats-svs portfolio (phase 1 sur 3, 23/12/2026)

## Fait
- Gabarit avocats-d13 copié et adapté (DESIGN.md). Données dans `src/data/site.ts`.
- 14 pages : accueil, 7 matières, avocats, honoraires et aide juridique, rendez-vous, contact, mentions, 404.
- Accent framboise du logo, favicon, og.jpg. Build OK (`dist/avocats-svs/portfolio/`).
- Grep déontologie : « spécialis » (titre de Me Versailles, sourcé annuaire) et « 2032% » (encodage d'URL de la carte) seulement.

## Phase 2 (motion et finitions, faite, 23/12/2026)
- Signature à lamelles vérifiée sur 7 affiches (sommaire, flèches, molette) ; guillemets retirés autour des phrases d'information.
- Sommaire mobile centré sur l'entrée courante ; il suit aussi la lecture en mouvement réduit.
- Menu mobile (Échap, clic dehors, choix d'un lien), page avocats en rangées à initiales (état `:target`), volets précédente/suivante.
- Formulaire : survol, `:user-invalid`, message `role=status` après préparation de l'e-mail (aucun envoi). Sur /rendez-vous/, la pastille appelle.
- 320 x 568 : affiches ajustées, débordement du sélecteur corrigé. CSS mort retiré. og.jpg refait avec la police du site.
- QA : débordements OK à 1440x900, 1280x640, 390x844, 390x664, 320x568 ; clics d'en-tête, mouvement réduit, console sans erreur ; audit 0 FAIL, 8 WARN.
- Grep déontologie : « spécialiste » (sourcé) et encodages d'URL seulement. Build OK.

## Phase 3 (QA, faite, 23/12/2026)
- CLS des polices, contraste du pied KYW, survol du sigle, intertitres Mentions corrigés ; build OK, audit 0 FAIL ; RAPPORT.md écrit.

## Reste
- Publication (hors de cette phase).

## Décisions et hypothèses
- Barreau « Namur-Dinant » (filtre NAM de l'annuaire) ; BAJ de Namur d'après la déontologie § 6.
- « Avocate » pour Aurélie Caruso et Manon Willems (prénoms).
- Numéro 0841 non repris ; compte de tiers non affiché.
- Textes de matière : information générale, sans engagement du cabinet.
- Code de déontologie : lien vers https://avocats.be.
