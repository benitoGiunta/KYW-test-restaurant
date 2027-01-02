# Revue raw-skills · La Cittadella Pizzeria · passe 1

Verdict : A_CORRIGER (0 F0 · 7 F1 · 6 F2 · 3 F3)

Lecture en une ligne de l'idée du site : la boîte à pizza (coins coupés, pointillés de pliage, étiquettes collées, tranche qui défile), pour commander vite à emporter ou en livraison. L'idée se devine, mais elle reste un habillage de bordures.

## Scores /10
- Design : 6. Palette et Bodoni tenus ; logo avec résidus, étiquettes invisibles à l'accueil, héros bureau déséquilibré.
- Usabilité : 6. Commander est partout ; le téléphone et les horaires manquent au premier écran, l'index de la carte mène à une rubrique fermée et masquée.
- Créativité : 6. La boîte est une bonne piste ; sur les captures elle se réduit à des coins coupés.
- Contenu : 6. 87 lignes de carte exactes ; trois images seulement, dont deux vues de la même maquette promo, citation fautive, titres obscurs.
- Technique : 8. 0 erreur console, 0 lien interne mort, CLS 0, LCP mobile 976 ms ; débordement à 320 px.

## Vérifié sans écart
Build exit 0 (QA) ; 87/87 plats et prix confrontés à `donnees.json` ; adresse, téléphone 081, horaires, zones de livraison, ECO-10 (copie réellement le code), Facebook et JSON-LD conformes ; commande et réservation en 200 ; mention, logo KYW et `noindex` sur les 5 pages ; un seul h1 ; filtre de la carte fonctionnel ; aucune animation en mouvement réduit.
Faux positifs à ne pas traiter : contraste de la « 404 » du QA (réponse brute du serveur, la vraie `404.html` passe) ; focus « invisible » sur le radio de la carte (contour posé sur le `span`, `site.css:196`).

Captures du relecteur : `.shots-la-cittadella-raw-skills-revue1/relecteur/` (à la racine du dépôt).

## Findings

### F1 majeur

**F1-1 · Logo avec des morceaux de cercle.** `src/assets/logo-cittadella.png`, rendu par `src/layouts/Base.astro:82` et `:98`. Preuve : `logo-sur-fond-jaune.png` montre deux arcs noirs aux bords gauche et droit ; ils se lisent comme des apostrophes ou des parenthèses dans l'en-tête et le pied de toutes les pages (`details-logo-plan-boutons.png`). Correction : effacer les arcs (garder « La Cittadella / PIZZERIA »), recadrer, vérifier la version claire du pied.

