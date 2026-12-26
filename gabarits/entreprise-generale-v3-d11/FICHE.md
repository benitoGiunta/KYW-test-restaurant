# d11 « Panneau de chantier » · fiche

## Pour qui
Entreprise générale qui veut d'abord paraître solide et lisible, sans effet. Segments visés : rénovation
énergétique, neuf sur plan, extension (voir « Segments non démontrables »). Parcours principal : demander un devis ;
secondaires : voir les réalisations, appeler.

## Pages et sections (20 pages)
- Accueil : panneau (h1, six travaux en trois catégories, photo, téléphone, e-mail, BCE, deux actions), grille des
  réalisations 3 × 2, entreprise (BCE, capacités, équipe), devis (formulaire et téléphone).
- Services : liste par catégories avec les postes compris ; six pages service (comprend, avant de commencer,
  étapes, chantiers, questions, appel pré-rempli).
- Réalisations : registre filtrable par service ; neuf fiches (projet, travaux, images, étapes, même service, appel).
- Contact (formulaire du socle, coordonnées, horaires, zone) et 404.

## Composants
Propres : `GrillePanneaux.astro`, `data/fiches.ts`, `data/photos.ts`, `data/categories.ts`. Socle restylé : EnTete
(`appeler`, `action`), Services (`ligneDe`), Deroule (cases du panneau), Formulaire, Personne, Photo, PiedSite,
FilAriane. Mouvement : M1, aucune apparition, survol et focus seulement.

## Données consommées
`entreprise.{nom, telephone, email, adresse, horaires_bureau, bce}`, `zone.communes`, `services[].{nom, resume,
inclus}`, `realisations[].{titre, type, texte, photos}`, `methode[]`, `garanties[].{nom, detail}`,
`equipe[].{nom, role}`, `devis.champs` ; textes d'`exemples.json` réécrits (repères et questions des services).

## Champs nuls qui masquent un bloc
Commune, année et surface des réalisations : aucune ligne affichée. Méthode absente : le déroulé ne rend rien.

## Comptes et numéros affichés
« Étape N sur 3 » : calculé sur les étapes rendues (il ordonne le déroulé).

## Limites
- Photo du premier écran : un gros œuvre en cours sur 4 colonnes (cahier), pas un ouvrage terminé sur la moitié.
- Peu de texte propre par fiche réalisation et par service dans le dossier.
- Pas de séquence de phases (`Sequence.astro`) : la galerie montre les phases avec leur état.

## Segments non démontrables
Rénovation énergétique et construction sur plan : aucune donnée ni réalisation dédiée (performances, plans) ; les
pages service et le registre les accueilleraient avec les données du prospect. L'extension est démontrée.
