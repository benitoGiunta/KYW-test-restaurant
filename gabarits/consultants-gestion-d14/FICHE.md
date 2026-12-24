# d14 · Place des Célestines

## Pour qui
Cabinet de conseil (transmission d'entreprise et finance) à plusieurs bureaux, qui joue la proximité : siège nommé en
titre, sept communes sur une ligne. Segments démontrables : transmission, finance et contrôle. Parcours : trouver son
bureau (ligne de l'accueil ou /contact), puis demander un entretien (V1, bureau prérempli) ou une proposition (V2).

## Sections
- Accueil : h1, ligne des bureaux avec grand panneau (épinglée dès 900 px, liste verticale en dessous), opérations,
  chiffre FUSACQ déclaré par le cabinet, deux familles de services, associés, affiliations, entretien.
- /expertises et 8 fiches, /etudes-de-cas (9 cas, registre de 28 opérations), /cabinet (méthode, atouts, onze personnes),
  /contact (V1), /proposition (V2), 404.

## Composants propres
`LigneBureaux.astro`, `motion/ligne.ts`, `Plaque.astro` (plaque de station en tête des pages ; au-delà de quatre
stations, noms sur deux rangs alternés), `Panneaux.astro` (/contact), `Ligne.astro`, `Operation.astro`.

## Données consommées
`cabinet` (nom, adresse, téléphone, bureaux, invitation, atouts, approche), `expertises[]`, `references[]`,
`consultants[]`, `honoraires.premier_entretien.cout`, `methode[]`, affiliations et partenaires (voir `src/data/`).

## Champs `null` qui masquent ou recomposent un bloc
- Bureau sans téléphone propre : la plaque et la station n'affichent que l'adresse.
- Bureau sans nom distinct de la commune : ligne de région absente (vide de plaque assumé).
- Expertise sans déroulé : ligne des cinq temps de la méthode ; sans cas ni opération : bloc absent.
- Portraits bornés à `largeur_max` : plus petits pour les fichiers de faible résolution.

## Limites
- Avec un seul bureau, la signature perd son sens (une station seule existe : variante `seule` de la plaque).
- Les noms de stations de l'accueil sont dimensionnés pour sept communes ; au-delà, revoir la ligne.
- Segments non démontrables par le dossier : RH, organisation (les expertises sont une liste, à remplacer).
- Contrôle « valeurs absentes des données » : aucun chiffre en dur ; « Station k sur 4 » et les compteurs de cas et
  d'opérations sont des numéros d'ordre ou des décomptes calculés.
