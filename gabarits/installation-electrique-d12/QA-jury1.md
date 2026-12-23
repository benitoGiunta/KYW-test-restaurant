# QA jury 1 : gabarits/installation-electrique-d12

Build : `scripts/build-site.mjs gabarits/installation-electrique-d12` exit 0, 12 pages construites (journal `.logs/installation-electrique-d12-jury1-build.log`).
Serveur local : `dist` sur `127.0.0.1:4522`, arrêté après le run.

## Captures et planches

Le crawl de `shoot.mjs` (`--crawl --nav`) n'a produit que 3 dossiers de pages. L'audit a crawlé 11 pages.

| Page | URL | Dossier captures | Planche | Fichiers |
|---|---|---|---|---|
| Accueil | /gabarits/installation-electrique-d12/ | `.shots-installation-electrique-d12-jury1/home/` | `.shots-installation-electrique-d12-jury1/home/planche.png` | 39 |
| Conformité (item) | /gabarits/installation-electrique-d12/conformite/ | `.shots-installation-electrique-d12-jury1/gabarits-item/` | `.shots-installation-electrique-d12-jury1/gabarits-item/planche.png` | 39 |
| 404 | /__shoot-missing-page-… | `.shots-installation-electrique-d12-jury1/404/` | `.shots-installation-electrique-d12-jury1/404/planche.png` | 27 |

Les planches ont été générées sans `--colonnes` ni `--largeur` : `scripts/planche.py` n'accepte pas ces options et les a lues comme fichiers (« ignoré »). Résultat : 1920 × 5280 px, 19 images par planche.

Rapport par page : `.shots-installation-electrique-d12-jury1/<page>/report.json`. Résumé : `.shots-installation-electrique-d12-jury1/summary.json`.

## Chiffres par page (report.json)

| Mesure | Accueil | Conformité | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (color-contrast ×2 : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1) |
| Revue contraste axe | 0 | 18 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 176 | 236 | 132 |
| LCP mobile (ms) | 1040 | 888 | 288 |
| FPS desktop / mobile (scroll) | 60 / 60 | 60 / 60 | 60 / 61 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (texte réduit) | 0 | 0 | 0 |
| Mouvement en mode réduit | non | non | non |
| Petites cibles (desktop) | 5 | 2 | 1 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 3 | 4 | 2 |
| Survol changement de couleur seule | 4 | 3 | 0 |
| Mouvement idle | non | non | non |

Sources : `.shots-installation-electrique-d12-jury1/home/report.json`, `.../gabarits-item/report.json`, `.../404/report.json`.

## Audit (scripts/audit.mjs)

- Résultat : **0 FAIL, 20 WARN**. Journal : `.logs/installation-electrique-d12-jury1-audit.log`.
- 18 WARN « phrase répétée » (2 à 3 occurrences) sur l'accueil, la conformité, la dépannage et les réalisations. Exemples : « Délai dépassé : appelez le +32 468 23 09 94 », « Calcul indicatif, fait dans votre navigateur : rien n'est envoyé. », « Éclairage LED salle de bains et WC ».
- 2 WARN infrastructure : pas de `robots.txt`, pas de `sitemap`.
- Audit : 11 pages crawlées, page la plus lourde `/realisations/` (~2199 Ko ; images 2130 Ko).

## Notes de run

- `shoot.mjs` n'a pas couvert les 11 pages de l'audit (3 seulement).
- Aucune source modifiée.
