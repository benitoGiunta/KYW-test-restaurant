# Novobel · raw-skills · ETAT (fin de phase 2 sur 3, 30/12/2026)

## Fait (phase 1, rappel)
- `DIRECTION.md` (« Le profil », symbole du logo `photos/02-site.png`), `DESIGN.md` (lint sans erreur, tokens exportés), `PLAN-SECTIONS.md`, 5 pages + 404 de marque, `verifier-livraison.mjs`. Novobel = entreprise de rénovation : carte → métier, histoire → maison, infos → contact, JSON-LD `GeneralContractor`.

## Fait (phase 2)
- Skills Emil Kowalski @ 3ee2f06 copiées dans `~/.claude/skills/` (emil-design-eng, improve-animations, choreograph, fix-layout-shift) ; courbes et durées reprises de emil-design-eng, chronologie d'entrée au format choreograph dans `DESIGN.md` (« Mouvement »).
- `src/styles/mouvement.css` (nouveau, importé par `Base.astro`) + 2 scripts inline dans `Base.astro` (head : classe `html.motion` hors reduced motion, `html.vt` via `pagereveal` ; fin de body : IntersectionObserver, signature, état de l'en-tête).
  - **Entrée** : la Plaque se construit de gauche à droite (clip 28 % → 100 %), étiquette/h1/Marche tracée/chapeau/actions en décalages décroissants (~1,2 s), photo de tête `scale` 1,06 → 1. Ne rejoue pas après une transition de page.
  - **Révélation au défilement** : Équerre (la `picture` grandit depuis l'arête haute, fond béton dessous), Marche tracée, lignes des listes qui avancent d'une marche, escalier du métier qui se construit, faces du cube (maison) qui s'assemblent. Mesuré : toutes les cibles reçoivent `.vu` sur les 6 pages.
  - **Signature** : « l'arête suit le regard » — l'extrusion gris-logo de la Plaque (`--ex`, `--ey`) bascule à l'opposé du pointeur (souris seulement, rAF arrêté au repos) ; « l'escalier monte » — la marche survolée se soulève et s'extrude (métier).
  - **Transition de page** : `@view-transition { navigation: auto }`, `view-transition-name: plaque` (dalle partagée 550 ms, fond anthracite sur le groupe, ancien texte sorti en 160 ms, nouveau entré à 250 ms), en-tête figé. Images vérifiées à 120/300/480 ms : pas de double titre lisible.
  - **Survols** : 106 liens contrôlés (getComputedStyle, 6 pages, pied KYW exclu) : 0 sous 2 propriétés. Forme partout (épaisseur/décalage du soulignement, clip-path des boutons, logo extrudé en jaune, flèche qui avance). Appui `scale: .97`.
- **R16** : sur l'accueil, l'« Appeler » de l'en-tête reste au trait tant que la scène et son CTA plein sont à l'écran, puis se remplit (`entete--passe`) : un seul CTA plein par écran. Numéro en grand une seule fois (contact). Pas de CTA collant mobile (pas un commerce de commande ; l'en-tête sticky porte « Appeler »).
- **R17** (390×844, mesuré) : logo 11–57, h1 accueil 439–571, CTA plein à 788, photo 116–639 ; pages intérieures : h1 entre 196 et 375, photo visible dès 474–533 (métier, projets, maison) ; contact sans photo (plan stylisé plus bas).
- **R22** : `scrollWidth` = largeur à 390, 768, 1024 et 1280 sur les 6 pages, après défilement. Corrigé : escalier du métier débordait à 768 (812 px) → 2 colonnes `minmax(0, 1fr)` de 48 à 64 rem, 4 au-delà.
- **Reduced motion** : aucune classe `motion` (aucun état caché), règle globale animation/transition `none`, `@view-transition { navigation: none }`.
- Build `scripts/q.sh novobel-raw-skills-build node scripts/build-site.mjs sites/novobel-raw-skills` : passe ; `verifier-livraison.mjs` : R19 complet (polices 39,6 Ko).

## Reste (phase 3)
- Captures complètes (agent captures) puis contrôle C : R3 (premier écran 1440×900), R4 (h1 ≥ 88 px), R5, R20 relecture composant par composant, `CONTROLE.md`.
- À regarder sur les captures : survol de l'escalier (marche soulevée sous l'en-tête sticky ?), fin de transition (pendant ~70 ms la dalle du groupe et le nouvel instantané se doublent d'une arête), mobile accueil : la Plaque descend sous le pli (lien « Voir les projets » à ~820 px, pas un titre), libellés du cube à 390 px.
- `pnpm index` non lancé (fichier partagé `dist/index.html`, laissé à la session mère).

## Décisions
- Transition native multipage plutôt qu'Astro ClientRouter : aucun JS de routage, se coupe seule sans support ; Firefox/Safari anciens naviguent sans transition.
- Les états cachés de révélation ne sont jamais posés sur l'élément observé quand ils annulent sa surface (IntersectionObserver ne le signale plus) : Marche observée par son parent, Équerre masquée par sa `picture`.
