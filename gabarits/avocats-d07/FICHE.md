# Gabarit « Roue des situations » (avocats d07)

![Aperçu](apercu.png)

**Pitch.** « Qu'est-ce qui vous arrive ? » : le visiteur tourne une roue de situations écrites à la première personne ;
à côté s'affichent la matière, la question de la FAQ, l'avocat et le bouton de rendez-vous. L'aplat (paille, ciel,
menthe) suit la famille de droit.

## Pour qui

- Segments : cabinets généralistes orientés particuliers et petites entreprises, avec plusieurs matières et une FAQ.
- Gamme : accessible à milieu de gamme ; ton direct, chaleureux. À éviter pour un cabinet d'affaires haut de gamme
  ou un avocat seul à une matière (la roue perd son intérêt sous une dizaine de situations).
- Parcours : situation, puis réponse et avocat, puis rendez-vous (prérempli par `?situation=` ou `?matiere=`) ou appel.

## Pages et sections

| Page | Contenu |
| --- | --- |
| Accueil | Roue et panneau, trois étapes, qui paie l'avocat (protection juridique, aide juridique), équipe, honoraires |
| Situations (23) | Aplat de la famille, panneau, situations voisines |
| Matières (index et 9) | Situations, détail des sous-matières, questions fréquentes |
| Le cabinet, Honoraires, Rendez-vous, Contact, Mentions, 404 | |

## Composants

`Roue` (liste de liens sans JS ; listbox tournante avec flèches, molette, glisser à inertie, boutons ; liste à snap sous
800 px ; liste verticale en mouvement réduit), `Panneau`, `Header` (avec barre basse mobile), `Footer` (KYW), `Photo`,
`Pastille`.

## Limites

- La roue demande des situations courtes ; au-delà d'environ 90 caractères, les crans s'allongent.
- Sous 390 px, le menu défile horizontalement (le dernier lien est coupé à l'écran).
- Aucun formulaire serveur : le rendez-vous prépare un e-mail.

## Données exigées

Liste de situations reliées à une matière et une famille de couleur (`src/data/situations.ts`), matières et
sous-matières, FAQ, avocats (nom, photo, matières), assistant(e), horaires, téléphone, honoraires, étapes du
rendez-vous (dans `src/data/site.ts`). Champs non prouvés : `placeholder: true` ou `null`.
