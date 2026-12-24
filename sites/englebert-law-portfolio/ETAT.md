# ETAT · englebert-law · portfolio · construction-2

## Fait
- Phase 1 : scaffold depuis gabarits/avocats-d04, contenu (src/data/site.ts), 12 pages, palette, photos, favicon, OG, JSON-LD.
- Phase 2 : scrub de l'accueil réglé sur les trois lignes (dernier vide ajusté à la hauteur, citation retirée sur écran bas, boutons visibles en fin de course de 1024×600 à 1920×1080) ; aparté et phrases en colonnes 9 à 12 (chevauchement avec « une cause » corrigé) ; listes qui retrouvent leur interligne (src/motion/espace.ts) ; menu mobile (Échap, clic dehors) ; erreurs et état du formulaire ; cibles 44 px ; accueil mobile : titre, présentation, boutons puis phrases ; CSS du gabarit inutile élagué.
- Vérifié : build ; 12 pages à 1440, 1280, 1024, 390 et 320 sans débordement ni erreur console ; mouvement réduit sans épingle ni contenu caché ; transitions par l'en-tête et le menu.

## Reste
- Phase 3 : captures complètes, audit, contrastes, grep déontologie final (passé en phase 2 : seules occurrences sourcées), RAPPORT.md, `pnpm index`.
- public/og.jpg : recadrage simple de la carte orange.

## Décisions et hypothèses
- Voir DESIGN.md et RAPPORT.md. Numéro principal : mobile de Me Englebert ; fixe des mentions en second.
- Coordonnées « boîte 7 » reprises des conditions générales.
- Formulaire en mailto avec mise en garde.
