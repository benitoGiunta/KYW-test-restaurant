# Fiche · entreprise-generale-v2-d05 « Ton sur ton »

## Pour qui
Entreprise générale qui construit des annexes et rénove avec les matériaux de la région (brique, pierre bleue, bois)
et veut le montrer avec retenue. Segments démontrables : extension, rénovation globale. Conversion : demande de devis
(choix de la matière en tuiles) et appel direct. Mouvement M1.

## Sections et pages
- Accueil : fond pierre bleue au repos, h1 matières et ville, trois tuiles Pierre bleue (la plus large) / Brique / Bois (signature : la tuile cliquée devient
  l'en-tête de la fiche par transition de vue), bandes tactiles à 390, services, entreprise, devis.
- Réalisations (index groupé par matière et 9 fiches), 6 pages de service, Entreprise, Zone, Devis, 404.

## Composants
`Vue` (photo sur fond de teinte, légende), tuiles de champ (`data/champs.ts`), teintes `data-teinte`
(`styles/gabarit.css`, `data/matieres.ts`) ; socle : `EnTete`, `Formulaire`, `Faq`, `FilAriane`, `Horaires`, `Photo`,
`Personne`, `PiedSite`. Contenu générique du métier dans `data/conseils.ts`.

## Données consommées
Entreprise (nom, téléphone, e-mail, adresse, horaires, BCE, TVA, début, forme), services (nom, résumé, inclus),
réalisations (titre, type, texte, photos et sujets), équipe, engagements, capacités (`garanties`), zone, champs du
devis, FAQ.

## Champs `null` qui masquent un bloc
Année, commune, durée, budget et surface des réalisations (absents des fiches) ; avis, délais, portraits de l'équipe
(une ligne de texte par personne).

## Structures prêtes pour un segment non démontrable
Aucune section masquée en attente : construction neuve clé en main, avis ou budgets demanderaient un bloc à ajouter.

## Limites
- Repose sur trois matières lisibles en photo : un prospect sans brique, pierre bleue ni bois doit remplacer les
  teintes et les matières (`data/matieres.ts`).
- Photos de petite largeur, certaines floues ou prises en cours de chantier : pas de bandeau photo (`largeurMax`).
- La transition de tuile n'existe que dans les navigateurs à View Transitions entre documents ; ailleurs, navigation
  simple. Retour fiche vers accueil sans morphose inverse.
- Exclusions de la règle « valeurs absentes des données » : numéros d'ordre (étapes, dalles de zone).
