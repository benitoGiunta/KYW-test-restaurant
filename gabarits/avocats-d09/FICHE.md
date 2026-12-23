# avocats-d09 « Deux portes »

## Pour qui
- Segments : cabinet ou association généraliste servant à la fois des particuliers et des entreprises (PME, indépendants).
- Gamme : association de taille moyenne (équipe de 5 à 15), ton clair et direct.
- Parcours : choisir sa porte (particulier ou entreprise), partir de sa situation, voir la matière et les avocats,
  exposer sa situation (formulaire préempli, mailto). Chaque page y mène en un clic.

## Sections
- Accueil : deux portes, couture (matières communes qui passent d'un côté à l'autre), parcours, formulaire, équipe.
- Pages : /particuliers/, /entreprises/, 9 pages matière, avocats, honoraires, exposer-votre-situation, contact,
  mentions, 404.

## Composants
`Couture` (glisser, clic, flèches clavier), `Seuil` (en-tête à deux côtés), `Pastilles`, `Formulaire`, `Equipe`,
`Header` (bascule de public), `Footer` (avec `KywFooter`). Contenu dans `src/data/site.ts`.

## Limites
- Suppose deux publics distincts ; un cabinet à public unique perd la raison d'être du modèle.
- La couture reste lisible avec 3 à 5 matières communes ; au-delà elle dépasse l'écran.
- À 1280 x 800, la dernière étiquette de la couture passe sous la ligne de flottaison (défilement).
- Au survol d'une porte, les têtes passent à 64 / 36 % ; la couture reste au milieu (marche visible, voulue).

## Données exigées
Nom, adresse, contact, horaires ; avocats (rôle, matières, portrait ou initiales) et équipe ; matières classées par
public avec situations formulées ; honoraires. Si absentes, marquées « exemple » : abonnement, langues, visio,
assurance RC, étapes et documents du premier rendez-vous.
