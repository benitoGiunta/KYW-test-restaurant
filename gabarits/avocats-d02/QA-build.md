# QA build : gabarits/avocats-d02

## Build

- Commande : `scripts/q.sh avocats-d02-build-build node scripts/build-site.mjs gabarits/avocats-d02`
- Résultat : exit 0, 22 pages construites en 3,11 s, sitemap créé dans `gabarits/avocats-d02/dist`. Journal : `.logs/avocats-d02-build-build.log`.
- Serveur local : `serve.mjs dist --port 4502` (PID 23240, arrêté après les contrôles). Réponse HTTP 200 sur `/gabarits/avocats-d02/`.

## Captures et planches

Le script `shoot.mjs --crawl --nav` a photographié 3 types de page (dossiers `.shots-avocats-d02-build/<page>/`, chacun avec `report.json`).

| Page | Dossier captures | Planche |
|---|---|---|
| Accueil `/gabarits/avocats-d02/` | `.shots-avocats-d02-build/home/` (d-*, m-*, h-*, k-*, r-*) | `.shots-avocats-d02-build/home/planche.png` |
| Liste des matières `/gabarits/avocats-d02/matieres/` | `.shots-avocats-d02-build/gabarits-item/` | `.shots-avocats-d02-build/gabarits-item/planche.png` |
| 404 `/__shoot-missing-page-…` | `.shots-avocats-d02-build/404/` | `.shots-avocats-d02-build/404/planche.png` |

Les planches ont été générées avec `scripts/planche.py`. Les options `--colonnes 4 --largeur 480` n'ont pas été appliquées : le script les a lues comme des fichiers (« ignoré 4 », « ignoré 480 »). Chaque planche fait 1920 × 5280 px et contient 19 images.

## Chiffres par page (report.json)

### Accueil (`/gabarits/avocats-d02/`)

- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation, 0 serious. Contraste à vérifier manuellement : 23.
- CLS : desktop 0, mobile 0.
- LCP : desktop 152 ms (img), mobile 1028 ms (img, throttling 4x CPU, slow 4G).
- Chargement (load) : desktop 237 ms, mobile 2521 ms. Première image stable : desktop 2578 ms, mobile 4692 ms.
- Débordement horizontal : aucun (desktop et mobile). Éléments en débordement : 0.
- Éléments cachés : 0 texte caché en mouvement réduit. Éléments masqués par le canvas GL : 0. Cibles tactiles trop petites : 0.
- Clavier : 12 arrêts de tabulation, premier arrêt « Aller au contenu ». Focus visible manquant : 0. Focus invisible : 0. Focus bloqué : non.
- Survol : 7 cibles. 6 changent seulement la couleur (`colorOnly`). 1 ne change pas (`a "Heger Association"`).
- Mouvement réduit : pas de mouvement après chargement. FPS de défilement : desktop 60, mobile 59.

### Liste des matières (`/gabarits/avocats-d02/matieres/`)

- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation.
- CLS : desktop 0, mobile 0.
- LCP : desktop 148 ms (img), mobile 956 ms (img).
- Chargement (load) : desktop 204 ms, mobile 2405 ms. Première image stable : desktop 2512 ms, mobile 4541 ms.
- Débordement horizontal : aucun. Éléments en débordement : 0. Cibles tactiles trop petites : 0. Éléments cachés : 0.
- Clavier : 12 arrêts. Focus visible manquant : 0. Focus invisible : 0. Focus bloqué : non.
- Survol : 6 cibles. 2 changent seulement la couleur. 2 ne changent pas (`Heger Association`, `Matières`). 1 change l'opacité (`Réalisé par`).
- Mouvement réduit : pas de mouvement après chargement. FPS de défilement : desktop 60, mobile 60.

### 404 (page introuvable)

- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 1 violation serious, `color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, couleur `#6b787d` sur `#fbfaf8`, ratio 4,36:1 (seuil 4,5:1).
- CLS : 0 (desktop et mobile).
- LCP : desktop 40 ms (p), mobile 236 ms (p).
- Cibles tactiles trop petites : 1 (« la page d'accueil », 128 × 20 px, desktop et mobile).
- Clavier : 2 arrêts (« la page d'accueil », « Réalisé par »), puis sortie du document. Focus visible manquant : 0.
- Survol : 2 cibles, aucune modification.
- Débordement horizontal : aucun.

## Audit (`scripts/audit.mjs`)

- Journal : `.logs/avocats-d02-build-audit.log`.
- Pages explorées : 21. Page la plus lourde : `/gabarits/avocats-d02/` (≈ 239 KB ; HTML 6, JS 5 gz, CSS 5 gz, polices 158, images 65).
- Bilan : 0 FAIL, 33 WARN.
- WARN par type :
  - Tiret cadratin ou demi-cadratin dans le texte visible : 21 lignes WARN, 22 occurrences, sur 21 pages (accueil, matières, avocats, honoraires, contact (2 occurrences), rendez-vous, circulation, bayet, dommage-corporel, responsabilite-medicale, assurances, construction, bail-voisinage, famille, penal, entreprises, fauconval, van-helleputte, colot, pierard, mentions).
  - Phrase répétée 2 fois sur la même page : 7 lignes WARN sur 6 pages (circulation, responsabilite-medicale, bail-voisinage ×2, penal, entreprises, pierard).
  - Titre de 85 caractères (plus de 70) : `matieres/entreprises/`.
  - Meta description trop courte (48 et 49 caractères) : `avocats/colot/`, `avocats/pierard/`.
  - Site : pas de `robots.txt`, pas de `sitemap` détecté par l'audit.
- FAIL : aucun.

Décompte : 21 + 7 + 1 + 2 + 2 = 33 WARN, conforme au bilan.

## Limites

- Le crawl de capture a retenu 3 types de page sur les 21 explorées par l'audit. Les autres pages (honoraires, contact, rendez-vous, mentions, fiches avocats, etc.) n'ont pas de capture ni de rapport dans `.shots-avocats-d02-build/`.
- Les FPS de bureau viennent d'un GPU logiciel en mode headless : seuls les chiffres mobiles sont à retenir.
