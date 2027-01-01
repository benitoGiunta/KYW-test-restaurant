# QA build : partage / raw-skills (étape build)

Faits extraits des journaux et des report.json. Pas d'analyse de design.

## Build

- Commande : `node scripts/build-site.mjs sites/partage-raw-skills`, exit 0.
- Sortie : `dist/partage/raw-skills/`, 5 pages construites en 1,37 s.
- Journal : `.logs/partage-raw-skills-build-build.log`. Aucune erreur.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/partage/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-partage-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-partage-raw-skills-build/home/planche.png` |
| Carte `/partage/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-partage-raw-skills-build/partage-item/` | `/home/user/KYW-test-restaurant/.shots-partage-raw-skills-build/partage-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-partage-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-partage-raw-skills-build/404/planche.png` |

- Le crawl a visité 4 pages (audit). Le shoot a produit 3 dossiers ; la 4e page n'a pas de dossier de captures.
- Les planches ont été produites avec `scripts/planche.py` sans les options `--colonnes 4 --largeur 480` : le script a pris ces valeurs pour des fichiers et les a ignorées. Planches en 1920 px de large, 19 images chacune.
- Journal de capture : `.logs/partage-raw-skills-build-shoot.log`.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (24 à revoir, contraste) | 0 (37 à revoir, contraste) | 1 serious : `color-contrast`, 2 nœuds (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 88 | 80 | 48 |
| LCP mobile throttlé (ms) | 908 | 1536 | 248 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (glHidden) bureau | 0 | 0 | 0 |
| Petites cibles bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (`la page d'accueil` 128x20) |
| Clavier : lien d'évitement en premier | false | false | false |
| Clavier : focus sans indicateur visible / focus invisible / blocage | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Survol (cibles) | 7 (réaction : couleur, déplacement) | 7 (idem) | 2 (aucune réaction) |
| Mouvement réduit : texte caché / animation | 0 / non | 0 / non | 0 / non |
| FPS défilement bureau / mobile | 61 / 60 | 60 / 61 | 60 / 60 |

Note du rapport : les FPS bureau sont mesurés sur un GPU logiciel headless (plancher, pas une mesure matérielle). Le mobile tourne avec un ralentissement CPU x4 et un 4G lent.

## Audit (`audit.mjs`)

- Journal : `.logs/partage-raw-skills-build-audit.log`.
- FAIL : 0.
- WARN : 4.
  - `/partage/raw-skills/` : phrase répétée 2 fois, « L’expérience se vit dans le partage. »
  - `/partage/raw-skills/infos/` : phrase répétée 2 fois, « Fermé le dimanche, le lundi et le mardi midi. »
  - `site` : pas de robots.txt.
  - `site` : pas de sitemap.

## Constats à retenir

- Seul écart axe « serious » : la page 404, contraste du pied de page KYW (`.kyw-footer__note`) à 4,36:1.
- Les pages accueil et carte n'ont aucune violation axe sérieuse.
- Le sitemap est créé par le build dans `sites/partage-raw-skills/dist` (`sitemap-index.xml`), mais l'audit ne trouve ni robots.txt ni sitemap sur le site servi.
