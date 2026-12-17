# QA build : le-myconos / portfolio

Faits uniquement (sans analyse de design). Build : `scripts/build-site.mjs sites/le-myconos-portfolio`, exit 0, 6 pages construites. Serveur local `serve.mjs dist --port 4501`, arrêté après usage.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| / (accueil) | `/home/user/KYW-test-restaurant/.shots-le-myconos-portfolio-build/home/` | `/home/user/KYW-test-restaurant/.shots-le-myconos-portfolio-build/home/planche.png` |
| /carte/ | `/home/user/KYW-test-restaurant/.shots-le-myconos-portfolio-build/le-myconos-item/` | `/home/user/KYW-test-restaurant/.shots-le-myconos-portfolio-build/le-myconos-item/planche.png` |
| 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-le-myconos-portfolio-build/404/` | `/home/user/KYW-test-restaurant/.shots-le-myconos-portfolio-build/404/planche.png` |

Non capturées par `shoot.mjs` (crawl de 5 pages, 3 capturées) : /histoire/, /terrasse/, /reservation/. Ces pages ne sont couvertes que par l'audit.

## Chiffres par page (report.json de shoot)

| Mesure | Accueil | /carte/ | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Contrastes à revoir (axe) | 29 | 16 | 0 |
| LCP desktop (ms) | 136 | 84 | 44 |
| CLS desktop | 0,021 | 0,005 | 0 |
| LCP mobile (ms) | 3628 | 1116 | 252 |
| CLS mobile | 0,006 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 0 / 1 |
| Éléments GL cachés | aucun | aucun | aucun |
| Arrêts clavier (keyboard.stops) | 12 | 12 | 3 |

Hover : les clés `colorOnly`, `covered`, `cursorFollower`, `noHoverChange`, `targets` sont présentes dans chaque report ; leur contenu n'est pas extrait dans ce résumé.

## Audit (audit.mjs)

- Crawl : 5 pages (/, /carte/, /histoire/, /terrasse/, /reservation/).
- Poids de la page la plus lourde (/) : environ 799 Ko ; html 7, JS 74 (gz), CSS 7 (gz), polices 69, images 643.
- **FAIL : 0.**
- **WARN : 19.** Détail :
  - 17 WARN « sentence repeated » (phrases répétées sur plusieurs pages : horaires « 12:00 à 14:30, 18:00 à 22:00 / 22:30 », « Horaires du jour », « Pour les groupes de 15 personnes ou plus. », adresse « Rue de la Hall »).
  - 1 WARN « no robots.txt » (site).
  - 1 WARN « no sitemap » (site) : `dist/le-myconos/portfolio/sitemap-index.xml` existe, `sitemap.xml` absent.

## Notes de méthode

- Un premier lancement a échoué parce que `.logs/` n'existait pas (redirection du serveur) ; corrigé par `mkdir -p .logs`, pas de changement de source.
- `scripts/planche.py` lit ses options de façon erronée (`opts` et `args` mal découpés) : les valeurs `4` et `480` sont traitées comme des fichiers (`ignoré 4`, `ignoré 480`). Les planches sont quand même produites (1920 px de large, 19 images, soit 4 colonnes de 480 px).
- Le `shoot.mjs` a pris environ 4 minutes ; le lancement a dépassé le délai de 120 s de la commande et a été passé en arrière-plan.
- Aucun fichier source modifié, aucun commit.
