# QA build : bos-taurus / portfolio (passe build, phase test)

Build : `scripts/q.sh bos-taurus-portfolio-build-build` exit 0, 5 pages (`/`, `/carte/`, `/maison/`, `/reservation/`, `404`), sortie `dist/bos-taurus/portfolio/`.
Serveur local : `dist` sur http://127.0.0.1:4501 (PID 13016, à arrêter par `kill 13016`).
Captures : `/home/user/KYW-test-restaurant/.shots-bos-taurus-portfolio-build/` (sous-dossiers `home`, `bos-taurus-item`, `404`, `summary.json`).
Audit : `.logs/bos-taurus-portfolio-build-audit.log` (lu avec `tail`).

## Pages capturées

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | http://127.0.0.1:4501/bos-taurus/portfolio/ | `.shots-bos-taurus-portfolio-build/home/` | `.shots-bos-taurus-portfolio-build/home/planche.png` |
| Carte | http://127.0.0.1:4501/bos-taurus/portfolio/carte/ | `.shots-bos-taurus-portfolio-build/bos-taurus-item/` | `.shots-bos-taurus-portfolio-build/bos-taurus-item/planche.png` |
| 404 | http://127.0.0.1:4501/__shoot-missing-page-… | `.shots-bos-taurus-portfolio-build/404/` | `.shots-bos-taurus-portfolio-build/404/planche.png` |

Non capturées : `/maison/` et `/reservation/` (le shoot n'a produit que 3 dossiers). L'audit indique « 4 pages crawled » ; la quatrième page n'est pas identifiée dans les journaux.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 règle : `color-contrast`, 2 nœuds (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe « contrast needs review » | 21 | 9 | 0 |
| LCP mobile (ms) | 1284 (`p.hero__lead`) | 1112 | 232 |
| LCP desktop (ms) | 176 | 124 | 40 |
| CLS mobile | 0 | 0 | 0 |
| CLS desktop | 0,001 | 0,001 | 0 |
| Débordement horizontal mobile / desktop | non / non | non / non | non / non |
| Éléments hors gabarit (offenders) mobile / desktop | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites mobile / desktop | 1 (« Bos Taurus » 72x18) / 0 | 1 / 0 | 1 (« la page d'accueil » 128x20) / 1 (idem) |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Survol sans changement (cibles) | 1 sur 5 | 0 sur 5 | 2 sur 2 |
| Survol : réaction de couleur seule (colorOnly, summary) | 0 | 1 | 0 |
| Mouvement en mode réduit | non | non | non |
| Texte caché en mode réduit | 0 | 0 | 0 |
| FPS desktop / mobile (summary) | 45 / 27 | 43 / 38 | — |

Les cibles « Survol sans changement » de la page 404 sont « a la page d'accueil » et « Réalisé par ». La page carte n'a aucune cible sans réaction, mais une réaction « color » seule est comptée dans colorOnly.

## Audit (audit.mjs)

- Lignes FAIL : 0.
- Lignes WARN : 4.
  - `/bos-taurus/portfolio/` : phrase répétée 2 fois « Côte à l’os, Rubia Gallega, Espagne ».
  - `/bos-taurus/portfolio/` : phrase répétée 2 fois « Filet pur de Wagyu, Kagoshima, Japon ».
  - site : pas de robots.txt.
  - site : pas de sitemap (le sitemap-index.xml est pourtant généré par le build, voir journal de build).
- Résultat : `0 FAIL, 4 WARN`. Poids de la page la plus lourde : environ 1576 Ko (images 1492 Ko, polices 63 Ko).

## Notes de méthode

- Les planches sont produites avec `python3 scripts/planche.py … --colonnes 4 --largeur 480`. Le script lit les valeurs des options comme des fichiers et affiche « ignoré 4 » et « ignoré 480 » ; la planche reste correcte (1920 × 5280 px, 19 images chacune).
- Premier lancement du serveur annulé par le hook de sobriété (curl hors enveloppe) ; relancé à l'identique.
- Aucun fichier source modifié, aucun commit.
