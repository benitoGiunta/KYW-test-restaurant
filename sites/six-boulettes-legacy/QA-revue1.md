# QA revue 1 : six-boulettes / legacy (captures, audit)

Build : `scripts/q.sh six-boulettes-legacy-revue1-build` exit 0 (`dist/six-boulettes/legacy/`).
Serveur local : `dist` sur 127.0.0.1:4503, arrêté après les captures.
Dossier de captures : `/home/user/KYW-test-restaurant/.shots-six-boulettes-legacy-revue1/`
Synthèse : `/home/user/KYW-test-restaurant/.shots-six-boulettes-legacy-revue1/summary.json`

## Pages

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/six-boulettes/legacy/` | `.shots-six-boulettes-legacy-revue1/home/` | `.shots-six-boulettes-legacy-revue1/home/planche.png` |
| Carte (fiche) | `/six-boulettes/legacy/carte/` | `.shots-six-boulettes-legacy-revue1/six-boulettes-item/` | `.shots-six-boulettes-legacy-revue1/six-boulettes-item/planche.png` |
| 404 (page introuvable) | `/__shoot-missing-page-…` | `.shots-six-boulettes-legacy-revue1/404/` | `.shots-six-boulettes-legacy-revue1/404/planche.png` |

Note sur les planches : `scripts/planche.py` ignore les options `--colonnes` et `--largeur` (son analyse des
arguments décale les paires ; il écrit `ignoré 4` et `ignoré 480`). Les planches sont donc faites avec les valeurs
par défaut (3 colonnes de 640 px) : 1920 × 5280 px, 19 images chacune.

## Chiffres des report.json

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 116 | 60 | 28 |
| LCP mobile throttlé (ms) | 2936 | 820 | 224 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128 × 20) |
| Éléments cachés (texte, reduced motion) | 0 | 0 | 0 |
| Mouvement en reduced motion | non | non | non |
| FPS défilement desktop / mobile | 60 / 61 | 60 / 61 | 60 / 61 |
| Clavier : focus sans contour visible | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : focus bloqué | non | non | non |
| Survol sans changement | 2 (« 6Boulettes », « Itinéraire ») | 2 (« 6Boulettes », « Itinéraire ») | 2 (« la page d'accueil », « Réalisé par ») |
| Parcours : tabulations avant contenu | « Aller au contenu » 1re | « Aller au contenu » 1re | « la page d'accueil » 1re |

Contraste 404 : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1).

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 7 WARN**. Deux pages explorées.

- WARN `/six-boulettes/legacy/` : phrase répétée 5 fois : « 11:45 à 14:00 et 17:45 à 20:00 »
- WARN site : pas de robots.txt
- WARN site : pas de sitemap
- WARN `/six-boulettes/legacy/` : police ttf/otf livrée (`ultra-400.ttf`, utiliser woff2)
- WARN `/six-boulettes/legacy/` : police ttf/otf livrée (`chivo-400.ttf`, utiliser woff2)
- WARN `/six-boulettes/legacy/carte/` : police ttf/otf livrée (`ultra-400.ttf`, utiliser woff2)
- WARN `/six-boulettes/legacy/carte/` : police ttf/otf livrée (`chivo-400.ttf`, utiliser woff2)

Poids de la page la plus lourde : environ 1573 Ko (HTML 4, JS 1 gz, CSS 5 gz, polices 127, images 1437).

## Fichiers source

Aucun fichier source modifié. Aucun commit.
