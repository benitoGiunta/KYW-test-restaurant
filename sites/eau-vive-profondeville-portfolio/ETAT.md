# ETAT : eau-vive-profondeville, portfolio, construction phase 3/3 (QA faite)

## Fait
- Gabarit velours copié (sans dist, node_modules, rapports) ; DESIGN.md (matrice, décisions) ; `src/data/site.ts` rempli depuis `data/restaurants/eau-vive-profondeville/` ; 7 pages (accueil, carte, menus, maison, salon, réservation, 404) ; 19 photos WebP, OG, favicon ; palette anthracite et brique ; build OK (`pnpm build:site`, 7 pages, `dist/eau-vive-profondeville/portfolio/`).
- Contrôles statiques : noindex et mention KYW présents, aucune trace de l'ancien restaurant dans dist, tous les assets photos existent.

## Phase 2 (faite)
- Motion vérifié en navigateur (6 pages x 1440x900, 1280x720, 390, 390 reduced motion, 320) : 0 erreur console, 0 débordement horizontal, CTA du hero à 801 px (1440x900) et 628 px (1280x720), nom du hero sur une ligne. Loader, rideaux (tous levés après défilement), compteurs (2, 150, 17, 35 en valeur finale), onglets (clic, flèches, un seul panneau visible), menu mobile (ouverture, Échap), clics réels sur les 4 liens de l'en-tête (1440), bas de page (bandeau KYW, mention, un seul logo) : OK. Reduced motion : 0 rideau, opacité 1 partout, compteurs finaux, pas de loader, un onglet actif.
- Corrigé : restes vert sapin et cuivre du gabarit dans `base.css` (voiles hero, onglets, formulaire, filigrane, galerie) passés à l'anthracite et à la brique ; `theme-color` ; commentaires ; voile des onglets recouvert par les photos (z-index -2 pour les photos) puis voile horizontal ajouté pour le texte sur photo claire ; encart « Les menus » de /menu/ (libellé dupliqué « Menu quatre services, 4 services » et « € » à la ligne) ; survol de la galerie sous `@media (hover: hover)`.
- Signature conservée telle quelle : rideau (loader, transition, pans de chapitres) et chiffre monumental brique ; aucun composant ajouté.

## Reste (phase 3)
- Captures complètes (agent captures), audit axe, sloplint, LCP ; relecture des pages carte, histoire, privatisation, réservation en capture (non regardées en image, seulement mesurées).
- `pnpm index`, commit de dist, RAPPORT.md.

## Décisions et hypothèses
- Velours retenu (voir DESIGN.md). `gabarits/UTILISATION.md` NON mis à jour (dossier gabarits protégé) : à ajouter « velours | eau-vive-profondeville ».
- Chiffres : 2 étoiles (Michelin 2025), 150 euros (menu 4 services), 17 (XVIIe siècle), 35 (« plus de 35 ans », site client). Clés renommées : etoiles, prix, maison, anciennete.
- Aucune année d'ouverture ni 1992/1994 (sources contradictoires). Gault&Millau écarté (à confirmer). Tripadvisor et Restaurant Guru non repris.
- Placeholders : aucun champ entièrement fictif. Un seul marqueur « à confirmer » (composition du Black Angus, PDF en colonnes mélangées). Outil de réservation inconnu : le bouton renvoie vers eau-vive.be.
- Photos : pas de portrait individuel, donc deux portraits de groupe N&B ; aucun nom de personne posé sur une photo. Photo 08 écartée (chambre).
- Le bloc Comptoir (Anouck) n'apparaît que comme nom en équipe et mention dans l'histoire.

## Phase 3 (faite)
- QA : voir RAPPORT.md. Corrigé : libellés d'horaires du pied (casse), 3 meta descriptions trop longues. Build final OK. Reste : `pnpm index`, commit de dist par la session mère ; UTILISATION.md à mettre à jour.
