# d02 « Cadres emboîtés » · fiche du gabarit (entreprise générale v3)

## Pour qui
Entreprise générale qui couvre construction, rénovation et aménagements, avec des photos de chantier de petit format.
Segments démontrables : neuf sur plan et extension (« Construire »), rénovation globale et énergétique (« Rénover »),
artisan tous travaux (« Aménager »). Parcours : appeler, demander un devis, voir les réalisations, passer d'un service
à ses chantiers.

## Signature et sections
- Accueil : ouverture en aplat canard (fond saturé, cadres cernés d'encre, bouton principal à l'encre) ; trois cadres emboîtés sous le h1, qui s'écartent au défilement en trois catégories portant les six services
  (scène collante à partir de 900 px de large et 600 px de haut ; éventail horizontal à 390 ; alignés en mouvement réduit).
  Puis un chantier en cinq étapes, six réalisations, le déroulé en trois étapes, le pied.
- Services : index par catégorie, six pages service. Réalisations : index filtrable, dix fiches. Contact, 404. 20 pages.

## Composants
Socle : EnTete, Formulaire, Services, RangeeRealisations (props `vues`, `services`), Sequence, Deroule, Faq, Photo,
PiedSite, FilAriane, Horaires, SEO. Mouvement : `src/motion/emboitement.ts`, `ecartement.ts`.
Données propres : `src/data/categories.ts`, `chantiers.ts`, `services-textes.ts`, `etat.ts`.

## Données consommées et champs null
Identité, contact, horaires, zone, services, réalisations, méthode, photos (`actifs.json`).
Champs `null` qui masquent un élément : commune, année, surface, durée, budget, architecte et contrainte des
réalisations ; réseaux ; rayon et siège de la zone.
Structures prêtes pour un segment non démontrable : une catégorie ou un service s'ajoute dans `categories.ts`
(la scène est conçue pour trois catégories).

## Limites
- Sources de 600 px au plus : cadre de séquence limité à 37,5rem ; deuxième vue des combles floue (petit format).
- Des trois photos du héros imposées par le cahier, seule la plus petite (abords) montre un ouvrage fini.
