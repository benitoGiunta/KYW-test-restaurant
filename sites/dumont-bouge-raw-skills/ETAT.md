# ETAT · dumont-bouge-raw-skills · construction phases 1 et 2 (30/12/2026)

## Fait
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels, choix « coup de pinceau rose » (logo 05, serviettes 03, texture 07) + étiquette de vitrine (01).
- `DESIGN.md` : frontmatter de jetons, implementation principles, palette mesurée (#e91d75 sur 07), deux voix (Young Serif / Switzer), 5 composants de l'objet (Trait, Masque pinceau, Etiquette, Diagonale, Index pinceau), table photo → emplacement, R1–R22 en Do's/Don'ts, « Outils raw-skills » (O2, O6, O7, O8, O12 retenus).
- `PLAN-SECTIONS.md` : sections des 5 pages, forme exclusive par page.
- Pages : accueil, carte (224 lignes : sélection illustrée, index collant mobile compris, rubriques en `<details>`, formats Dagobert en tableau), maison, infos (numéro géant unique, horaires, plan stylisé), 404.
- Données : tout vient de `donnees.json` via `src/data.ts` (normalisation des rubriques, heures fr-BE).
- Build OK (`scripts/q.sh dumont-bouge-raw-skills-build node scripts/build-site.mjs sites/dumont-bouge-raw-skills`) ; `verifier-livraison.mjs` : R19 complet, polices 42,4 Ko (sous-ensemble latin par fonttools, venv du scratchpad). R12 : 264 prix retrouvés sur la carte, 0 manquant.
- Fichiers générés hors dépôt (`scratchpad/db-rs-prep.cjs`) : og.png, favicons, pinceau.webp (masque alpha), logo WebP, photo 06 recadrée (bandes noires et bandeau « Activer le son » retirés).

## Phase 2 faite (30/12/2026)
- **Défaut structurel corrigé** : `astro:assets` pose la classe sur `<img>`, pas sur `<picture>` ; toutes les règles `.x__photo img` de la phase 1 ne s'appliquaient pas (héros d'accueil et d'infos sous le texte au lieu de derrière, photo maison en 2e rangée). Correction : `picture { display: contents }`, sélecteurs `.x__photo`, `img.masque-pinceau` / `img[class*="__photo"]` en `object-fit: cover`, scène en `height: 0; min-height: 100%` (l'image ne pousse plus la scène à 1 080 px), placement explicite de la maison au bureau, voile de la scène porté par `.scene__texte` (le `::before` ne se peignait pas).
- **R10 mouvement** (Emil Kowalski : emil-design-eng, choreograph, improve-animations, fix-layout-shift copiées dans `~/.claude/skills/`) : jetons `--ease-out` / `--ease-in-out` ; entrée `[data-entree]` (surtitre fondu, h1 mène, suite à 200 puis 300 ms, montée 18 → 10 → 6 px), photo d'accueil posée (scale 1,06 → 1, sans opacité pour le LCP) ; révélation : chaque `.trait` et le trait de 1958 se peignent de gauche à droite à l'entrée (IntersectionObserver une fois), étiquettes posées en cascade 0/90/160/210 ms, frise de la journée peinte d'un seul coup de pinceau ; transition de page native `@view-transition` avec h1 partagé (`view-transition-name: titre`, groupe 560 ms, ancien titre sorti en 200 ms puis nouveau entré à 240 ms : pas de double texte), en-tête fixe pendant la transition ; `pagereveal` coupe l'entrée du h1 quand il arrive en vol.
- **Signature** : sur la carte, le coup de pinceau de l'index suit la famille lue (`a.actif`, `aria-current="location"`, l'index mobile défile seul) ; étiquettes qui se redressent au survol des pièces de vitrine.
- **Filtre de la carte (R11)** : champ « Chercher sur la carte » (visible avec JS seulement), ouvre les rubriques qui contiennent le mot, masque le reste, bilan `aria-live`.
- **Survols** : 89 liens, tous ≥ 2 propriétés (lien-trait : épaisseur du trait + padding compensé par marge négative, donc sans décalage ; logo : rotation + saturation ; boutons : forme + translation + fond ; pression `scale(.97)`).
- **R16** : un seul appel plein par écran : sur l'accueil l'appel d'en-tête est au trait tant que celui du héros est visible, puis devient plein (JS) ; 404 au trait. Numéro géant unique (infos).
- **R17/R22** : 390×844 : marque, image et CTA dans le premier écran (CTA accueil à 805 px), aucun titre coupé ; scrollWidth = largeur à 390, 768, 800, 1280 et 390 → 800 → 390 sur les 5 pages. Accueil 1440 : scène = 790 px sous l'en-tête de 110 px, CTA à 767 px, h1 106,6 px.
- **Reduced motion** : traits peints, aucun texte à opacité 0, `@view-transition` absent (règle dans `no-preference`). Sans JS : tout peint (classe `mouvement` posée en `<head>` seulement si reduced motion = no-preference et IntersectionObserver).
- Build OK ; `verifier-livraison.mjs` : R19 complet (lancer depuis la racine du dépôt).
- Script de contrôle ciblé (hors dépôt) : `scratchpad/db-rs-p2.mjs` (R17, R22, survols, révélations, filtre, deux images de la transition).

