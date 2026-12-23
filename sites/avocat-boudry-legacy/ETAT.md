# ETAT · avocat-boudry legacy · phase 1/3 terminée (2026-12-23)

## Fait
AUDIT.md, DESIGN.md, comp.md, thème Ink (deal 3/3, draw 7f1391), 12 pages statiques (accueil, cabinet, matières + 4, conditions et tarifs, contact, vie privée, mentions, 404), build dans dist/avocat-boudry/legacy/, lint statique.

## Reste
- Phase 2 : états des liens et boutons, menu au téléphone (5 liens sur deux ou trois lignes à 390), un reveal au plus, captures, sloplint --render, questions de reproduction du comp.
- Phase 3 : revue Hallmark, grep déontologie, entrée de `.hallmark/log.json` (theme.mjs log), RAPPORT.md, preflight, pnpm index.

## Décisions et hypothèses
- Routes renommées sans `.html` ni `/page/` : /cabinet-d-avocats-a-namur/, /domaines-de-predilection/<matière>/, etc. Page Mentions ajoutée.
- Dropped : bannières de palais, portrait filigrané, photos de banque, reCAPTCHA, partage, Analytics, carte intégrée (lien OSM), « sans déléguer », « expert », « meilleur », « succès du travail », clause pénale (art. 16) et art. 17.
- Barème de l'honoraire complémentaire non recopié (renvoi à l'article 2) : à décider en phase 2 (source : site-actuel/textes/conditions-generales-et-tarifs.txt).
- Grep déontologie : « réussite » (honoraire complémentaire) et « garantie » (locative, décennale) sont légitimes.
- Aucune photo ; aucun horaire ni langue (non publiés).

## Pièges
- Les espaces insécables et apostrophes typographiques sont déjà dans les sources.
- `.hallmark/comps/` est une comp jetable (page.css copié).
- sloplint src (sans rendu) : FAIL 34 restant sur Base.astro, faux positif (overflow-x: clip est dans base.css, importé par le frontmatter) ; à confirmer par --render.
