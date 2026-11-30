# QA revue 1 : royal-snail portfolio (captures)

Build : `scripts/build-site.mjs sites/royal-snail-portfolio` OK (7 pages, dist/royal-snail/portfolio/).
Serveur de test : port 4501 (arrêté). Captures : `shoot.mjs --crawl --nav`. Audit : `audit.mjs` sur la racine.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/royal-snail/portfolio/` | /home/user/KYW-test-restaurant/.shots-royal-snail-portfolio-revue1/home/ | /home/user/KYW-test-restaurant/.shots-royal-snail-portfolio-revue1/home/planche.png |
| Menu `/royal-snail/portfolio/menu/` (dossier `royal-snail-item`) | /home/user/KYW-test-restaurant/.shots-royal-snail-portfolio-revue1/royal-snail-item/ | /home/user/KYW-test-restaurant/.shots-royal-snail-portfolio-revue1/royal-snail-item/planche.png |
| 404 (page inexistante) | /home/user/KYW-test-restaurant/.shots-royal-snail-portfolio-revue1/404/ | /home/user/KYW-test-restaurant/.shots-royal-snail-portfolio-revue1/404/planche.png |

Chaque planche : 1920 px de large, 19 images (d-*.png et m-*.png).
Les captures ne couvrent que 3 dossiers : la capture `--crawl` n'a pas produit de dossier pour carte, hotel, maison, reservation.

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Axe violations | Axe serious | Axe contraste à vérifier | CLS desk / mob | LCP desk / mob (ms) | Débordement X desk / mob | Cibles petites | Éléments cachés | Focus invisible | Lien d'évitement en premier |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 | 0 | 20 | 0 / 0 | 200 / 1424 (img / p.hero__accroche) | non / non | 0 | 0 | 0 | non |
| Menu | 0 | 0 | 0 | 0 | 5 | 0 / 0 | 240 / 1152 (p) | non / non | 0 | 0 | 0 | non |
| 404 | 0 | 0 | 1 (color-contrast, 2 nœuds) | 1 | 0 | 0 / 0 | 40 / 40 (p) | non / non | 1 : "la page d'accueil" 128x20 (desk et mob) | 0 | 0 | non |

Notes :
- Clavier (les trois pages) : `stuck` = false, `invisibleFocus` et `noVisibleFocus` vides.
- Mouvement réduit (`reduced`) : non détaillé ici.
- Aucune erreur console ni requête en échec sur les trois pages.
- Le champ `lcpMs` est lu dans `vitals` ; sur l'accueil et le menu les valeurs sont celles de `desktop.vitals` et `mobile.vitals`.

## Audit (audit.mjs, racine)

- 0 FAIL, 5 WARN. Pages explorées : 6 (`/`, carte, hotel, maison, menu, reservation).
- WARN : phrase répétée 2x « du lundi au samedi, 19:00 à 21:00 » (racine).
- WARN : phrase répétée 2x « du mercredi au vendredi, 12:00 à 14:00 » (racine).
- WARN : phrase répétée 3x « 12:00 à 14:00, 19:00 à 21:00 » (`/reservation/`).
- WARN site : pas de robots.txt.
- WARN site : pas de sitemap (le sitemap-index.xml est pourtant produit au build, à vérifier).
- Poids de la racine : ~1173 Ko ; HTML 5, JS 6 (gz), CSS 6 (gz), polices 109, images 1046.

## Pièges constatés

- Un script `planche.py` : les options `--colonnes` et `--largeur` sont lues par position ; la sortie reste correcte (1920 px) mais le script affiche « ignoré » pour chaque option.
- Le journal de capture `royal-snail-portfolio-revue1-shoot.log` se termine par « 3 pages shot » ; le dossier `404` est une sonde de page inexistante, pas une page du site.
