# ETAT — pizzeria-de-boninne · portfolio · construction phases 1 à 3 faites (30/11/2026)

## Fait
- Gabarit **guinguette** copié (sans node_modules, dist, revues) et adapté ; DESIGN.md avec matrice de choix.
- `src/data/site.ts` (nom, baseline, adresse, tél., horaires, histoire, valeurs, photos, tirages, objets, avis d'exemple) et `src/data/carte.json` (86 plats réels, script depuis donnees.json).
- 7 pages : accueil, carte, la maison (`/histoire/`), terrasse, à emporter, réserver, 404. Footer KYW, noindex, mention maquette présents sur chaque page (contrôlés par grep sur dist).
- Palette noir et or du logo, objets pizza et tomate redessinés, favicon, OG.
- `scripts/q.sh build node scripts/build-site.mjs sites/pizzeria-de-boninne-portfolio` : OK, 7 pages, dist 960 Ko.

## Reste (phases 2 et 3)
- QA navigateur : hero (titre « La Dolce Vita, » + « à Boninne » en Zodiak mega : vérifier débordement à 320 à 1440), objets saisissables, 6 tirages sur la scène et le rail mobile, header cliquable (mini-script Playwright de la leçon), bas de page avec footer KYW.
- Mesure `scrollWidth` à 320/360/390, contrastes axe, `loading` et `srcset` des tirages.
- Photos : une seule source (histoire.jpg 800x534, probablement du stock) ; tirer des photos libres (`photos.mjs`) si la phase 2 le décide.
- Animations avancées (non touchées : moteur et motion du gabarit inchangés).
- `pnpm index` puis publication par la session de correction.

## Décisions et hypothèses
- forno écarté : déjà attribué à dolce-vita-wepion (même enseigne). `gabarits/UTILISATION.md` NON mis à jour (gabarits/ protégé) : ajouter « guinguette | pizzeria-de-boninne ».
- Pas de tirage libre en phase 1 (picsum générique, peu de sens pour de la nourriture) : 5 recadrages de la photo du four + logo sur fond noir, tous marqués « illustratif » sauf le logo.
- « Depuis 12 ans » : constante `anciennete` (site actuel, à confirmer).
- Réservation : pas d'outil ; boutons vers le formulaire du site actuel (`#contact`) et téléphone.
- Avis : aucun réel affiché (null) ; 4 cartes « Exemple d'avis » paraphrasant la tonalité du dossier.
- Terrasse : mention tierce (Wanderlog), page entière marquée illustrative.

## Placeholders
photo du four et ses 5 recadrages (illustratif), 4 avis d'exemple, page terrasse (points avec *), e-mail (non affiché), GPS (aucun lien carte précis : recherche OSM par adresse), livraison (zone et frais non précisés).

## Pièges
- Tirages déjà en `/photos/s/` : `petite()` des pages normalise le chemin (pas de `/s/s/`).
- Gabarit protégé : aucune correction reportée dedans ; `geo` rendu optionnel côté site seulement.

## Phase 2 (30/11/2026) : fait
- Mesuré en navigateur (Playwright, serveur 4417, tué) : 7 pages x 320/390/1440 sans débordement horizontal, sans erreur JS, footer KYW + noindex + mention maquette présents partout (0 problème sur 21 pages) ; h1 du hero tient de 320 à 1440 (scrollWidth = clientWidth) ; clics réels sur les 5 liens de l'en-tête OK à 1440 (elementFromPoint = lien, URL change) ; bas de page 1440 : footer KYW visible dans la fenêtre.
- Interactions : objets du hero et tirages de la table saisissables à la souris (drag mesuré) et aux flèches ; reduced-motion : 0 animation en cours, rien de masqué, objets toujours saisissables, table en grille.
- Correctifs : (1) hero, les blocs `.hero__inner > *` couvraient parasol et pizza : `width: fit-content` (6 objets sur 6 au premier plan) ; (2) table : tirages de la 2e rangée déplacés sur les côtés (x 2 et 80, y 50-52), `h2` limité à 12ch, lede à 36rem : aucun tirage sur le texte ni hors scène à 1024/1280/1440 ; objets verre, tomate, fourchette repositionnés ; (3) mobile : marge basse du hero augmentée, objets à 40-53 px sous le dernier bouton (la bouteille touchait « Voir la carte ») ; (4) formulaire : état `:user-invalid`, état désactivé, message `role="status"` après validation (« Rien n'a été envoyé depuis cette maquette »), `select` focus visible ; (5) `.btn:active`, cibles 44 px sous `pointer: coarse` (liens, nav, pied).
- Motion/signature du gabarit conservés tels quels (loader nappe, rideau corail, chute + bounce.out, table de tirages, avis flou vers net, idle flottant, marquee d'état) : vérifiés actifs, non modifiés.
- Build : `scripts/q.sh build node scripts/build-site.mjs sites/pizzeria-de-boninne-portfolio` OK, 7 pages.

## Reste (phase 3)
- Captures complètes par l'agent « captures » (desktop, mobile, reduced motion, clavier) puis revue ; axe/contrastes non relancés (palette inchangée).
- Photos : toujours une seule source recadrée ; `photos.mjs` non utilisé.
- `gabarits/UTILISATION.md` à mettre à jour par la session mère : « guinguette | pizzeria-de-boninne ».
- Vérifier visuellement la table à 1280x720 (géométrie mesurée OK, pas de capture de la scène complète : le défilement Lenis a donné des captures décalées).

## Pièges (phase 2)
- Le formulaire de `/reservation/` est en `data-reveal` : invisible tant qu'il n'est pas défilé (molette, pas `scrollTo`) ; un `fill` Playwright échoue avant.
- Mesurer la géométrie de la table seulement une fois la section en haut de fenêtre (sinon les tirages sont encore décalés par l'entrée).
- Un objet relâché sur la zone texte du hero revient à sa place : voulu, pas un bug.

## Phase 3 (30/11/2026) : QA faite
- Planche accueil et QA-build lues ; seul défaut réel : dock mobile coupé, corrigé (voir RAPPORT.md), vérifié par mesure 320/360/390 et capture 390.
- 404 axe et cibles : faux positifs serve.mjs. Build final OK (7 pages).
- Reste : `pnpm index`, publication (session de correction), UTILISATION.md (session mère).

## Relecture passe 1 (relecteur-site, 30/11/2026) : faite
- `REVUE-1.md` écrit : verdict A_CORRIGER, 0 F0, 1 F1, 4 F2, 3 F3 (T-faux-1 : bandeau « Service du soir » à corriger en midi et soir, `Marquee.astro:5`).
- Reste pour la correction : F1 + F2 (réservation en ligne, eyebrows/italiques, trois promesses, photo unique, horaires répétés), F3 (espaces insécables, filigrane Avis aria-hidden).
- Pièges : la « 404 » du QA est la réponse brute de serve.mjs (faux positifs axe et cible tactile) ; le robots.txt et le sitemap existent.
