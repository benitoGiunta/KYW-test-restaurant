# ETAT : la-chine-namur-portfolio (construction-1, phase 1 sur 3)

## Fait
- Gabarit ardoise copié et adapté ; DESIGN.md (matrice, décisions) ; `src/data/site.ts` généré depuis `donnees.json` (104 plats, 2 menus, horaires, emporter -10 %, histoire du dossier).
- 7 pages construites en statique : accueil, carte, menus, salle, histoire, réservation, 404. Palette brun-noir / or / brique dans `tokens.css`.
- Photos WebP (1800 px max), aperçus 4:5, OG 1200x630, favicon, logos. Build OK : `dist/la-chine-namur/portfolio/` (7 pages, 104 lignes de carte comptées dans /carte/).
- KywFooter conservé, noindex et lang fr hérités du gabarit.

## Reste (phases 2 et 3)
- Supprimer de `public/photos/` les ~41 photos héritées des Potes au Feu (non référencées, ~2 Mo dans dist) : la suppression par glob a été refusée par la sécurité de l'environnement, laissée à faire. Ne garder que facade, salle-soir, jardin, plat-assortiment, plat-canard, apercu-assortiment, apercu-canard, logo-sombre, logo-clair.
- Motion : `setup.ts` garde `suggestion()` et `onglets()` (sans effet, éléments absents) ; régler les révélations, l'aperçu au survol (canard, hors-d'œuvre), l'index sticky actif au défilement.
- QA navigateur : captures desktop/mobile, clics réels de l'en-tête, bas de page avec footer KYW, contraste `.ex`/badges, débordement de l'index des rubriques en 375 px, `.mots` 3 mots (Terrasse) en mobile.
- `gabarits/UTILISATION.md` : ajouter la-chine-namur à la ligne ardoise (hors périmètre ici). `pnpm index` et RAPPORT.md non faits.

## Décisions et hypothèses
- Une seule carte (midi = soir) : onglets retirés. Horaires : 12:00-14:30 et 18:00-22:30 (23:30 ven, sam), mercredi fermé sauf jour férié.
- Histoire 2000 / années 80 : reprise du site officiel, signalée « Informations issues du site officiel ».
- Aucun avis, aucune presse, aucune description de plat, aucun e-mail inventé (info@lachinenamur.be vient du dossier). Placeholders : aucun.
- Pas de caractères chinois affichés (police CJK non embarquée).
- Les liens d'aperçu photo (canard n° 71-76, hors-d'œuvre n° 23) sont illustratifs.
