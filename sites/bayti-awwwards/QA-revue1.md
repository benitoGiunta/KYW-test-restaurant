# QA revue 1 — bayti / awwwards (captures et audit, faits)

Build : `scripts/build-site.mjs sites/bayti-awwwards` OK (5 pages, dist/bayti/awwwards/).
Serveur local : port 4502 (arrêté après contrôle). Captures : `shoot.mjs --crawl --nav`. Audit : `audit.mjs`.

## Pages et captures

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (/bayti/awwwards/) | /home/user/KYW-test-restaurant/.shots-bayti-awwwards-revue1/home/ | /home/user/KYW-test-restaurant/.shots-bayti-awwwards-revue1/home/planche.png |
| Carte (/bayti/awwwards/carte/) | /home/user/KYW-test-restaurant/.shots-bayti-awwwards-revue1/bayti-item/ | /home/user/KYW-test-restaurant/.shots-bayti-awwwards-revue1/bayti-item/planche.png |
| 404 (page inexistante) | /home/user/KYW-test-restaurant/.shots-bayti-awwwards-revue1/404/ | /home/user/KYW-test-restaurant/.shots-bayti-awwwards-revue1/404/planche.png |

Note : le crawl de l'audit trouve 4 pages ; la capture ne couvre que les 3 ci-dessus (le rapport `summary.json` du dossier liste les pages captées).
Note : `planche.py` ignore `--colonnes` et `--largeur` (lecture des options cassée : `4` et `480` sont traités comme des images). Les planches ont été produites en 1920 px de large avec 19 images chacune.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe needs review (contraste) | 13 | 5 | 0 |
| LCP desktop | 132 ms | 136 ms | 36 ms |
| CLS desktop | 0,019 | 0,005 | 0 |
| LCP mobile (throttled) | 2036 ms | 1760 ms | 216 ms |
| CLS mobile | 0,02 | 0,005 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Éléments cachés WebGL (glHidden) | aucun | aucun | — |
| Cibles tactiles < 24 px (desktop / mobile) | 8 / 8 | 8 / 8 | — |
| FPS défilement desktop / mobile | 60 / 60 | 60 / 60 | — |
| Stabilisation écran desktop / mobile (settledMs) | 2687 / 5098 ms | 2420 / 4226 ms | — |
| Mouvement en mouvement réduit | non | non | — |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège de focus | non | non | non |
| Lien d'évitement en premier | non | non | non |

Cibles tactiles < 24 px (accueil) : « Voir sur le plan », « Réserver en ligne », téléphone, e-mail, Instagram, Facebook, « Carte » (35×18).

## Audit (audit.mjs)

- Résultat : **0 FAIL, 3 WARN**.
- WARN /bayti/awwwards/reservation/ : phrase répétée 2 fois « Comptoir 11 h à 19 h Restaurant 18 h à 21 h ».
- WARN site : pas de robots.txt.
- WARN site : pas de sitemap. (Le build a pourtant créé `sitemap-index.xml` dans dist/.)
