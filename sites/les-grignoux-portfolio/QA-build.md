# QA build : les-grignoux / portfolio (faits, sans analyse de design)

Build : `pnpm`-free, `node scripts/build-site.mjs sites/les-grignoux-portfolio` : exit 0, 7 pages, sortie `dist/les-grignoux/portfolio/`.
Serveur local : `serve.mjs dist --port 4501`, arrêté après les captures.
Captures : `/home/user/KYW-test-restaurant/.shots-les-grignoux-portfolio-build/`, résumé `summary.json` dans le même dossier.
Audit : `.logs/les-grignoux-portfolio-build-audit.log`. Shoot : `.logs/les-grignoux-portfolio-build-shoot.log`.

## Pages

| Dossier de captures | URL auditée | Planche |
|---|---|---|
| `/home/user/KYW-test-restaurant/.shots-les-grignoux-portfolio-build/home/` | `/les-grignoux/portfolio/` | `/home/user/KYW-test-restaurant/.shots-les-grignoux-portfolio-build/home/planche.png` |
| `/home/user/KYW-test-restaurant/.shots-les-grignoux-portfolio-build/les-grignoux-item/` | `/les-grignoux/portfolio/carte/` | `/home/user/KYW-test-restaurant/.shots-les-grignoux-portfolio-build/les-grignoux-item/planche.png` |
| `/home/user/KYW-test-restaurant/.shots-les-grignoux-portfolio-build/404/` | page inexistante (404) | `/home/user/KYW-test-restaurant/.shots-les-grignoux-portfolio-build/404/planche.png` |

Le crawl a parcouru 6 pages ; le shoot a produit 3 dossiers de type de page (accueil, page intérieure, 404).

## Chiffres (report.json)

| Mesure | home | les-grignoux-item (carte) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total / serious) | 0 / 0 | 0 / 0 | 1 / 1 |
| Axe « needs review » (contraste) | 24 | 15 | 0 |
| LCP desktop (ms) | 68 | 80 | 44 |
| LCP mobile (ms) | 1132 | 1056 | 220 |
| CLS desktop | 0.006 | 0 | 0 |
| CLS mobile | 0.003 | 0.001 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments cachés (glHidden / hiddenText) | [] / 0 | [] / 0 | [] / 0 |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus invisible / piège clavier | 0 / non | 0 / non | 0 / non |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 0 | 0 | 2 |
| Mouvement en réduit (reduced.moving) | non | non | non |

Détails :
- Axe 404 : `color-contrast` x2, `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).
- Cible tactile trop petite (404) : « la page d'accueil », 128x20 px.
- Survol sans changement (404) : « la page d'accueil » et « Réalisé par ».
- Parcours clavier (404) : le focus quitte la page sur « Réalisé par ».

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 10
  - 8 WARN « phrase répétée » : `/les-grignoux/portfolio/` (2x « Horaires du jour… » et 3x « 11:00 à 23:00 cuisine… »), `/carte/` (2x), `/histoire/` (2x), `/terrasse/` (2x), `/cinema/` (2x), `/venir/` (2x « Horaires du jour… » et 3x « 11:00 à 23:00 cuisine… »)
  - 1 WARN « no robots.txt »
  - 1 WARN « no sitemap » (le build a pourtant écrit `sitemap-index.xml` dans `sites/les-grignoux-portfolio/dist`)
- Résumé audit : 6 pages crawlées, page la plus lourde `/les-grignoux/portfolio/` ~594 KB, 437 images, 69 polices.

## Notes d'exécution

- Un premier shoot a été lancé avant le démarrage du serveur (connexion refusée) ; il a été refait après démarrage. Les résultats cités sont ceux du second passage.
- `scripts/planche.py` affiche « ignoré 4 » et « ignoré 480 » : les valeurs de `--colonnes` et `--largeur` sont lues comme fichiers mais les options sont bien appliquées (planches 1920 px de large, 19 images chacune).
- Les FPS desktop sont mesurés en headless logiciel (plancher, non représentatif).