## Reste (phase 3)
- Bord « masque pinceau » de la photo du héros d'accueil (14 % à droite) : se lit comme une couture verticale à 1440 et 390 ; à juger en revue (réduire, ou passer le masque sur le bord bas).
- `CONTROLE.md` (R1–R22) et relecture R20 ; contraste texte sur le trait de l'index (opacité .55) et du nav actif ; `npx @google/design.md lint` ; contrôle Python des glyphes R21.
- Plan d'accès (SVG) : le trait rose pourrait se tracer au défilement (non fait).

## Reste de la phase 1 (pour mémoire)
- Aucune capture faite (phase 1 sans QA navigateur) : vérifier R3/R4 (h1 accueil ≥ 88 px, premier écran plein), R17 (390×844, en-tête sur 2 lignes + CTA), R22 (débordements, masques pinceau à 390/768/1280), lisibilité du texte sur la scène vitrine.
- R10 : séquence d'entrée, révélation du Trait au défilement, signature (trait qui se peint), transition de page avec `view-transition-name` ; filtre de la carte par moment (R11).
- Skills du socle D non téléchargées (Refero, design.md lint/export, web-typography, Modern Web Guidance, Emil Kowalski) faute de budget de réponses : `npx @google/design.md lint` sur DESIGN.md reste à passer.
- `CONTROLE.md` (tableau R1–R22) et relecture R20 : phase 3.
- Contrôler le contraste du texte blanc sur la photo d'accueil (dégradé) et du rose-texte #b80f5a sur crème.

## Décisions et hypothèses
- Marque affichée : « Dumont Bouge » (nom de donnees.json) ; la maison Dumont et 1958 apparaissent sur la page maison seulement, présentés comme l'année de la maison.
- Le lien de réservation Wix (dumontbouge.com/reservations) n'existe plus (site en refonte, constat du 30/12) : action principale = Appeler le 081 22 96 02.
- Horaires de Bouge identiques chaque jour → une phrase ; Namur (dimanche fermé) → tableau. Aucun statut ouvert/fermé (jours fériés inconnus, R14).
- Formules petit-déjeuner prises dans la carte du tea-room (et non dans `menus`, dont la description de la formule Français diffère).
- Bouton plein en #d1156a (blanc 5,1:1) ; le rose mesuré #e91d75 reste réservé au trait et aux matières.
- JSON-LD de type Restaurant (contrôle R19 du harnais).
- Grep des glyphes R21 : les correspondances de `grep '[↗→…]'` étaient des faux positifs d'octets (sur « € ») ; contrôle Python à refaire en phase 3.

## Phase 3 faite (30/12/2026)
- QA et corrections : voir `CONTROLE.md` et `RAPPORT.md`. Les points « Reste » ci-dessus sont traités, sauf le tracé du plan au défilement (non fait, facultatif).
- `pnpm index` non lancé (dist/index.html et dist/suivi partagés avec les agents parallèles) : à faire par la session mère ou de correction. Pas de publication.
