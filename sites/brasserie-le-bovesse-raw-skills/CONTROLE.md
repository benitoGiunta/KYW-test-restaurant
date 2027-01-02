# Contrôle R1 à R22 · phase 3 (QA)

Mesures Playwright sur dist/ : 5 pages x 390, 768, 1024, 1280, 1440 (reduced motion, après défilement) ; planches et audit de l'agent captures (QA-build.md).

| n° | État | Preuve / reste |
|---|---|---|
| R1 | tenu | captures 1440/390 : Cartouche, Plateau, Virgule visibles comme composants. |
| R2 | tenu | motifs rendus conformes à PLAN-SECTIONS.md (scène, rail, plateau garni, jetons, plan) ; filtre ajouté en tête de la carte. |
| R3 | tenu | captures 1440 : aucune colonne vide de plus de 200 px au premier écran (404 : carte centrée, voulue). |
| R4 | tenu | h1 accueil 103,7 px à 1440. |
| R5 | tenu | srcset porté à 1920 px (natif) sur les grandes photos ; affichage max 1280 px ; 0 image sous 1,5x aux 5 largeurs. |
| R6 | tenu | capture : assiette de grillades en couleur au premier écran de l’accueil. |
| R7 | sans objet | photos de plats disponibles. |
| R8 | tenu | 0 texte de contenu sous 15 px (hors pied KYW) ; plan SVG mobile porté à environ 15,6 px ; axe (agent captures, accueil et carte) : 0 violation. |
| R9 | tenu | captures : 3 fonds plus ambre, alternance ; liseré parasite au-dessus du pied (carte) supprimé. |
| R10 | tenu (mesure) | `src/styles/mouvement.css` : entrée accueil (plaque qui se lève, assiette posée au plateau), révélation unique par IntersectionObserver (plateaux, rail, virgules), signature « plateau en équilibre » sous le pointeur, transition de page `view-transition-name: plaque` (cartouche du h1, 560 ms, ancien texte effacé en 200 ms avant le nouveau). Survols : 74 liens testés sur accueil, infos, carte, 0 sous 2 propriétés (pied KYW exclu, intact). Reduced motion : classe `motion` absente, 0 élément caché. Après défilement complet : 0 élément caché sur les 5 pages × 2 largeurs. Transition capturée image par image (accueil → carte) : aucune superposition lisible. |
| R11 | tenu | 102 lignes : details, filtre « Chercher un plat » (testé « boeuf » : 2 lignes, état restauré), index collant ; hauteur mobile 3 872 px. |
| R12 | tenu | script : 0 prix de donnees.json absent de carte/index.html. |
| R13 | tenu | 5 assiettes nommées avec prix sur l'accueil. |
| R14 | tenu avec réserve | « La cuisine tourne en continu » devenu « La brasserie reste ouverte en continu » ; horaires contradictoires selon les sources (donnees.json, manques) : à valider avec le client. |
| R15 | tenu | horaires en tableau sur infos seulement, phrase au pied. Relecture visuelle des textes faite en phase 3. |
| R16 | tenu (mesure) | numéro géant une fois (infos) ; logo réel dans l'en-tête sticky ; Instagram mis en avant ; action d'en-tête en contour (remplie au survol) : au plus 1 bouton plein par premier écran (mesuré, 5 pages × 2 largeurs). Pas de CTA collant mobile (restaurant à table, pas de commande) : l'en-tête sticky porte « Réserver ». |
| R17 | tenu | planches et captures 390 : marque, image et CTA dans le premier écran. |
| R18 | tenu (mesure) | 1440×900, bas du h1 : carte 360, maison 470, infos 488 (cartouche alignée en haut), 404 430 px. |
| R19 | tenu | `node sites/brasserie-le-bovesse-raw-skills/verifier-livraison.mjs` (depuis la racine du dépôt) : liste complète, polices 56,7 Ko. |
| R20 | tenu | relecture pleine page 1440/390 des 5 pages ; corrigés : plan en mobile, « Jours fériés », liseré du pied. |
| R21 | tenu | vérifié par `verifier-livraison.mjs` (0 glyphe) ; icônes par `Fleche.astro`. |
| R22 | tenu | 390, 768, 1024, 1280, 1440 : scrollWidth = largeur, aucun élément au-delà du bord. Aller-retour 390-800-390 non rejoué (mise en page en CSS). |
