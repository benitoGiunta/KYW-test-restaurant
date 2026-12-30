# ETAT · yummy-ramen · raw-skills · fin de phase 1 (30/12/2026)

## Fait
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels (carte imprimée 2024, cercle du logo, sets A–E), direction 2 éliminée (non singulière), choix motivé : **la carte numérotée** (`photos/10-carte-2024.jpg`).
- `DESIGN.md` : front matter design.md (lint : 0 erreur, 3 avertissements « orphaned-tokens » sans effet), export `css-vars` → `src/styles/tokens.css`. Implementation principles, palette tirée de la carte et du logo, deux voix (Yuji Syuku pinceau / Shippori Mincho), 5 composants nommés (pastille-numéro, cadre-prix, bande verticale, disque-bol, fond à vagues) avec leurs pages, table photo → emplacement (R5), R1 à R22 dans « Do's and Don'ts », « Outils raw-skills » (retenus O1, O5, O6, O7, O12 ; écartés avec raison).
- `PLAN-SECTIONS.md` : motifs par page, forme exclusive par page (scène recto de carte, planche numérotée, bol décomposé en anneau, plan stylisé de la rue), logement de R11, R13, R15, R16.
- Contenu : `src/data/site.js` lit `data/restaurants/yummy-ramen/donnees.json` (normalisation œ, apostrophes, fr-BE ; contrôle « horaires identiques » qui casse le build sinon).
- Pages statiques : accueil, `/carte/` (89 lignes, 7 familles en `<details>`, filtre végétarien / épicé en amélioration progressive, sélection illustrée, index collant), `/esprit/`, `/infos/` (téléphone en très grand, seule occurrence du site), 404 de marque.
- R19 : og 1200×630 composés (PIL) pour 4 pages, favicon.svg/.ico, apple-touch-icon, canonical, JSON-LD Restaurant, polices woff2 sous-ensemble 34 Ko préchargées, images AVIF/WebP (fallback WebP). `verifier-livraison.mjs` : **OK**.
- Build : `scripts/q.sh yummy-ramen-raw-skills-build node scripts/build-site.mjs sites/yummy-ramen-raw-skills` passe ; 89 prix sur 89 retrouvés sur la ligne de leur plat (R12).

## Reste (phases 2 et 3)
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
