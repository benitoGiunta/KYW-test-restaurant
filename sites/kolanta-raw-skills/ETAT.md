# ETAT · kolanta-raw-skills · fin de phase 1 (30/12/2026)

## Fait
- DIRECTION.md : audit (observations / hypothèses), 3 directions sur objets réels, choix « L'arche d'or » (objet : arche dorée de l'enseigne, `photos/07-enseigne-ko-lanta.jpg`).
- DESIGN.md (format design.md : jetons YAML + sections) : principes, palette du lieu avec fichiers (R9), deux voix Marcellus / Jost (R8), R1 à R22 en Do's and Don'ts, 5 composants de l'objet (Arche-masque, Plaque, Pointe, Numéro gravé, Semaine d'arches) et leurs pages, table photo → emplacement (R5), « Outils raw-skills » (O6, O7, O8, O10, O12 retenus).
- PLAN-SECTIONS.md : sections par page, forme exclusive par page (scène, matrice des currys, arcade, semaine d'arches).
- Site Astro : `src/data/site.ts` (tout depuis donnees.json, fr-BE, œ, guillemets insécables), Base (og, canonical, JSON-LD, noindex, polices préchargées, contrôle R19 au build), 5 pages (accueil, carte, maison, infos, 404), composants, `global.css`.
- Carte : 56 plats, tous les prix présents (contrôle Python), matrice préparation × protéine, index collant, vedette Assortiment n° 12, menus A/B détaillés.
- Photos converties en WebP (sources) ; favicon, apple-touch-icon, og 1200×630 composées (sharp).
- Build OK (`scripts/q.sh kolanta-raw-skills-build node scripts/build-site.mjs sites/kolanta-raw-skills`), `verifier-livraison.mjs` OK (polices 36,7 Ko). Numéro en très grand : 1 fois (infos).

## Reste (phases 2 et 3)
- Aucune capture faite (hors phase 1) : vérifier R3 (premier écran 1440×900, chevauchement h1 / arche de la scène, `margin-right: -22%` du h1), R4 (h1 accueil ≥ 88 px : clamp jusqu'à 120 px), R17 (héros mobile, `margin-top: -4.5rem` du texte sur l'arche), R18, R22 (débordements 390/768/1280, matrice et index en mobile).
- R10 mouvement : entrée, révélation liée à l'arche (tracé du contour `.arche__contour`), interaction signature (semaine d'arches ou matrice), view-transition sur `.arche` de tête ; tout coupé en reduced motion.
- Contrastes à mesurer : `.piment` (crème sur bordeaux), texte gris `#6B5A5C` sur crème, libellés des jours fermés.
- Pied : lettres des jours (0,75 rem, aria-hidden) à agrandir ou retirer si la revue le demande.
- CONTROLE.md (tableau R1–R22) et relecture R20.
- Outils non disponibles dans cette session : Refero, `@google/design.md lint/export`, web-typography, Modern Web Guidance, Emil Kowalski (installation et téléchargements refusés par le mode auto) ; DESIGN.md non linté.

## Décisions
- Adresse : celle de donnees.json (chaussée de Dinant 717). Pas de note, d'avis, d'année ni de nombre de couverts (« à confirmer » dans les données).
- « Riz blanc servi avec tous les plats » omis (dossier.md seulement, pas donnees.json).
- Rubrique sans titre de la carte découpée en « De la mer », « Nouilles et riz », « Légumes » ; les plats hors matrice (Kapaow, aigre-douce, canard flambé, Piaw wan) regroupés sous « Bœuf, scampi et canard, autrement ».
- Photos écartées : 11 (dessert absent de la carte), 16 (image de banque probable).
- Horaires en phrase (seul le mardi diffère) + semaine d'arches ; aucun statut ouvert/fermé (R14).
- Polices : copies woff2 de Marcellus et Jost (variable) déjà présentes dans le dépôt (OFL).
