# Gabarit d12 · Bandes pleine largeur (entreprise générale v3)

## Pour qui
- Profil : entreprise générale dont les photos de réalisations sont la meilleure carte de visite.
- Segments démontrables : rénovation globale, extension, neuf. Catégories de services : Construire, Rénover, Aménager.
- Parcours : voir un service en photo (bandes), ouvrir sa page, demander un devis (formulaire pré-rempli par le service) ou appeler.

## Sections
- Accueil : héros en deux bandes pleine largeur (aplat bleu avec titre, sous-titre et deux boutons, puis photo d'un ouvrage terminé), six bandes de service sous trois intertitres, réalisations (6), engagements, devis.
- 20 pages : accueil, /services/ et 6 pages service, /realisations/ (filtre par service, sans JS) et 9 fiches, /contact/, 404.

## Composants
- Propres : `BandesServices.astro` (signature), `Tete.astro` (bande en tête de page : variantes service, fiche, aplat, 404), `data/{categories,photos,textes}.ts`, `styles/gabarit.css`.
- Socle : EnTete, Formulaire, Photo, RangeeRealisations, Sequence, Deroule, Faq, FilAriane, Horaires, PiedSite, pied KYW. Mouvement M1. Police Albert Sans.

## Adaptation et limites
- Tout le contenu est dans `src/data/` ; la signature demande une photo nette et large par service. Sans elle, la bande perd son intérêt.
- Les petits formats ne sont jamais agrandis (ils restent à leur taille en galerie).
- Fiche sans photo nette d'au moins 1200 px (combles) : tête en aplat.
- La séquence « étape par étape » suit le composant du socle : à 1440, le visuel collant n'occupe qu'une partie de la largeur.

## Données consommées
Entreprise (nom, téléphone, e-mail, adresse, horaires, année de création), services (nom, résumé, inclus), réalisations (titre, type, texte, photos et alt), méthode, engagements, zone, champs du devis.

## Champs nuls qui masquent un bloc
- Réalisations sans commune, année ni surface : la ligne disparaît.
- Fiche sans photo de chantier en série : pas de séquence (le déroulé la remplace). Présente sur garage-et-piscine et batiment-en-pierre.
- Avis, personnes, certifications chiffrées : aucun bloc.

## Structures prêtes pour un segment non démontrable
- Rénovation énergétique et artisan tous travaux : rattachés aux catégories Rénover et Aménager ; ajouter un service et sa bande suffit (`data/categories.ts`).

## Exclusions de contrôle
Numéros « Étape n sur N » de la séquence et du déroulé : numéros d'ordre réels, pas des compteurs décoratifs.
