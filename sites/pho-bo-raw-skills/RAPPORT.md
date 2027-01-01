# Rapport : pho-bo raw-skills

4 pages (accueil, carte, la boîte, infos) et une 404. Build OK, liste de livraison OK. Détail des règles : `CONTROLE.md`.

## QA : corrigé en phase 3
- Accueil : le style de la scène ne s'appliquait pas au composant enfant (classe scopée Astro) ; couvercle sous le titre au bureau, héros mobile mal composé. Même cause sur carte et la boîte.
- La boîte : photo du bobun sous « Le phở spécial » remplacée par le phở ; barquette non agrandie ; « au Rue du Président » corrigé.
- Accueil : affirmation de popularité retirée.
- Infos : nom de rue lisible sur le plan ; phrase répétée reformulée.
- Petites étiquettes mobiles agrandies ; images agrandies à 390/768 ramenées à leur largeur native.

## Réserves
- Photos sources petites : netteté limitée sur écran à haute densité (R5).
- Lint `design.md` de DESIGN.md non fait.
- `npx impeccable` non passé.

## Éléments absents (formules client)
- Livraison : pas de livraison pour le moment.
- Réservation de table : commande en ligne à emporter.
- Réseaux sociaux, e-mail, avis, histoire, équipe : non affichés.
- Aucun placeholder visible.

## Reste
`pnpm index` et publication : session de correction.
