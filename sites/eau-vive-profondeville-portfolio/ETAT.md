# ETAT : eau-vive-profondeville, portfolio, construction phase 1/3

## Fait
- Gabarit velours copié (sans dist, node_modules, rapports) ; DESIGN.md (matrice, décisions) ; `src/data/site.ts` rempli depuis `data/restaurants/eau-vive-profondeville/` ; 7 pages (accueil, carte, menus, maison, salon, réservation, 404) ; 19 photos WebP, OG, favicon ; palette anthracite et brique ; build OK (`pnpm build:site`, 7 pages, `dist/eau-vive-profondeville/portfolio/`).
- Contrôles statiques : noindex et mention KYW présents, aucune trace de l'ancien restaurant dans dist, tous les assets photos existent.

## Reste (phases 2 et 3)
- Motion : vérifier le rideau, compteurs (17 puis « siècle », 35), onglets, loader ; mesurer LCP.
- QA navigateur : shoot, audit, clics réels de l'en-tête (1440), bas de page, mobile 390, reduced motion.
- Contrôler la hauteur du hero sur le nom « L'Eau Vive » (2 mots), le nom d'en-tête et le cercle « EV ; le titre de page « Les menus » dans la nav (5 liens) ; les 3 offres du `onglets` (texte plus long).
- `pnpm index`, commit de dist, RAPPORT.md.

## Décisions et hypothèses
- Velours retenu (voir DESIGN.md). `gabarits/UTILISATION.md` NON mis à jour (dossier gabarits protégé) : à ajouter « velours | eau-vive-profondeville ».
- Chiffres : 2 étoiles (Michelin 2025), 150 euros (menu 4 services), 17 (XVIIe siècle), 35 (« plus de 35 ans », site client). Clés renommées : etoiles, prix, maison, anciennete.
- Aucune année d'ouverture ni 1992/1994 (sources contradictoires). Gault&Millau écarté (à confirmer). Tripadvisor et Restaurant Guru non repris.
- Placeholders : aucun champ entièrement fictif. Un seul marqueur « à confirmer » (composition du Black Angus, PDF en colonnes mélangées). Outil de réservation inconnu : le bouton renvoie vers eau-vive.be.
- Photos : pas de portrait individuel, donc deux portraits de groupe N&B ; aucun nom de personne posé sur une photo. Photo 08 écartée (chambre).
- Le bloc Comptoir (Anouck) n'apparaît que comme nom en équipe et mention dans l'histoire.
