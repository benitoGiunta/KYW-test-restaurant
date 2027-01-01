# ETAT · de-vous-a-nous-raw-skills · fin de phase 1 (construction-1, 01/01/2027)

## Fait
- Direction « La couverture » (objet : couverture noire du menu, cartouche doré de biais, `photos/19-menu-couverture.jpg`) : `DIRECTION.md` (audit observations / hypothèses, 3 directions, grille de choix).
- `DESIGN.md` : front matter DESIGN.md (couleurs, typo, composants), principes, palette avec fichiers photo, Josefin Sans + Newsreader (52,4 Ko, auto-hébergées, préchargées), 5 composants de l'objet (cartouche, fil courant, angle d'or, couverture laquée, page intérieure), table photo → emplacement, R1–R22 en Do's/Don'ts, « Outils raw-skills » (O2, O3, O6, O8, O10 retenus ; autres écartés avec raison).
- `PLAN-SECTIONS.md` : motifs par page, formes exclusives, R11/R13/R15/R16.
- Pages : accueil (scène couverture + Menu Dégustation O6 + bande O3 + fresque + assiettes + appel), carte (vedette, entrées, plats, desserts, ardoise des bulles, nav collante), maison (O10, deux dates 2000/2005, objet entier, enfilade de 6 espaces), infos (numéro géant unique, grille jours × services sans heures, plan stylisé SVG, Google Maps), 404 de marque.
- Données : `src/data.ts` importe `donnees.json` ; notes « à confirmer » retirées des libellés ; heures précises, note, Bib Gourmand, 13,5/20 non affichés (R14).
- Build OK (`scripts/q.sh … node scripts/build-site.mjs sites/de-vous-a-nous-raw-skills`) ; `verifier-livraison.mjs` : R19 complet. Images AVIF/WebP (`fallbackFormat="webp"`).
- Contrôle rapide (Playwright, serveur python lancé et tué par le script) : scrollWidth = largeur sur les 4 pages en 1440 et 390 ; h1 101 px (accueil) et 89 px (intérieures) à 1440 ; h1 intérieurs à 175 px du haut.

## Reste (phases 2 et 3)
- R10 mouvement : entrée du cartouche (rotation -8° qui se pose), filet qui se trace au défilement, cartouche qui se redresse au survol, view-transition sur h1, coupure reduced-motion.
- Vérifier en capture : h1 de la carte (« ARRIVAGES » dans le cartouche à 1440 après passage en 6fr/6fr), fil courant vertical qui passe sur la photo des ouvertures, lisibilité de « Menu Dégustation dès 45 € » sur la photo du héros accueil (ajouter un fond), premier écran mobile 390×844 (CTA visible à ~700 px).
- CONTROLE.md (tableau R1–R22 + relecture R20) non écrit : à faire après les captures complètes.
- Socle D non téléchargé (Refero, design.md lint/export, web-typography, Modern Web Guidance, Emil Kowalski) faute de budget : lint `npx @google/design.md lint DESIGN.md` et export des variables à faire en phase 2.
- Relecture orthographique automatique du texte rendu (R15).

## Décisions / hypothèses
- Horaires : seuls jours et services (midi/soir) affichés, tirés de la présence de 12:/19: dans donnees.json ; heures « au téléphone ».
- Réservation = téléphone (RestoBookings sans URL). E-mail et Facebook en canaux secondaires.
- Photos écartées : 06, 07, 20 (ardoise, rendue en texte), 21 (logo, utilisé en en-tête détouré en or : `public/logo-or.webp`).
- og:image composée par PIL (`public/og.png`, 1200×630) : à recomposer proprement en phase 3 avec les vraies polices.
- `pnpm install --filter` a modifié `pnpm-lock.yaml` : jamais commité.
