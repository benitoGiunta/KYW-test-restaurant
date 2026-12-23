# Fiche · avocats d10 « Panneaux empilés »

## Pour qui
- Cabinets à plusieurs matières bien distinctes (5 à 10), particuliers et entreprises, 2 à 10 avocats : association ou cabinet de ville moyenne.
- Gamme : intermédiaire à haute. Tenue sombre, panneaux arrondis, dessins au trait ; peu indiqué pour un cabinet à une ou deux matières (la pile perd son sens).
- Parcours : reconnaître sa situation dans la pile ou l'index, puis « Rendez-vous pour cette matière » (formulaire prérempli) ou « Appeler ». Un clic depuis chaque page.

## Pages et sections
- Accueil : pile de 9 panneaux (01 ouvre la page, avec les bords des 8 suivants), index des matières (replié sous 768 px), équipe, honoraires.
- Matières (index et 9 fiches : situations, sous-matières, FAQ, mémos, avocats), mémos (index et 9 listes), avocats, honoraires, rendez-vous (`?matiere=<id>`), contact, mentions, 404. 27 pages.

## Composants
`Scene` (dessin au trait tracé à l'entrée), `Tete` (panneau de tête des pages), `Index`, `Vignette`, `Jumele` (bouton Rendez-vous / Appeler), `Header`, `Footer` et `KywFooter`. Mouvement : `src/motion/pile.ts`, `src/styles/motion.css`.

## Données exigées (`src/data/`)
- `site.ts` : identité, adresse, téléphone, e-mail, heures, barreau, avocats (rôle, matières, portrait), honoraires (taux, barème, frais, TVA).
- `pile.ts` : une entrée par matière (libellé court, situation à la première personne, couleur de panneau, avocats). Chaque nouvelle matière demande sa propre scène au trait.
- `memos.ts` : titre, matière, lien.

## Limites
- Les scènes sont dessinées pour les neuf matières de Heger : une autre liste de matières demande de nouveaux dessins.
- Aucune photo de lieu : seuls les portraits sont utilisés (initiales en repli). Les photos du bureau du socle ont été retirées de `public/photos/` (leurs entrées restent dans `site.ts`, sans fichier) ; les remettre avant de les citer.
- Étapes et documents du premier rendez-vous : exemples marqués, à confirmer.
- Formulaire sans envoi serveur : il ouvre un e-mail prérempli (`mailto:`), à brancher.
- Sous 900 px de large ou 700 px de haut, la pile ne recule plus au défilement.
