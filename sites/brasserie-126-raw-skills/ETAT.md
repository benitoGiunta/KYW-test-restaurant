# ETAT · brasserie-126-raw-skills (phase 1 sur 3, construction-1)

## Fait
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets nommés (plaque du 126, planche, verre), choix « La plaque du 126 ».
- `DESIGN.md` (format design.md, `npx @google/design.md lint` : 0 erreur ; 6 avertissements de couleurs non référencées corrigés par des composants `section-*`, non relancé) : principes, palette relevée sur la photo, deux voix (Bodoni Moda 600 / Poppins 400-600), composants R1 (Plaque, Imposte, Enfilade, Corniche), R1 à R22 en Do's and Don'ts, direction photo, « Outils raw-skills » (O1, O7, O8, O9 retenus).
- `PLAN-SECTIONS.md` : sections par page, formes exclusives (façade, enfilade en coupe, trois fenêtres, ardoise dans l'imposte, grille de services, plan stylisé).
- Pages statiques : accueil, maison, carte, infos, 404 ; `src/data.ts` (tout vient de donnees.json) ; composants `Plaque`, `Imposte`, `Enfilade`, `Corniche`, `Fleche` (seule source SVG des flèches, R21).
- Polices auto-hébergées woff2 latin (29,8 Ko), préchargées ; og.png 1200 × 630 composé (sharp, script hors dépôt `b126-og.mjs` du scratchpad), favicon SVG/PNG, apple-touch-icon.
- Build OK : `scripts/q.sh brasserie-126-raw-skills-build node scripts/build-site.mjs sites/brasserie-126-raw-skills`.
- `verifier-livraison.mjs` : R19 complète (og, canonical, JSON-LD Restaurant, 404 de marque, polices ≤ 60 Ko, aucune image JPEG servie). Aucun glyphe Unicode d'icône dans dist/.

## Reste
- Phase 2 : mouvement R10 (entrée, révélation de l'imposte, interaction signature « l'enfilade s'allume », view-transition sur la plaque 400–700 ms, survols à 2 propriétés partout, reduced motion).
- Phase 2/3 : première QA navigateur (aucune capture faite en phase 1) : R3 (vides du premier écran à 1440), R4 (h1 « Brasserie » ≥ 88 px et plus gros que la plaque), R17 (premier écran 390 × 844 : CTA visible), R22 (défilement horizontal de la coupe et de l'enfilade à 390, aucun débordement), contraste des rayons d'imposte, position de la plaque sur le plan stylisé.
- Recomposer og.png avec les vraies polices (Playwright) : l'actuel utilise les polices système de librsvg.
- `CONTROLE.md` (tableau R1–R22) et relecture R20 ; Refero et web-typography non téléchargés (budget de réponses).
- Commit : pas de `pnpm-lock.yaml` (modifié par `pnpm install --filter`).

## Décisions et hypothèses
- Objet directeur non photographié (plaque et porte à imposte dessinées) : la seule photo est une assiette ; justifié dans DIRECTION.md.
- Photo unique 851 × 315 affichée en demi-lune 430 × 215 max (≤ 851 / 1,5), héros seulement sur l'accueil.
- Écartés de l'affichage (R14) : chalet et soirées (« à confirmer »), noms complets des exploitants, cuisine non-stop 14 h 30 – 18 h (contredit les horaires), faillite et notes publiques (absentes ou non établies). Horaires affichés tels que donnees.json, sans statut ouvert/fermé.
- Carte : aucun plat ni prix dans les données ; ardoise de 5 lignes réelles, « Les prix sont affichés sur place » une seule fois (page carte).
- Numéro de téléphone en très grand une seule fois (infos) ; ailleurs bouton « Réserver » et pied.
