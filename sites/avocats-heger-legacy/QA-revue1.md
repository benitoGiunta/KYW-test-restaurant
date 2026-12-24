# QA revue1 — avocats-heger (legacy)

Build : `scripts/build-site.mjs sites/avocats-heger-legacy` → exit 0, 14 pages (journal `.logs/avocats-heger-legacy-revue1-build.log`).
Serveur : `serve.mjs dist --port 4503`, arrêté après captures.
Captures : `.shots-avocats-heger-legacy-revue1/<page>/` (report.json, d-*, m-*, h-*, k-*, r-*). Planches : `.shots-avocats-heger-legacy-revue1/<page>/planche.png`.
Audit : 13 pages crawlées, 0 FAIL, 110 WARN (journal `.logs/avocats-heger-legacy-revue1-audit.log`).

## Pages capturées

| Page | Dossier captures | Planche |
|---|---|---|
| Accueil `/avocats-heger/legacy/` | `.shots-avocats-heger-legacy-revue1/home/` | `.shots-avocats-heger-legacy-revue1/home/planche.png` |
| Matières `/avocats-heger/legacy/matieres/` | `.shots-avocats-heger-legacy-revue1/avocats-heger-item/` | `.shots-avocats-heger-legacy-revue1/avocats-heger-item/planche.png` |
| 404 (`__shoot-missing-page`) | `.shots-avocats-heger-legacy-revue1/404/` | `.shots-avocats-heger-legacy-revue1/404/planche.png` |

## Chiffres par page

| Indicateur | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (color-contrast x2 : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| LCP desktop / mobile (ms) | 356 / 848 (élément h1) | 348 / 648 (mobile : p.lead) | 48 / 208 (p) |
| CLS desktop / mobile | 0,001 / 0,009 | 0,001 / 0 | 0 / 0 |
| Débordement horizontal | non / non | non / non | non / non |
| Éléments hors zone (offenders) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Survols sans changement | 3 | 3 | 2 |
| Survols changeant seulement la couleur | 4 | 2 | 0 |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Lien d'évitement en premier | non | non | non |
| Mouvement réduit : texte caché / animation | 0 / non | 0 / non | 0 / non |
| Hauteur page desktop / mobile (px) | 3681 / 5218 | 1995 / 2802 | 900 / 844 |
| Stabilisation desktop / mobile (ms) | 2824 / 3501 | 2757 / 3105 | 2151 / 2309 |
| FPS défilement desktop / mobile | 61 / 61 | — / — | — |

Accueil : h1 « Heger Association, cabinet d’avocats à Namur ». Clavier : 12 arrêts relevés, pas de piège.

## Lignes FAIL de l'audit

Aucune (0 FAIL).

## WARN de l'audit (110)

- 39 × « ttf/otf font shipped » (polices TTF/OTF livrées, woff2 attendu)
- 39 × « missing og » (balise Open Graph absente)
- 13 × « no canonical link »
- 13 × « missing twitter »
- 3 × phrase répétée (2 × 2 occurrences, 1 × 4 occurrences)
- 1 × « no sitemap » ; 1 × « no robots.txt »
- 1 × meta description de 174 caractères (cible 50-160)

Note : la mesure ci-dessus est faite sur les 3 pages capturées (accueil, matières, 404). L'audit a crawlé 13 pages ; les captures n'ont pas été faites sur les 10 autres pages.
