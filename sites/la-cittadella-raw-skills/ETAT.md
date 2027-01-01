# ETAT · la-cittadella-raw-skills · fin de phase 1 (01/01/2027)

## Fait
- DIRECTION.md : audit (observations / hypothèses), 3 directions, choix « Le couvercle » (boîte à pizza au logo, photos 07 et 03).
- DESIGN.md : principes, palette du lieu avec fichiers, deux voix (Bodoni Moda 600 italique + Figtree 400/600), composants R1 (Couvercle, Onglet, Tranche, Étiquette), table photo → emplacement, R1 à R22 en Do's and Don'ts, Outils raw-skills (O2, O7, O8, O12 retenus). Lint `@google/design.md` : 0 erreur, 2 avertissements (jetons de texte non référencés) ; export `css-vars` → `src/styles/tokens.css`, branché dans `site.css`.
- PLAN-SECTIONS.md : 4 pages + 404, motifs sans triplet, formes exclusives.
- Pages statiques : accueil, carte (87 lignes, filtre CSS sans JS, index collant, rubriques repliables), maison (citation du site), infos (plan stylisé SVG, grille horaire, 3 zones, téléphone géant unique), 404 de marque.
- Données : `src/lib/donnees.mjs` importe `data/restaurants/la-cittadella/donnees.json` (prix fr-BE, « dès » pour « à partir de », horaires, zones, code ECO-10).
- R19 : og 1200×630 (PIL, provisoires), favicon svg/ico, apple-touch-icon, canonical, JSON-LD Restaurant, polices 37,7 Ko préchargées, images AVIF/WebP (fallback webp). `verifier-livraison.mjs` : OK.
- Build : `scripts/q.sh la-cittadella-raw-skills-build node scripts/build-site.mjs sites/la-cittadella-raw-skills` passe.

## Reste (phases 2 et 3)
- Phase 2 : R10 (entrée « ouverture du couvercle », révélation des étiquettes, interaction signature, transition de page avec `view-transition-name` sur h1/photo de tête, survols à 2 propriétés partout y compris pied), reduced-motion.
- Phase 3 : captures 1440/390 de chaque page, mesures R3, R4, R5 (naturalWidth), R8, R11 (hauteur mobile carte < 6 000 px), R17, R18, R22 ; relecture R20 ; CONTROLE.md complet.
- OG : recomposer avec le titre en Bodoni (Playwright) ; actuelles = photo + drapeau sur kraft, sans texte.
- À vérifier sur capture : chevauchement du h1 accueil (`margin-right: -22%`) sur la pizza en multiply ; logo d'en-tête (détouré depuis 05, transparence calculée) net à 150 px ; filtre d'inversion du logo dans le pied ; `ouverture__texte--pose` de la maison (marge négative -120 px).
- Skills Socle D non téléchargées (Refero, web-typography, Emil Kowalski) ; Modern Web Guidance non consulté : à faire en phase 2 si le budget le permet.

## Décisions et hypothèses
- Photos 03 et 04 écartées (faux bouton « Commander » et curseur dans l'image), 05 et 06 écartées (graphiques ; 06 contredit les horaires) ; 05 sert seulement à détourer le logo manuscrit de l'en-tête (R16 « logo réel »).
- Lien de commande = `site_actuel` + `/menu` (page « menu & commander » listée dans `site_actuel_analyse.pages`) ; réservation = `reservation.url`.
- Téléphone affiché en national « 081 51 27 04 » (même numéro que `+32 81 51 27 04`).
- Horaires : ceux de `donnees.json` (page contact), sans statut ouvert/fermé.
- « à partir de » rendu « dès » sans expliquer pourquoi (aucune donnée sur les tailles).
- Noms de plats gardés tels que la carte les écrit (Proscuito, Quattro fromaggi) ; descriptions normalisées (casse, « fraîche »).
