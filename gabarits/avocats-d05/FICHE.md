# avocats-d05 « Douze juridictions »

## Pour qui
- Cabinet établi dans une ville qui intervient devant plusieurs juridictions et veut montrer son rayon d'action. Carte limitée à la Wallonie et à Bruxelles.
- Segments : particuliers et entreprises (contentieux, roulage, assurances, construction, bail, famille, pénal).
- Ambiance : papier calcaire, encre rouge de greffe, cartographique.
- Parcours : toucher un tampon, lire la fiche (distance, cour d'appel), prendre rendez-vous prérempli. Conversion en un clic depuis chaque page.

## Pages (17 construites)
Accueil (carte, liste, 12 fiches de juridiction), matières et 9 fiches, avocats, honoraires, venir, rendez-vous, mentions, 404.

## Sections
Carte aux tampons et liste, présentation et horaires, photo d'équipe, matières par public, situations et FAQ par matière, avocats, barème, formulaire de rendez-vous.

## Composants
`Carte`, `TamponG` et `Tampon`, `Panneaux` (fiches), `Onglets`, `Filet`, `Entete`, `Header`, `Footer`. Mouvement dans `src/motion/signature.ts`, géométrie dans `src/data/carte.ts`, contenu dans `src/data/site.ts`.

## Limites
- La signature suppose au moins quelques juridictions à montrer ; pour un autre périmètre, il faut refaire la carte et les ressorts.
- Distances à vol d'oiseau depuis une position approximative du cabinet ; ressorts des cours d'appel à faire relire.
- En 390 px, les tampons n'affichent que les kilomètres ; les noms sont dans la liste sous la carte.
- Formulaire sans serveur : il prépare un e-mail.
- La fermeture d'une fiche n'est pas animée.

## Données exigées
Adresse et position du cabinet, liste des juridictions avec leur cour d'appel, matières (résumé, situations, FAQ), équipe (nom, parcours, portrait), barème et frais, téléphone, horaires au format « de 08h30 à 17h30 », numéro d'entreprise.
