# QA revue 1 : lunch-garden / raw-skills

Faits extraits des captures et des `report.json`, sans analyse de design.
Serveur local : `dist/` servi sur `http://127.0.0.1:4504/lunch-garden/raw-skills/` (arrêté après les captures).
Build : exit 0, 5 pages construites (journal : `/home/user/KYW-test-restaurant/.logs/lunch-garden-raw-skills-revue1-build.log`).

## Captures et planches

Dossier racine : `/home/user/KYW-test-restaurant/.shots-lunch-garden-raw-skills-revue1/`

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/lunch-garden/raw-skills/` | `.shots-lunch-garden-raw-skills-revue1/home/` | `.shots-lunch-garden-raw-skills-revue1/home/planche.png` |
| Carte `/lunch-garden/raw-skills/carte/` | `.shots-lunch-garden-raw-skills-revue1/lunch-garden-item/` | `.shots-lunch-garden-raw-skills-revue1/lunch-garden-item/planche.png` |
| Page 404 (URL inexistante) | `.shots-lunch-garden-raw-skills-revue1/404/` | `.shots-lunch-garden-raw-skills-revue1/404/planche.png` |

Remarques sur la couverture :
- L'audit a crawlé 4 pages (accueil, carte, maison, infos). La capture n'a produit des dossiers que pour 3 pages : accueil, carte et 404. Les pages `maison` et `infos` n'ont pas de dossier de captures ni de planche.
- Le dossier `lunch-garden-item` correspond à la page carte (nom de gabarit), pas à un item.
- Chaque dossier contient `report.json`, `summary.json` est au niveau racine. Les planches ont été faites avec `d-*.png` et `m-*.png` (19 images chacune, 1920 px de large). Les captures `h-*` (survol) et `k-*` (focus clavier) n'entrent pas dans les planches.
- Note sur `scripts/planche.py` : l'analyse des options est décalée (`--largeur 480` est compté comme une image, « ignoré 480 » dans la sortie). Le résultat a été produit malgré tout, en 4 colonnes de 480 px.

## Chiffres par page

### Accueil (`home/report.json`)

- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation, 0 serious, 2 `contrastNeedsReview`.
- Bureau : LCP 88 ms (`img.marli__img`), CLS 0, débordement horizontal false, 0 élément hors écran, 0 cible tactile trop petite.
- Mobile : LCP 1064 ms (`img.marli__img`), CLS 0, débordement false, 0 élément hors écran, 0 cible trop petite.
- Clavier : 12 arrêts de tabulation, `noVisibleFocus` vide, `invisibleFocus` vide, `stuck` false, `skipLinkFirst` = false (le premier arrêt est pourtant « Aller au contenu »).
- Mouvement réduit : `moving` false, `hiddenText` 0.

### Carte (`lunch-garden-item/report.json`)

- Erreurs console : 1. Texte : `[desktop] pageerror: Transition was aborted because of invalid state. ViewTransition opt-in disabled`.
- Requêtes en échec : 0.
- Axe : 0 violation, 0 serious, 0 `contrastNeedsReview`.
- Bureau : LCP 56 ms (`h1#titre`), CLS 0, débordement false, 0 élément hors écran, 0 cible trop petite.
- Mobile : LCP 852 ms (`h1#titre`), CLS 0, débordement false, 0 élément hors écran, 0 cible trop petite.
- Clavier : `noVisibleFocus` vide, `invisibleFocus` vide, `stuck` false, `skipLinkFirst` = false.
- Mouvement réduit : `moving` false, `hiddenText` 0.

### 404 (`404/report.json`)

- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 1 violation `color-contrast` (serious), 2 nœuds : `.kyw-footer__note` et un `span`, tous deux `#6b787d` sur `#fbfaf8`, ratio 4,36:1, seuil 4,5:1.
- Bureau : LCP 28 ms (`p`), CLS 0, débordement false, 0 élément hors écran. 1 cible trop petite : « la page d'accueil » 128x20.
- Mobile : LCP 216 ms (`p`), CLS 0, débordement false. 1 cible trop petite : « la page d'accueil » 128x20.
- Clavier : 3 arrêts (« la page d'accueil », « Réalisé par », puis sortie du focus du body). `noVisibleFocus` vide, `invisibleFocus` vide, `stuck` false, `skipLinkFirst` = false.
- Mouvement réduit : `moving` false, `hiddenText` 0.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 6 WARN**, 4 pages crawlées, page la plus lourde `/lunch-garden/raw-skills/` (~646 KB : HTML 15, JS 1 gz, CSS 6 gz, polices 38, images 587).

Lignes FAIL : aucune.

Lignes WARN (6) :
1. `/lunch-garden/raw-skills/` : 1 tiret em/en dans le texte visible.
2. `/lunch-garden/raw-skills/carte/` : 3 tirets em/en dans le texte visible.
3. `/lunch-garden/raw-skills/maison/` : 1 tiret em/en dans le texte visible.
4. `/lunch-garden/raw-skills/infos/` : 4 tirets em/en dans le texte visible.
5. `site` : pas de `robots.txt`.
6. `site` : pas de `sitemap`.

Le `sitemap-index.xml` est bien créé dans `dist/` par le build (journal du build). L'audit ne le voit pas comme sitemap : à vérifier.

## Récapitulatif des faits notables

- Erreur console unique : page carte, desktop, `ViewTransition` (« Transition was aborted because of invalid state »).
- Contraste sous le seuil : page 404, footer `#6b787d` sur `#fbfaf8` (4,36:1).
- Cible tactile sous 24 px : page 404, lien « la page d'accueil » 128x20 (bureau et mobile).
- CLS = 0 sur les trois pages, bureau et mobile.
- Aucun débordement horizontal, aucun élément caché, aucun focus invisible.
- Fichiers non modifiés. Aucun commit.