**F1-2 · Plan inventé et libellé coupé.** `src/pages/infos.astro:25-40`. Quatre rues tracées à la main, sans rapport établi avec le quartier, présentées comme plan (« stylisé » n'est dit que dans le titre SVG) ; le nom s'arrête à « Avenue des Combatta » à 390 et à 1440 (`details-logo-plan-boutons.png`). Correction : retirer les rues fictives (bloc adresse et itinéraire sans pseudo-carte) ou tracer un fond réel avec attribution ; dans tous les cas, nom de rue entier.

**F1-3 · Visuels promo employés comme photos.** `src/pages/maison.astro:23`, `src/pages/carte.astro:34`, `public/og/carte.jpg`, `maison.jpg`, `infos.jpg`. La boîte porte « -10% » en grand et un faux bouton « Commander » peint dans l'image, tronqué (« II Comm… ») ; même scène sur les deux pages et trois images OG ; à la maison, le bloc titre recouvre le tiers droit (`maison-infos-404-1440.png`, `og.png`). Ce sont les fichiers classés « visuel promo / illustratif » dans `photos/index.json`. Correction : photos de pizza ou de four libres marquées `placeholder: true` (prévu par le dossier), différentes d'une page à l'autre ; à défaut, recadrer sur la garniture seule. Régénérer les OG.

**F1-4 · Fautes en corps géant.** `src/pages/maison.astro:35` (texte dans `src/lib/donnees.mjs`). « passionné. J'ai enfin » (phrase coupée), « savoir faire », « produits frais d'origines italienne », majuscule à « Pizzaïolo » : c'est le plus gros texte de la page (`maison-infos-404-1440.png`). Correction : corriger l'orthographe sans changer le sens (« … en tant que pizzaïolo passionné, j'ai enfin réalisé… savoir-faire… d'origine italienne »).

**F1-5 · Les trois plats de l'accueil ont l'air d'un bug.** `src/pages/index.astro` (section « Trois raisons »), `src/styles/site.css:96-104` et `:155`. Les étiquettes crème sur section crème sont sans fond visible : il reste trois petits textes penchés, à des hauteurs différentes, avec un pointillé isolé ; prix détaché au bord de la colonne (`accueil-1440.png`, `pages-390.png`). C'est la seule preuve de la carte sur l'accueil. Correction : fond kraft ou bordure franche, alignement commun, corps plus grand ; inclinaison seulement si le support se voit.

**F1-6 · Débordement horizontal à 320 px sur Infos.** `src/styles/site.css:231` / `:274`. `scrollWidth` 373 pour 320 : `.ouverture__texte`, h1, chapeau, actions et plan vont jusqu'à x = 373 (`infos-320.png`). « Combattants 2, » impose la largeur. Correction : `grid-template-columns: minmax(0, 1fr)` en mobile et corps du h1 plafonné en `vw`. La carte déborde aussi de 5 px à 320 (325).

**F1-7 · L'index de la carte mène à une rubrique fermée et cachée.** `src/pages/carte.astro:68-84`, `src/styles/site.css:28` et `:197`. Clic sur « Boissons » : le `details` reste fermé (`open: false`, 390 et 1440) ; à 390, son titre (y = 96) passe sous la barre de rubriques collante (64 à 130) (`carte-filtre-et-ancre.png`, 2e vue). Correction : ouvrir la rubrique au clic et au chargement avec ancre ; `scroll-margin-top` d'au moins 140 px en mobile.

### F2 mineur

**F2-1 · Boutons au trait cassés en mobile.** `src/styles/site.css:383`. « Réserver » est net, mais « Itinéraire » et « Retour à l'accueil » gardent le `clip-path` à pans de `.bouton` avec un contour en `box-shadow` : les quatre coins sont ouverts (`details-logo-plan-boutons.png`). Correction : ajouter `clip-path: var(--carre)` à la règle (et au survol).

**F2-2 · Compositions d'ouverture bancales en bureau.** Accueil 1440 : tout le quart haut droit vide, environ 150 px de blanc entre le h1 et les boutons empilés, pizza reléguée en bas à droite (`accueil-1440.png`). Carte : titre en 4 lignes étroites, « Une » seul, à côté d'un grand vide (planche QA carte, `d-01-hero`). Correction : faire monter la pizza à hauteur du titre, rapprocher les boutons ; élargir la colonne du h1 de la carte (2 lignes).

**F2-3 · Ni téléphone ni horaires au premier écran.** `src/layouts/Base.astro` (en-tête, barre `.cta-mobile` ligne 94). Pour de l'emporter, 081 51 27 04 n'apparaît qu'au pied et au bas d'Infos ; « mercredi fermé » n'est qu'au pied. Correction : numéro cliquable dans l'en-tête ou en second bouton de la barre mobile ; ligne courte d'horaires sous les boutons du héros.

**F2-4 · Titres obscurs et formules répétées.** « Trois raisons d'ouvrir la boîte » / « Ce qu'on colle sur le couvercle » (`index.astro:35-36`) ne disent pas qu'il s'agit de trois plats ; « Goûter plutôt que lire » (`maison.astro:52`), « La boîte vous attend » (`index.astro:66`) sont du remplissage ; « Décoller le code » (`index.astro:59`) pour « Copier le code » ; « Ce qui part de l'avenue des Combattants » puis « Ce qui sort du four de l'avenue des Combattants » se répètent. Correction : titres factuels (« Trois plats de la carte », « Copier le code », « À emporter ou livré »).

**F2-5 · Signature peu lisible, réflexes génériques.** Drapeau italien + surtitre en capitales espacées au-dessus de presque chaque titre ; bandeau « La Cittadella · Pizzeria · Namur » répété sur les 5 pages, un mot sur deux grisé ; la boîte se réduit à des coins coupés (planches QA, `pages-390.png`). Correction : supprimer la moitié des surtitres, donner au couvercle une présence identifiable à l'ouverture, réserver le bandeau à une page ou lui faire porter une information (horaires, zones).

**F2-6 · Données à fiabiliser.** « Itinéraire » vise des coordonnées « à confirmer » (`infos.astro`) : utiliser l'adresse en destination. Les horaires affichés (source `/contact`) sont contredits par le visuel du site et un site tiers : à signaler au client avant mise en ligne (`RAPPORT.md`), pas à modifier sans preuve.

### F3 finition

- **F3-1** Orthographe de la carte, héritée de la source : « Quattro fromaggi » (formaggi), « Tricoloré », « Arabiata » (Arrabbiata, aussi `maison.astro:15`), « boscaiola gratiné » (gratinée).
- **F3-2** axe : `landmark-no-duplicate-contentinfo` sur les 5 pages (`footer.pied` et pied KYW) ; `region` sur `.cta-mobile` à 390. Correction : un seul repère `contentinfo`, barre mobile dans un `nav` nommé.
- **F3-3** Accueil 390 : h1 en 5 lignes avec « livrées » seul, la pizza passe en partie sous la barre fixe (`carte-filtre-et-ancre.png`, 4e vue). Réduire légèrement le corps.

## Ce qui est bien (à ne pas casser)
1. La carte : 87 lignes exactes, familles repliables, filtre, prix alignés, lisible à 390 px.
2. Commander reste à portée (en-tête, barre mobile) et le code ECO-10 se copie avec un retour clair.
3. Infos : tableau d'horaires net (mercredi marqué), trois zones de livraison lisibles, grand numéro ; 404 dessinée et cohérente.
