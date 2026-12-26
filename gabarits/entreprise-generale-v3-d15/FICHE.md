# d15 « Ce qui ne se voit plus » · fiche

## Pour qui
Entreprise de gros œuvre et de construction neuve qui veut faire valoir le travail caché sous les finitions.
Segments démontrables (accueil) : neuf sur plan, extension, rénovation globale, artisan tous travaux. Conversion
principale : demande de devis ; secondaire : découvrir les services. Téléphone en en-tête.

## Pages et sections (20 pages)
- Accueil : photo de maçonnerie en cours et bandeau brun (h1, sous-titre, deux actions) ; panneau collant des six
  services par catégories (Construire, Rénover, Aménager) à côté des photos de chantier ; réalisations (grille de
  six) ; déroulé en trois temps ; formulaire de devis.
- Services : index par catégories ; six pages service (pour quels projets, travaux compris, conseils, question
  fréquente, déroulé, réalisations liées, appel pré-rempli).
- Réalisations : registre filtrable par service ; neuf fiches (projet, travaux, détails, galerie ou séquence,
  chantiers liés, appel ; séquences pour garage-et-piscine et annexe-brique-foncee).
- Contact (formulaire du socle) et 404.

## Composants
Propres : `PanneauServices.astro` (signature), `Carnet.astro` (écho sur les pages intérieures), `Prefill.astro`,
`src/data/chantiers.ts` (photos, textes, séquences). Socle restylé par props et tokens : EnTete, RangeeRealisations,
Sequence, Deroule, Formulaire, Personne, Photo, PiedSite ; `charger.ts` et `types.ts` portent le champ `floue`.
Mouvement : M2, réduit et sans JS complets (rien de masqué).

## Données consommées
`entreprise.{nom, telephone, email, adresse, horaires_bureau}`, `services[].{nom, resume, inclus}`,
`realisations[].{titre, type, texte, photos{src, alt, sujet}}`, `methode[].{titre, texte}`, `zone.communes`,
`devis.champs` ; textes génériques d'`exemples.json` (FAQ et conseils).

## Champs nuls qui masquent un bloc
Commune, année et surface des réalisations : aucune ligne affichée. Personne sans portrait : une ligne de texte.

## Comptes affichés
« Six services » et « Étape n sur 3 » : calculés sur les éléments rendus.

## Limites
- Le héros montre un ouvrage en cours (maçonnerie), pas un ouvrage terminé : c'est le propos de la direction.
- Fiches à une seule réalisation liée quand le service n'a qu'un autre chantier.
- Accueil : la section services est longue (une colonne de photos) ; page service : premier bloc long (~3 100 px).

## Structures prêtes pour un segment non démontrable
Rénovation énergétique : catégorie « Rénover » et pages service prévues ; elles attendent des réalisations et des
données du prospect (aucune n'est inventée).
