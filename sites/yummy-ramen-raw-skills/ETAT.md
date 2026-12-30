# ETAT · yummy-ramen · raw-skills · fin de phase 2 (30/12/2026)

## Fait
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels (carte imprimée 2024, cercle du logo, sets A–E), direction 2 éliminée (non singulière), choix motivé : **la carte numérotée** (`photos/10-carte-2024.jpg`).
- `DESIGN.md` : front matter design.md (lint : 0 erreur, 3 avertissements « orphaned-tokens » sans effet), export `css-vars` → `src/styles/tokens.css`. Implementation principles, palette tirée de la carte et du logo, deux voix (Yuji Syuku pinceau / Shippori Mincho), 5 composants nommés (pastille-numéro, cadre-prix, bande verticale, disque-bol, fond à vagues) avec leurs pages, table photo → emplacement (R5), R1 à R22 dans « Do's and Don'ts », « Outils raw-skills » (retenus O1, O5, O6, O7, O12 ; écartés avec raison).
- `PLAN-SECTIONS.md` : motifs par page, forme exclusive par page (scène recto de carte, planche numérotée, bol décomposé en anneau, plan stylisé de la rue), logement de R11, R13, R15, R16.
- Contenu : `src/data/site.js` lit `data/restaurants/yummy-ramen/donnees.json` (normalisation œ, apostrophes, fr-BE ; contrôle « horaires identiques » qui casse le build sinon).
- Pages statiques : accueil, `/carte/` (89 lignes, 7 familles en `<details>`, filtre végétarien / épicé en amélioration progressive, sélection illustrée, index collant), `/esprit/`, `/infos/` (téléphone en très grand, seule occurrence du site), 404 de marque.
- R19 : og 1200×630 composés (PIL) pour 4 pages, favicon.svg/.ico, apple-touch-icon, canonical, JSON-LD Restaurant, polices woff2 sous-ensemble 34 Ko préchargées, images AVIF/WebP (fallback WebP). `verifier-livraison.mjs` : **OK**.
- Build : `scripts/q.sh yummy-ramen-raw-skills-build node scripts/build-site.mjs sites/yummy-ramen-raw-skills` passe ; 89 prix sur 89 retrouvés sur la ligne de leur plat (R12).

## Fait en phase 2 (30/12/2026)
- **Mouvement (R10)** dans `src/styles/mouvement.css` (importé par `Base.astro`), courbes et durées d'Emil Kowalski (emil-design-eng, choreograph, improve-animations : `--ease-out` 0.23,1,0.32,1, appui 120 ms, scale .97) :
  - entrée de l'accueil : surtitre, « Yummy » puis « Ramen » dévoilés par clip-path (décalés .08 / .2 s), disque posé, anneau rouge qui tourne et se pose, actions puis chapeau ; lettres des bandes verticales tracées de haut en bas, délais décroissants (pas de stagger uniforme). Sautée quand on arrive par transition de page (`pagereveal` → `html.via-vt`).
  - révélation au défilement liée à l'objet (CSS `animation-timeline: view()`, sans JS) : les pastilles-numéros se tamponnent, les points de conduite se tracent, les titres de cadre se resserrent.
  - **interaction signature « entourer le numéro »** : au survol d'une ligne (accueil, carte, menus A–E) la pastille devient un numéro cerclé, comme on coche sa commande sur la carte papier ; le filtre de la carte entoure les numéros retenus, en cascade (45 ms, 8 premiers seulement).
  - transition de page : `@view-transition` + `view-transition-name: titre` sur le h1 de chaque page, groupe 550 ms ; ancien titre éteint en 200 ms avant l'arrivée du nouveau (aucune superposition, vérifié image par image à 80 / 230 / 380 / 560 ms) ; en-tête figé (`entete`).
  - survols : 2 propriétés au moins sur tous les liens (mesure Playwright : 15/15, 20/20, 14/14, 16/16, 14/14 à 1440 ; liens d'en-tête + translateY ajouté).
  - reduced-motion : `document.getAnimations()` = 0 sur l'accueil, transitions de page coupées.
- **États** : appui des boutons, filtre pressé (forme), index de la carte qui suit la lecture (`aria-current`) et ouvre la famille visée, titre de famille au survol.
- **CTA mobile** collant masqué tant qu'un bouton plein est à l'écran (un seul appel principal par écran) ; visible sans JS.
- **Corrections** : le filtre ne masquait rien (`.ligne { display: flex }` annulait `hidden`) ; héros mobile cassé (colonne implicite, disque rogné, titre sous le disque) recomposé : surtitre / titre / disque en chevauchement / CTA / chapeau ; débordements 390 (titres de famille de la carte) et 390 / 768 (anneau du disque d'esprit) supprimés.
- Mesures (script Playwright, 390 / 768 / 1280 / 1440, 5 pages) : 0 écart ; h1 ≥ 89,6 px (accueil 194 px), h1 des pages intérieures à 144–240 px du haut (R18), carte mobile 4 349 px (< 6 000), R17 tenu sur chaque page (marque, image, CTA, h1 non coupé). `verifier-livraison.mjs` : OK.

## Reste (phase 3)
- `CONTROLE.md` (R1 à R22 avec preuves) et relecture R20 sur les captures de l'agent « captures ».
- Le compteur « N lignes » d'une famille ne suit pas le filtre (reste le total) : acceptable, à décider.
- Plan stylisé d'infos : lisible à 1440 ; vérifier l'étiquette « Yummy Ramen » sur la chaussée à 390.
- Refero non téléchargé.

## Reste de la phase 1 (pour mémoire)
- **Aucune capture faite** (phase 1 sans navigateur) : vérifier en priorité la scène d'accueil (chevauchement titre / disque à 1440, R3/R4 ; ordre en grille mobile à 390 via `display: contents`, R17), la barre d'onglets collante de la carte en mobile, la position du repère « 26 » du plan, la hauteur mobile de la carte (< 6 000 px, Ramen seul ouvert).
- R10 mouvement : entrée, révélation au défilement liée aux pastilles-numéros, interaction signature (le filtre « coche » les numéros), transition de page avec `view-transition-name` sur le titre.
- Survols : tous les liens ont 2 propriétés ; à mesurer (pied KYW exclu, paquet inchangé).
- `CONTROLE.md` (R1 à R22) et relecture R20.
- Refero et Emil Kowalski non téléchargés (budget de réponses) ; web-typography appliqué de mémoire (échelle 5 niveaux, mesure 34–60 ch).

## Décisions et hypothèses
- Numérotation 1 à 26 des ramen et nouilles = ordre de `donnees.json` (coïncide avec la carte imprimée) ; menus en lettres A–E (tirées des noms) ; autres familles sans numéro (puce dorée) pour ne pas reprendre des numéros lus seulement sur l'image.
- Photo 05 (bol en pierre) écartée ; 02, 03, 04 en petits disques avec « Photo d'illustration ».
- Horaires : valeurs de `donnees.json` (12 h – 15 h 30, 18 h – 22 h 30), en phrase (six jours identiques), aucun statut ouvert / fermé.
- Commande en ligne = `reservation.url` (yummyramennamur.be) ; réservation « par téléphone » (champ `reservation.outil`).
- Rouge du logo réservé à l'anneau du disque-bol (pas un second accent).
- `verifier-livraison.mjs` supprime de `dist/` les originaux JPEG qu'Astro copie sans les référencer, puis contrôle les seules images citées : à lancer après chaque build.
- Logo réel (70 px) en en-tête à 44 px (36 px en mobile).
