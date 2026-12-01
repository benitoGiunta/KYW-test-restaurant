# ETAT — toque-chez-vous · portfolio · construction, phase 3 sur 3 faite (QA)

## Fait
- Gabarit collage copié dans `sites/toque-chez-vous-portfolio/` (sans node_modules, dist, apercu.png), package renommé, `pnpm install` ok.
- Concept et matrice : `DESIGN.md`.
- Contenu : `src/data/site.ts` et `src/data/carte.json` (script depuis donnees.json). 13 photos en WebP (1800 max, variantes 640 et 960), favicon.png, og.jpg, logos en WebP dans `public/photos/` (logo.webp et logo-blanc.webp non utilisés pour l'instant).
- Pages statiques : accueil, menus, toque-box, salle, chef, devis, agenda, 404 (8 pages), en-tête et pied adaptés. Build ok : `dist/toque-chez-vous/portfolio/` (`scripts/q.sh build node scripts/build-site.mjs sites/toque-chez-vous-portfolio`).
- Contrôles grep : plus de trace du gabarit (Potes, Michelin, Zenchef), aucun tiret cadratin, noindex et mention maquette présents.

## Reste (phases 2 et 3)
- QA navigateur : shoot/audit, recadrages `object-position` du hero et des photos 2:3, mobile 320 à 390, nav à 6 liens + CTA entre 960 et 1200 px (probable débordement), taille de `.agenda__jour` avec « 24, 25, 31 déc ».
- Motion : vérifier loader, logo-étiquette (`data-logo-section`, pages courtes), `data-parallax` ; la tasse `[data-derive]` n'existe plus (idle supprimé de fait) : décider d'un autre idle ou rien.
- Contrastes : texte sur fuchsia et lilas (calculés à la main, à mesurer par axe).
- Mini-script Playwright de la leçon intégrée (clic réel sur chaque lien d'en-tête, bas de page en 1440 avec pied KYW visible).
- `RAPPORT.md` (placeholders : aucun ; points ouverts ci-dessous), sloplint, `pnpm index`.

## Décisions et hypothèses
- Collage choisi (23/30 contre 19 pour cahier) ; ids d'activité `domicile`, `evenements`, `salle`.
- Adresse affichée = La Salle sur Demande (Spontin) ; adresse BCE Namur non publiée (non confirmée). Pas de GPS, pas d'horaires, pas de `openingHoursSpecification`.
- Aucun avis : la devise du chef (site client) occupe la bulle du manifeste. « Mises en bouche (1) » du PDF devient « Mises en bouche » (le chiffre est ambigu).
- Agenda = 3 événements réels du dossier (Atelier Future Maman 8/12 à 18h, After Work de Noël 7 au 17/12 sans horaire, menu des fêtes 24, 25, 31/12) : dates 2026 valables à la date du 01/12/2026, à retirer ensuite.
- La photo « salle » de La Salle sur Demande est `chef-service` (salle en briques, rien ne prouve que ce soit la salle de Spontin) : alt neutre, à confirmer avec le client.
- `gabarits/UTILISATION.md` non modifié (dossier protégé) : y ajouter « collage | toque-chez-vous ».

## Phase 2 (01/12/2026) — fait
- Nav : le bouton « Menu » s'affichait en bureau (`.nav__menu` battu par `.nav button`) : corrigé en `.nav .nav__menu` ; 6 liens + CTA mesurés sans débordement à 768, 800, 860, 900, 960 ; aucun débordement horizontal ni erreur console à 320, 360, 390, 768, 961, 1024, 1100, 1201, 1440 sur les 8 pages.
- Logo-étiquette : sur les pages courtes elle restait vide (toque-box, agenda) ; pose d'office du nom du `.page-hero` ; ajout de `data-activite` sur chef (Le chef), devis (Devis), agenda (Agenda). Vérifié sur les 7 pages (accueil vide en haut, normal). Masquée dans l'en-tête sous 48 rem (case écrasée à « L » à 390).
- Idle : la tasse n'existe plus, `derive()` supprimée ; un seul idle CSS (stickers du manifeste, `translate` 4 px, désactivé en reduced motion et sans survol). Tabindex retiré des stickers (non interactifs). État `:active` des boutons.
- Agenda : les lignes de cahier (dégradé) barraient la date en mobile : remplacées par des filets `border` par événement.
- Reduced motion + mobile 390 : aucun texte caché (h1, h2, cases du hero), scrollWidth 390.
- Clic réel au centre de chaque lien d'en-tête en 1440 : OK une fois `is-loaded` (le loader couvre l'en-tête avant, normal). Bas de page accueil et devis en 1440 : bandeau KYW et mention maquette visibles.
- Build OK (`scripts/q.sh tcv-build node scripts/build-site.mjs sites/toque-chez-vous-portfolio`).

## Reste (phase 3 / captures)
- Shoot et audit complets (agent captures) ; axe sur contrastes texte sur fuchsia et lilas ; recadrages `object-position` des photos portrait en 4:3 (galerie, damier) à juger sur planche ; `agenda__jour` avec « 24, 25, 31 déc » à voir.
- `RAPPORT.md`, sloplint, `gabarits/UTILISATION.md` (collage | toque-chez-vous) par la session mère.
- Défaut de gabarit à reporter (protégé) : `.nav__menu` et page-hero court (voir data/usage/test-3/lecons-proposees/toque-chez-vous.md).

## Phase 3 (01/12/2026) : QA faite
- 3 corrections (contraste pied, aria-label logo, phrase répétée menus), 8 pages à 0 violation axe, 0 erreur console, audit 0 FAIL. Détail : RAPPORT.md. Build final OK.
- Reste : `gabarits/UTILISATION.md` par la session mère ; commit et `pnpm index` faits.

## Passe 2 de relecture (01/12/2026) : voir REVUE-2.md
- Fait : 7 corrections de REVISION-1 vérifiées (toutes confirmées) ; axe complet 22 cas, LCP/CLS mobile, texte du dist, bas de `main` sur 8 pages x 3 largeurs.
- Reste : F1 DEVIS-1 (bloc « Où » de /devis/ rogné sous le pied, `devis.astro:30-37` + `base.css:110`) ; F3 listés dans REVUE-2.md.
- Pièges : le test « right > fenêtre » ne voit pas un débordement vers le bas ; `.surphoto__photo` de /salle/ dépasse `main` mais est clippé (voulu).
