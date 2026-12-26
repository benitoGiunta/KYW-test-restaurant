# Fiche · entreprise-generale-v3-d03 « Table des services »

## Pour qui
Entreprise générale aux métiers nombreux qui veut que chaque prospect trouve son type de travaux en un coup d'œil. Parcours V2 : demande de devis (formulaire pré-rempli par `?travaux=<id>`), téléphone en en-tête.

Segments démontrables avec les données : neuf-sur-plan, extension, reno-globale, artisan-tous-travaux (les quatre `segments_montres`). Segment renov-energetique : page Toiture, isolation et façade, sans chantier de ce type (chantiers liés par les photos). Structures prêtes pour un segment non démontrable : un service de plus dans `site.services` avec sa catégorie ajoute une ligne à la table, une page et un filtre dès qu'un chantier le cite.

## Sections et pages
- Accueil : table des six services (Construire, Rénover, Aménager ; la première ligne ouverte), six réalisations, engagement sur fond sombre, formulaire.
- `/services/` et 6 pages service : pour quels projets (lignes qui s'écartent), déroulé, chantiers, deux questions, appel.
- `/realisations/` (registre à colonnes, filtre par service) et 9 fiches : projet et travaux, galerie en table, service, chantiers du même service, appel.
- `/contact/`, 404.

## Composants
`TableServices.astro` (signature : une seule ligne ouverte, bouton natif et `aria-expanded`, sans JS tout est visible), écho sur les lignes `details` (`styles/gabarit.css`), `RangeeRealisations`, `Deroule`, `Formulaire`, `EnTete`, `PiedSite` et pied KYW du socle.

## Données consommées
Entreprise (nom, téléphone, e-mail, adresse, horaires, TVA), `services[]` (nom, résumé, inclus, photo), `realisations[]` (type, texte, photos), `methode[]`, `zone.communes`, `engagements[]`, `devis.champs`, `actifs.json` (sujets, services, netteté). Textes d'`exemples.json` (préparation, fin de chantier, TVA, vivre pendant les travaux). Textes propres au gabarit : `data/fiches.ts`, `data/photos.ts`, `data/categories.ts`.

## Champs null qui masquent un bloc
Commune, année, surface, durée, budget, architecte et contrainte de chaque chantier (aucune mention sur les fiches ni au registre) ; rayon et siège de zone ; réseaux. Aucune case vide ni valeur de remplacement.

## Limites
- Photos par service : la table en demande trois nettes et distinctes ; Rénovation et Toiture n'en ont que deux (bande partagée en deux).
- Construction neuve (ligne ouverte par défaut) : seulement des chantiers en cours, le dossier n'a pas de vue finie du neuf.
- Combles aménagés : toutes les photos sont floues, montrées en petit.
- Registre : cinq filtres (services qui ont des chantiers) ; à 390 ils s'empilent.
- L'URL de la police est écrite avec la base `/gabarits/entreprise-generale-v3-d03/` dans `gabarit.css` : à changer en adaptant.

## Exclusions du contrôle
Aucune.
