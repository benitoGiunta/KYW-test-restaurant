# ETAT · davreux-avocats-legacy · après construction phase 3 (QA)

## Fait
- Phases 1 et 2 : voir DESIGN.md et AUDIT.md.
- Phase 3 : 12 pages capturées à 390 et 1440, e-mails des avocats ajoutés aux Mentions, build vert, contrôle métier sans ALERTE, sloplint 0 FAIL 0 REFLEX, RAPPORT.md, stamp finish-review (self).

## Reste
- `.hallmark/preflight.json` non produit ; `waived` vide dans l'entrée du journal partagé.
- `pnpm index` et publication : agent publication.

## Décisions et hypothèses
- Nom public « THALES Namur », SRL Davreux-Avocats-Associés.
- François Davreux : sans « Me » ni barreau (statut non prouvé) ; « juge suppléant » non repris.
- Non repris : label CO2, « experts », « spécialisés », superlatifs, tarifs de Bruxelles, photos 09, 11, 12.
- E-mails nominatifs publiés sur les fiches et aux Mentions.
- Fautes corrigées : « Contrôles sociaux », « personnes physiques », « Revue Régionale ».
- Paragraphe protection juridique et honoraires : information générale, sans montant.

## Pièges
- sloplint : lancer sur `src` avec `--url` du dist servi (port 4522) ; le gate 50 ignore `base.css` importé ; la raison d'un waiver doit reprendre un mot de la page.
- og.jpg est composé à part : à refaire si le titre ou l'adresse changent.
