# Revue raw-skills · Pizzeria Treviglio · passe 1

Verdict : BLOQUANT

Lecture en une ligne de l'idée du site (avant lecture de DESIGN.md, non lu) : le four à bois comme fil conducteur (voûte qui masque les images, briques, sole, pelle sur les boutons).

Scores /10
- Design : 7. Système voûte et briques cohérent et propre à ce restaurant ; le titre d'accueil posé sur la pierre claire et les vignettes floues le tirent vers le bas.
- Usabilité : 5. Les liens de la carte mènent à des familles repliées ; le bouton « Réserver » de bureau n'affiche aucun numéro.
- Créativité : 7. Plan SVG, « quatre gestes », arcs et rangs de briques animés en CSS.
- Contenu : 6. Carte et horaires issus de donnees.json (68 plats) ; une affirmation inventée sur les desserts et boissons, des descriptions coupées.
- Technique : 7. Build OK, 0 erreur console, 0 requête en échec, CLS 0, LCP mobile 920 ms ; violation axe sérieuse, images sous-dimensionnées.

Mesures : captures QA-revue1 (accueil, carte, 404) et scripts ciblés sur 5 pages x 6 largeurs (360 à 1920). Débordement de page 0 ; un seul h1, noindex, mention et un logo KYW partout ; liens internes et ancres présents ; formulaire externe en 200.

## Findings

### F0

**R1 · F0 · T-invente : desserts, boissons et prix « affichés sur place »**
`src/pages/carte.astro:79-80`. Texte : « Desserts et boissons se choisissent à table » / « Prix affichés sur place. » Le dossier dit « desserts, boissons : inconnu » et « pas de boissons ni desserts sur la carte ». Rien n'est marqué illustratif (capture `anchor-1440`, m-05 de la planche carte).
Correction : supprimer ces deux phrases. Titre d'appel neutre tiré du dossier (par exemple « Réserver une table ») avec le téléphone visible. Aucune mention de desserts ou de boissons.

### F1

**R2 · F1 · Les liens vers une famille de la carte ne l'ouvrent pas**
`src/pages/carte.astro:44,54,59`. Clic réel sur `#secondi`, `#primi-piatti`, `#insalate` à 1440 et 390 : `details.open = false` après 1,2 s. « Voir à la carte » (Ossobuco, Frutti di mare, Ravioli) et l'index des familles mènent à un titre suivi de « Déplier », sans aucun plat (capture `anchor-1440` : Secondi replié).
Correction : ouvrir le `<details>` visé au clic et au chargement avec fragment (`hashchange` + état initial), ou laisser toutes les familles ouvertes. Vérifier les 6 ancres.

**R3 · F1 · Titre d'accueil illisible par endroits sur la photo**
`src/styles/global.css:76` (`margin-right: min(-22vw,-120px)`), `:84` (`margin-top:-64px` mobile). À 1440, « au / bois / Flawinne » passe en crème sur la pierre beige du four : contraste mesuré sur les pixels des glyphes, 11,6 % sous 3:1, 5e centile 2,04:1, minimum 1,27:1. Même chevauchement à 390, avec la bande sombre de la sole qui coupe le titre (d-01-hero, m-01-hero).
Correction : sortir le titre de la photo, ou poser un dégradé sombre sur la zone recouverte. Viser au moins 4,5:1 sur le 5e centile à 390, 1024 et 1440.

**R4 · F1 · Photos agrandies et floues (`sizes` ignore le recadrage `cover`)**
`src/pages/four.astro:37` : les quatre « gestes » chargent 320x180 pour une boîte de 276x368, soit 2,04x à DPR 1 (environ 4x sur écran à haute densité). `four.astro:28` : 640x360 pour 632x474 (1,32x). `index.astro:25` : 853x480 pour 799x599 (1,25x). Les sources font 1280x720.
Correction : calculer `sizes` sur la largeur de source nécessaire (boîte 4/3 : x1,33 ; boîte 3/4 : x2,37) et ajouter les largeurs jusqu'à 1280. Vérifier que le rapport boîte / fichier reste au plus à 1,1.

