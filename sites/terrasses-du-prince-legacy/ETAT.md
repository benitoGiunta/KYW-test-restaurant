# ETAT · terrasses-du-prince-legacy · phase 3 (QA) terminée

## Fait
- Lu QA-build.md ; CLS mobile corrigé (polices de secours métriques, tokens.css + base.css), favicon `data:,` (erreur 404 console), 404.html réelle sans violation axe. Build final OK, 6 pages noindex + pied KYW. RAPPORT.md écrit.

## Reste
- Sweep sloplint, finish review, log Hallmark, cases DESIGN.md non rejoués (voir RAPPORT.md).
- Hypothèses client : horaires hors samedi midi, offres Job, millésime des menus de fête.

## Pièges
- 404 des captures = réponse brute de serve.mjs : ne pas corriger son contraste.
- Les `ch` et la largeur des polices : tout changement de police de secours doit se mesurer (size-adjust) avant.
