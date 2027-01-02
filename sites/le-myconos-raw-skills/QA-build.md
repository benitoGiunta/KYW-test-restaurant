# QA build : le-myconos / raw-skills

Faits uniquement, extraits des journaux et des report.json. Aucun fichier source modifié.

## Build

- Commande : `scripts/q.sh le-myconos-raw-skills-build-build node scripts/build-site.mjs sites/le-myconos-raw-skills`
- Résultat : exit 0, 6 pages construites en 1,18 s (journal : `.logs/le-myconos-raw-skills-build-build.log`)
- Sortie : `sites/le-myconos-raw-skills/dist/le-myconos/raw-skills/`

## Serveur

- `node .claude/skills/awwwards/scripts/serve.mjs dist --port 4504`, PID 32557, arrêté après les captures. Réponse HTTP 200 avant la capture.

## Captures et planches

| Page | Dossier de captures | Planche | Fichiers |
|---|---|---|---|
| Accueil | `.shots-le-myconos-raw-skills-build/home/` | `.shots-le-myconos-raw-skills-build/home/planche.png` | 13 desktop, 6 mobile |
| Carte (item) | `.shots-le-myconos-raw-skills-build/le-myconos-item/` | `.shots-le-myconos-raw-skills-build/le-myconos-item/planche.png` | 13 desktop, 6 mobile |
| 404 | `.shots-le-myconos-raw-skills-build/404/` | `.shots-le-myconos-raw-skills-build/404/planche.png` | 13 desktop, 6 mobile |

Index des captures : `.shots-le-myconos-raw-skills-build/summary.json`.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 1 : `pageerror` desktop, « Transition was aborted because of invalid state. ViewTransition opt-in disabled » | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe, violations sérieuses | 1 : `label-content-name-mismatch` (`.store__nom`) | 1 : même règle (`.store__nom`) | 1 : `color-contrast` x2 (`.kyw-footer__note`, span, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Axe, à vérifier (contraste) | 25 | 82 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 120 / 916 | 80 / 940 | 44 / 236 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (GL) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles < 24 px desktop / mobile | 8 / 8 | 6 / 7 | 1 / 1 |
| Clavier : focus non visible | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 1 (champ `INPUT`) | 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Mouvement réduit : texte masqué / mouvement | 0 / non | 0 / non | 0 / non |

Remarques fournies par le rapport : les FPS desktop sont mesurés sur GPU logiciel headless (plancher, non représentatif) ; le mobile tourne avec ralentissement CPU x4 et 4G lente.

## Audit (audit.mjs)

Résultat : **0 FAIL, 7 WARN**, sur 5 pages explorées. Les WARN :

- `/le-myconos/raw-skills/carte/` : phrase répétée 2 fois, « Spécialités du chef : poissons et crustacés »
- `/le-myconos/raw-skills/groupes/` : phrase répétée 2 fois, « Pour groupes de 15 personnes ou plus. »
- `/le-myconos/raw-skills/maison/` : 1 tiret cadratin ou demi-cadratin dans le texte visible
- `/le-myconos/raw-skills/infos/` : 11 tirets cadratin ou demi-cadratin dans le texte visible
- `/le-myconos/raw-skills/infos/` : phrase répétée 2 fois, « Rue de la Halle 8, 5000 Namur. »
- site : pas de `robots.txt`
- site : pas de `sitemap`

Journal : `.logs/le-myconos-raw-skills-build-audit.log`. Poids de la page la plus lourde (`/maison/`) : environ 296 Ko.

## Notes de périmètre

- La capture couvre 3 pages (accueil, carte, 404). L'audit explore 5 pages (accueil, carte, groupes, maison, infos). Les pages groupes, maison et infos n'ont pas de dossier de captures.
