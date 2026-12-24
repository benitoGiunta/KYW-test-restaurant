# QA revue 1 — humblet-avocats / legacy (avocat-v1)

Build : `pnpm build:site` via `scripts/build-site.mjs` : exit 0, 12 pages construites, sitemap créé dans `sites/humblet-avocats-legacy/dist`. Sortie : `dist/humblet-avocats/legacy/`.
Serveur local : `serve.mjs dist --port 4503` (arrêté après les captures).

## Captures et planches

Crawl annoncé : 11 pages. Captures effectives : 3 dossiers (`summary.json`, 0 échec de navigation).

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/humblet-avocats/legacy/`) | `.shots-humblet-avocats-legacy-revue1/home/` | `.shots-humblet-avocats-legacy-revue1/home/planche.png` |
| Le cabinet (`/cabinet/`) | `.shots-humblet-avocats-legacy-revue1/humblet-avocats-item/` | `.shots-humblet-avocats-legacy-revue1/humblet-avocats-item/planche.png` |
| 404 | `.shots-humblet-avocats-legacy-revue1/404/` | `.shots-humblet-avocats-legacy-revue1/404/planche.png` |

Note : `planche.py` traite `--colonnes` et `--largeur` par paires consécutives ; il affiche « ignoré 4 / 480 » mais applique bien 4 colonnes de 480 px (image 1920 px de large, 19 vignettes par planche).

## Chiffres par page (report.json)

| Mesure | Accueil | Le cabinet | 404 |
|---|---|---|---|
| Erreurs console / pageerror | 1 (desktop : « Transition was aborted… ViewTransition opt-in disabled ») | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations / sérieuses | 0 / 0 | 0 / 0 | 1 / 1 (`color-contrast`) |
| Axe : contrastNeedsReview | 0 | 0 | 0 |
| LCP desktop (ms, élément) | 368 (img) | 392 (img) | 44 (p) |
| CLS desktop | 0,047 | 0,002 | 0 |
| LCP mobile (ms, élément) | 700 (img) | 2356 (img) | 208 (p) |
| CLS mobile | 0,088 | 0,015 | 0 |
| Chargement mobile (ms) | n.d. | 2323 | 403 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| FPS scroll desktop (headless) | 60 | 60 | 61 |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : bloqué (stuck) | non | non | non |
| Lien d'évitement en premier (skipLinkFirst) | false | false | false |
| Survol (hover) | 5 | 5 | 5 |
| Fichiers chargés | 39 | 39 | 27 |

Le champ `skipLinkFirst` vaut false alors que le premier arrêt clavier de l'accueil est « Aller au contenu » : la valeur brute est reportée telle quelle, sa sémantique est à vérifier dans `audit.mjs`.

## Audit (`audit.mjs`)

- FAIL : **0**
- WARN : **80**, tous de type police : fichiers ttf/otf embarqués (use woff2) et polices de 573 KB (variable, sous-ensemble) sur les pages équipe (Gaylord Gabrielli, Noémie Mura, Bénédicte Humblet), mentions légales et leurs voisines.
- Page la plus lourde : `/cabinet/`, environ 911 KB ; HTML 2, JS 1 (gz), CSS 5 (gz), polices 573, images 329.

## Fichiers et commandes

- Journaux : `.logs/humblet-avocats-legacy-revue1-*.log`.
- Aucun fichier source modifié, aucun commit.
