# ETAT · zorba-jambes-legacy · phase 1 sur 3 (17/12/2026)

## Fait
- Audit (`AUDIT.md`, `.hallmark/before.txt`), approche conservée (Photographic, Poster, nav edge-aligned, footer mast), deal 1/3 Vellum, draw 264dd7, scaffold, stamp, `comp.md` (c1 choisi), `DESIGN.md` (Picks, Composants, Sur-utilisation 1 à 4), entrée dans `.hallmark/log.json`.
- 8 routes : /, /carte, /entrees, /plats, /grillades, /desserts, /contact, 404. Carte de 73 lignes en `src/data/carte.json` (typographie corrigée, « idem » réécrit). 7 photos du client en WebP 800/1600, `og.jpg`.
- Build passe (`pnpm build:site`), KywFooter, noindex et mention présents sur les 8 pages. Sloplint source + 3 URL : plus de FAIL réels après correction (focus du lien d'évitement, bouton sur deux lignes), à reconfirmer en phase 3.

## Reste
- Phase 2 : nav mobile (popover), états des contrôles et du formulaire (`data-endpoint=""`, `:active`), un reveal CSS, barre de réservation collante sur mobile, les trois questions de reproduction de `comp.md`.
- Phase 3 : sweep sloplint complet, captures 375 et 1440 de toutes les pages, vérifier que les photos lazy se chargent, clic sur les liens, `pnpm index`, publication non faite (hors périmètre).
- Non fait : `pnpm index` et commit des `dist/` des autres restaurants.

## Décisions et hypothèses
- Tirage échangé : Bento Grid devient Photographic (source en bandes photo), hero Index devient Poster (la carte n'ouvrait pas l'original). « Prochains créneaux » du tirage : non applicable (téléphone seulement). Bande « Band and Figures » du tirage évitée (aucun chiffre réel).
- Horaires : ceux du site (11 h 30 à 14 h 00, 18 h 00 à 22 h 00, mardi fermé) ; flyer 2023 : 15 h et 23 h, TTR 22 h 30 : à confirmer avec le restaurant.
- Supprimés (`dropped` au stamp) : message « fermés jusqu'au 27/08/2026 », logos de paiement (devenus du texte), carte Google intégrée (lien), crédit WordPress. Corrigé : « empoter » en « emporter ».
- Aucune donnée fictive, aucun `.fill`, aucun avis ni chiffre de réputation (non citables dans le dossier).
- Photos non utilisées : 07, 08 (salades, doublons) ; 04 et 05 servent de légende de la page carte (poisson) ; scampis préparée mais non placée.
- Pièges : `.mast p` écrasait `.mast__name` (spécificité) ; en capture pleine page les images lazy restent vides ; `sloplint src` signale FAIL 34 à tort (règle dans base.css).
