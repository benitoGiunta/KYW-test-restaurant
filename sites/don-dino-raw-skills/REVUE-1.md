# Revue raw-skills · Don Dino · passe 1

Verdict : A_CORRIGER (F0 : 0, F1 : 4, F2 : 7, F3 : 4)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la carte lue comme sur papier, avec l'enseigne verte et rouge prolongée en traits (« filet rouge » entre le nom du plat et son prix).

Base de la revue : `QA-revue1.md` et ses trois planches, plus une sonde ciblée sur 5 pages (dont le vrai `404.html`) à 1440, 768, 390 et 360 px (axe à 1440 et 390), 115 plats confrontés à `donnees.json`.

Constats propres : build OK, 0 erreur console, 0 requête en échec, 0 lien interne mort, 0 débordement horizontal, 0 violation axe sérieuse ou critique, un h1 par page, noindex, mention, logo KYW et JSON-LD présents, 0 écart de prix.

## Scores /10

- Design : 7. Palette et traits tirés du logo, lisibles (`hero-1440`) ; bandes unies répétées et traits décoratifs qui flottent dans le héros.
- Usabilité : 5,5. Sur mobile et tablette, les raccourcis de rubrique masquent le titre visé, et « boeuf » ne trouve rien.
- Créativité : 6. La ligne nom, filet, prix tient lieu de signature ; le reste est une suite de blocs classiques.
- Contenu : 6. Carte complète et exacte, mais terrasse, parking, accès PMR et groupes absents, et un titre en jargon de maquette.
- Technique : 8. LCP mobile de 232 à 1540 ms, CLS 0, 60 images/s, environ 545 Ko pour la page la plus lourde.

## Findings

### F1

**F1-1. Les ancres de la carte atterrissent sous l'en-tête et la barre de rubriques (768, 390, 360 px).**
- Où : `src/styles/site.css:14` (`scroll-padding-top: 5rem`) et `:212` (`.index { top: 98px }`).
- Preuve : après un clic sur « Veau » ou sur la carte illustrée « Moules gratinées », le `summary` occupe 83 à 150 px, l'en-tête 0 à 112 px et la barre de rubriques 98 à 157 px. Le titre de la rubrique ouverte est entièrement caché (capture `ancre-veau` : la liste commence à « Escalope Milanaise », sans « Veau »). La barre passe aussi 14 px sous l'en-tête. À 1440 px, rien à signaler.
- Attendu : sous le point de rupture, placer `.index` à la hauteur réelle de l'en-tête et donner à `.famille` un `scroll-margin-top` égal à en-tête plus barre (environ 11rem).

**F1-2. La recherche de la carte échoue sur des mots courants.**
- Où : `src/pages/carte.astro:74` (`norm`).
- Preuve : « boeuf » et « oeuf » rendent « Aucun plat ne correspond » ; « bœuf » trouve 3 plats et « œuf » 15. « anti pasti a l'ital » (apostrophe droite) ne trouve rien, alors que la carte contient « Anti pasti à l’Italienne ».
- Attendu : dans `norm`, remplacer `œ` par `oe` et `’` par `'`, sur la saisie comme sur les lignes.

**F1-3. Un titre de l'accueil montre le vocabulaire interne de la maquette.**
- Où : `src/pages/index.astro:31`.
- Preuve : h2 « Sur le filet rouge de la carte » (`home-1440`, `m-02-scroll`). Le « filet rouge » est le trait dessiné par le site ; un client n'y comprend rien, ou pense à une viande.
- Attendu : un titre sur les plats, par exemple « Quatre plats de la carte ».

**F1-4. Des informations utiles du dossier manquent sur les cinq pages.**
- Preuve : le texte extrait de `index`, `maison` et `infos` ne contient ni terrasse, ni parking (voitures et vélos), ni accès PMR, ni groupes ou privatisation sur devis, ni moyens de paiement. Tout figure dans `dossier.md` (§ Pratique, et « Matière à site » 7 à 9). Le site actuel a une page dédiée aux groupes.
- Attendu : un bloc pratique sur `/infos/` (terrasse, parking, PMR, paiements) et une entrée « Groupes et fêtes, sur devis » avec le téléphone ou le formulaire.

### F2

**F2-1. Le visage du pizzaïolo est coupé sur mobile.**
- Où : `src/pages/maison.astro` (photo `07-pizzaiolo-four.jpg`, héros).
- Preuve : `maison-390` ne montre que le bras, le torse et un bord du profil, contre l'homme entier à 1440 px.
- Attendu : `object-position` vers la gauche (environ 25 %) ou un cadre moins haut sous 700 px.

