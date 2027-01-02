# QA revue 1 : les-grignoux, variante raw-skills

Faits extraits des `report.json` et de l'audit. Aucune analyse de design.

## Build, serveur, captures

- Build (`scripts/build-site.mjs sites/les-grignoux-raw-skills`) : exit 0, 5 pages construites. Journal : `.logs/les-grignoux-raw-skills-revue1-build.log`.
- Serveur statique sur `127.0.0.1:4504` : répond 200, arrêté après les captures (PID 1122).
- Captures (`shoot.mjs --crawl --nav`) : exit 0. Dossier racine : `/home/user/KYW-test-restaurant/.shots-les-grignoux-raw-skills-revue1/`. Journal : `.logs/les-grignoux-raw-skills-revue1-shoot.log`.
- Audit (`audit.mjs`) : exit 0, 4 pages explorées. Journal : `.logs/les-grignoux-raw-skills-revue1-audit.log`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/les-grignoux/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-les-grignoux-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-les-grignoux-raw-skills-revue1/home/planche.png` |
| Carte `/les-grignoux/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-les-grignoux-raw-skills-revue1/les-grignoux-item/` | `/home/user/KYW-test-restaurant/.shots-les-grignoux-raw-skills-revue1/les-grignoux-item/planche.png` |
| Page inexistante (sonde du script de capture, pas une page du site) | `/home/user/KYW-test-restaurant/.shots-les-grignoux-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-les-grignoux-raw-skills-revue1/404/planche.png` |

Remarque : `planche.py` a traité `480` comme un fichier image (« ignoré 480 ») ; la planche est sortie en 1920 px de large (4 colonnes) et contient 19 images par page.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 (sonde) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 grave) | 0 (0 grave) | 1 (1 grave) |
| Contraste à vérifier (axe) | 21 | 8 | 0 |
| LCP bureau (ms) | 92 | 76 | 36 |
| LCP mobile (ms, throttlé) | 1024 | 840 | 232 |
| CLS bureau | 0 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments en débordement bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments cachés (glHidden) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Fluidité scroll mobile (fps / pire trame ms) | 61 / 17 | 60 / 17 | 60 / 17 |
| Arrêts clavier (tabulation) | 12 | 12 | 3 |
| Texte caché en mode réduit / animation active | 0 / non | 0 / non | 0 / non |

Hors tableau :
- Accueil : le `h1` extrait est « Brasserie Sauvenière » découpé lettre par lettre (B, r, a, s, s, …) dans le texte récupéré par le script. À vérifier dans le DOM.
- Accueil : hauteur de page 3601 px (bureau), 3527 px (mobile). Image LCP : `img.ecran__img`.
- Page la plus lourde (audit) : `/les-grignoux/raw-skills/la-maison/`, environ 258 Ko, 188 images, 59 polices.

## Audit (audit.mjs)

- Lignes FAIL : aucune (« 0 FAIL, 3 WARN »).
- Nombre de WARN : 3.
  - `/les-grignoux/raw-skills/infos/` : 14 tirets cadratin/demi-cadratin dans le texte visible.
  - Site : pas de `robots.txt`.
  - Site : pas de `sitemap`. (Le build a pourtant créé `sitemap-index.xml` dans `dist`, voir journal de build.)
