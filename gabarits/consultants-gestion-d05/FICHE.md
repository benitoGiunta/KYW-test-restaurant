# Fiche · consultants-gestion-d05 « Trois associés »

## Pour qui
Cabinet de conseil à associés visibles, où la relation personnelle décide du mandat. Segments : transmission (cession,
acquisition, levée de fonds) et finance-contrôle. Parcours : voir les trois associés au premier écran, lire une
expertise ou un cas, ouvrir le parcours d'un associé, demander un entretien (V1) ou une proposition écrite (V2).

## Sections et pages (23)
- Accueil : h1, trois associés nommés avec portrait, expertises en deux familles, parcours des associés, reste de
  l'équipe, neuf cas, invitation.
- `/expertises` et huit fiches, `/etudes-de-cas` (neuf cas dépliables, registre des opérations), `/cabinet` et huit
  fiches de personne, `/contact`, `/proposition`, 404.

## Composants
`TroisAssocies.astro` (variantes héros, fiches, bande, vignettes : c'est la signature), `Invitation.astro`,
`LeCabinet.astro` (méthode résumée ou détaillée), plus les composants du socle (en-tête, formulaire, pied KYW).
Mouvement M1 (CSS, transition de vue entre documents pour le portrait). Voix : `src/data/voix.ts`.
Ordre des associés : `ORDRE_ASSOCIES` (`voix.ts`) ; le premier est le portrait de gauche, l'image prioritaire du premier
écran, le portrait de /proposition et l'image de partage de l'accueil et de /cabinet. À adapter à chaque cabinet.

## Données consommées
`cabinet` (nom, téléphone, adresse, fondation, invitation, familles de services, bureaux), `expertises`, `references`,
`transactions`, `consultants` (nom, rôle, photo, parcours, certifications), `methode`, `ressources`,
`honoraires.premier_entretien` (seul « sans engagement »).

## Champs vides et ce qui disparaît
- `temoignages`, `formations` : aucun bloc prévu pour eux, rien à masquer.
- Consultant sans `parcours` : vignette sans lien ni page personnelle.
- Aucun honoraire chiffré n'est affiché.

## Limites
- Il faut trois associés avec un portrait de studio homogène, cadré buste ou mi-corps. Avec deux, la bande passe en
  `ta--deux` ; avec un seul ou des photos disparates, changer de gabarit.
- Les bandes basses recadrent les portraits (`object-position`) : revérifier le cadrage avec de nouvelles photos.
- Aucune spécialité n'est attribuée à un associé (les données ne le disent pas).
- Formulaire de démonstration du socle : aucun envoi réel.

## Structures prêtes pour un segment non démontrable
Une famille de services supplémentaire (organisation, RH) s'ajoute par `expertises` et `familles_services` : index,
fiches et liens voisins suivent sans code.
