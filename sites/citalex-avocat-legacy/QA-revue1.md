# QA revue1 — citalex-avocat-legacy

Build : `pnpm build:site`-équivalent via `scripts/build-site.mjs`, exit 0 (21 pages). Serveur local `dist/` sur port 4503 (arrêté après contrôle).
Captures : `.shots-citalex-avocat-legacy-revue1/` (crawl + navigation, 3 dossiers de page). Audit : `audit.mjs` sur `http://127.0.0.1:4503/citalex-avocat/legacy/`.

## Pages captées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `.shots-citalex-avocat-legacy-revue1/home/` | `.shots-citalex-avocat-legacy-revue1/home/planche.png` |
| Fiche matière (`/citalex/`) | `.shots-citalex-avocat-legacy-revue1/citalex-avocat-item/` | `.shots-citalex-avocat-legacy-revue1/citalex-avocat-item/planche.png` |
| 404 | `.shots-citalex-avocat-legacy-revue1/404/` | `.shots-citalex-avocat-legacy-revue1/404/planche.png` |

Les planches sont générées à 4 colonnes, 480 px de large par vignette (1920 × 8526 px).

## Chiffres par page (report.json)

| Mesure | Accueil | Fiche (`/citalex/`) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| LCP bureau / mobile (ms) | 380 / 976 | 372 / 1788 | 44 / 216 |
| CLS bureau / mobile | 0 / 0,034 | 0,001 / 0 | 0 / 0 |
| Hauteur bureau / mobile (px) | 5287 / 7215 | 2856 / 3536 | 900 / 844 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors champ (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| Éléments GL cachés | 0 | 0 | 0 |
| axe : violations | 1 sérieuse : `label-content-name-mismatch` (`.mot`, 1 nœud) | 1 sérieuse : `label-content-name-mismatch` (`.mot`, 1 nœud) | 1 sérieuse : `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| axe : contraste à vérifier | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non (indicateur `skipLinkFirst` = false ; la liste des arrêts commence pourtant par « Aller au contenu ») | idem | idem |
| Clavier : blocage de focus | non | non | non |
| Survol : retour couleur seul / recouvert / sans changement | 6 / 0 / 0 | 4 / 0 / 0 | 0 / 0 / 0 |
| Mouvement réduit : texte caché / animations en mouvement | 0 / non | — | — |

Remarques de mesure : l'accueil (`home`) a 12 arrêts clavier, la fiche 12, la 404 3. La mesure de mouvement réduit n'est relevée que sur l'accueil.

## Audit (`audit.mjs`)

- 0 FAIL, 147 WARN.
- 20 pages explorées ; page la plus lourde : `/citalex-avocat/legacy/`, environ 709 Ko (4 HTML, 1 JS gz, 5 CSS gz, 337 polices, 363 images).

## Lignes FAIL

Aucune.

## Nombre de WARN

147 (voir `.logs/citalex-avocat-legacy-revue1-audit.log`).
