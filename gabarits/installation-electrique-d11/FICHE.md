# d11 « Caché, montré » (gabarit installation électrique)

## Pour qui
- Segments : électriciens résidentiels et petits tertiaires soignés (domotique, éclairage, rénovation, neuf avec architecte, RGIE).
- Gamme : haut de gamme raisonné, sobre ; convient à qui a de vraies photos de tableaux et de finitions.
- Parcours : photo (caché / montré) puis fiche, « Parler de mon projet » permanent dans l'en-tête, devis et contact sur `/devis/`.

## Sections et pages
- Accueil : trois paires déplaçables, domotique, triptyque de finitions, projet avec formulaire, garanties et RGIE, questions.
- `/domotique/`, `/eclairage/`, `/services/`, `/realisations/` et 12 fiches, `/projet/`, `/devis/`, `/faq/`, `/certifications/`, `/zone/`, `/conformite/`, `/404`.

## Composants
`Partage` (signature, modes `paire` et `volet`, glisser et clavier), `Header`, `Footer`, `Photo`, `Domotique`, `Finitions`,
`Formulaire` (démonstration, sans envoi), `Conformite`, `Questions`. Contenu dans `src/data/site.ts`.

## Limites
- La signature exige des paires câblage / rendu de bonne qualité ; sans elles, le gabarit perd son sens.
- Les paires mélangent deux chantiers différents : la légende qui le dit est obligatoire.
- Formulaire non branché ; aucune aide, certification ni avis inventé.
- Calques à 70 % : vérifier les cadrages à chaque changement de photo.

## Données exigées
Identité (nom, BCE, adresse, téléphone, e-mail, horaires), services et tarifs, réalisations avec photos (dont au moins
3 photos de tableaux ou gaines et 3 de finitions), zone, méthode RGIE, FAQ, certifications avec preuve.
Variantes d'images 640 / 960 et `dimensions` à régénérer ; `og.jpg`.
