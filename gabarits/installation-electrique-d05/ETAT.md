# État : d05 « Ligne de lumière »

## Phase 1 (structure et contenu) : faite le 23/12/2026

- Build OK : `scripts/q.sh build node scripts/build-site.mjs gabarits/installation-electrique-d05` (24 pages,
  `dist/gabarits/installation-electrique-d05/`, non commité).
- Contrôles statiques : noindex et mention KYW sur les 24 pages, aucun tiret cadratin, aucun lien local manquant.
- Aucun contrôle navigateur fait (réservé à la phase 3) : mise en page jamais vue à l'écran.
- Pages : `/`, `/eclairage/`, `/domotique/`, `/realisations/` + 12 fiches, `/devis/`, `/contact/`, `/faq/`, `/garanties/`,
  `/zone/`, `/conformite/`, `/services/` (les 16 services, tarifs, méthode borne, engagements), `404`.
- Signature statique en place : `Ligne.astro` (SVG + points, relevé vérifié sur les 6 photos), `Fil.astro` entre les
  sections. Points dans `lignes` de `src/data/site.ts`, textes dans `copie`.
- Photos : variantes `-640` / `-960`, recadrage mobile 4:5 `cour-mobile` (x 35 à 80 % de la source, trois appliques),
  `og.jpg` et favicon. Polices Boska et Satoshi dans `public/fonts/`. Pas de préchargeur.

## Phase 2 (signature et mouvement) : faite le 23/12/2026

- Détail dans `DESIGN.md` § « Mouvement réalisé ». Code : `src/motion/ligne.ts` (canvas, fils, chapitre épinglé,
  rangée pilotée), `src/motion/setup.ts` (transition), fin de `src/styles/base.css` (bloc « Phase 2 »).
- Vérifié par captures ciblées (port 4508, Playwright du dépôt, scripts dans le scratchpad) : tracé de l'ouverture à
  0,7 s et complet à 3 s (4 points allumés sur 4), fil dévoilé, chapitre épinglé (photo sombre puis allumée), rangée de
  bout en bout (dernière fiche à 48 px du bord droit à 1440), focus clavier de la 6e fiche ramené à l'écran, accordéon
  animé, transition vers `/eclairage/` avec ligne d'en-tête tracée, 390 px (ligne mobile, carrousel, débordement 0),
  reduced motion (SVG statique). 0 erreur console.
- Comparé à la capture étalon ifilighting : composition et typographie tiennent ; retiré un accessoire (décalage du
  texte du chapitre). Build OK (24 pages).

## Pièges

- Les cases qui portent une ligne doivent garder le ratio de l'image ; `Lieux.astro` recalcule les points pour son
  recadrage 3:4 (`object-fit: cover`). Changer une photo = relever ses points.
- Le site du client ne nomme que l'applique TEKNA ; aucune certification (marqué « illustratif ») ; garantie publiée
  pour le câblage structuré seulement ; années et communes des projets inconnues sauf Annevoie.
- `pnpm-lock.yaml` a changé avec le nouveau paquet : à commiter par la clôture.
- Les `[data-ligne]` du chapitre ne sont pas tracées par le scrub générique en desktop (pilotées par le chapitre).
  Ne pas remettre de `stroke-dasharray` sur un SVG en `vector-effect: non-scaling-stroke` (pointillés).
- La rangée desktop passe en `overflow: visible` seulement sous `:where(.js.motion)` + min-width 1024 ; la section
  `.section--rangee` est en `overflow: clip`.

## Phase 3 (QA) : faite le 23/12/2026

- Corrections, contrôles et restes dans `RAPPORT.md` ; `FICHE.md` et `apercu.png` écrits. `dist/` reconstruit, non commité.
