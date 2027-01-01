# ETAT · le-felicien-raw-skills · fin de phase 1 (construction-1, 01/01/2027)

## Fait
- Direction : `DIRECTION.md` (audit observations / hypothèses, 3 directions sur objets réels, choix motivé). Objet directeur : **la couverture illustrée de la carte d'automne 2026** (`photos/04-illustration-couverture-carte.jpg`).
- Système : `DESIGN.md` (front matter jetons, lint `@google/design.md` : 0 erreur, 0 avertissement) : principes, palette du lieu avec fichiers, deux voix (Libre Caslon Display + Space Mono, 56,1 Ko woff2), 5 composants de l'objet (Cadre-couverture à œillets, Bandeau espacé, Double filet, Croquis, Mention d'édition), table photo → emplacement, R1–R22 en Do's and Don'ts, « Outils raw-skills » (retenus O2, O3, O7, O8, O12).
- Plan : `PLAN-SECTIONS.md` (accueil, carte, maison, infos, 404).
- Pages statiques : `src/pages/{index,carte,maison,infos,404}.astro`, `src/layouts/Base.astro` (og, canonical, JSON-LD Restaurant, contrôle R19 bloquant au build), composants `Cadre`, `Bandeau`, `Reserver`, `Externe`, `Fleche` (SVG unique, R21), `Entete` (logo SVG réel, sticky), `Pied`.
- Données : `src/data.ts` importe directement `data/restaurants/le-felicien/donnees.json` (prix normalisés fr-BE : 3,50 €, heures « 21 h 30 »). Les 68 lignes de la carte et tous leurs prix sont rendus.
- og 1200×630 ×4, favicon.svg/.ico, apple-touch-icon dans `public/`.
- Build OK : `scripts/q.sh le-felicien-raw-skills-build node scripts/build-site.mjs sites/le-felicien-raw-skills` ; `verifier-livraison.mjs` : OK R19 (5 pages, 3 polices 56,1 Ko, aucune image JPEG/PNG hors og).

## Reste (phases 2 et 3)
- **Aucune QA navigateur faite** (consigne phase 1) : captures 1440/390 de chaque page, R3 (premier écran plein), R17 (héros mobile : en-tête sur 2 lignes ~104 px, à vérifier), R22 (débordements, notamment plan stylisé et numéro géant à 390), contrastes.
- R10 mouvement : entrée, révélation liée au cadre (les filets du Cadre-couverture qui se tracent), interaction signature, transition de page `view-transition-name` sur le h1, tout coupé sous reduced-motion. Survols actuels : 2 propriétés (forme + couleur/espacement) mais à vérifier sur tous les liens.
- R11 : filtre de la carte (végé / enfants / bar) à ajouter en JS progressif ; mesurer la hauteur mobile (< 6 000 px) avec les 2 rubriques ouvertes.
- `CONTROLE.md` (tableau R1–R22 avec preuves) et relecture R20 : à écrire en phase 3.
- Socle D non téléchargé (Refero, web-typography, Modern Web Guidance, Emil) faute de budget : à utiliser en phase 2 pour le mouvement (Emil) si le budget le permet.
- `pnpm index` et commit du `dist/` : laissés à la clôture du workflow.

## Décisions et hypothèses
- 4 pages + 404 ; suggestions et ardoise sur la carte, banquets sur la maison, horaires complets et numéro géant (seule fois) sur infos.
- Non affichés (R14) : note Rankeat (cumul d'avant faillite), extraits d'avis Mapstr (avant faillite), plats de la semaine des suggestions, offres de fêtes 2026, nombre de couverts, faillite (omise, la frise garde 3 dates positives réelles : fin 2019, 22/01/2026, novembre 2026).
- Photos écartées : 01 (2020, retirée), 11 (Noël vu de dessus, redondant). 12 (table de Noël) gardée pour le premier étage : saisonnière, à remplacer si une photo d'étage arrive.
- Accent cognac #8E4320 choisi à l'œil sur les fauteuils de 07 (l'échantillonnage automatique tombait sur une zone éclairée), assombri pour AA.
- Plan stylisé d'infos : grille + repère + coordonnées réelles, sans rues inventées.
