# ETAT · citalex-avocat legacy · phase 1/3 (2026-12-24)
## Fait
AUDIT, DESIGN, comp, deal/draw/scaffold, `src/` (21 pages : accueil, cabinet, avocates, équipe, matières index + 11 fiches, tarification, contact, mentions, 404), photos WebP, build OK (`dist/citalex-avocat/legacy/`).
## Reste (phase 2 et 3)
- Menu mobile (la nav passe sur plusieurs lignes), reveal, états des contrôles, message du formulaire.
- Sloplint : reprendre REFLEX 44c/79 (hero retouché, non re-mesuré), 59 (écarts entre sections), 49b à 320 px, 3 WARN ; QA navigateur et relecture mobile.
- Jour courant dans les horaires (`data-jour` posé) ; og:image ; RAPPORT.md.
## Décisions et hypothèses
- « Pourcentage sur l’enjeu » omis (art. 446ter) ; TVA non citée (numéro du site erroné), BCE 0740.510.173.
- Pièces jointes du formulaire retirées ; pages conditions et vie privée génériques fusionnées dans Mentions.
- Aide juridique, e-mail, avis, « 25 ans » : absents. Fonctions judiciaires seulement dans les fiches.
- Résumés de matières reformulés sans superlatifs, à partir des textes du cabinet.
- Logo client non repris dans l’en-tête (mot-marque du thème) : à revoir, `public/photos/logo.webp` disponible.
- Grep déontologie : « Expertise et évaluation de dommages » et « Garanties » sont des termes juridiques du site du cabinet.
