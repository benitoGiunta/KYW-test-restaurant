# Fiche · entreprise-generale-v3-d09 « Triptyque »

## Pour qui
Entreprise générale polyvalente qui veut montrer ses trois grands domaines (Construire, Rénover, Aménager) dès l'arrivée.
Segments démontrés par les réalisations : construction neuve, rénovation, extension, aménagements intérieurs et extérieurs.
Parcours : l'accueil présente les six services (deux par volet), une séquence de chantier, six réalisations et le
formulaire ; chaque service mène à ses chantiers, chaque fiche au devis avec le service prérempli (`?service=<id>`).

## Sections et pages (20)
Accueil (triptyque Aménager, Construire, Rénover, séquence annexe en 5 vues, grille de 6, devis) ; services ; 6 fiches service ; index des
réalisations filtré par service (HTML et CSS) ; 9 fiches réalisation ; contact ; 404.

## Composants
`Triptyque.astro` (signature : volet survolé ou focalisé élargi), `Sequence.astro`, `RangeeRealisations.astro`,
`Deroule.astro`, `Formulaire.astro`, garanties du socle. Réglages propres dans `src/data/gabarit.ts` (catégories,
couvertures, photos de service, légendes, travaux, capacités).

## Données consommées
entreprise (nom, téléphone, e-mail, adresse, horaires de bureau, TVA), services (nom, résumé, inclus), réalisations
(titre, type, texte, photos et sujets), méthode, zone, champs du devis.

## Champs `null` qui masquent un bloc
Réalisations sans commune, année, surface, durée, budget, architecte ni contrainte : la fiche n'affiche ni fiche
technique ni ces mentions. Réseaux sociaux, rayon et siège de zone absents : rien n'est affiché.

## Structures prêtes pour un segment non démontrable
Ajouter un service ou une réalisation au dossier suffit (volets, filtre et fiches suivent) ; catégories et couvertures
se règlent dans `data/gabarit.ts`.

## Limites
- Les volets supposent trois catégories et de bonnes photos terminées : vérifier les couvertures pour un nouveau client.
- Fiches réalisation courtes (texte d'une phrase dans la donnée) : voir `client/a-demander-au-client.md`.
- Tables photo par photo (`LEGENDES`, `TRAVAUX`, `REPERES`) à refaire pour un autre client.
