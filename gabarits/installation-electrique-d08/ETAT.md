# ETAT · installation-electrique-d08 « Rack de besoins »

## Phase 1 (structure et contenu) : faite (23/12/2026)
- `DESIGN.md` (concept, système, wireframes, généricité).
- 14 pages : `/`, `/eclairage/`, `/cablage-wifi/`, `/videosurveillance/`, `/maintenance/` (`[besoin].astro`), `/realisations/`, `/devis/`,
  `/contact/`, `/faq/`, `/garanties/`, `/zone/`, `/conformite-rgie/`, `/services/`, `404`.
- Données : `src/data/site.ts` (bloc « Gabarit d08 » en fin de fichier : besoins, locaux, textes des pages).
- Composants : `Rack` (signature, sur chaque page), `Ouverture`, `Camera` (dessin au trait), `FormDevis`, `Grille`, `Photo` (srcset 640/960).
- Build OK (`scripts/q.sh d08-build node scripts/build-site.mjs gabarits/installation-electrique-d08`) ; contrôle statique : liens,
  ancres, photos, h1 unique, noindex, mention KYW, aucune erreur. Aucune capture ni mesure navigateur.
- Nouvelle photo : la placer dans `public/photos/`, l'ajouter à `dimensions`, puis `node variantes.mjs` depuis le gabarit.

## Phase 2 (signature, art direction, mouvement) : faite (23/12/2026)
- Voir DESIGN.md « Motion ». Fichiers : `src/motion/rack.ts` (insertion, panneaux, menu, repli du bouton devis),
  `src/motion/setup.ts` (transition à la couleur du module), `src/styles/signature.css` (importé dans `Base.astro` après base.css).
- Rack dessiné : emplacements vides en pointillé avec trous de fixation (visibles avant l'insertion), vis à croix, baie coupée
  au bord droit (`clip-path` + `overflow: clip` et `overflow-clip-margin: 14px`, sinon les modules décalés élargissent le viewport en mobile).
- Accueil desktop : titre sur 6 colonnes (99 px à 1440, 2 lignes de 360 à 1440, aucun débordement), chapô et actions calés sur le bas du rack.
- Typographie : espaces insécables avant « : ; ? ! » et après « « » dans `site.ts` et les pages (un « : » tombait en début de ligne).
- Vérifié par captures ciblées (port 4514) : insertion à 150/450/800 ms (1440 et 390), panneau à mi-ouverture, transition à mi-course
  (aplat ardoise), reduced motion (modules en place, `clip-path: none`), menu (Échap, clic dehors), bouton devis replié puis visible,
  14 routes à 1440 et 390 : 0 erreur console, `innerWidth` = largeur, un rack par page. Build OK.

## Phase 3 (QA) : faite (23/12/2026)
Voir RAPPORT.md. `FICHE.md`, `RAPPORT.md`, `apercu.png` écrits ; `dist/gabarits/installation-electrique-d08/` à jour. Non commité.

## Limites de contenu
Aucune photo de caméra (dessin au trait). Certifications « à confirmer (illustratif) ». Fréquence et prix de maintenance non affichés.
Photos des types de locaux : chantiers réels, pas forcément du type de la ligne (note affichée). `public/og.jpg` = spots du bureau.
