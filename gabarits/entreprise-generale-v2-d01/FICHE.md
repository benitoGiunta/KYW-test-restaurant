# Fiche · entreprise-generale-v2-d01 « Numéro direct »

## Pour qui
Petite entreprise de rénovation intérieure et de transformations (patron et deux à quatre personnes) dont les clients
appellent avant d'écrire. Segments démontrables : artisan tous travaux, rénovation globale.
Parcours principal V3 (appeler), secondaires V2 et V5.

## Sections et pages
- Accueil : titre et ville, liste liée des six services avec aperçu photo et numéro en colonne, deux vignettes
  d'intérieurs, équipe et méthode, liste des réalisations, coordonnées, numéro en pleine largeur.
- Réalisations (index filtrable par type, sans JS, et 9 fiches), 6 pages de service, Entreprise, Zone, Devis, 404.

## Composants
`ListeLiee` (signature : survol et focus au bureau, ligne au milieu de l'écran sur tactile), `ColonneNumero`,
`NumeroGeant`, `AppelFixe` ; socle : `EnTete` (horaires dans le lien d'appel), `Formulaire`, `Faq`, `FilAriane`,
`Horaires`, `Photo`, `Personne`, `PiedSite`. Styles dans `styles/gabarit.css`, contenu dans `src/data/`.

## Données consommées
Entreprise (nom, téléphone, e-mail, adresse, horaires, BCE, TVA), services (nom, inclus, photo), réalisations
(titre, type, texte, photos), équipe, méthode, capacités enregistrées, expérience, zone, champs du devis, FAQ.

## Champs `null` qui masquent un bloc
Année, commune, durée, budget, contrainte et architecte des réalisations (absents des fiches) ; avis, délai de
réponse, visite gratuite, partenaires, chantiers en cours, recrutement, réseaux, rayon en km ; portraits de l'équipe
(une ligne de texte).

## Structures prêtes pour un segment non démontrable
Aucune section masquée en attente : avis, budgets ou délais demanderaient un bloc à ajouter.

## Limites
- Sans numéro de téléphone, le gabarit n'a plus de sens.
- La liste liée demande une photo nette par service et des libellés courts (six lignes au plus au premier écran).
- Photos de petite largeur et souvent prises en cours de chantier : pas de bandeau photo.
- Exclusions de la règle « valeurs absentes des données » : numéros d'ordre (photos, listes) et comptes de
  réalisations et de photos, calculés depuis les données.
