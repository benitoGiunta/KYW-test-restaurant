# Contrôle R1 à R22 · état à la fin de la phase 2 (mesures ciblées Playwright, sans shoot complet)

Phase 1 : contrôles par build, script et lecture du code. Captures et mesures Playwright en phase 3 (section C de regles.md).

| n° | État | Preuve / reste |
|---|---|---|
| R1 | tenu (code) | Cartouche, Plateau, Virgule présents sur les 4 pages + 404 (Cartouche) ; à prouver sur capture. |
| R2 | tenu (plan) | PLAN-SECTIONS.md : ouverture propre et forme exclusive par page. |
| R3 | à mesurer | scène pleine hauteur, chevauchement cartouche / plateau. |
| R4 | à mesurer | h1 7,2 vw ≈ 104 px à 1440. |
| R5 | tenu (code) | srcset ≤ 1280 px (source 1920 / 1,5), meilleure photo au héros ; table dans DESIGN.md. |
| R6 | tenu (code) | héros accueil = 13-plat-grillades. |
| R7 | sans objet | photos de plats disponibles. |
| R8 | tenu (code) | Zodiak / Switzer, textes ≥ 15 px, 5 niveaux. Contrastes à mesurer. |
| R9 | tenu (code) | 3 fonds + ambre, grain sur les noirs, Virgule entre fonds. |
| R10 | tenu (mesure) | `src/styles/mouvement.css` : entrée accueil (plaque qui se lève, assiette posée au plateau), révélation unique par IntersectionObserver (plateaux, rail, virgules), signature « plateau en équilibre » sous le pointeur, transition de page `view-transition-name: plaque` (cartouche du h1, 560 ms, ancien texte effacé en 200 ms avant le nouveau). Survols : 74 liens testés sur accueil, infos, carte, 0 sous 2 propriétés (pied KYW exclu, intact). Reduced motion : classe `motion` absente, 0 élément caché. Après défilement complet : 0 élément caché sur les 5 pages × 2 largeurs. Transition capturée image par image (accueil → carte) : aucune superposition lisible. |
| R11 | tenu (code) | 108 lignes : details, index collant, plateau garni, vedette ; hauteur mobile à mesurer. |
| R12 | tenu | script : 0 prix de donnees.json absent de carte/index.html. |
| R13 | tenu | 5 assiettes nommées avec prix sur l'accueil. |
| R14 | tenu (code) | menu des fêtes conditionné à décembre ; aucun statut ouvert ; aucune mention de méthode. |
| R15 | tenu (code) | horaires en tableau sur infos seulement, phrase au pied. Relecture orthographique en phase 3. |
| R16 | tenu (mesure) | numéro géant une fois (infos) ; logo réel dans l'en-tête sticky ; Instagram mis en avant ; action d'en-tête en contour (remplie au survol) : au plus 1 bouton plein par premier écran (mesuré, 5 pages × 2 largeurs). Pas de CTA collant mobile (restaurant à table, pas de commande) : l'en-tête sticky porte « Réserver ». |
| R17 | tenu (mesure) | 390×844 : logo, image et CTA dans le premier écran sur les 5 pages ; bas du h1 : accueil 373, carte 298, maison 330, infos 581, 404 423 px ; scrollWidth 390. Capture visuelle à faire par l'agent captures. |
| R18 | tenu (mesure) | 1440×900, bas du h1 : carte 360, maison 470, infos 488 (cartouche alignée en haut), 404 430 px. |
| R19 | tenu | `node sites/brasserie-le-bovesse-raw-skills/verifier-livraison.mjs` (depuis la racine du dépôt) : liste complète, polices 56,7 Ko. |
| R20 | reste (phase 3) | relecture visuelle. |
| R21 | tenu | vérifié par `verifier-livraison.mjs` (0 glyphe) ; icônes par `Fleche.astro`. |
| R22 | à mesurer | aspect-ratio + object-position sur chaque recadrage. |
