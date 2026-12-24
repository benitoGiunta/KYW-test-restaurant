# avocats-d08 « Encre lente » · fiche

**Pour qui** : cabinets d'avocats namurois de 2 à 6 avocats, dominante famille, pénal / roulage, dommage corporel.
Gamme G2. Parcours principal V3 (appel permanent dans le bandeau), secondaire V1 (navigation). Ambiance grave,
discrète, humaine. Convient à un cabinet qui publie déjà des questions / réponses par matière.

## Sections
- Accueil : 6 chapitres question / réponse coupés par la ligne d'encre (lignes 50 à 15 svh), sommaire, situations
  par matière (accordéon), équipe, honoraires.
- Matières (9) : questions publiées de la matière, lignes 50 / 36 / 22.
- Avocats (fiches ancrées, cabinet, services, publications), Honoraires, Rendez-vous (formulaire mailto,
  `?matiere=` préremplit), Contact, Mentions, 404.

## Composants
`Seuil` (la signature : question en deux calques sur la ligne `--ligne`), `Mention` (« Au cabinet, pour ce sujet »),
`Portrait`, `Photo`, `Header` (bandeau d'appel), `Footer`. Mouvement : `src/motion/setup.ts` (ouverture CSS, pin +
scrub au-delà de 900 px, écriture à l'entrée en dessous, paliers fixes en reduced motion). Contenu : `src/data/site.ts`.

## Limites
- La signature repose sur des réponses rédigées : il faut au moins 6 couples question / réponse (`chapitresAccueil`),
  questions courtes (3 lignes au plus à 390 px idéalement, 5 observées sur la matière entreprises).
- Peu d'images : portraits seulement ; un cabinet qui veut montrer des lieux prendra un autre gabarit.
- En 1280 × 720, le premier chapitre dépasse l'écran : le sommaire passe sous la ligne de flottaison.
- Horaires du bandeau masqués sous 1400 px (ils restent au pied de page et dans Contact).
- Pas d'envoi serveur : le formulaire ouvre le client mail.

## Données exigées
Coordonnées, horaires, liste des matières (résumé, situations, FAQ), avocats (nom, rôle, matières, portrait si
disponible), modalités d'honoraires, ordre / TVA, liens déontologie et vie privée.
