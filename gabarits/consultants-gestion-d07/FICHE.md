# d07 · Les quatre situations

## Pour qui
- Profil : cabinet de transmission et de finance d'entreprise qui reçoit des dirigeants arrivant avec une question
  précise (vendre, acheter, transmettre, lever des fonds).
- Segments démontrables : cession, acquisition, transmission familiale, levée de fonds, conseil financier.
- Parcours : V1 (premier entretien : accueil, fiches, `/contact`), V2 (proposition écrite, `/proposition`).

## Sections
- Accueil : bande d'encre + quatre bandes d'aplat (une par situation), conseil financier, neuf cas en trois groupes,
  chiffre FUSACQ, associés, entretien.
- `/expertises`, `/expertises/[id]` (huit fiches), `/etudes-de-cas`, `/cabinet`, `/contact`, `/proposition`, 404.

## Signature et mouvement (M1)
- Une bande choisie s'ouvre (500 ms), les autres deviennent des filets de 8 px ; flèches haut/bas, Échap ; le
  formulaire se déplace dans la bande ouverte et le besoin est prérempli.
- Fiches : bandes voisines. Entrées en cascade. Aucun mouvement au repos. Mouvement réduit : état final immédiat.
- Sans JavaScript : panneaux dépliés, formulaire en bas.

## Composants
Socle : EnTete, Formulaire, FilAriane, Faq, Horaires, Photo, Portrait, Personne, PiedSite, SEO.
Propres : Bandes, Cascade, Deroule, Entretien, `src/data/situations.ts`.

## Données consommées
Cabinet (nom, adresse, téléphone, fondation, forme, BCE, affiliations, partenaires, bureaux), consultants (nom, rôle,
photo, parcours), expertises (nom, résumé, problèmes, déroulé), références (client, secteur, année, contexte,
intervention), transactions, méthode (titres), honoraires (premier entretien).

Compteurs calculés au build : « 9 histoires d'entreprises », « Registre : 15 opérations ». « 23 transactions » et le
classement FUSACQ sont un chiffre déclaré par le cabinet, repris du dossier.

## Champs vides qui masquent un bloc
E-mail, géolocalisation, modalités, rôle des transactions non renseignées, livrables, durées, format et FAQ des
expertises, durée et livrable de la méthode, citations, photos et taille des références, barème d'honoraires,
formations, témoignages, FAQ du dossier (les questions affichées viennent d'`exemples.json`).

## Limites et segments non démontrables
- La signature suppose quatre situations principales : adapter `situations.ts` pour un cabinet qui en a moins.
- RH, organisation et formation ne sont pas couverts par ce dossier.
