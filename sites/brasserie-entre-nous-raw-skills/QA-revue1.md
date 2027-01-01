# QA revue 1 : brasserie-entre-nous-raw-skills (rôle captures, passe revue1, phase test)

Build : `pnpm build:site` via `scripts/build-site.mjs`, exit 0, 5 pages, sortie `dist/brasserie-entre-nous/raw-skills/`.
Serveur local : `serve.mjs dist --port 4504`, arrêté après captures.

## Pages capturées (shoot.mjs --crawl --nav)

| Page | Dossier de captures | Planche |
|---|---|---|
| / (home) | /home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-raw-skills-revue1/home/ | /home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-raw-skills-revue1/home/planche.png |
| /carte/ (item) | /home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-raw-skills-revue1/brasserie-entre-nous-item/ | /home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-raw-skills-revue1/brasserie-entre-nous-item/planche.png |
| 404 | /home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-raw-skills-revue1/404/ | /home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-raw-skills-revue1/404/planche.png |

Pages /carte/, /maison/ et /infos/ : pas de dossier de captures (le shoot a écrit 3 pages seulement ; l'audit en crawle 4). Pas de planche pour elles.

## Chiffres report.json

| Page | Erreurs console | Requêtes en échec | Axe (violations) | CLS bureau / mobile | LCP bureau / mobile (ms) | Débordement X bureau / mobile | Éléments cachés | Focus invisible / sans focus visible / saut de lien / bloqué | FPS scroll bureau / mobile |
|---|---|---|---|---|---|---|---|---|---|
| home | 0 | 0 | 0 | 0 / 0 | 76 / 792 | non / non | 0 | 0 / 0 / non / non | 60 / 60 |
| brasserie-entre-nous-item | 0 | 0 | 0 | 0.001 / 0 | 52 / 728 | non / non | 0 | 0 / 0 / non / non | 60 / 60 |
| 404 | 0 | 0 | 1 serious : color-contrast (2 nœuds) | 0 / 0 | 28 / 224 | non / non | 0 | 0 / 0 / non / non | 61 / 60 |

Cibles tactiles trop petites (smallTargets) : home bureau 8, mobile 8 ; item bureau 8, mobile 8 ; 404 : 1 (« la page d'accueil », 128x20).
Hover : home colorOnly 3, noHoverChange 0 ; item colorOnly 1 ; 404 noHoverChange 2.
Contraste 404 : `.kyw-footer__note` et un `span` en #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1).

## Audit (audit.mjs, 4 pages crawlées)

FAIL : 0
WARN : 7
- Tirets cadratins/demi-cadratins dans le texte visible : / 5, /carte/ 5, /maison/ 5, /infos/ 11.
- /infos/ : phrase répétée 2 fois « Rue des Carmes 83, 5000 Namur ».
- Site : pas de robots.txt.
- Site : pas de sitemap (le build en produit un, `sitemap-index.xml` dans dist/ : à vérifier côté serveur).
Poids de la page la plus lourde : ~126 KB ; images 77, polices 39.

## Fichiers non modifiés

Aucun fichier source modifié, aucun commit.
