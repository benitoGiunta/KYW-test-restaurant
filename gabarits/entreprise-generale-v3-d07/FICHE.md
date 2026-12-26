# d07 « Maison en coupe » · fiche

## Pour qui
Petite entreprise générale qui fait plusieurs métiers sur une même maison (rénovation, toiture, gros œuvre,
extensions, intérieur, extérieur) et dont le client ne sait pas quel service couvre son problème. Segments
démontrables : rénovation et transformations, construction neuve et extensions, aménagements intérieurs et
extérieurs. Parcours principal : demande de devis (pré-remplie au service) ; secondaire : appel (en-tête, fin de page).

## Pages et sections (20 pages)
- Accueil : ouverture (h1, sous-titre, devis et services, coupe isométrique à côté du panneau et de la liste des six
  services, épinglée à partir de 900 × 700), réalisations (six cartes), questions, « Vos travaux », pied.
- Services : index en trois groupes (une coupe par service) ; six pages service (projets concernés, repère, déroulé,
  réalisations, appel pré-rempli).
- Réalisations : grille filtrable par la coupe ou par boutons ; neuf fiches (projet, travaux, galerie ou chantier en
  étapes pour la grange, conseil, voisines, devis).
- Contact (formulaire du socle, coupe qui allume la partie choisie) et 404.

## Composants
Propres : `Maison.astro` (dessin SVG), `Panneau.astro`, `Mini.astro`, `data/parties.ts`, `data/reperes.ts`,
`data/travaux.ts`. Socle restylé : EnTete, RangeeRealisations (`couvertures`), Sequence, Deroule, Formulaire,
Faq, PiedSite. Mouvement : M1 sans moteur (CSS et IntersectionObserver) ; en mouvement réduit, pas d'épinglage.

## Données consommées
`entreprise.{nom, telephone, email, adresse, horaires_bureau, zone}`, `services[].{nom, resume, inclus}`,
`realisations[].{titre, type, texte, photos}`, `methode[]`, textes génériques d'`exemples.json`.

## Champs nuls qui masquent un bloc
Commune, année et surface des réalisations : aucune ligne affichée.

## Comptes et exclusions
« Étape n sur 3 » (grange et déroulé) : calculé sur les éléments rendus.

## Limites et adaptation
- Le dessin a six zones fixes : une autre entreprise doit renommer ou retirer des zones (`data/parties.ts`, `Maison.astro`).
- Peu de photos d'ouvrage fini en grand format : l'ouverture s'appuie sur la coupe, les photos restent en panneau.
- Textes de fiches courts (une phrase de données) ; FAQ absente des pages service (elle est à l'accueil).
- Segments non démontrables (ex. chantiers publics) : ajouter des parties et des réalisations réelles.
