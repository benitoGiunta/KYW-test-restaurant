# ETAT : sushi-world-namur-portfolio (phase 1 sur 3, construction-1)

## Fait
- Gabarit choisi : **collage** (matrice dans DESIGN.md). Copié, `node_modules`/`dist` retirés, package renommé.
- `src/data/site.ts` réécrit depuis le dossier ; carte complète (286 articles, 9 catégories) dans `src/data/carte.json` (tirée de donnees.json, descriptions nettoyées).
- Tokens : palette fuchsia / wasabi / saumon / blanc rosé. Favicon et OG image faits.
- 19 photos WebP dans `public/photos/` (hero en 640/960/1400).
- Pages : accueil, carte, livraison, maison, réservation, 404 (agenda, privatisation, histoire supprimées ; équipe et avis retirés).
- Build OK (`scripts/q.sh build node scripts/build-site.mjs sites/sushi-world-namur-portfolio`), `dist/sushi-world-namur/portfolio/` généré, liens et assets internes vérifiés, noindex et mention KYW présents, aucun tiret cadratin.

## Reste (phases 2 et 3)
- QA navigateur : captures desktop/mobile, `scrollWidth`, clics réels sur l'en-tête, bas de page en 1440, reduced motion.
- Vérifier le hero (photo paysage 1400x768 sous les 3 cases), la grille `.formules` (4 cartes dans une colonne split), la page carte (très longue, 286 lignes), les photos portrait en `damier__photo` (ratio).
- Loader/logo : nom en 3 mots OK ; case `[data-logo-section]` à vérifier sur pages courtes (livraison, maison).
- Commentaires de `src/motion/setup.ts` mentionnent encore tasse/brunch/privatisation (cosmétique) ; `data-derive` sans cible, sans effet.
- Police Caslon à reconsidérer ; `pnpm index` et commit des dist pas faits (build seulement).

## Décisions et hypothèses
- Dimanche : « fermé (à confirmer) », aucun créneau publié en JSON-LD. Zenchef rid=379530 marqué « à confirmer » sur la page réservation. E-mail = adresse générale de l'enseigne, indiquée comme telle.
- Aucun avis, aucun GPS (geo `null`, pas de lien carte), aucune équipe : rien d'inventé. « La maison en chiffres » = 286, 9, 8, 2007, tous sourcés.
- Histoire locale : post-it « à compléter » (placeholder). Livraison : zone, frais, délais marqués à confirmer.
- Photos : 07 écartée (licence pexels) ; le hero 03 a aussi un nom pexels : licence à confirmer.
- `gabarits/UTILISATION.md` non modifié (protégé) : ajouter la ligne `collage | sushi-world-namur`.
- Placeholders : histoire locale, statut franchise, prix Namur, zone de livraison, lien Zenchef, dimanche.
