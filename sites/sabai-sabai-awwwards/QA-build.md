# QA build : sabai-sabai / awwwards

Build : `scripts/build-site.mjs sites/sabai-sabai-awwwards`, exit 0, 5 pages, dist/sabai-sabai/awwwards/.
Serveur local : port 4502, arrêté après la capture.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/sabai-sabai/awwwards/` | `.shots-sabai-sabai-awwwards-build/home/` | `.shots-sabai-sabai-awwwards-build/home/planche.png` |
| Carte `/carte/` | `.shots-sabai-sabai-awwwards-build/sabai-sabai-item/` | `.shots-sabai-sabai-awwwards-build/sabai-sabai-item/planche.png` |
| 404 (page absente) | `.shots-sabai-sabai-awwwards-build/404/` | `.shots-sabai-sabai-awwwards-build/404/planche.png` |

Chaque dossier contient `report.json`. Les planches font 1920 x 5280 px (4 colonnes de 480 px, 19 images).

## Chiffres (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 1 : `label-content-name-mismatch` (`.tete__marque`) | 1 : `label-content-name-mismatch` (`.tete__marque`) | 1 : `color-contrast` x2 (`.kyw-footer__note`, span : #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Axe à vérifier (contrastNeedsReview) | 6 | 2 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms, élément) | 44 (`span.mot`) | 312 (`span.doux`) | 32 (`p`) |
| LCP mobile (ms, élément) | 2276 (`p.hero__texte`) | 2116 (`p.entete__chapeau`) | 244 (`p`) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 60 | 61 / 61 |
| Éléments hors zone cliquable (smallTargets) bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Offenders bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Texte caché (reduced) | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège de focus | non | non | non (le focus quitte la page après « Réalisé par ») |
| Lien d'évitement en premier | non | non | non |

Chargement bureau : 77 ms (accueil), 75 ms (carte), 23 ms (404). Stabilisation : 4847 ms, 2262 ms, 2147 ms.

Shoot : 3 dossiers de pages, sans erreur. Le crawl de l'audit a remonté 4 pages.

Liste des arrêts clavier, accueil : « Aller au contenu », « sabai sabai », « La carte », « La maison », « Réserver », « Réserver une table », « Appeler le 02 888 80 80 », « Voir la carte », « Tous les currys », « Toute la carte », « Ouvrir le plan », « 02 888 80 80 ».

## Audit (scripts awwwards audit.mjs)

Résultat : 2 FAIL, 2 WARN.

- FAIL `/sabai-sabai/awwwards/` : le texte du `<h1>` est dupliqué (« sabai sabai »). Déplacer les copies décoratives hors du titre.
- FAIL `/sabai-sabai/awwwards/carte/` : le texte du `<h2>` est dupliqué (« Desserts Desserts »). Même correction.
- WARN site : pas de robots.txt.
- WARN site : pas de sitemap.

Poids de la page la plus lourde : environ 962 Ko (HTML 5, JS 61 gz, CSS 5 gz, polices 40, images 850).

## Code de sortie

- build : 0
- shoot : 0
- audit : 1 (2 FAIL)
