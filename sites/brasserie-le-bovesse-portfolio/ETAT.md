# ETAT : brasserie-le-bovesse, portfolio, construction phase 1/3

## Fait
- Gabarit guinguette copié et adapté (DESIGN.md : matrice, décisions, adéquation 82 %).
- Contenu : `src/data/site.ts` + `src/data/carte.json` (12 rubriques réelles) ; photos WebP (1600 px, vignettes 640 carrées dans `public/photos/s/`), OG, favicon.
- 7 pages construites : accueil, carte (+ menu de Noël), la maison (histoire), terrasse et véranda, à emporter, réservation, 404.
- Palette sapin / or ; sections équipe, privatisation, menu unique retirées.
- `scripts/build-site.mjs` passe (dist/brasserie-le-bovesse/portfolio/). Vérif statique : noindex et mention Maquette KYW présentes, aucun reste « potes / bistronomie / quatre mains ».

## Reste (phases 2 et 3)
- QA navigateur (desktop, mobile, reduced motion, clavier), clics réels sur l'en-tête, capture du bas de page.
- Motion : vérifier la scène de table avec les nouvelles photos, la chute des objets, le marquee (« Ouvert jusqu'à minuit »).
- Contrastes réels après changement de palette (calculés, non mesurés en page) ; `.section--canard` : pastille « fermé ».
- Mettre à jour `gabarits/UTILISATION.md` (guinguette | brasserie-le-bovesse), non fait (gabarits/ interdit).
- RAPPORT.md (placeholders, shoot/audit) ; `pnpm index`, commit de dist/.

## Décisions et hypothèses
- Adresse : Avenue Gouverneur Bovesse 4F, 5100 Jambes (Namur), jamais le siège BCE. Horaires du site officiel.
- Fermeture à minuit = `24:00` (comparaison des créneaux et schema.org OK).
- Avis d'exemple conservés (marqués) faute d'avis réel ; à retirer si la revue préfère.
- Photos 02, 03, 04, 07, 08 montrent des clients : usage ambiance en vignettes carrées, pas de légende nominative.
- À emporter : modalités inconnues, aucun CTA de commande.
- Données non vérifiées : GPS (milieu de rue), horaires (Schlouk Map 9h-23h30, Cirkwi 8h-24h).
