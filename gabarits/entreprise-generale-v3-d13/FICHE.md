# d13 « Une question à la fois » · fiche

## Pour qui
Entreprise générale dont les prospects arrivent avec un projet précis et veulent le décrire tout de suite. Segments
démontrables : rénovation globale, extension, neuf sur plan, artisan tous travaux (six services en trois catégories :
Construire, Rénover, Aménager). Parcours principal : demande de devis pas à pas dès le premier écran ; secondaires :
lire les services, appeler (numéro en en-tête, « Appeler » sur mobile).

## Pages et sections (20 pages)
- Accueil : demande pas à pas (« Quels travaux ? », sept réponses), services en trois catégories, réalisations en ligne
  défilante, déroulé en trois étapes, questions fréquentes avec relance.
- Services : index des six services et capacités BCE ; six pages service (postes reliés aux chantiers, déroulé,
  chantiers liés, deux questions, appel pré-rempli).
- Réalisations : grille filtrable par service ; neuf fiches (contexte, travaux, galerie, même famille, liées, question
  finale pré-remplie).
- Contact (demande pas à pas, coordonnées, horaires, « Avant d'envoyer ») et 404.

## Composants
Propres : `Demande.astro` (pas à pas au-dessus de `Formulaire.astro`, non modifié), `Reponses.astro` (écho de la
signature), `mouvement/Cascade.astro`, `data/d13.ts`, `categories.ts`, `styles/d13.css`. Socle modifié dans la copie :
`Services.astro` (prop `photos`), `Base.astro` (fond nuit, téléphone en en-tête). Mouvement M1, View Transition avec
repli WAAPI, mouvement réduit sans transition.

## Données consommées
`entreprise.{nom, telephone, email, adresse, horaires_bureau, zone}`, `services[].{nom, resume, inclus}`,
`realisations[].{titre, type, texte, photos}`, `methode[]`, `devis.champs`, `faq[]`, capacités (`certifications`).
Le formulaire prépare un brouillon d'e-mail, rien n'est reçu par le site.

## Limites et champs nuls
Commune, année, surface et durée des réalisations : aucune ligne affichée. Segments non démontrables : aucun prévu.
Fiches peu documentées (182 à 235 mots) : matière du dossier épuisée. Combles et annexes : photos floues conservées
faute d'autre vue. « Toiture » utilise une photo en cours (aucune vue finie propre).
