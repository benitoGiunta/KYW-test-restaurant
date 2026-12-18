# QA revue 1 : le-darville, variante awwwards

Passe : revue1 · Phase : test · Rôle : captures · Faits uniquement (aucune analyse de design).

Build : `scripts/q.sh le-darville-awwwards-revue1-build` : exit 0 (5 pages construites, `dist/le-darville/awwwards/`).
Serveur : `serve.mjs dist --port 4502`, arrêté après les captures.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/le-darville/awwwards/`) | `/home/user/KYW-test-restaurant/.shots-le-darville-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-le-darville-awwwards-revue1/home/planche.png` |
| Carte (`/le-darville/awwwards/carte/`) | `/home/user/KYW-test-restaurant/.shots-le-darville-awwwards-revue1/le-darville-item/` | `/home/user/KYW-test-restaurant/.shots-le-darville-awwwards-revue1/le-darville-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-le-darville-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-le-darville-awwwards-revue1/404/planche.png` |

Chaque planche regroupe 19 images (captures desktop et mobile). Le `shoot.mjs` a crawlé 3 pages ; l'audit en a crawlé 4 (`audit.mjs`, sortie : « 4 pages crawled »).

## Chiffres par page (`report.json`)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console (`errors`) | 0 | 0 | 0 |
| Requêtes en échec (`failed`) | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, sérieux, 2 nœuds) |
| Contrastes à vérifier (axe) | 54 | 61 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms, élément) | 68 (img) | 104 (div.split-line) | 32 (p) |
| LCP mobile (ms, élément) | 2364 (img) | 896 (p.prose) | 216 (p) |
| Chargement load desktop / mobile (ms) | 122 / 2701 | n.d. | n.d. |
| Stabilisation desktop / mobile (ms) | 2413 / 4727 | n.d. | n.d. |
| Hauteur desktop / mobile (px) | 10201 / 7410 | 7645 / 7275 | 900 / 844 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (`offenders`) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites | aucune | aucune | desktop et mobile : « la page d'accueil » 128x20 |
| FPS scroll desktop / mobile (pire trame ms) | 60 (17) / 60 (17) | 60 (17) / 60 (17) | 60 (17) / 61 (17) |
| Clavier : focus sans contour visible / invisible / piège | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Lien d'évitement en premier | non | non | non |
| Mouvement en mode réduit (`reduced.moving`) | non | non | non |
| Texte caché en mode réduit | 0 | 0 | 0 |
| Survol (`hover`) | 1re cible : réaction « moves » | 1re cible : réaction « pixels » | 1re cible : réaction « none » |

Notes du rapport : `desktop` tourne en headless sur GPU logiciel (FPS = plancher). `mobile` tourne avec ralentissement CPU 4x et 4G lente (`throttled: true`).

Le 404 : la violation `color-contrast` concerne `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1).

## Audit (`audit.mjs`, URL de l'accueil)

- Résultat : **0 FAIL, 2 WARN**
- WARN `site` : « no robots.txt »
- WARN `site` : « no sitemap »
- Poids de la page la plus lourde : `/le-darville/awwwards/`, environ 2018 Ko (HTML 5, JS 61 gz, CSS 6 gz, polices 80, images 1867)

## Fichiers et journaux

- Journaux : `/home/user/KYW-test-restaurant/.logs/le-darville-awwwards-revue1-{build,shoot,audit,planche-404,planche-home,planche-le-darville-item}.log`
- Pas de modification de fichier source, pas de commit.
