# ETAT · le-servais-raw-skills · fin de phase 2 (01/01/2027)

## Fait
- Direction (DIRECTION.md) : objet directeur = l'assiette à double filet turquoise (photo 03). DESIGN.md (palette, voix, composants R1, R1-R22, outils), PLAN-SECTIONS.md.
- Site Astro de zéro : accueil, carte (217 lignes, 21 rubriques repliables, index collant), lieu (producteurs, Verrière et formules, presse), infos (cadran 24 h, numéro en grand, plan stylisé), 404 de marque.
- Données lues directement dans data/restaurants/le-servais/donnees.json (src/data.js normalise prix fr-BE, heures, téléphone).
- Polices auto-hébergées 53,6 Ko (Big Shoulders Display 800, Newsreader 400 + italique), OG 1200x630 composées, favicon, JSON-LD.
- Build OK ; verifier-livraison.mjs : OK R19.

## Fait en phase 2
- Mouvement R10 : `src/styles/motion.css` (importé après global.css) et `src/scripts/motion.js` (détail dans DESIGN.md, R10). Entrée de l'accueil, révélations liées à l'objet (filet, assiettes, frise, cadran), interaction signature « tourner l'assiette » (lettrage en arc qui suit le pointeur, ou le défilement au tactile), view transitions entre documents avec l'assiette partagée (cadran sur Venir) et le titre en fondu décalé.
- Survols à 2 propriétés ou plus sur tous les liens (contrôle Playwright : seul « Le Servais » sort à 1, faux positif, l'écart `gap` et le texte enfant ne sont pas lus par le script) ; pied KYW intact.
- Reduced motion : pas de `html.motion`, aucune animation (`getAnimations()` = 0), rien de caché, `@view-transition` désactivée.
- R16 : CTA de l'en-tête passé au contour (un seul bouton plein par écran). Pas de CTA collant mobile (brasserie avec réservation, pas de commande).
- R17 (390×844, accueil) : en-tête 0-100, photo 100-454, assiette jusqu'à 677, h1 596, adresse, « Réserver une table » 736-789. Nom à 15vw.
- Finitions : débordement horizontal à 390 px (bord courbe ±10 %) corrigé par `main { overflow-x: clip }` (accueil, lieu, infos passaient à 429 px) ; assiette de l'accueil ovale à 1440 (h1 13 rem qui débordait) : h1 106 px sur une ligne, adresse sortie de l'assiette en pastille crème sous celle-ci.
- Build OK, verifier-livraison.mjs : OK R19. Aucune erreur console. Emil Kowalski (emil-design-eng, choreograph, improve-animations) téléchargé dans le scratchpad et appliqué (courbes, pas de scale(0), propriétés nommées, :active).

## Reste (phase 3)
- Contrôle C complet (R3, R4, R5, R17 sur chaque page, R20, R22) et CONTROLE.md ; relire les captures de l'agent « captures ».
- Vérifier la transition de page image par image sur lieu → infos (assiette → cadran, tailles très différentes).
- Carte : « Tous les mardis, la bolo à 12 € » est écrit en dur dans carte.astro (vérifier face à donnees.json).
- Socle D non lancé : Refero, DESIGN.md lint/export, web-typography, Modern Web Guidance.
- Inner pages à 390 : le seul CTA du premier écran est le « Réserver » au contour de l'en-tête (h1 à 304 px, photo visible) : à juger en R17.

## Décisions et hypothèses
- 05-salle-veranda écartée (probable photo de stock). Pas de note TripAdvisor (1 avis).
- « 3 + 1 sur les cocktails » affiché tel quel, sans interprétation.
- node_modules/@kyw/footer : lien symbolique manuel vers packages/kyw-footer (pas de pnpm install, pas de lock).
- verifier-livraison.mjs contrôle les images citées par les pages (Astro recopie les JPEG originaux non cités dans _astro/).
- Aucun commit fait dans cette phase.
- Phase 2 : le lettrage en arc tourne pour tous les `Arc` (prop `tourne`, vrai par défaut) ; l'interaction est décorative (aria-hidden), rien ne dépend d'elle.
- Aucun commit fait dans cette phase (consigne de la passe de test).

## Phase 3 (QA) terminée
- Fait : CONTROLE.md, RAPPORT.md, corrections (blocs « QA phase 3 » en fin de global.css, infos.astro, motion.css, mention menu enfants). Build OK, verifier-livraison OK. Aucun commit.
- Reste (non bloquant) : carte mobile 6 639 px > 6 000 ; zones tactiles du pied ; rejouer R22 390/800/390.
- Pièges : `<Picture class>` met la classe sur l'img, pas sur picture ; une règle `.bloc svg` agrandit aussi les icônes de flèche (utiliser `> svg`). Les points « Reste (phase 3) » ci-dessus sont traités, sauf le socle D.

## Publication (phase test, 2027-01-01)
- Fait : rien publié. Dernier REVUE raw-skills = REVUE-3 (A_CORRIGER, F1-1 ouvert : overscroll-behavior: contain, src/styles/global.css:184, non corrigé).
- Reste : corriger F1-1 (retirer overscroll-behavior: contain, revérifier à la molette réelle), puis REVUE suivante sans F0/F1, puis publication.
- Pièges : ne pas publier tant que F0/F1 ouvert ; aucun commit ni push effectué.
