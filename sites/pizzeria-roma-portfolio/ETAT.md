# ETAT — pizzeria-roma-portfolio (phase 1 sur 3, construction)

## Fait
- Gabarit retenu : **guinguette** (forno à égalité mais déjà utilisé) ; matrice et décisions dans DESIGN.md.
- Contenu réel : `src/data/site.ts` (identité, horaires, histoire, livraison) + `src/data/carte.json` (94 plats tirés de donnees.json par script, deux prix 33 / 50 cm pour les pizzas, Calzone 33 cm seul).
- Photos : 10 WebP (max 1800 px) + 10 carrés 640 px dans `public/photos/s/` (recadrage `sharp` attention, non vérifié visuellement).
- Pages : accueil, carte, la maison, livraison, contact, 404. Header, footer, marquee, loader adaptés ; palette orange/basilic ; 3 objets redessinés (part, Colisée, basilic) ; favicon.
- Build OK (`node scripts/build-site.mjs`), `dist/pizzeria-roma/portfolio/` écrit. noindex, KywFooter et mention Maquette présents.

## Reste (phases 2 et 3)
- Aucune QA navigateur faite : vérifier recadrages des carrés, objets du hero (positions x/y d'origine), débordements 320 à 1440, `.tailles` (légende 33 cm / maxi 50 cm alignée sur les deux prix) et `.plat__prix--vide`, cartes « Livré » (liste de quartiers dans `.carte-avis`).
- OG image encore celle du gabarit (à refaire : logo Colisée, orange) ; `public/robots.txt`.
- Clics réels d'en-tête et capture du bas de page 1440 (leçon intégrée du prompt).
- Contrastes : orange `#F26A2E` sous encre, `#C2410C` en texte, vert basilic ; marquee `.is-ouvert`/`.is-ferme` inchangés (à mesurer sur vert).
- `pnpm index` et commit des `dist/` restent à la charge de la suite ; ne pas publier.
- À reporter par la session mère (gabarits/ protégé) : `gabarits/UTILISATION.md` ligne `guinguette | pizzeria-roma`.

## Décisions et hypothèses
- Titre hero « Buon appetito ! », slogan « au centre de Namur depuis 2003 » (faits du dossier, aucun placeholder).
- Avis : aucun (notes tierces à confirmer, non verbatim) → section « Livré » (zones et seuils du site actuel).
- Aucune équipe, terrasse, privatisation, formule, e-mail ni GPS : sections retirées, `geo: null` (pas de GeoCoordinates, itinéraire par recherche d'adresse OpenStreetMap), `email` jamais affiché.
- Réservation : pas d'outil ; téléphone + lien vers le formulaire de contact du site actuel ; pas de formulaire de démonstration.
- « Allergènes : à demander à la maison » (carte) : formulation neutre, à valider ; « plats à emporter prêts à l'arrivée » vient du dossier.
- Variables CSS `--c-corail` / `--c-canard` gardent leur nom (contrat du moteur) mais valent orange / basilic.
