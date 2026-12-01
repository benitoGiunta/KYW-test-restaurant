# QA build : brasserie-entre-nous / portfolio

Build : `scripts/q.sh brasserie-entre-nous-portfolio-build-build node scripts/build-site.mjs sites/brasserie-entre-nous-portfolio` : exit 0, 7 pages, `dist/brasserie-entre-nous/portfolio/`.
Serveur : `serve.mjs dist --port 4501` (PID 12804, arrêté après les captures).

## Captures

Dossier : `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-portfolio-build/`

Le shoot a couvert 3 dossiers (le crawl de l'audit en voit 6 : accueil, carte, histoire, terrasse, emporter, reservation ; `histoire`, `terrasse`, `emporter`, `reservation` n'ont pas de dossier de captures).

| Dossier de page | Planche | Captures |
|---|---|---|
| `home/` (accueil) | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-portfolio-build/home/planche.png` | 42 fichiers (d-*, h-*, k-*, m-01-hero) |
| `brasserie-entre-nous-item/` (carte) | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-portfolio-build/brasserie-entre-nous-item/planche.png` | 38 fichiers |
| `404/` (page absente) | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-portfolio-build/404/planche.png` | 28 fichiers |

Planches : 1920 x 5280 px, 19 images chacune. `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers et les a ignorés (largeur par défaut 4 x 480).

## Chiffres par page (report.json)

| Page | Erreurs console | Requêtes en échec | Axe | LCP desktop / mobile | CLS desktop / mobile | Débordement X desktop / mobile | Éléments cachés (desktop) | Clavier |
|---|---|---|---|---|---|---|---|---|
| `/` (accueil) | 0 | 0 | 0 violation (26 à revoir) | 64 ms (`p.hero__slogan`) / 2320 ms (`img`) | 0,031 / 0,01 | non / non | 0 | 12 arrêts, aucun focus invisible, pas bloqué |
| `/carte/` | 0 | 0 | 0 violation (16 à revoir) | 112 ms (`p.lead`) / 1072 ms (`p.lead`) | 0 / 0 | non / non | 0 | 12 arrêts, aucun focus invisible, pas bloqué |
| 404 (`/__shoot-missing-page`) | 0 | 0 | 1 serious : `color-contrast` x2 (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) | 28 ms (`p`) / 220 ms (`p`) | 0 / 0 | non / non | 0 | 3 arrêts, aucun focus invisible, pas bloqué |

Autres chiffres de la même source : `reduced.moving` = false et `hiddenText` = 0 sur les trois pages ; `skipLinkFirst` = false sur les trois pages (le premier arrêt clavier est « Aller au contenu » sur `/carte/` et `/`, absent sur la 404) ; `smallTargets` : 0 sur `/` et `/carte/`, 1 sur la 404 (desktop et mobile).

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 16 WARN**. 6 pages crawlées, page la plus lourde `/` : ~666 KB (HTML 8, JS 74 gz, CSS 6 gz, polices 69, images 508).

WARN :
- Répétition de phrases (« Horaires du jour… » répété 2 fois, « 9 h à 15 h 30 » répété 2 à 6 fois) sur les 6 pages crawlées (`/`, `/carte/`, `/histoire/`, `/terrasse/`, `/emporter/`, `/reservation/`). Un WARN par page pour les horaires et un pour « 9 h à 15 h 30 ». Une ligne supplémentaire « 9 h à 16 h 30 » sur `/` et `/reservation/`.
- `site` : pas de `robots.txt`.
- `site` : pas de `sitemap` (le build a pourtant écrit `sitemap-index.xml` dans `sites/brasserie-entre-nous-portfolio/dist`, à vérifier côté URL servie).

Pas de ligne FAIL.
