# ETAT · de-vous-a-nous-raw-skills · fin de phase 3 (construction-3, 01/01/2027)

## Fait
- Direction « La couverture » (objet : couverture noire du menu, cartouche doré de biais, `photos/19-menu-couverture.jpg`) : `DIRECTION.md` (audit observations / hypothèses, 3 directions, grille de choix).
- `DESIGN.md` : front matter DESIGN.md (couleurs, typo, composants), principes, palette avec fichiers photo, Josefin Sans + Newsreader (52,4 Ko, auto-hébergées, préchargées), 5 composants de l'objet (cartouche, fil courant, angle d'or, couverture laquée, page intérieure), table photo → emplacement, R1–R22 en Do's/Don'ts, « Outils raw-skills » (O2, O3, O6, O8, O10 retenus ; autres écartés avec raison).
- `PLAN-SECTIONS.md` : motifs par page, formes exclusives, R11/R13/R15/R16.
- Pages : accueil (scène couverture + Menu Dégustation O6 + bande O3 + fresque + assiettes + appel), carte (vedette, entrées, plats, desserts, ardoise des bulles, nav collante), maison (O10, deux dates 2000/2005, objet entier, enfilade de 6 espaces), infos (numéro géant unique, grille jours × services sans heures, plan stylisé SVG, Google Maps), 404 de marque.
- Données : `src/data.ts` importe `donnees.json` ; notes « à confirmer » retirées des libellés ; heures précises, note, Bib Gourmand, 13,5/20 non affichés (R14).
- Build OK (`scripts/q.sh … node scripts/build-site.mjs sites/de-vous-a-nous-raw-skills`) ; `verifier-livraison.mjs` : R19 complet. Images AVIF/WebP (`fallbackFormat="webp"`).
- Contrôle rapide (Playwright, serveur python lancé et tué par le script) : scrollWidth = largeur sur les 4 pages en 1440 et 390 ; h1 101 px (accueil) et 89 px (intérieures) à 1440 ; h1 intérieurs à 175 px du haut.

## Fait en phase 2
- Skills Emil Kowalski (emil-design-eng, improve-animations, choreograph, fix-layout-shift) téléchargées dans `~/.claude/skills/` (@3ee2f06) et appliquées : courbes, durées, timeline, un seul niveau d'entrée par conteneur. Détail dans DESIGN.md § Mouvement.
- R10 : entrée accueil (la couverture se pose de biais, filet or tracé, photo qui s'ouvre), entrée des pages intérieures (filet tracé autour du h1), révélations au défilement (angle d'or, cartouches, panneau crème), signature (la couverture se redresse au survol/focus et au défilement du héros), transition de page à élément partagé (cartouche du h1, 600 ms, contenu ancien sorti avant l'entrée du nouveau ; `pagereveal` pose `html.vt` pour ne pas rejouer l'entrée), index de la carte qui suit la lecture. Reduced motion : tout coupé, cartouche fixe à -8°. Sans JS : rien de caché (`.trace-on`).
- Survols à 2 propriétés ou plus sur tous les liens (contrôle Playwright : 0 écart réel ; « Toute la carte » signalé à tort pendant la révélation du panneau, vérifié ensuite : fond + encre + interlettrage).
- Finitions : fond laqué sous « Menu Dégustation dès 45 € » et sous le fil courant vertical du héros ; « Montigny-le-Tilleul » insécable ; héros mobile à 46svh (CTA à 773 px sur 844, h1 412–651).
- Contrôles (Playwright, serveur python PID noté puis tué) : scrollWidth = largeur à 390, 768, 800, 1280, 1440 sur les 4 pages ; h1 jamais coupé au pli ; 0 erreur console ; reduced motion : 0 élément à opacité 0. Build OK, `verifier-livraison.mjs` : R19 complet (polices 52,4 Ko) ; 0 glyphe d'icône Unicode (R21).
- `npx @google/design.md lint DESIGN.md` : 0 erreur, 9 avertissements (sous-jetons borderColor/borderWidth, couleurs non référencées par un composant, pas de « primary » ni « spacing ») ; laissés.

## Phase 3 (QA) : terminée
- CONTROLE.md (R1–R22 + R20) et RAPPORT.md écrits ; 4 défauts corrigés ; og:image recapturée ; twitter:card.
- Piège : `.photo{height:100%}` étire toute image à ratio ; ajouter `height:auto` là où `aspect-ratio` doit commander.
- Reste possible : varier l'ouverture des pages intérieures (R2) ; non publié.

## Décisions / hypothèses
- Horaires : seuls jours et services (midi/soir) affichés, tirés de la présence de 12:/19: dans donnees.json ; heures « au téléphone ».
- Réservation = téléphone (RestoBookings sans URL). E-mail et Facebook en canaux secondaires.
- Photos écartées : 06, 07, 20 (ardoise, rendue en texte), 21 (logo, utilisé en en-tête détouré en or : `public/logo-or.webp`).
- og:image : capture de l’accueil (`public/og.png`, 1200×630).
- `pnpm install --filter` a modifié `pnpm-lock.yaml` : jamais commité.