**R5 · F1 · « Réserver » de bureau sans numéro visible**
`src/components/Entete.astro` (bouton d'en-tête), `index.astro:20`. Les boutons « Réserver » / « Réserver une table » sont des liens `tel:` seuls. À 1440, aucun numéro sur le premier écran de l'accueil ni dans l'en-tête ; le numéro et le formulaire n'apparaissent qu'au pied de page et sur Horaires. Sur ordinateur, le clic ouvre au mieux un choix d'application.
Correction : afficher « 081 57 07 90 » à côté du bouton (en-tête et hero) dès 860 px, ou faire mener le bouton de bureau à `/infos/` (téléphone et formulaire).

### F2

**R6 · F2 · Descriptions coupées en pleine phrase**
`src/pages/index.astro:10`. « …sauce tomate fraîche,… » (virgule suivie de points de suspension), « …généreuses touches de… » (le mot « truffe » disparaît), « …ragoût maison mijoté à la… » (d-03-scroll, capture pleine page 1440).
Correction : afficher la description entière, ou des textes courts écrits à partir des seuls ingrédients de donnees.json.

**R7 · F2 · Vignette « Ossobuco et scaloppine » sans ossobuco**
`src/pages/carte.astro:15`. La photo `08` montre des plats gratinés devant la flamme (l'alt le dit). La vignette laisse croire à un ossobuco. La carte « Ravioli » montre surtout une viande grillée (`:17`).
Correction : retitrer d'après le sujet de la photo, ou retirer la vignette faute de photo du plat.

**R8 · F2 · Mobile : deux spécialités sur quatre invisibles**
`src/styles/global.css:144`. `grid-auto-columns: 46%` : à 390, seules « Pizzas » et « Ossobuco » sont à l'écran, sans amorce de la troisième (m-02 carte). « Frutti di mare » et « Ravioli » passent inaperçus.
Correction : grille 2x2, ou colonnes de 72 % qui laissent voir la suivante.

**R9 · F2 · Zones défilantes inaccessibles au clavier (axe « serious »)**
`scrollable-region-focusable` à 390 : `.sorties-liste` (`index.astro`) et `ol` des gestes (`four.astro`).
Correction : `tabindex="0"` et libellé sur le conteneur défilant, ou empilement vertical sous 860 px.

**R10 · F2 · Composition mobile de l'accueil**
`src/styles/global.css:82-89`. La devise se retrouve orpheline sous les boutons, la phrase d'intro (pâte à la main, four, rue) est masquée (`display:none`), la photo est petite et le titre à cheval sur son bord bas (m-01-hero).
Correction : devise en surtitre au-dessus du h1, photo entière puis titre en dessous, intro courte conservée.

**R11 · F2 · Procédure de commande non prouvée**
`src/pages/infos.astro` (appel final). « Sur place, à emporter ou en livraison : un appel, et le four s'en occupe. » Le dossier prouve les trois services et la réservation par téléphone ou formulaire, pas la commande par téléphone. Même idée dans « Réserver, commander, écrire ».
Correction : « Sur place, à emporter ou en livraison. » puis « Réserver une table par téléphone » ; retirer « commander ».

**R12 · F2 · Avis de la page Le four sans attribution**
`src/pages/four.astro:61-62`. Deux citations géantes sans « Avis d'un client » ni source, alors que l'accueil en met une.
Correction : ajouter un `figcaption` « Avis relevé sur le site du restaurant ».

### F3

**R13 · F3 · Apostrophes droites** dans la devise (`site.ts`) et les avis (« d'Italia », « c'est », « l'aise », « n'avais ») alors que le reste utilise « ’ ». Correction : normaliser à l'affichage.

**R14 · F3 · Logo d'en-tête illisible** : 96 px (74 px mobile), « Ristorante e Pizzeria » et la devise indéchiffrables, le haut touche le bord (`global.css:38,47`). Correction : hauteur utile plus grande avec une marge, ou logo recadré sur « Treviglio ».

**R15 · F3 · Formules** : « Réservez par téléphone, ou passez voir la carte avant. » est bancal (`four.astro`) ; « Une table près du four ? » suggère un placement que rien ne garantit. Correction : « Réservez par téléphone. La carte est en ligne. » / « Une table chez Treviglio ? »

## Faux positifs à ne pas corriger
- La 404 signalée par QA (contraste, cible de 20 px) est la réponse brute de `serve.mjs`. `404.html` passe : axe 0 violation.
- Les tirets des plages horaires (« 12 h – 15 h ») sont corrects.
- `sitemap-index.xml` existe dans `dist/`.
- Le plan SVG tronqué dans une capture pleine page est l'état de départ de la révélation au défilement ; il s'affiche entier à l'écran.

## Ce qui est bien
1. Carte complète et fidèle : 68 plats, `donnees.json` identique à la source, prix et horaires cohérents, JSON-LD présent.
2. Identité voûte, briques et pelle tenue sur les cinq pages, 404 comprise, sans gabarit générique.
3. Base technique saine : CLS 0, LCP mobile sous 1 s, aucun débordement de 360 à 1920, pied KYW et mention conformes.
