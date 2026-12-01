# QA build : toque-chez-vous, variante legacy

Faits seulement (passe build, phase test, rôle captures). Source : `dist/toque-chez-vous/legacy/`, servi en local sur `http://127.0.0.1:4503/toque-chez-vous/legacy/`.

## Build

- `node scripts/build-site.mjs sites/toque-chez-vous-legacy` : exit 0, sortie dans `dist/toque-chez-vous/legacy/`.
- Journal : `.logs/toque-chez-vous-legacy-build-build.log`.

## Captures et planches

Pages capturées (shoot.mjs, `--crawl --nav`) : 3.

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/toque-chez-vous/legacy/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-legacy-build/home/planche.png` |
| Lien issu de l'accueil (URL avec virgules, réponse 404) | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-legacy-build/toque-chez-vous-item/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-legacy-build/toque-chez-vous-item/planche.png` |
| Page 404 (`/__shoot-missing-page-*`) | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-legacy-build/404/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-legacy-build/404/planche.png` |

- Les planches font 1920 x 5280 px, 19 images chacune ; le dossier `home/` contient 14 captures `d-*` et aucune `m-*` (pas de capture mobile écrite dans ce dossier).
- Le dossier `toque-chez-vous-item/` ne contient pas d'image : la page servie est la 404 (cf. ci-dessous).
- Incident : un premier lancement de shoot.mjs a échoué (`ERR_CONNECTION_REFUSED`) parce que le serveur local s'était arrêté ; relancé après redémarrage du serveur, avec succès. Les captures citées ici sont celles de ce second run.

## Accueil (`home/report.json`)

- Console : 1 erreur, `404 Not Found` sur `…/legacy/Capacité,Jusqu’à 40 personnes,Équipement,Écran,…,Spontin` (même URL dans `failed`, 1 requête en échec).
- Axe : 0 violation, 0 serious, 41 `contrastNeedsReview` (à vérifier, non comptées comme violations).
- Desktop : LCP 468 ms (élément `img.hero-img`), CLS 0,057, chargement 823 ms, `overflowX` false, 8 cibles tactiles petites (`smallTargets`), H1 « Une expérience que l’on partage. ».
- Mobile : LCP 800 ms (élément `h1#h1`), CLS 0,001, `overflowX` false, 0 cible petite, WebGL non chargé (`glOn` false).
- Clavier : 12 arrêts de tabulation, `invisibleFocus` vide, `noVisibleFocus` vide, `skipLinkFirst` false, alors que le premier arrêt est le lien « Aller au contenu » (valeur brute du rapport, à interpréter), `stuck` false.
- Éléments cachés (`reduced`) : `hiddenText` 0, `moving` false.

## Page 404 (`404/report.json`)

- Console : 0 erreur, 0 requête en échec.
- Axe : 1 violation, `color-contrast`, impact serious, 2 nœuds.
- Desktop : LCP 48 ms (élément `p`), CLS 0, `overflowX` false, 1 cible petite (« la page d'accueil » 128 x 20 px).
- Mobile : LCP 216 ms, CLS 0, `overflowX` false, 1 cible petite.
- Clavier : 3 arrêts, aucun focus invisible, `stuck` false ; le dernier arrêt sort de la page.
- `reduced` : `hiddenText` 0, `moving` false.

## Page « item » (lien 404, `toque-chez-vous-item/report.json`)

- La page servie est la 404 (titre « Page introuvable · KYW »).
- Console : 6 erreurs, toutes `404 Not Found` (desktop x2, keyboard, hover, mobile, reduced).
- Axe : 1 violation, `color-contrast`, impact serious, 2 nœuds (identique à la 404).
- Desktop : LCP 44 ms, CLS 0, `overflowX` false, 1 cible petite. Mobile : LCP 220 ms, CLS 0, `overflowX` false.
- Clavier : 3 arrêts, `stuck` false.

## Audit (audit.mjs, URL de l'accueil, crawl d'1 page)

- Résultat : **1 FAIL**, **13 WARN**.
- FAIL : `/toque-chez-vous/legacy/Capacité,Jusqu’à 40 personnes,…,Spontin` : HTTP 404 pour un lien interne.
- WARN (13) :
  - titre de 75 caractères (limite 70) sur `/toque-chez-vous/legacy/` ;
  - pas de canonical ;
  - og:title, og:description, og:image et twitter:card absents ;
  - phrase répétée 2 fois : « 13, Chaussée de Dinant 5530 Spontin » ;
  - pas de robots.txt ; pas de sitemap (audit) ;
  - 4 polices `.ttf` livrées (format woff2 attendu).
- Poids de la page la plus lourde : ~799 Ko (HTML 5, JS 1 gz, CSS 5 gz, polices 244, images 545).

## Fichiers de référence

- Journaux : `.logs/toque-chez-vous-legacy-build-*.log`
- Serveur arrêté après les captures (PID 15123 terminé).
- Aucun fichier source modifié, aucun commit.
