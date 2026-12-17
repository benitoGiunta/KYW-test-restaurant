# QA revue 2 : zorba-jambes-awwwards (captures, planches, audit)

Build : `dist/zorba-jambes/awwwards/` (exit 0, 5 pages construites).
Serveur de test : `http://127.0.0.1:4502/zorba-jambes/awwwards/` (arrêté après les captures).
Pages capturées : 3 dossiers (accueil, carte, 404 sondée par `--nav`). L'audit annonce 4 pages crawlées ; la 4e n'a pas de dossier de captures.

Dossiers de captures et planches (chemins absolus) :

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/zorba-jambes/awwwards/` | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-awwwards-revue2/home/planche.png` |
| Carte | `/zorba-jambes/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-awwwards-revue2/zorba-jambes-item/` | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-awwwards-revue2/zorba-jambes-item/planche.png` |
| 404 | `/__shoot-missing-page-*` | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-awwwards-revue2/404/planche.png` |

Chaque dossier contient `report.json` (chemin du rapport : même dossier). Les planches font 1920 px de large, 4 colonnes de 480 px.
Note : `planche.py` lit `--colonnes 4 --largeur 480` correctement, mais signale « ignoré 4 » et « ignoré 480 » (ces valeurs sont aussi prises pour des fichiers). Sans effet sur le résultat.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total / serious) | 0 / 0 | 0 / 0 | 1 / 1 (`color-contrast`) |
| Contraste à vérifier (axe, needs review) | 26 | 245 | 0 |
| LCP bureau (ms) | 64 | 52 | 36 |
| LCP mobile, throttled (ms) | 1476 | 920 | 208 |
| CLS bureau | 0 | 0 | 0 |
| CLS mobile | 0.014 | 0 | 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (glHidden) bureau | 0 | 0 | 0 |
| Petites cibles bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Chargement bureau / settled (ms) | 85 / 6503 | 78 / 2240 | 29 / 2126 |
| Chargement mobile / settled (ms) | 2212 / 10203 | 1927 / 4131 | 395 / 2318 |
| FPS scroll bureau (headless) | 60 | 60 | 60 |
| FPS scroll mobile / pire frame (ms) | 59 / 67 | 59 / 67 | 60 / 17 |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Lien d'évitement en premier (skipLinkFirst) | false | false | false |
| Hover : cibles / sans changement / couleur seule / recouvertes | 7 / 0 / 1 / 0 | 7 / 0 / 1 / 0 | 2 / 2 / 0 / 0 |
| Mouvement réduit (moving) | false | false | false |

Remarques sur les chiffres (fournies par les rapports, non interprétées) :
- Accueil : premier arrêt clavier « Aller au contenu », puis « Le Zorba », etc. ; `settledMs` 6503 bureau et 10203 mobile.
- Carte : premier arrêt clavier « Aller au contenu ».
- 404 : arrêts clavier « la page d'accueil », « Réalisé par », puis « (body: focus left the page) ».
- Accueil : `hover.colorOnly` = 1 ; carte : 1 ; 404 : 0.
- 404 : violation `color-contrast` avec 2 nœuds (report.json, `a11y.violations[0].nodes`).

## Audit (`audit.mjs`, base `http://127.0.0.1:4502/zorba-jambes/awwwards/`)

- Journal : `/home/user/KYW-test-restaurant/.logs/zorba-jambes-awwwards-revue2-audit.log`
- Résultat : **0 FAIL, 2 WARN**
  - WARN site : « no robots.txt »
  - WARN site : « no sitemap »
- Poids de la page la plus lourde (`/zorba-jambes/awwwards/`) : ~1402 Ko ; HTML 5 ; JS 61 (gz) ; CSS 6 (gz) ; polices 54 ; images 1275.
- Fait observé : `dist/zorba-jambes/awwwards/robots.txt` et `sitemap-index.xml` existent dans le build. L'audit ne les trouve pas à la racine de l'origine testée (`/robots.txt`, `/sitemap.xml`) : les deux WARN portent sur ce chemin.

## Captures : fait

- Accueil : 19 images (desktop, mobile, hover, focus, transition, réduit).
- Carte : 19 images.
- 404 : 19 images.
- Les `d-90-transition-*` sont présentes sur l'accueil et la 404 (dossiers `home/`, `404/`).

Aucun fichier source modifié. Aucun commit.
