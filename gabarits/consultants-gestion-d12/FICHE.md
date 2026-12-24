# Gabarit consultants-gestion-d12 « Roadshow »

## Pour qui
Cabinet de finance d'entreprise qui accompagne levées de fonds et ouvertures de capital (segments démontrables :
finance et contrôle, transmission). Gamme G2. Parcours principal : V2, demander une proposition ; secondaire : V1,
demander un entretien. Mouvement M1.

## Sections
- Accueil : h1 et appel collés à gauche, rangée de douze planches à faire glisser (sept temps de la levée, quatre
  levées du registre, « Votre levée » ; signature : planche roadshow en accent), « À côté de la levée » (transactions et
  conseil financier), trois associés, invitation à l'entretien avec les atouts.
- /expertises (tête à planche d'index, deux rangées : transactions, conseil financier), 8 fiches (déroulé en planches ou
  planche unique, premier échange, dossiers racontés, registre, fil de la mission, sujets voisins).
- /etudes-de-cas (rangée des 9 cas, registre des opérations), /cabinet (identité, méthode en cinq planches, rangée des
  consultants, bureaux, publications), /contact (formulaire V1, bureaux), /proposition (formulaire V2 en trois planches),
  404 (planche « 00 »).

## Composants
Socle : EnTete, Formulaire, Faq, FilAriane, PiedSite, Personne, Photo, SEO, pied KYW. Propres : `Rangee.astro`
(scroll-snap, glisser, boutons, flèches, index), `TeteCollection.astro`, `Entrees.astro`, `Portrait.astro`,
`data/planches.ts` (textes et découpage des déroulés).

## Limites
- La signature repose sur un déroulé détaillé de levée de fonds : sans `expertises[levee-de-fonds].deroule`, ce gabarit
  n'est pas à choisir.
- Sans au moins une quinzaine d'opérations publiées, le registre et les fiches se vident : changer de gabarit.
- Cinq fiches expertises restent courtes (matière du dossier).
- Portraits bornés à 320 px.
- En mouvement réduit, les planches passent en grille et les commandes sont masquées.

## Données consommées
`cabinet` (nom, téléphone, adresse, présentation, approche, atouts_intro, atouts, invitation, identité légale, fondation,
affiliations, partenaires, bureaux), `expertises[]` (nom, résumé, problèmes, déroulé), `methode[]`, `references[]`,
`transactions[]`, `consultants[]` (nom, rôle, parcours, contacts, portrait), publications,
`honoraires.premier_entretien`. Matière générique : `exemples.json`.

## Champs null et blocs masqués
- `cabinet.email` : aucun e-mail général affiché. `cabinet.adresse.geo` : pas de carte ni de coordonnées.
- `consultants[].parcours`, `.telephone`, `.linkedin`, `.email` : la ligne disparaît de la planche du consultant.
- `expertises[].duree_type`, `.format` et `methode[].duree`, `.livrable` : aucune durée, format ni livrable affiché.
- `methode[].description` : phrases génériques d'`exemples.json` sous les titres de la méthode.
- `references[].citation`, `.taille`, `.province` : aucune citation ni taille d'entreprise ; `.resultat` absent : la
  partie correspondante disparaît.
- `transactions[].role` : titre et secteur seulement quand le rôle manque.
- `honoraires` (méthode, diagnostic, jour, succès, durée d'entretien, TVA) : aucun prix ni durée ; seul
  « sans engagement ».
- `formations`, `temoignages`, `faq` vides : aucun bloc.

## Structures prêtes pour un segment non démontrable
Les planches de fiche (`/expertises/[id]`) acceptent tout déroulé ajouté au dossier, et les rangées tout nouveau cas
ou toute nouvelle opération.

## Exclusions de la règle « valeurs absentes des données »
Numéros de planche (00 à 12, « Temps 1 sur 5 », « Planche 04 sur 08 ») : numéros d'ordre, aucune donnée.
