# Revue raw-skills · Pépite, cave à manger · passe 1

Verdict : **BLOQUANT** (1 F0, 5 F1, 7 F2, 5 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la voûte en brique de la cave devient la forme de toute l'interface (photos cintrées, niches, arcs entre sections), en cuivre, pierre et machine à écrire.

Base de la revue : QA-revue1.md et ses planches (accueil, carte), puis mesures ciblées sur cave, maison, infos et `404.html` (axe-core, console, débordement, 1440/1024/768/390/320 px, reduced-motion). Serveur arrêté.

## Scores /10
- Design : 7. Système de voûte cohérent, mais héros qui dépasse l'écran et triptyque de photos floues sur /maison/.
- Usabilité : 6. Navigation claire, mais CTA du héros sous la ligne de flottaison en portable, « Venir » rogné à 360 et 320 px.
- Créativité : 7. Arcs, rayon de colis et frise propres au lieu ; eyebrows et numéros répétés ramènent au gabarit.
- Contenu : 5. Carte et presse fidèles, mais une gradation de colis inventée, des menus et horaires présentés de travers.
- Technique : 8. 0 erreur console, 0 requête en échec, 0 violation axe sur 6 pages et 5 largeurs, CLS 0, LCP mobile 0,9 à 1,2 s.

## Findings

### F0 (bloquant)
1. **F0-1 · Colis : gradation et modalité inventées** (`src/pages/cave.astro:30`, `:21-29`, `src/data.js:73`).
   « Du plus petit au plus généreux : composition et prix en boutique. » Le dossier ne donne que trois noms (« colis cadeaux (Chou, Chouchou & Chou Chéri) »), sans taille, rang ni lieu de vente. Le texte du site actuel parle de « sélections » et dit « Commandez-les en ligne ! » (`site-actuel/infos.json`), ce qui contredit « en boutique ». Les niches de hauteur croissante, les chiffres I, II, III et la troisième en cuivre répètent la hiérarchie inventée.
   Correction : supprimer la phrase, ou la réduire à « Composition et prix : à demander à la maison. » ; trois niches de même hauteur, même fond, sans I, II, III.

### F1 (majeur)
2. **F1-1 · « Le menu de la semaine » est faux** (`src/pages/index.astro:31`). Le Menu Fondue aux Herbes est daté du samedi 26 décembre 2026, passé au 01/01/2027. Le commentaire de `src/data.js:34-35` interdit lui-même de le présenter comme actuel. Les dates ne sont affichées nulle part.
   Correction : « Un menu récent de la maison » et la date (« samedi 26 décembre 2026 ») sur l'accueil et sur /carte/.
3. **F1-2 · « Voici les deux derniers » et « Le menu précédent » sont faux** (`src/pages/carte.astro:14`, `:19`, `:24`). Le second menu date du 12 au 14 novembre ; le dossier annonce entre les deux « Les Best of de Cuisinémoi » du 16 au 20 décembre. Le visiteur croit aussi à deux prix en cours (50 € et 58 €) faute de date.
   Correction : « Deux menus récents », chacun titré de sa date.
4. **F1-3 · Horaires de la boutique faux le samedi** (`src/data.js:31`, pied des 6 pages ; `src/pages/infos.astro:14`). « boutique l'après-midi » et « la boutique dès l'après-midi » : le samedi elle ouvre dès 10 h 30, comme le dit le tableau de la même page /infos/.
   Correction : « boutique dès 16 h (jeudi, vendredi), dès 10 h 30 le samedi ».
5. **F1-4 · Héros d'accueil plus haut que l'écran** (`src/styles/global.css:73-75`). Bas du bouton « Réserver une table » mesuré à 831 px pour une fenêtre de 768 (1366x768), 783 pour 720 (1280x720), 1132 pour 1080 (1920x1080), 498 pour 390 (844x390) : le bouton et la phrase d'accroche sont hors champ. À 1440x900 il reste 8 px. Cause visible : `min-height: calc(100svh - 4.5rem)` alors que l'en-tête mesure 100 px, plus un titre très grand.
   Correction : hauteur calée sur la vraie hauteur d'en-tête, `--t-affiche` borné aussi en `svh`, voûte réductible ; bouton entièrement visible à 1280x720.
6. **F1-5 · Triptyque de /maison/ recadré hors sujet** (`src/pages/maison.astro:39-42`). Les bandes sources (630x2120) sont coupées au centre en 2/3 : le panneau « Dessert aux fruits rouges » n'est qu'un flou blanc (le dessert est tout en bas), le panneau « Service du vin » montre une tête sans bouteille, la bougie est tronquée. L'alt décrit l'invisible. Preuve : capture élément à 1440 et fichiers sources.
   Correction : `object-position` vers le bas de chaque panneau (environ 50 % 80 à 100 %), vérifié à 390 et 1440 px.

### F2 (mineur)
7. **F2-1 · « Venir » estompé ou coupé sur petits mobiles** (`src/styles/global.css:34-37`, `:233`). À 360 px le masque en dégradé efface « Venir » alors qu'il tient à l'écran (droite à 344 px) ; à 320 px le lien s'arrête à 344 px, hors fenêtre (nav `scrollWidth` 344 pour 280). Correction : quatre liens qui tiennent à 320 px (corps ou gouttière réduits), sans masque.
8. **F2-2 · En-tête collant trop haut sur mobile** : 124 px en deux rangées, soit 15 % à 390x844, 19 % à 360x640, 32 % en paysage 844x390. Correction : réduire le logo et les marges, ou ne garder collante que la rangée du bouton.
9. **F2-3 · Bandeau de réservation qui renvoie ailleurs** (`src/pages/index.astro:82`). « numéro sur la page Venir » impose un détour. Correction : afficher le numéro en lien `tel:` dans la phrase.
10. **F2-4 · Prix du vin écrit deux fois côte à côte** (`src/pages/carte.astro:46`). « 5,50 € / 12,50 € » géants et sans « de… à », puis « Vin au verre de 5,50 € à 12,50 € ». Planches `d-05-scroll` et `m-04-scroll` : se lit comme deux tarifs orphelins. Correction : supprimer le bloc géant ou en faire le titre unique.
11. **F2-5 · Urgence fabriquée** (`src/pages/carte.astro:59`). « Réservez avant qu'il ne change. » alors que les deux menus affichés sont déjà passés. Correction : « Réserver une table ».
12. **F2-6 · Phrase incorrecte** (`src/pages/infos.astro:35`). « les horaires peuvent changer : un message avant de venir. » Correction : « envoyez un message avant de venir. »
13. **F2-7 · Réflexes de gabarit** : eyebrow au-dessus de presque chaque titre (5 sur l'accueil), numéros 01/02/03 sur le menu (`index.astro:38`), I/II/III sur les colis, trois titres en « Trois… ». « Trois partis pris » (`cave.astro:50-51`) transforme un avis Mapstr (« cultivateurs locaux ») en engagement de la maison, suivi de « Partage et convivialité » sans contenu. Correction : retirer la moitié des eyebrows et les numéros, supprimer la troisième puce.

### F3 (finition)
14. **F3-1** : « Une cave en pierre sous la rue Notre-Dame » et « Descendez à la cave. » (`maison.astro:16`, `:63`) : voûte prouvée par les photos, ni le sous-sol sous la rue ni la descente ne sont écrits au dossier. « des bougies sur les tables » vient des soirées de 2022. Reformuler (« sous la voûte »).
15. **F3-2** : numéro affiché « 0476 620182» ; écrire « 0476 62 01 82 ».
16. **F3-3** : apostrophes droites et courbes mêlées (« n'est », « qu'il », « L'esprit » contre « l’après-midi ») et quelques espaces sécables avant « : » « ? ». Passer à U+2019 et U+00A0.
17. **F3-4** : triptyque à défilement horizontal à 390 et 768 px sans indice (à 768 le troisième panneau est coupé, droite à 829 px).
18. **F3-5** : JSON-LD `openingHoursSpecification` avec `opens` sans `closes` ; ajouter une fermeture seulement si elle est connue, sinon retirer le bloc.

## Ce qui est bien
1. La voûte tenue partout (héros, transitions entre fonds, niches) avec la vraie photo de la cave : un site qu'on ne peut pas confondre.
2. Les deux menus, le gin, la presse et la citation Mapstr reprennent le dossier mot pour mot ; mention KYW, logo, `noindex`, titres et descriptions distincts sur les 6 pages, 404 désignée.
3. Base technique saine : 0 violation axe, 0 débordement de page, contenu visible en reduced-motion, tableau d'horaires lisible à 390 px.

## Hypothèses et limites
- F0 retenu parce que le prompt du relecteur classe toute donnée absente et non marquée `placeholder` comme bloquante.
- Les liens « Réserver » pointent vers `https://pepite-caveamanger.be`, seule URL du dossier : non compté comme défaut.
- LCP, CLS et survols repris du QA, non remesurés. Liens externes non appelés.
- Sur les captures pleine page de /cave/, les niches semblent couvrir la phrase sous elles : artefact de l'animation au défilement, vérifié à l'écran (0 point recouvert), non retenu.
