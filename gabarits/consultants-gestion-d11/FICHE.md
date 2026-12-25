# Gabarit consultants-gestion-d11 « Cinq temps »

## Pour qui
Cabinet qui vend une manière d'accompagner plus qu'un catalogue (segment démontrable : transmission). Gamme G1.
Parcours principal : V1, demander un entretien ; secondaire : V5, demander une proposition.

## Sections
- Accueil : question fixe « Où en est votre projet ? » et les cinq temps de la méthode qui basculent, rail des temps franchis (signature), approche et associés, expertises
  (transactions, conseil financier), dirigeants accompagnés, équipe, invitation à l'entretien.
- /expertises (question fixe, réponse qui bascule), 8 fiches (question, déroulé en deux temps, repère, méthode,
  interventions, registre, expertises voisines).
- /etudes-de-cas (contexte, rôle, suite), /cabinet (identité, méthode en cinq temps, équipe), /contact, /proposition, 404.

## Composants
Socle : EnTete, Formulaire, FilAriane, PiedSite, Personne, Photo, SEO, pied KYW. Propres : Portrait,
`motion/atouts.ts` (volets épinglés ou liste), `motion/crans.ts` (bascules intérieures), `data/reperes.ts`
(texte générique du métier par expertise, sans fait).

## Limites
- La signature repose sur les cinq temps de `methode` (titres) et leurs gloses : sans méthode en étapes, ce gabarit
  n'est pas à choisir. Les atouts (`cabinet.atouts`) sont sur /cabinet, en intertitres avec preuve.
- Volets épinglés seulement à partir de 1024×680 et si la section tient dans la fenêtre ; sinon liste.
- Cinq fiches expertises restent courtes (matière du dossier).
- Portraits bornés à 320 px.

## Données consommées
`cabinet` (nom, téléphone, adresse, présentation, approche, atouts_intro, atouts, invitation, identité légale),
`expertises[]` (nom, résumé, problèmes, déroulé), `methode[]`, `references[]` (client, contexte, intervention,
résultat), registre des opérations, `consultants[]` (nom, rôle, parcours, contacts, portrait),
`honoraires.premier_entretien.cout`, bureaux. Matière générique : `exemples.json`.

## Champs null et blocs masqués
- `formations`, `temoignages`, `faq` : vides dans le dossier, aucun bloc.
- Consultant sans parcours : ligne réduite au portrait et aux contacts.
- Cas sans résultat (R-Medic compris) : la partie « Ce qui a suivi » disparaît quand le champ manque.
- Expertise sans déroulé : pas de bloc « Deux temps ».

## Exclusions de la règle « valeurs absentes des données »
Compteurs de position (1/5, 1/2) : numéros d'ordre, aucune donnée.

## Segments non démontrables
Tout autre métier de conseil : la structure (phrase et compléments, expertises par question, cas en trois temps)
se réutilise en remplaçant `src/data/site.ts` et `reperes.ts`.
