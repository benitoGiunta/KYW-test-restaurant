# d11 « Fiche à filets »

## Pour qui
Entreprise générale qui rassure par des faits officiels (inscription, capacités, équipe) des clients qui comparent
les devis. Segments visés au cahier : construction neuve sur plan, rénovation globale. Le cahier ne désigne pas de
parcours. Demande : numéros d'entreprise et capacités vérifiables avec leur source, équipe, liste d'inclus par service,
photos de chantier avec sujet et phase.

## Sections
- Accueil : h1 et photo agrafée, rubriques 01 à 06 du bordereau (services, équipe, horaires, numéro, activité, zone),
  capacités enregistrées, registre des réalisations, devis et téléphone.
- /realisations/ : registre des 9 chantiers. Fiches (9) : type, photos, services liés, même type, photos en colonne.
- /services/[id]/ (6) : inclus cochés, capacité en note, chantiers liés.
- /devis/ : formulaire en cases. /entreprise/ : fiche d'identité sourcée, capacités en regard des services, équipe,
  engagements. /zone/ : secteurs, adresse, horaires, joindre, travaux. 404 : case barrée et cases voisines.

## Signature et mouvement (M1)
Coches tracées et tampons violets posés une fois à l'entrée dans l'écran (`mouvement/Pose.astro`) ; tampon BCE statique
au premier écran. Mouvement réduit ou sans JS : tout est posé.

## Composants propres
`Feuille`, `Rubrique`, `Coche`, `Tampon`, `Agrafee`, `Registre`, `Source`, `Cloture` ; valeurs dans
`src/data/bordereau.ts`.

## Données consommées
Entreprise (nom, téléphone, e-mail, adresse, horaires, BCE, TVA, forme, début d'activité), services (nom, résumé,
inclus), réalisations (titre, texte, type, photos, sujets, phase, `nettete`), zone, champs du devis, méthode,
garanties (nom, détail, preuve), équipe, engagements, années d'expérience du fondateur.

## Champs `null` qui masquent un bloc
Commune, année, surface, durée, budget, architecte et contrainte des réalisations ; réseaux, rayon et siège de zone :
aucune case ne les attend. Sans source (`preuve`), la ligne de source disparaît.

## Exclusions de la règle « valeurs absentes des données »
Numéros de rubrique, de ligne et de pièce (01, 02…) : numéros d'ordre.

## Limites
- Le bordereau vit des faits officiels : sans numéros ni capacités, les tampons et deux sections tombent.
- Capacités liées aux services par identifiant dans `bordereau.ts` : à refaire à chaque adaptation.
- Tampons réservés à trois mentions de `garanties[0].detail` (BCE, TVA, ONSS).
- Pages courtes faute de matière (16 sous la longueur cible).
