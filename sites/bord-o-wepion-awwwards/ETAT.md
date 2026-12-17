# ETAT · bord-o-wepion · awwwards · fin de la phase 1 (construction-1)

## Fait
- DESIGN.md : brief, 3 concepts notés, Concept Card, système, checklist points 1 à 18.
- Scaffold Astro + engine (copié du site edgard livré), polices Boska et Switzer, tokens.css, site.css, Base.astro (head complet, JSON-LD Restaurant), Header, Footer (KywFooter), Photo, Rond.
- Contenu : `src/data/site.ts` (coordonnées, horaires, signatures, Écailler, services, histoire), `src/data/carte.ts` (60 plats réels générés de donnees.json), `src/lib/photos.ts` (21 photos du client).
- Pages : accueil, carte, histoire, réservation, 404, toutes en mise en page statique complète. Build OK (`pnpm build:site`, 5 pages), sortie dist/bord-o-wepion/awwwards/.
- Mesures 1440×900, 1280×720, 1024×768, 390×844 : aucun débord horizontal, h1 à gauche ≥ gutter, CTA du hero visible (y 545 à 1440×900, 645 à 390×844).

## Reste (phases 2 et 3)
- Motion : liseré tracé autour des assiettes, hovers (aperçu de l’index), repos du O du pied, `data-split`/`data-reveal` déjà posés ; menu mobile inutile (nav tient sur 390).
- OG composée (public/og.png est un aplat porcelaine provisoire) ; favicon OK.
- QA navigateur complète, audit, jury, RAPPORT.md, points 19 à 63 de la checklist, `pnpm index`.
- Vérifier le contraste de l’en-tête sur mobile 390 (nav resserrée) et le rendu des assiettes de la carte.

## Décisions et pièges
- Pas de loader, pas de GL (justifié en Concept Card).
- Vignettes rondes de l’index d’accueil : photos décoratives (alt vide), non appariées aux plats (les photos du client ne nomment pas les plats) : à signaler dans RAPPORT.md.
- Données douteuses non corrigées : adresse n° 29 (restaurants.json : 27), téléphone 081/812 229 (restaurants.json : +32 483 16 36 71), lien de réservation « à confirmer », menu Saint-Valentin non repris (édition à confirmer), « Semih » sans nom de famille.
- Le ponton, le parking public et le plain-pied viennent du site client ; « un parking public à proximité » sur /reservation/ est une paraphrase.
- Nom de photo : 18-plat-creme-sombre et 08-table-ronde renommés sans accent dans src/assets/photos.
- Serveur de test port 4417 : arrêté en fin de phase.
