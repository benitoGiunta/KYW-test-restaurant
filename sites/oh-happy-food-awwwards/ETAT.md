# ETAT : oh-happy-food · awwwards · phase 3 (QA, test)
## Fait
- Phases 1 et 2 (voir DESIGN.md). Phase 3 : lecture de QA-build.md, corrections ciblées, rebuild passé, captures ateliers + 404 (`.shots/`), audit : 0 FAIL, 1 WARN (sitemap, artefact de la racine de QA).
- Corrigé : 5 boutons « Demander une date » (aria-label par offre) ; phrase répétée « Enfants de 6 à 12 ans » (stage).
- Vérifié : 404 axe 0 sérieux (le contraste signalé venait du fondu d'entrée) ; les « failed » de la 404 sont le statut 404 attendu de l'URL sonde.
- RAPPORT.md écrit (placeholders : aucun fictif ; e-mail douteux).
## Reste
- LCP mobile accueil 3040 ms (> 2500) : alléger le hero. Passes critique jury non faites (phase de test). DESIGN.md points 42 à 63 non cochés.
## Pièges
- `skipLinkFirst` et `stuck` : faux positifs de la sonde (libellés français, liens de même texte).
