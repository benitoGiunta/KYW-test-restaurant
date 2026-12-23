# ETAT · installation-electrique-d13 « Câble à la borne »

## Phase 1 (structure et contenu) : faite le 23/12/2026
- `DESIGN.md` (concept, système, wireframes, généricité). 12 pages : `/`, bornes-particuliers, bornes-entreprises,
  photovoltaique, faq, realisations, devis, garanties, zone, conformite, services, 404.
- Données : `src/data/site.ts` (données Dyvelec du socle + bloc « gabarit d13 » en fin de fichier).
- Images : `parking-{640,960,1600}.webp`, `borne-detouree.webp` (polygone sur borne-easee-poteau, 220x1370),
  `medaillon-tableau.webp`, variantes 640/960 des autres photos. Polices Antonio et Manrope dans `public/fonts/`.
- Build OK (`scripts/q.sh build node scripts/build-site.mjs gabarits/installation-electrique-d13`), aucun asset
  manquant, noindex sur 12/12. Rien n'est commité.
- Préchargeur du socle retiré (choix noté dans DESIGN.md).

## Phase 2 (signature, art direction, mouvement) : faite le 23/12/2026
- Scène du câble passée en 1200x750 (16/10) ; nouvelles positions (cartes 22 %, en escalier 11/16/22 %, stations
  sous chaque carte, borne à 87 %, légende du schéma en bas à gauche, sélecteur de lieu sur une ligne). Mesuré sans
  chevauchement ni débordement pour les 3 lieux à 1200x800, 1440x900, 1920x1080, 2560x1440 (marge carte/station ≥ 19 px).
- Épingle 300vh + scrub (câble, stations, cartes, borne, témoin) si fenêtre ≥ 1200 x 790 ; colonne avec fil tiré au
  défilement en dessous (390, 1024, 1280x720). Détails dans DESIGN.md « Mouvement ».
- Ouverture : recul de la photo et glissement au défilement ; photo mobile à 52svh (titre visible au premier écran).
- `TeteCable` animé (câble tiré, stations allumées) ; transition de page horizontale (`src/motion/setup.ts`) ;
  accordéons dépliés en CSS ; vue de la mise en main en fondu ; témoin qui respire au repos.
- Mouvement réduit : tout allumé, sans épingle (vérifié en capture 1440). Focus : contour noir 2 px (calculé).
- Comparé à l'étalon caeli wheel-3 (planche à deux) : composition tenue ; ombre douce ajoutée aux cartes allumées.
- Build OK, 0 erreur console sur /, /bornes-particuliers/, /faq/ (1440 et 390), aucun élément de `main` hors écran à 390.
  Rien n'est commité.

## Phase 3 (QA) : faite le 23/12/2026
- apercu.png, FICHE.md, RAPPORT.md, og.jpg, favicon ; retouches listées dans RAPPORT.md. Rien n'est commité.

## Révision 1 : faite le 23/12/2026
- 12 des 13 corrections de JURY-1 faites (détail et preuves : REVISION-1.md) ; F3 WPO non faite. Build OK, rien n'est commité.
- Nouveaux éléments : `ctaDevis`, `parcoursRgie`, `fichesRealisations`, `coordsCommunes`/`traceE411`, `consignesPanne`
  (fin de `site.ts`), `InfosDevis.astro`, variantes `tete--mur` et `tete--carte` de `TeteCable` (slot `visuel`).

## Pièges
- Médaillon, parking et borne : chantiers différents, garder la légende visible.
- Aucune certification (ligne « à confirmer » + pastille « illustratif ») ; les vues de l'accordéon sont des schémas
  étiquetés, pas des captures de l'application.
- Le texte des étapes par lieu (`lieux`) n'emploie que des faits du dossier : ne pas enrichir.
- Valeurs illustratives (fiches de réalisations, délais du devis, frais de déplacement) : toujours avec la pastille « illustratif ».
