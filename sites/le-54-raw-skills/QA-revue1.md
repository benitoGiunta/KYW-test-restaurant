# QA revue 1 : le-54, variante raw-skills

Faits mesurés sur le build `sites/le-54-raw-skills` (sortie `dist/le-54/raw-skills/`, servie sur `http://127.0.0.1:4504/le-54/raw-skills/`). Pas d'analyse de design.

## Build

- `scripts/build-site.mjs` : exit 0, 5 pages construites en 1,07 s. Journal : `.logs/le-54-raw-skills-revue1-build.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`home`) | `/home/user/KYW-test-restaurant/.shots-le-54-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-le-54-raw-skills-revue1/home/planche.png` |
| Carte (`le-54-item`, `/carte/`) | `/home/user/KYW-test-restaurant/.shots-le-54-raw-skills-revue1/le-54-item/` | `/home/user/KYW-test-restaurant/.shots-le-54-raw-skills-revue1/le-54-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-le-54-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-le-54-raw-skills-revue1/404/planche.png` |

- Le shoot a couvert 3 pages (accueil, carte, 404). Le `--crawl` de l'audit en trouve 4 ; la page `maison/` n'a pas de dossier de captures.
- `scripts/planche.py` n'a pas lu les options `--colonnes 4 --largeur 480` (elles ont été prises pour des fichiers, « ignoré »). Les planches ont été faites avec 19 images chacune, largeur 1920 px, hauteur 5280 px.

## Chiffres par page (report.json et summary.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 (`color-contrast`, 2 nœuds) |
| Contraste à vérifier (axe) | 12 | 4 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 128 | 100 | 40 |
| LCP mobile (ms) | 996 | 880 | 248 |
| Élément LCP | `img.losange__img` | `img.losange__img` | `p` |
| Débordement horizontal | non | non | non |
| Petites cibles tactiles | 0 | 0 | 1 |
| Texte caché (reduced-motion) | 0 | 0 | 0 |
| Mouvement en reduced-motion | non | non | non |
| FPS scroll desktop / mobile (pire trame) | 61 / 61 (17 ms) | 61 / 60 (17 ms) | 60 / 60 (17 ms) |
| Hero stabilisé (ms) | 2622 | 2299 | 2189 |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier (flag `skipLinkFirst`) | false | false | false |
| Focus bloqué | non | non | non |
| Survol sans changement | 0 | 0 | 2 |
| Information par couleur seule | 3 | 2 | 0 |
| Mouvement au repos | non | non | non |

Notes : le FPS desktop tourne en headless sur GPU logiciel, c'est un plancher. Le mobile est mesuré avec un ralentissement CPU x4 et un 4G lent, les valeurs mobiles sont indicatives.

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 2 WARN**.
- WARN : `site`, pas de `robots.txt`.
- WARN : `site`, pas de `sitemap`.
- Crawl : 4 pages, poids de la plus lourde (`/le-54/raw-skills/maison/`) d'environ 372 KB (HTML 5, JS 1 gz, CSS 6 gz, polices 45, images 316).
- Journal : `.logs/le-54-raw-skills-revue1-audit.log`.

## Journaux

- Shoot : `.logs/le-54-raw-skills-revue1-shoot.log`
- Planches : `.logs/le-54-raw-skills-revue1-planche-{404,home,le-54-item}.log`
- Serveur : `.logs/serve-raw-skills.log` (processus arrêté)

## Points bruts à reprendre

- Page 404 : 1 violation axe `color-contrast` (serious, 2 nœuds), 1 petite cible tactile, 2 survols sans changement.
- Accueil : 12 contrastes « à vérifier » (axe), pas de violation.
- Flag `skipLinkFirst` à false sur les 3 pages, alors que le premier arrêt clavier est « Aller au contenu ».
