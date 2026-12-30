# ETAT · kolanta-raw-skills · fin de phase 3 (30/12/2026)

## Fait
- DIRECTION.md : audit (observations / hypothèses), 3 directions sur objets réels, choix « L'arche d'or » (objet : arche dorée de l'enseigne, `photos/07-enseigne-ko-lanta.jpg`).
- DESIGN.md (format design.md : jetons YAML + sections) : principes, palette du lieu avec fichiers (R9), deux voix Marcellus / Jost (R8), R1 à R22 en Do's and Don'ts, 5 composants de l'objet (Arche-masque, Plaque, Pointe, Numéro gravé, Semaine d'arches) et leurs pages, table photo → emplacement (R5), « Outils raw-skills » (O6, O7, O8, O10, O12 retenus).
- PLAN-SECTIONS.md : sections par page, forme exclusive par page (scène, matrice des currys, arcade, semaine d'arches).
- Site Astro : `src/data/site.ts` (tout depuis donnees.json, fr-BE, œ, guillemets insécables), Base (og, canonical, JSON-LD, noindex, polices préchargées, contrôle R19 au build), 5 pages (accueil, carte, maison, infos, 404), composants, `global.css`.
- Carte : 56 plats, tous les prix présents (contrôle Python), matrice préparation × protéine, index collant, vedette Assortiment n° 12, menus A/B détaillés.
- Photos converties en WebP (sources) ; favicon, apple-touch-icon, og 1200×630 composées (sharp).
- Build OK (`scripts/q.sh kolanta-raw-skills-build node scripts/build-site.mjs sites/kolanta-raw-skills`), `verifier-livraison.mjs` OK (polices 36,7 Ko). Numéro en très grand : 1 fois (infos).

## Fait en phase 2
- Mouvement R10 (détail : DESIGN.md § Motion) : entrée (arche posée, liseré tracé, texte en cascade), révélation au défilement liée à l'arche (`src/scripts/mouvement.ts`, IntersectionObserver une fois), signature « Passer sous l'arche » (scale au défilement par `animation-timeline: view()` + fenêtre au pointeur), transition de page native `@view-transition` avec élément partagé `arche-tete` (550 ms, sortie avant entrée), survols à 2 propriétés et plus sur tous les liens (mesuré : 0 lien sous 2 sur les 5 pages, pied KYW exclu et intact).
- Reduced motion : pas de `html.motion`, pas de `html.io`, aucun élément à opacité 0, view-transition coupée (mesuré).
- Masque de l'arche déplacé de l'`img` vers le `picture` (la photo bouge dans sa fenêtre sans déplacer l'arche).
- Liseré `.arche__contour` : corrigé (le `max-width: 100%` global des svg le décalait à gauche) ; tracés par clip-path (pathLength + non-scaling-stroke cassent les tirets dans Chromium).
- Nav : l'onglet courant garde son filet, le survol ajoute montée + couleur (l'onglet courant ne réagissait pas).
- Mobile accueil : libellé sur plaque bordeaux (illisible sur la photo), chevauchement réduit à 3,25 rem.
- Mesures (Playwright, `/tmp/…/kolanta-rs2-mesure.mjs`, non commité) : h1 accueil 106,6 px à 1440 (R4) ; h1 des pages intérieures entre 174 et 282 px du haut (R18) ; 390×844 : accueil arche 129–494, h1 bas 562, CTA bas 673 (R17), pages intérieures : marque + bouton « Réserver » de l'en-tête collant + arche dans le premier écran ; `scrollWidth` = largeur à 390, 768, 1280 et 390 → 800 → 390 sur les 5 pages (R22) ; révélations 9/9, 7/7, 4/4, 10/10 après défilement.
- Build OK, `verifier-livraison.mjs` OK (og 1200×630, favicon, apple-touch-icon, canonical, JSON-LD, 404, polices 36,7 Ko, aucune image hors AVIF/WebP).

## Phase 3 (QA)
- Contrôle R1 à R22 dans CONTROLE.md, rapport dans RAPPORT.md ; corrections listées (grille des numéros, matrice mobile, plan, contrastes, h1 accueil, vignettes, bouton du pied).
- Build final OK.

## Reste
- R8 (réduire l'échelle typographique), R15 (adresse répétée avec le pied), R11 (carte mobile longue).
- Outils non disponibles : Refero, `@google/design.md`, web-typography, Modern Web Guidance, Emil Kowalski ; DESIGN.md non linté.

## Décisions
- Adresse : celle de donnees.json (chaussée de Dinant 717). Pas de note, d'avis, d'année ni de nombre de couverts (« à confirmer » dans les données).
- « Riz blanc servi avec tous les plats » omis (dossier.md seulement, pas donnees.json).
- Rubrique sans titre de la carte découpée en « De la mer », « Nouilles et riz », « Légumes » ; les plats hors matrice (Kapaow, aigre-douce, canard flambé, Piaw wan) regroupés sous « Bœuf, scampi et canard, autrement ».
- Photos écartées : 11 (dessert absent de la carte), 16 (image de banque probable).
- Horaires en phrase (seul le mardi diffère) + semaine d'arches ; aucun statut ouvert/fermé (R14).
- Polices : copies woff2 de Marcellus et Jost (variable) déjà présentes dans le dépôt (OFL).
