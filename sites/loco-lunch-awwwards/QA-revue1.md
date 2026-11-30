# QA revue 1 — loco-lunch / awwwards

Build : `pnpm build:site` via `scripts/build-site.mjs`, sortie `dist/loco-lunch/awwwards/`, exit 0 (5 pages).
Serveur statique temporaire : `127.0.0.1:4502` (arrêté après les captures).
Captures : `shoot.mjs --crawl --nav`, 3 dossiers de pages. Planches : `planche.png` dans chaque dossier.

## Pages et captures

| Page | URL | Dossier captures | Planche |
|---|---|---|---|
| Accueil | `/loco-lunch/awwwards/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-awwwards-revue1/home/planche.png` |
| Carte | `/loco-lunch/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-awwwards-revue1/loco-lunch-item/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-awwwards-revue1/loco-lunch-item/planche.png` |
| 404 | `/__shoot-missing-page-*` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-awwwards-revue1/404/planche.png` |

Remarque : la planche a été faite avec les options par défaut de `planche.py` (3 colonnes, 640 px). Les options `--colonnes` et `--largeur` ne sont pas prises en compte : `planche.py` lit les valeurs comme des fichiers images (« ignoré 4 », « ignoré 480 »). Les planches produites sont de 1920 px de large, 19 images, hauteur 8526 px.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (toutes gravités) | 0 | 0 | 1 règle (`color-contrast`, 2 nœuds, impact serious) |
| Axe « contrast needs review » | 3 | 2 | 0 |
| LCP desktop | 148 ms (img) | 104 ms (p.lede) | 40 ms (p) |
| LCP mobile | 7716 ms (img) | 924 ms (p.lede) | 256 ms (p) |
| CLS desktop / mobile | 0 / 0 | 0.003 / 0.002 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors débordement (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles < 24 px desktop | 8 (de 22 à 23 px, ex. « Caesar 340x22 ») | 0 | 1 (« la page d'accueil 128x20 ») |
| Cibles tactiles < 24 px mobile | 8 (dont 4 et 14 px de haut, ex. « Campagnard 121x4 ») | 0 | 1 (« la page d'accueil 128x20 ») |
| FPS défilement desktop | 60 (pire frame 17 ms) | 60 (17 ms) | 60 (17 ms) |
| Titres h1 | « Loco » | « La carte » | « Page introuvable » |
| Focus clavier | aucun focus invisible, aucun focus absent, pas de piège | idem | « focus left the page » après le lien (fin de tabulation normale) |
| Survol (hover) | 5 éléments testés | 5 | 5 |

Enchaînement clavier (accueil) : lien « Aller au contenu » en premier tab, puis Loco, Carte, Histoire, Commander, lien de réservation, Voir la carte, Club, Bollywood, Eataly, Tonton, Pain de viande maison. Pas de lien d'évitement absent.

## Audit (audit.mjs)

- FAIL `/loco-lunch/awwwards/carte/` : `<h3>` dupliqué (« T’chin T’chin ») ; déplacer les copies décoratives hors du titre.
- WARN `site` : pas de `robots.txt`.
- WARN `site` : pas de `sitemap`.
- Bilan : 4 pages explorées, 1 FAIL, 2 WARN. Page la plus lourde `/loco-lunch/awwwards/` : ~423 KB (HTML 4, JS 61 gz, CSS 5 gz, polices 74, images 279).

## Notes

- Le crawl de l'audit explore 4 pages ; la capture (`shoot.mjs --crawl`) en a fait 3 (accueil, carte, 404). La quatrième page de l'audit n'a pas de dossier de captures.
- LCP mobile de l'accueil à 7716 ms : l'élément est une image.
- Premier lancement de la capture : serveur non joignable (processus arrêté), relancé puis capture refaite. Seul le second passage est pris en compte.
