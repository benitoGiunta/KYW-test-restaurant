# Fiche : d03 « Journée allumée »

## Pour qui
- Segments : rénovation et conformité, domotique premium, énergie.
- Gamme : G2.
- Parcours : V2 (devis) en principal ; V1 (appel) et V5 en secondaires.
- Convient à un électricien qui a de belles photos de lieux finis et éclairés, et veut vendre par ce qu'on voit chez soi.

## Sections
- Accueil : frise de 7h00 à 23h00 (six lieux, photo, phrase, services liés, fiche technique, « Je veux ça chez moi »), règle horaire, forfaits, avis, garanties et conformité RGIE, questions, devis.
- 23 pages : accueil, services, réalisations et 12 fiches, tarifs, conformité, garanties, zone, questions, devis, contact, 404.

## Composants
`Bandeau` (tête des pages intérieures), `Regle` (règle horaire, toutes les pages), `Photo` (variantes 640/960), `Forfaits`, `Garanties`, `Faq`, `DevisForm`, `Header`, `Footer`. Mouvement : `src/motion/frise.ts`, `regle.ts`.

## Limites
- La frise suppose six photos de lieux éclairés ; avec moins, la signature s'appauvrit.
- Les heures sont une convention narrative, annoncée à l'écran.
- Défilement de l'accueil mobile mesuré à 23 images/s (navigateur sans écran, ralenti) : à vérifier sur un vrai téléphone.
- Formulaire de devis de démonstration, sans envoi.

## Données exigées
- Téléphone, adresse, TVA, horaires, zone, services et prix de départ.
- Six photos de réalisations avec droits, chacune avec lieu, matériel et services liés.
- Facultatives : teinte et puissance (sinon « non communiquée* »), certifications (sinon « à confirmer »), avis, années.
