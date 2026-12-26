# d01 « Numéro direct » · fiche

## Pour qui
Petite entreprise de rénovation intérieure et de transformations (patron et deux à quatre personnes) dont les clients
appellent avant d'écrire. Segments démontrables : artisan tous travaux, rénovation globale (liste des services en
trois groupes : Construire, Rénover, Aménager). Parcours principal : V3 (appeler) ; secondaires : V2, V5.

## Pages et sections (20 pages)
- Accueil : ouverture (h1, liste des six services, cadre photo collant, colonne du numéro), réalisations en ligne
  défilante, équipe et méthode, formulaire de devis.
- Services : index en trois groupes ; six pages service (ce que nous faisons, repères de préparation, déroulé,
  chantiers liés, questions, appel pré-rempli).
- Réalisations : registre filtrable par service ; neuf fiches (contexte, travaux, galerie ou séquence, questions,
  chantiers liés, appel).
- Contact (formulaire du socle) et 404.

## Composants
Propres : `ColonneNumero.astro`, `BarreAppel.astro`, `src/data/direction.ts`. Socle restylé par props et tokens :
EnTete (heures), Services (vignettes), RangeeRealisations (couvertures), Base (colonne), Sequence, Deroule,
Formulaire, Personne, Photo, PiedSite. Mouvement : M1 sans moteur ; en mouvement réduit, bascules sèches.

## Données consommées
`entreprise.{nom, telephone, email, adresse, horaires_bureau, fondee, zone}`, `services[].{nom, resume,
inclus}`, `realisations[].{titre, type, texte, photos}`, `methode[]`, équipe ; textes génériques d'`exemples.json`
(questions des pages service et fiches). Liste complète : cahier d01 (`donnees_consommees`).

## Champs nuls qui masquent un bloc
Commune, année et surface des réalisations : aucune ligne affichée. Personne sans portrait : une ligne de texte
(`Personne.astro`).

## Comptes affichés
« Neuf chantiers » et le bilan par service de l'index réalisations sont calculés sur les fiches rendues. Rang des
vues d'une fiche (« 1/5 ») et des étapes (« Étape 1 sur 3 ») : calculés sur les éléments rendus.

## Limites
- Peu de photos d'ouvrage fini en grand format : l'ouverture montre un cadre étroit 3:4 (360 px), pas une photo sur
  la moitié de l'écran.
- Photos floues (annexe-01, annexe-08, série rénovation) : à garder en vignettes.
- Le numéro reste sur une ligne (R9), contre la consigne « deux lignes » du cahier.

## Segments non démontrables
Construction neuve sur plan et rénovation énergétique : les catégories et les pages service existent ; elles attendent
des réalisations et des données du prospect (aucune n'est inventée).
