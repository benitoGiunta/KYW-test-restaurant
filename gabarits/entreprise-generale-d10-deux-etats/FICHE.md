# Deux états (d10)

## Pour qui
- Segments : rénovation globale, extension, patrimoine et haut de gamme.
- Gamme : G2.
- Parcours : principal V5 (devis avec photos de « votre état actuel ») ; secondaire V2.
- Convient à une entreprise qui photographie ses chantiers en cours et terminés : la preuve est le passage d'un état au suivant.

## Signature
La bascule : deux photos d'un même chantier, chacune nommée par ce qu'on voit, épinglées sous un titre fixe ; au
défilement, 9/3 devient 3/9. Un clic sur une légende montre l'état choisi. Sous 900 px : empilé. Mouvement réduit : 6/6 fixe.

## Pages et sections
- `/` : trois diptyques (actes) séparés par de courtes bandes de texte.
- `/realisations/` : filtre par type de travaux ; 7 fiches `/realisations/<slug>/`.
- `/services/`, `/entreprise/`.
- `/devis/` : photos d'abord, prépare un e-mail.
- 404.

## Composants
`Diptyque`, `Acte`, `FormDevis`, `Photo`, `Header`, `Footer` (suivi de KywFooter), `Loader`, `motion/setup.ts`.
Contenu dans `src/data/site.ts` (`paires`, `typesTravaux`).

## Limites
- Sans paires réelles d'un même chantier, le gabarit perd son sens.
- Titre d'acte long : jusqu'à 3 lignes pour une paire en portraits entre 900 et 1024 px.
- Formulaire sans serveur.

## Données exigées
- Au moins 3 paires de photos d'un même chantier, avec légendes décrivant ce qu'on voit.
- Services, coordonnées, horaires, numéro de TVA.
- Photos paysage de 1600 px de large, ou portraits sans cadre blanc.
