# QA revue 2 — parfums-d-asie-legacy

Faits seulement (build, captures, audit). Sans analyse de design. Source : `dist/parfums-d-asie/legacy/` servi sur `http://127.0.0.1:4503/parfums-d-asie/legacy/`.

## Build

- `scripts/build-site.mjs sites/parfums-d-asie-legacy` : exit 0, 2 pages générées (`/index.html`, `/404.html`), sitemap-index.xml créé. Aucune erreur.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/parfums-d-asie/legacy/` | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-legacy-revue2/home/planche.png` (14 images) |
| 404 `/__shoot-missing-page-…` | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-legacy-revue2/404/planche.png` (19 images) |

Le crawl n'a trouvé qu'une page (l'accueil) ; la page 404 provient du test de page inexistante.

## Accueil (`home/report.json`)

- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation.
- CLS : desktop 0.003, mobile 0.
- LCP : desktop 352 ms (élément `img`), mobile 1052 ms (élément `img`).
- Chargement (load) : desktop 99 ms, mobile 1262 ms (throttled). Premier écran stabilisé : desktop 2432 ms, mobile 3370 ms.
- Débordement horizontal : aucun (desktop et mobile).
- Éléments hors-écran ou cachés : `glHidden` vide ; `offenders` vide (desktop et mobile).
- Petites cibles tactiles : mobile 1 (`081 73 88 22`, 91x22) ; desktop 0.
- FPS au défilement : desktop 60 (pire trame 17 ms), mobile 61 (pire trame 17 ms).
- Mouvement réduit : `moving` false, `hiddenText` 0.
- Clavier : ordre de tabulation débute par « Aller au contenu » ; `skipLinkFirst` = false dans le rapport ; `noVisibleFocus` vide ; `invisibleFocus` vide ; `stuck` false. 12 arrêts relevés dans le rapport.
- Survol : 7 cibles testées ; 2 sans changement (`Le midi`, `Parfums d’Asie`) ; 5 avec changement de couleur seulement (`colorOnly`) ; aucune cible couverte (`covered` vide).
- Mouvement d'inactivité : non.

## 404 (`404/report.json`)

- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 1 violation sérieuse, `color-contrast`, 2 nœuds : `.kyw-footer__note` et `span`, `#6b787d` sur `#fbfaf8`, contraste 4,36:1 (seuil 4,5:1).
- CLS : 0 (desktop et mobile).
- LCP : desktop 40 ms, mobile 236 ms (élément `p`).
- Débordement horizontal : aucun. Éléments hors-écran : aucun.
- Petites cibles tactiles : « la page d'accueil » 128x20 (desktop et mobile).
- Clavier : arrêts « la page d'accueil », « Réalisé par », puis sortie du document ; `noVisibleFocus` et `invisibleFocus` vides.
- Survol : 2 cibles, aucun changement.
- Mouvement réduit : `moving` false, `hiddenText` 0.

## Audit (`audit.mjs`, 1 page crawlée)

- Résultat : **0 FAIL, 3 WARN**.
- WARN 1 : `/parfums-d-asie/legacy/` — phrase répétée 6 fois : « 11 h 30 à 14 h 30 17 h 30 à 23 h 00 ».
- WARN 2 : site — pas de `robots.txt`.
- WARN 3 : site — pas de `sitemap`.
- Poids de la page la plus lourde : ~526 Ko ; HTML 9, JS 1 (gz), CSS 4 (gz), polices 34, images 478.

## Anomalies d'outil relevées

- `scripts/planche.py` : les options `--colonnes 4 --largeur 480` ont été lues comme fichiers (« ignoré 4 », « ignoré 480 ») ; la planche a été produite avec les valeurs par défaut.
- Le serveur lancé en arrière-plan dans un appel shell s'arrête à la fin de l'appel ; il a fallu le relancer détaché (`nohup setsid`). Arrêté en fin de run.
- Première tentative de capture : `ERR_CONNECTION_REFUSED` (serveur absent). Seconde tentative (serveur relancé) : OK.
