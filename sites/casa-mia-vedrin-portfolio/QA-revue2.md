# QA revue 2 : casa-mia-vedrin, portfolio (faits)

Build : `scripts/build-site.mjs sites/casa-mia-vedrin-portfolio`, exit 0, 7 pages, `dist/casa-mia-vedrin/portfolio/`.
Serveur local : `serve.mjs dist --port 4501`, PID 27988, arrêté. URL testée : `http://127.0.0.1:4501/casa-mia-vedrin/portfolio/`.
Captures : `shoot.mjs --crawl --nav`, 3 dossiers de page (404, casa-mia-vedrin-item = page /carte/, home). Crawl audit : 6 pages.

## Planches et captures

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/casa-mia-vedrin/portfolio/`) | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-portfolio-revue2/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-portfolio-revue2/casa-mia-vedrin-item/` | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-portfolio-revue2/casa-mia-vedrin-item/planche.png` |
| 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-portfolio-revue2/404/planche.png` |

Chaque planche fait 1920 x 5280 px, 19 images (d-*.png et m-*.png). Les captures h-* (survol) et k-* (focus) ne sont pas dans la planche.
Note outil : `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 ») ; la planche a été produite avec les largeurs par défaut.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Bureau : LCP (ms) / CLS | 112 / 0,006 | 132 / 0 | 52 / 0 |
| Mobile : LCP (ms) / CLS | 2140 / 0,006 | 1176 / 0,003 | 260 / 0 |
| Mobile : loadMs / loaderMs | 3270 / 5432 | 2205 / null | 419 / null |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (glHidden) bureau | 0 | 0 | 0 |
| Cibles tactiles petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Violations axe | 0 (serious 0, 27 à revoir) | 0 (serious 0, 17 à revoir) | 1 règle : color-contrast, impact serious, 2 nœuds |
| Clavier : éléments sans focus visible | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Mouvement réduit : texte caché / mouvement | 0 / non | 0 / non | 0 / non |
| FPS défilement bureau / mobile | 59 / 60 | 60 / 60 | n.d. |
| Hauteur de page bureau / mobile (px) | 7812 / 7995 | 10521 / 16110 | 900 / 844 |
| Titre | « Casa Mia \| Pizzeria à Vedrin » | « La carte \| Casa Mia » | « Page introuvable · KYW » |

Survol : 7 cibles testées sur l'accueil (réaction : « moves » ou « color »), 6 sur la carte, 2 sur le 404 (réaction : aucune).

Note mesure : l'agent de capture signale que les FPS bureau sont pris sur GPU logiciel headless (plancher, pas une mesure réelle), et que les chiffres mobiles sont sous ralentissement CPU x4 et 4G lente.

Capture de `shoot.mjs` (résumé console) : sur la page rapportée avec `axeSerious: 1`, violations `color-contrast x2`, `skipLinkFirst: false`, `noVisibleFocus: 0`, `invisibleFocus: 0`, `noHoverChange: 2`, `colorOnly: 0`, `idleMotion: false`. Cette ligne correspond au 404 (seul rapport avec une violation axe).

## Audit SEO et métadonnées (audit.mjs)

Résultat : **0 FAIL, 10 WARN**.

WARN :
- Phrase répétée 2 fois : « Horaires du jour Du mercredi au dimanche soir, et le vendredi midi Rue » sur 7 pages (accueil, carte, histoire, sur-place, traiteur, reservation, et une fois sur l'accueil).
- Phrase répétée 2 fois : « 12:00 à 13:30, 18:00 à 22:00 » sur l'accueil et sur /reservation/.
- Site : pas de robots.txt.
- Site : pas de sitemap (l'audit ne voit pas `sitemap-index.xml`, que le build d'Astro crée dans `dist/`).

Audit crawl : 6 pages explorées depuis `http://127.0.0.1:4501/casa-mia-vedrin/portfolio/`. Page la plus lourde : `/casa-mia-vedrin/portfolio/`, environ 675 Ko (html 7, JS 74 gz, CSS 7 gz, polices 69, images 517).

## Lignes FAIL

Aucune.
