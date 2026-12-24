# FICHE · entreprise-generale-d08-piece-par-piece « Pièces et abords »

## Pour qui
- Segments : rénovation globale, extension, rénovation énergétique. Gamme G2.
- Entreprise générale qui couvre l'intérieur et l'extérieur et dispose de photos de plusieurs chantiers.
- Parcours principal V2, secondaire V5 ; conversion : devis (préremplissage `?partie=…&type=…`) et téléphone.

## Sections
- Accueil : seuil (accroche, devis, appel), enfilade horizontale de cinq parties avec colonne fixe des six services,
  panneau « Et chez vous, quelles parties ? », interlocuteur, registre des chantiers, devis court.
- Services, Réalisations, Entreprise, Devis, 404.

## Composants
`Enfilade` (travelling épinglé, compteur, Précédente / Suivante, pile verticale en mobile et mouvement réduit),
`FormDevis` (prépare un e-mail), `Header` (menu `<details>` sous 900 px), `Footer` + `KywFooter`, `Photo`.

## Limites
- L'enfilade est composée pour cinq parties ; un autre nombre demande de revérifier la colonne et le calage.
- La colonne tient six services ; vérifier la hauteur à 1280x720 si les noms s'allongent.
- Le formulaire ouvre la messagerie du visiteur (pas d'envoi serveur, pas de pièces jointes automatiques).

## Données exigées (`src/data/site.ts`)
Nom, adresse, téléphone, e-mail, TVA, heures de bureau ; six services (résumé, inclus) ; cinq photos de parties
(1600 px et variante `-960.webp`) avec les services mobilisés ; réalisations avec photos et type ; interlocuteur et équipe.
