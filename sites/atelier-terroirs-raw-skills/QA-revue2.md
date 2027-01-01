# QA revue 2 : atelier-terroirs / raw-skills

Faits uniquement (captures, report.json, audit). Aucun fichier source modifié, aucun commit.

## Build

- `scripts/q.sh atelier-terroirs-raw-skills-revue2-build` : exit 0, 5 pages construites, sortie `dist/atelier-terroirs/raw-skills/`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| accueil (`/atelier-terroirs/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-raw-skills-revue2/home/planche.png` |
| carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-raw-skills-revue2/atelier-terroirs-item/` | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-raw-skills-revue2/atelier-terroirs-item/planche.png` |
| 404 (page introuvable, capturée par le crawl) | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-raw-skills-revue2/404/planche.png` |

Chaque planche : 19 images, 1920 x 5280 px. Les options `--colonnes 4` et `--largeur 480` ont été ignorées par `scripts/planche.py` (le script les lit comme des fichiers) ; la planche a été produite avec ses valeurs par défaut.

## Mesures par page (report.json)

| Donnée | accueil | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Contrastes à vérifier (axe) | 1 | 0 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau | 60 ms (`img.fut__img`) | 48 ms (`h2#suggestions`) | 24 ms (`p`) |
| LCP mobile | 940 ms (`img.fut__img`) | 1380 ms (`img.guide`) | 220 ms (`p`) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| Cibles tactiles trop petites | 0 | 0 | 1 (« la page d'accueil », 128 x 20) |
| Clavier : arrêt sur la page / focus bloqué | non / non | non / non | « focus left the page » après 3 arrêts |
| Focus visible absent / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Fluidité défilement bureau / mobile | 60 / 60 fps | 60 / 60 fps | 60 / 61 fps |
| Mouvement au repos | non | non | non |

Le shoot a aussi renvoyé : `skipLinkFirst` = false sur la carte et le 404 ; le lien d'évitement (« Aller au contenu ») est bien le premier arrêt clavier sur l'accueil et la carte.

## Audit (audit.mjs)

Pages crawlées : 4 (accueil, `/carte/`, `/atelier/`, `/infos/`). Poids le plus lourd : `/atelier/` (~509 ko ; HTML 5, JS 1 gz, CSS 5 gz, polices 43, images 455).

- FAIL : 0
- WARN : 7
  - accueil : 5 tirets cadratin/demi-cadratin dans le texte visible
  - `/carte/` : 5 tirets cadratin/demi-cadratin
  - `/atelier/` : meta description de 176 caractères (cible 50-160)
  - `/atelier/` : 5 tirets cadratin/demi-cadratin
  - `/infos/` : 11 tirets cadratin/demi-cadratin
  - site : pas de robots.txt
  - site : pas de sitemap (le build indique pourtant `sitemap-index.xml` créé dans `dist`, à vérifier sur le serveur de prévisualisation)

## Serveur

- Serveur de prévisualisation lancé sur le port 4504 (PID 3969), réponse HTTP 200, arrêté ensuite.
- Journaux : `/home/user/KYW-test-restaurant/.logs/serve-raw-skills.log`.
