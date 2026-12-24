# d13 « Une question à la fois »

## Pour qui
Entreprise générale dont les prospects arrivent avec un projet précis et veulent le décrire tout de suite.
Segments visés au cahier : rénovation globale, extension, neuf sur plan. Parcours principal : demande de devis au premier
écran ; secondaires : appel au fondateur. Signature : sur aplat nuit, la demande est l'accueil, une question à la fois en
grand, réponses en blocs pleins (4 + 3), six segments de progression, photo en encart qui suit le type de travaux.

## Sections
- Accueil : h1, demande en six questions, téléphone, ce qui se passe ensuite, quatre chantiers par type, questions,
  six services.
- /realisations/ : la question « Quels travaux ? » réduite à un filtre, neuf cartes ; fiche (9) : photos légendées,
  travaux concernés, demande pré-remplie.
- /services/[id]/ (6) : rangée des six travaux, inclus, capacité enregistrée, chantiers du type, demande ouverte à la
  question 2.
- /devis/ : demande avec nom des étapes, contact direct, après l'envoi. /entreprise/ : fondateur, équipe, engagements,
  inscription. /zone/ : quatre zones, siège, travaux, question. 404 : trois chemins.

## Composants propres
`Demande` (pas à pas au-dessus de `Formulaire` du socle : validation et succès du socle, état dans le navigateur, repli
`mailto:`), `Mosaique`, `CarteRealisation`, `Cascade`. Questions et encarts : `src/data/demande.ts`.

## Données consommées
Entreprise (nom, téléphone, e-mail, rue, commune, horaires, BCE, TVA, forme, début), services (nom, résumé, inclus),
réalisations (titre, type, texte, photos et sujets), zone (communes), champs du devis, méthode, FAQ, équipe,
engagements, capacités entrepreneuriales.

## Champs `null` ou vides qui masquent un bloc
`entreprise.reseaux`, `zone.rayon_km`, `zone.siege`, `partenaires`, `avis`, `aides`, `chantiers_en_cours`,
`recrutement`, `devis.delai_reponse`, `devis.visite_gratuite` : aucun bloc ni promesse ne les attend.

## Exclusions de la règle « valeurs absentes des données »
Aucune exclusion propre au gabarit à justifier (compteur « n sur 6 » et comptes de réalisations calculés).

## Limites
- Aucune photo au premier écran : la vignette repose sur la mosaïque, la typographie et l'ambre.
- Le formulaire n'envoie rien sans point de collecte : repli `mailto:`.
- Fiches de réalisation et services courts : ajouter commune, année, surface et récit du chantier s'ils sont connus.
- « 25 ans d'expérience » se rattache au fondateur seul (l'entreprise débute en 2010) : à remplacer à chaque adaptation.
- Structures pour un segment non démontrable : `demande.ts` accepte d'autres choix de travaux et d'autres encarts sans
  changer la composition (4 + 3 prévu pour sept choix).
