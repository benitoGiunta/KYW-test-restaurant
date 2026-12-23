# Fiche : avocats-d02 « Phrase et réponse »

## Pour qui
- Segments : cabinets d'avocats indépendants ou associés, droit des particuliers et des entreprises, qui ont des situations formulées en « je » (ou peuvent en écrire) et des portraits.
- Gamme : cabinet de proximité qui veut une entrée par le problème du visiteur plutôt que par la nomenclature juridique.
- Parcours : le visiteur reconnaît sa situation dans une phrase géante, l'avocat qui y répond apparaît, les étapes suivantes s'affichent, puis rendez-vous (un clic depuis chaque page).

## Sections et pages
Accueil (phrase et réponse, liste des phrases, équipe, honoraires, pied) ; matières et 9 fiches ; avocats et 5 fiches ; honoraires ; rendez-vous ; contact ; mentions ; 404 (22 pages).

## Composants
`Phrase` (signature : demi-lignes qui s'écartent autour de l'arche), `Reponse`, `ListePhrases`, `Arche` (portrait ou initiales), `Equipe`, `Exemple` (pastille), `Header`, `Footer` + `KywFooter`. Tout le contenu est dans `src/data/site.ts` ; tokens dans `src/styles/tokens.css` ; découpe des phrases dans `src/lib/phrase.ts`.

## Limites
- Phrases de plus de 80 caractères : 5 à 6 lignes, demi-lignes parfois réduites à un mot-outil. Prévoir des accroches courtes.
- Tablette en portrait (820 px) : la phrase est petite (environ 60 px), beaucoup de fond libre.
- Sans portraits, l'arche n'affiche que des initiales et la signature perd de sa force.
- `public/og.jpg` est une capture de l'accueil : à refaire pour chaque client.

## Données exigées
Nom, coordonnées, horaires, barreau, TVA ; matières avec textes et questions ; une phrase « je » par matière et un mot à mettre en pilule ; avocats (nom, rôle, matières, parcours, portrait vertical d'au moins 400 px de large) ; honoraires ; étapes du premier rendez-vous ; mentions légales.