**F2-2. Coquilles visibles sur la carte.**
- Où : `src/site.ts:20` et `donnees.json`.
- Preuve : la pizza « carbonara » s'affiche sans majuscule, seule des 26 (`m-05-scroll`) ; le remplacement `/carbonnara/i` écrit toujours en minuscules. On lit aussi « gorgonzala » (Fiorentina) et « Végétariene » (la recherche « végétarienne » ne la trouvera pas), « Parmiggiana » à côté de « Escalope parmigiana », et « pdt » dans la Salade Campagnarde.
- Attendu : conserver la casse du remplacement, corriger « gorgonzola » et « Végétarienne », écrire « pommes de terre ».

**F2-3. « La maison en cinq lignes » ressemble à une fiche de base de données.**
- Où : `src/pages/maison.astro:22`.
- Preuve : « La cuisine : italienne, pizzeria, cuisine française » recopie le champ `type_cuisine` en minuscules ; « Son titre : Il Condottiere » est sans contexte ; le titre décrit la mise en page (`maison-390`).
- Attendu : deux ou trois phrases sur la maison, ou un titre sur le sujet et des valeurs rédigées.

**F2-4. Affirmation non prouvée sur les boissons.**
- Où : `src/pages/carte.astro:88`.
- Preuve : « Vins français et italiens, boissons : la carte est sur place ». Le dossier cite des vins français et italiens et dit les boissons absentes du PDF ; il ne parle d'aucune carte sur place.
- Attendu : « Vins français et italiens. », ou une liste marquée illustrative.

**F2-5. La photo d'un inconnu passe pour celle du patron.**
- Où : `src/pages/maison.astro`, section « Une brasserie familiale, le patron en salle ».
- Preuve : `09-salle-homme-pizza.jpg` (`photos/index.json` : « identité non confirmée ») est posée contre ce titre, juste après la citation de Dino (`maison-1440`).
- Attendu : éloigner la photo du titre sur le patron, ou la légender de façon neutre (« En salle »).

**F2-6. L'en-tête collant prend 112 px sur mobile et tablette.**
- Preuve : mesuré à 360, 390 et 768 px (70 px à 1440). Sur la carte, avec la barre de rubriques, 157 px restent occupés, soit 20 % d'un écran de 780 px (`m-04-scroll`).
- Attendu : masquer la seconde ligne au défilement, ou tenir logo, liens et bouton sur une ligne à 768 px.

**F2-7. Deux repères `contentinfo` sur chaque page.**
- Preuve : axe `landmark-no-duplicate-contentinfo` (modéré), 5 pages à 1440 et 390 px, nœud `.pied` (`src/layouts/Base.astro`) ; absent de l'audit QA.
- Attendu : remplacer le `footer.pied` du site par un `div`, sans toucher à `kyw-footer`.

### F3

- **F3-1. Cibles tactiles de 18 px** : « Itinéraire », téléphone, « Réserver une table » et « Facebook » du pied, sur toutes les pages (20 px pour « Les 115 plats »). Attendu : au moins 24 px de haut.
- **F3-2. Apostrophes mélangées** : droites dans l'interface (« n'est », « d'homme », « L'adresse », « d'agneau »), typographiques dans les noms de plats. Attendu : ’ partout.
- **F3-3. Décor répétitif** : une mention manuscrite verte sur presque chaque section (« chez Dino », « à table », « la carte », « Dino », « à bientôt », « perdu ? ») ; dans le héros, un bout de trait vert au bord gauche et un trait rouge détaché à droite se lisent comme des défauts (`hero-1440`). Sur `/infos/`, le plan dessiné a un trait vert sans légende et n'est pas annoncé comme schématique.
- **F3-4. Redites et texte d'interface** : « Patron en salle, accueil sicilien et cuisine familiale » sur l'accueil, répété en titre et en liste sur `/maison/` ; « Les pizzas sont dépliées, ouvrez les autres rubriques » décrit l'interface.

## Ce qui est bien

1. La carte complète en HTML (115 plats, 12 rubriques, prix exacts), avec filtre et pizzas ouvertes d'emblée.
2. La réservation toujours à portée : bouton d'en-tête, téléphone cliquable, horaires identiques partout et en JSON-LD.
3. Une identité tirée du vrai logo, un héros net sur la pizza, aucune invention de note, d'avis ou de récompense.

## Hypothèses

- La « 404 » de la planche QA est la réponse brute du serveur : le vrai `404.html` du site a été jugé à part, sa violation de contraste n'est pas retenue.
- Les tirets demi-cadratins signalés par l'audit sont des plages horaires : non retenus.
