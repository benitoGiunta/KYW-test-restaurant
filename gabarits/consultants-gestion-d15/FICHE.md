# Fiche gabarit · d15 « L'arche qui s'ouvre »

## Pour qui
- Profil : boutique de cession et de finance d'entreprise qui veut la retenue d'une banque d'affaires.
- Segments démontrables : transmission, finance et contrôle de gestion (gamme G1, mouvement M2).
- Parcours : principal V1 (demander un entretien), secondaire V2 (proposition de mission).

## Pages (15)
Accueil (ouverture en arche, deux familles d'expertises, cinq cessions, associés, entretien), `/expertises` et huit
fiches, `/etudes-de-cas` (cas et registre des transactions), `/cabinet`, `/contact`, `/proposition`, 404.

## Composants propres
`Arche.astro` (image, texte, pleine prune, vide), `motion/arche.ts` (signature scrubée, bureau seulement). Socle
restylé : en-tête, formulaires, portraits, fil d'Ariane, pied (KYW).

## Données consommées
`cabinet` (nom, adresse, téléphone, bureaux, approche, atouts, méthode, chiffres, invitation, identité BCE),
`familles_services`, `expertises`, `references`, registre des transactions, `ressources`, `consultants` (portraits).
Textes propres au gabarit : `data/voix.ts`, `reperes.ts`, `temps.ts`, `questions.ts`.

## Champs absents qui masquent un bloc
- Portrait de l'associé de l'ouverture (`consultants`, id `david-franeau`, sinon premier associé) : arche sans image.
- Moins de deux autres associés : la phrase de l'accueil est à réécrire (`data/voix.ts`, constantes des nombres).
- `cabinet.approche`, `cabinet.contact_invitation`, `cabinet.chiffres` : bloc absent.
- Cas sans résultat (R-Medic) : pas d'issue affichée.

## Limites
- L'arche dépend d'un portrait sur fond clair, assez haut ; l'identifiant du visage est écrit dans `pages/index.astro`.
- Entre 1024 et 1279 px, l'arche finale est bornée en largeur pour laisser la colonne de l'approche.
- Cinq fiches d'expertise restent sous 300 mots, faute de matière publiée.
- Aucune exclusion de la règle « valeurs absentes des données ».

## Structures prêtes pour un segment non démontrable
Familles d'expertises (organisation, RH : ajouter une famille et ses fiches), registre et cas réutilisables.
