# avocats-d03 « Barème en disques »

## Pour qui
- Cabinet qui publie son barème d'honoraires et veut l'assumer. Gamme G1.
- Segments : entreprise et PME, patrimoine immobilier, dommage corporel.
- Ambiance : nette, transparente, calme.
- Parcours principal V2 (saisir le montant en jeu, repérer la tranche, demander le calcul) ; secondaires V1 et V6. Conversion en un clic depuis chaque page.

## Pages (22)
Accueil, honoraires, matières et 9 fiches, avocats et 5 fiches, exposer son dossier, contact, mentions, 404.

## Sections
Pesée (cinq disques), portrait à encoche, « Trois façons de compter », « Ce qui s'ajoute », phrase à compléter avec mini pesée, matières en disques, équipe en disques, situations et FAQ par matière.

## Composants
`Pesee`, `Phrase`, `Disques`, `Portrait`, `Photo`, `Comptes`, `Entete`, `Header`, `Footer`. Bornes du barème lues dans les libellés publiés (`src/lib/bareme.ts`). Contenu dans `src/data/site.ts`.

## Limites
- La signature suppose un barème par tranches publié. Sans barème, choisir un autre gabarit.
- Les lois de taille sont prévues pour cinq tranches ; un autre nombre demande de revoir les diamètres.
- Aucun total ni méthode de calcul n'est affiché (relève de la convention d'honoraires).
- Portraits en niveaux de gris ; une personne sans photo s'affiche avec ses initiales.

## Données exigées
Barème par tranches (bornes et taux), taux horaire et frais, liste des matières (résumé, situations), équipe (nom, rôle, portrait), adresse, téléphone, horaires au format « 08h30 à 17h30 », numéro TVA, barreau.
