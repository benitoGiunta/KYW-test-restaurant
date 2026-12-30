# ETAT · oh-la-vache-raw-skills · fin de phase 1 (30/12/2026)

## Fait
- Direction « le totem de la chaussée de Marche » (DIRECTION.md), DESIGN.md (lint : 0 erreur, export css-vars → src/styles/design-tokens.css), PLAN-SECTIONS.md.
- Contenu : src/donnees.json (copie) + src/data.ts (formatage fr-BE des prix, heures, typographie ; 22 rubriques classées en 5 familles, contrôle au build qu'aucune n'est oubliée).
- Pages : accueil, carte (226 lignes, 228 prix tous retrouvés dans le HTML), maison, infos, 404. Composants Plaque, Tache, Fleche (SVG, R21), poteau, panneau, lisière.
- Build OK (`node scripts/build-site.mjs sites/oh-la-vache-raw-skills`) ; `verifier-livraison.mjs` : R19 complet (polices 43 Ko, WebP seulement, og 1200×630, favicon, canonical, JSON-LD) ; 0 glyphe d'icône Unicode.

## Reste (phases 2 et 3)
- Aucune capture faite : vérifier en navigateur R3/R4/R17 (chevauchement h1/photo de la scène à 1440 et 390, titre « chaussée de Marche » à 390), R18, R22 (débordements 390/768/1280), lisières, index mobile collant (top 6.3rem à caler sur la hauteur réelle de l'en-tête).
- R10 : entrée des plaques, révélation des taches, interaction signature (poteau), view-transition sur les plaques du h1.
- CONTROLE.md (R1-R22) et relecture R20 ; Refero non utilisé.
- Hauteur mobile de la carte à mesurer (< 6000 px, une famille ouverte : le grill, 31 lignes).

## Décisions
- Réservation : téléphone uniquement (donnees.json) ; numéro géant seulement sur infos.
- Horaires affichés tels que donnees.json, sans statut « ouvert » (dossier : sources tierces contradictoires).
- `<Image format="webp">` et non `<Picture>` : avec `<Picture>` (et un filtre sur `src.width`), Astro émettait les JPEG originaux dans dist (R19 en échec).
- Photos écartées : 01, 05, 07, 09 (voir DESIGN.md).
