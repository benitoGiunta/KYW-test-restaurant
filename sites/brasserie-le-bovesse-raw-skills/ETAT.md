# ETAT · brasserie-le-bovesse-raw-skills · fin de phase 2 (construction-2)

## Fait (phase 1)
- Direction « Le plateau du garçon » (logo `00-logo.png` + `07-serveur-plateau.jpg`), DESIGN.md linté, PLAN-SECTIONS.md, 5 pages (accueil, carte 108 lignes, terrasse & véranda, infos, 404), og.png, favicons, `verifier-livraison.mjs`. Détail : historique de ce fichier dans la phase 1 et DESIGN.md.

## Fait (phase 2)
- Skills Emil Kowalski (`emilkowalski/skills` @ 3ee2f06) copiées dans `~/.claude/skills/` et appliquées (voir DESIGN.md, « Mouvement (phase 2) »).
- `src/styles/mouvement.css` (importé dans `Base.astro`) :
  - entrée de l'accueil : Cartouche qui se lève, assiette posée sur le Plateau (rotation, sans fondu : LCP immédiat), chapeau et actions ensuite ;
  - révélation unique au défilement (IntersectionObserver, classe `servi`) : Plateaux posés, lignes du Rail qui glissent sur le plateau penché, trait de la Virgule qui se trace ; la rangée `.service` de la carte est observée en bloc (plateaux hors champ horizontal en mobile) ;
  - signature : le Plateau s'équilibre sous le pointeur (pointeur fin seulement) ;
  - transition de page à élément partagé : `view-transition-name: plaque` sur la Cartouche du h1, 560 ms, ancien texte effacé avant le nouveau ; logo `enseigne` fixe ; `pagereveal` coupe l'entrée de l'accueil quand on y arrive par transition ;
  - survols à 2 propriétés et plus sur tous les liens (logo, nav y compris lien courant, numéro sans changement de letter-spacing), pression `scale: .97` sur les boutons, pastille de rubrique au survol ;
  - état de départ scopé par `html.motion` (posé seulement sans reduced motion) : sans JS ou en reduced motion, tout est visible ; aucune boucle.
- R16 : action « Réserver » de l'en-tête passée en contour (remplie au survol) : au plus 1 bouton plein par premier écran.
- R18 : cartouche de la page infos alignée en haut (bas du h1 à 488 px au lieu de 503).
- Build OK (`scripts/q.sh brasserie-le-bovesse-raw-skills-build node scripts/build-site.mjs sites/brasserie-le-bovesse-raw-skills`) ; `node sites/brasserie-le-bovesse-raw-skills/verifier-livraison.mjs` (depuis la racine) : R19 complet, polices 56,7 Ko.
- Mesures ciblées Playwright (script hors dépôt) : 390×844 et 1440×900 sur 5 pages : logo, image, CTA au premier écran ; scrollWidth exact ; 0 élément caché après défilement ; reduced motion : 0 caché ; 74 liens survolés, 0 sous 2 propriétés. CONTROLE.md mis à jour (R10, R16, R17, R18, R19).

## Reste (phase 3)
- Captures 1440/390 de chaque page (agent captures), relecture R20, mesures section C restantes (R3, R4, R5, R8 contrastes, R9, R11 hauteur mobile, R22 à 768/1280 et 390 → 800 → 390), CONTROLE.md complet.
- À regarder en capture : page infos à 390 (bas du h1 à 581 px, premier écran long mais non coupé) ; chevauchement `.scene__texte` (−12 %) ; cartouche de la véranda à 1024-1280 px ; ovale du plateau garni à 1024 px ; textes du plan SVG en mobile ; frames du morph de la plaque (Playwright ne saisit que l'état final : vérifier dans un vrai navigateur si besoin).

## Décisions et hypothèses
- Pas de CTA collant en mobile : restaurant à table (réservation), l'en-tête sticky porte déjà « Réserver ».
- Pas d'animation d'ouverture des rubriques (`::details-content`) : les rubriques s'ouvrent par JS au chargement en bureau, risque de décalage au premier rendu.
- Pas de filtre de carte ajouté (familles repliables + index collant suffisent, R11) ; pas de pastille « aujourd'hui » (hors périmètre R14 sans statut calculé).
- `pnpm-lock.yaml` : ne pas commiter.
