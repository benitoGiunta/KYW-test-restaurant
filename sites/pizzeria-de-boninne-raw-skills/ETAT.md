# ETAT — pizzeria-de-boninne · raw-skills · construction phase 1 (30/12/2026)

## Fait
- Skills du harnais copiées dans `~/.claude/skills/` (website-art-direction, section-layout-systems, design-imagery-photography, website-operating-rules) + Refero (89174b8), web-typography (5702729), DESIGN.md (326ec86, via npx).
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels (médaillon du logo, bouche du four, planche à l'écorce), 2 éliminées, choix motivé : **« Le médaillon aux huit parts »** (objet : médaillon central de `photos/05-logo.png`).
- `DESIGN.md` : tokens (lint 0 erreur, 0 avertissement ; export css-vars → `src/styles/tokens.css`), principes, palette du lieu avec fichiers, deux voix (Bodoni Moda + Figtree, 45 Ko woff2), 5 composants nommés (Médaillon, Rinceau, Part, Cartouche, Bord festonné), table photo → emplacement, R1–R22 en Do's and Don'ts, « Outils raw-skills » (O6, O7, O9, O12 retenus).
- `PLAN-SECTIONS.md` : sections par page, forme exclusive par page, R11/R13/R15/R16 logées.
- Pages : accueil, carte (86 lignes, 10 familles `<details>`, index collant, filtre JS progressif, sélection 3 niveaux, grille « Crée ta pizza »), maison, infos (numéro géant unique, horaires en phrase, plan stylisé, emporter/livraison), 404 de marque.
- Ornements = découpes réelles du logo (alpha par luminance) : `src/assets/rinceau-*.png`. og.png 1200×630 composé, favicons tirés du médaillon.
- Build OK (`scripts/q.sh pizzeria-de-boninne-raw-skills-build node scripts/build-site.mjs sites/pizzeria-de-boninne-raw-skills`), `verifier-livraison.mjs` OK (R19 + R21 glyphes), 86/86 prix trouvés sur la carte (R12).

## Reste (phases 2 et 3)
- Phase 2 : mouvement R10 (entrée du médaillon = rotation d'une part, révélation des parts, roue de l'index qui suit la famille lue, view-transition `medaillon` déjà nommée sur les titres/médaillons de tête), survols restants.
- Phase 3 : QA navigateur complète (R3 premier écran 1440 sans vide > 200 px, R4 taille du h1, R17 premier écran 390×844 — vérifier que le CTA tient au pli, R11 hauteur mobile de la carte < 6 000 px, R22 débordements 390/768/1280, position des 8 libellés de la roue et des 8 parts de la maison), `CONTROLE.md`, relecture R20.
- Points à surveiller : `.roue__parts` et `.huit__liste` positionnés en absolu (risque de chevauchement à 900–1100 px) ; nav mobile en barre fixe basse (vérifier qu'elle ne masque pas le pied KYW) ; `.scene__titre` en marge négative sur le médaillon (lisibilité).

## Décisions et hypothèses
- Carte publiée = carte sur place (`carte`), conformément à `manques` ; les tarifs à emporter ne sont pas affichés (« ont leurs propres tarifs »).
- Aucune photo libre ajoutée (consigne « celles du dossier, et seulement celles-là ») : stratégie R7 = système typographique fort + ornement réel du logo ; la seule photo de pizza n'apparaît qu'au héros de l'accueil, dans le médaillon (340 px, ≤ 534/1,5). La sélection de la carte est typographique : la photo ne montre pas la pizza « La Dolce Vita ».
- « Depuis 12 ans » gardé en constante `ANS` (data.ts) ; aucun avis, aucune note, aucun statut ouvert/fermé (R14).
- Horaires mardi–samedi identiques → phrase (R15). Réservation : téléphone + lien vers le formulaire du site actuel (signalé externe).
- Mobile : navigation en barre fixe basse (4 liens), CTA « Réserver » dans l'en-tête.
- Pas de `pnpm index` ni de push dans cette phase (laissés à la session de correction / mère).
