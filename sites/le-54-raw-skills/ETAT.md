# ETAT · le-54 · raw-skills · fin de phase 1 (2027-01-01)

## Fait
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels (logo, bols bleus, numéro 54), choix motivé : **le losange doré et la touche bleue du logo** (`photos/16-logo.png`).
- `DESIGN.md` : front matter tokens, lint `npx @google/design.md lint` = 0 erreur (1 avertissement : pas de couleur « primary »), export `css-vars` → `src/styles/tokens.css`. Palette mesurée sur le logo, 2 voix (Jost / Newsreader, 45 Ko woff2 auto-hébergés), 5 composants de l'objet (losange-photo, touche, filet losange, bord en pointe, repère), table photo → emplacement (3 écartées), R1–R22 en Do's/Don'ts, « Outils raw-skills » (O2, O3, O5, O6, O8, O10 retenus).
- `PLAN-SECTIONS.md` : motifs par page, forme exclusive par page.
- Code : `src/data.ts` (faits de donnees.json seulement), `Base.astro` (og, canonical, JSON-LD Restaurant sans horaires, noindex, préchargement polices, contrôle R19 bloquant), composants `Entete`, `Pied`, `Losange`, `Touche`, `Fleche` (seule icône SVG), `Lien` (externe signalé) ; pages accueil, carte, maison, infos, 404 ; `global.css` statique (aucune animation).
- Assets : og 1200×630 composées (PIL, losange + photo), favicon.svg/.ico, apple-touch-icon.
- Build OK : `scripts/q.sh le-54-raw-skills-build node scripts/build-site.mjs sites/le-54-raw-skills` → `dist/le-54/raw-skills/` (5 pages, 5 Mo).
- `node sites/le-54-raw-skills/verifier-livraison.mjs dist/le-54/raw-skills` : OK R19 (il **supprime** aussi les originaux JPEG/PNG copiés par Astro et cités par aucune page : le relancer après chaque build).

## Reste (phases 2 et 3)
- R10 : séquence d'entrée, révélation du losange au défilement, interaction signature (ex. le cadre doré qui se recale sur la photo au survol/focus), view-transition sur le losange de tête, tout sous `.motion` + reduced-motion.
- Aucune capture ni mesure navigateur faite (hors périmètre phase 1) : vérifier R3 (vide du premier écran, h1 de l'accueil sur le losange), R4 (h1 accueil ≥ 88 px : clamp 3,4rem / 8,4vw → ~121 px à 1440), R17 (héros mobile 390×844 : losange 78 % + h1 + CTA, à mesurer), R18, R22 (rail de la carte en mobile, touche en `width:118%` dans un conteneur `overflow:hidden`), contraste du texte sur la touche ardoise.
- `CONTROLE.md` (tableau R1–R22 avec preuves) et relecture R20 : à faire.
- Pied : `.pied` remonte de `--pointe` sous la section précédente (pointe-haut) : vérifier qu'il ne masque pas le bouton de l'appel.
- `pnpm index` + commit : non faits dans cette phase (dossier non versionné dans cet environnement de test).

## Décisions et hypothèses
- Lundi contradictoire → « Appelez-nous » ; heures de fin (12-14 / 18 h 30-21) non affichées, seules les dernières commandes (13 h, 20 h) du site ; aucun statut ouvert/fermé ; pas d'horaires dans le JSON-LD.
- Menu 4 services affiché à **65 €** (site du restaurant) ; 62 € (Gault&Millau) ignoré ; menu 2 services (Gault&Millau seul) omis.
- Gault&Millau cité sans note (13 ou 13,5) ; pastille 17 écartée. Note affichée : resto.be 9,2/10, 251 avis.
- Plats « remarqués par Gault&Millau » sur la page maison (liste typographique), sans affirmer qu'ils sont à la carte actuelle.
- Photos jamais nommées comme des plats ; alts tirés du champ `sujet` sans « à confirmer ».
- Numéro en très grand une seule fois (page infos, `.numero`).
- Socle D : seul `@google/design.md` (lint + export) a été lancé ; Refero, web-typography, Modern Web Guidance et Emil Kowalski non téléchargés (budget de 40 réponses) ; web-typography appliqué de mémoire (échelle 5 niveaux, corps 18 px, interligne 1,6). À compléter en phase 2 si le budget le permet (Emil Kowalski pour R10).
