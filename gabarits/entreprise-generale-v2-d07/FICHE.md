# d07 « Maison en coupe »

## Pour qui
Entreprise générale qui intervient sur toute la maison et veut aider un propriétaire à situer ses travaux.
Segments visés au cahier : rénovation globale, artisan tous travaux, rénovation énergétique. Le cahier ne désigne ni
segment démontrable ni parcours : à traiter avec le client. Signature : une maison dessinée au trait, six parties
(murs, toiture, intérieur, dalle, annexe, terrasse) que l'on touche pour les remplir d'un aplat et ouvrir leur panneau.
Demande : une liste d'inclus par service et des photos de chantier rattachées aux parties.

## Sections
- Accueil : h1, maison et panneau de la partie choisie (toiture ouverte par défaut ;
  épinglage à six paliers dès 1100 × 700 px, seulement si la scène tient dans l'écran), quatre groupes de
  réalisations, méthode, contact avec formulaire.
- /realisations/ : ancres par groupe, cartes. Fiche (9) : texte, maison avec parties remplies, photos, travaux
  concernés, autres chantiers du groupe, conseil de préparation.
- /services/[id]/ (6) : inclus, capacité enregistrée, dessin zoomé, photos, parties liées, les autres parties, questions.
- /devis/ : la maison sert de premier champ (`?partie=<id>` pré-remplit le type). /entreprise/ : fondateur, équipe,
  capacités par partie, déroulé, engagements. /zone/ : communes, siège, six parties, questions. 404 : les six parties.

## Composants propres
`Maison` (SVG isométrique calculé, zones-boutons, props `actives`, `interactif`, `zoom`, `deplier`), `Panneau`,
`Parties`, `Cliche`. Données : `src/data/parties.ts`, `questions.ts`, `metier.ts`.

## Données consommées
Entreprise (nom, téléphone, e-mail, rue, commune, horaires, BCE), services (nom, inclus, résumé, photo), réalisations
(titre, texte, type, photos et leurs sujets), zone, champs du devis, méthode, garanties (capacités), équipe, engagements.

## Champs `null` ou vides qui masquent un bloc
`partenaires`, `avis`, `chantiers_en_cours`, `recrutement`, `delai_reponse`, `visite_gratuite` : aucune section ni
promesse ne les attend. Capacité absente : la ligne « capacité enregistrée » disparaît.

## Exclusions de la règle « valeurs absentes des données »
Numéros 1 à 6 des parties (pastilles, boutons, listes) : numéros d'ordre, aucun fait sur le client.

## Limites
- Le dessin est une maison générique sans cote : il ne représente aucun chantier.
- Six parties fixes : un métier sans dalle ou sans annexe demande de retoucher `parties.ts` et la géométrie de `Maison`.
- Fiches de réalisation courtes (173 à 233 mots) : ajouter commune, année, contraintes et récit du chantier s'ils sont connus.
- `metier.ts` porte la mention du fondateur (25 ans d'expérience) : à remplacer à chaque adaptation.
- Structures pour un segment non démontrable : une partie peut recevoir d'autres inclus (énergie, isolation) sans
  changer la composition.
