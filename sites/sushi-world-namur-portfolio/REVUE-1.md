# Revue portfolio · Sushi World Namur · passe 1

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site (avant DESIGN.md) : un flyer de snack pop sur fond fuchsia, où chaque section est une affiche pleine couleur (rose, vert wasabi, saumon, jaune) avec des étiquettes noires en serif/mono, et une carte de 286 lignes consultable avec recherche.

Preuves lues : `QA-revue1.md` et ses 3 planches (accueil, carte, 404) ; captures ciblées de ma part (1440 et 390 px) sur les 3 pages que la QA n'avait pas couvertes (livraison, maison, réservation) ; vérifications par script sur `dist/` et `src/data/`. Serveur local arrêté.

## Scores /10
- Design 8 : identité fuchsia/vert/jaune tenue sur 6 pages, hero plein écran lisible (`d-01-hero`), blocs de couleur nets, pas de dégradé ni de verre.
- Usabilité 8 : menu burger mobile OK (5 liens, 90 px de haut), barre Appeler/Réserver fixe en mobile, recherche de la carte fonctionnelle (« tiger » : 7 plats ; « zzzz » : message vide + bouton d'effacement), onglets de catégories qui atterrissent sous les barres collantes.
- Créativité 7 : le motif « étiquettes collées » et le tampon rotatif SW sont propres à la marque, mais le mot italique dans chaque titre (« plein sushi », « chez vous », « à partager », « Réserver, venir ») est un procédé répété.
- Contenu 6 : prix et noms de plats conformes au dossier (286/286, 0 écart de prix), horaires, adresse, téléphone, Zenchef et Instagram conformes ; mais une promesse sur les allergènes que la carte affichée ne tient pas (F1-1) et des fautes d'accord (F2-2).
- Technique 9 : 0 erreur console, 0 requête en échec, 0 violation axe sur les 5 pages du site (accueil, carte, livraison, maison, réservation) à 1440 et 390 px, 0 débordement, 0 lien interne mort (base respectée), 1 seul h1 par page, `lang="fr"`, JSON-LD Restaurant sans note ni avis inventés, images ≤ 215 Ko, 3 polices préchargées, LCP mobile 1,0 à 1,1 s, CLS 0.

## Findings

### F0
Aucun. Build OK (6 pages, sans erreur), pas d'invention non marquée, mention « Maquette KYW, certaines données sont illustratives », logo KYW et `noindex, nofollow` présents sur les 6 pages.

### F1 (majeur)
- **F1-1 · T-faux · promesse « ingrédients et allergènes pour chaque plat » non tenue par la carte affichée.** Textes : carte d'accueil « Ingrédients et allergènes sont indiqués pour chaque plat » (`src/pages/index.astro`), pastille « Allergènes indiqués » et `valeurs`/`stickers` dans `src/data/site.ts`, méta description de `/carte/` (« avec ingrédients et allergènes »), `/maison/` (« une carte avec ingrédients et allergènes »). Preuve : dans le texte rendu de `/carte/`, le mot « allergène » n'apparaît que sur 3 plats sur 286 ; 57 plats n'ont aucune description ; `donnees.json` ne contient aucun champ allergènes. Le dossier dit que la carte du site de l'enseigne les indique, pas cette maquette. Sur un sujet de santé, la page ne doit pas promettre ce qu'elle n'affiche pas. Correction : reformuler (« Ingrédients et allergènes détaillés sur la carte en ligne de l'enseigne », avec lien vers sushiworld.be) ou retirer la pastille ; aligner les trois méta descriptions ; ajouter sur `/carte/` une ligne « Allergènes : à demander au restaurant ou voir la carte de l'enseigne ».

### F2 (mineur)
- **F2-1 · Pastille de section tronquée en mobile.** Dans l'en-tête à 390 px, la pastille qui nomme la section en cours coupe ses mots : « Plateaux » devient « Plateau… » (scrollWidth 72 pour 68), « Livraison » devient « Livrai… » (78 pour 68), et « Sushi… », « Bowls… », « Accom… » sur la carte (`m-03-scroll`, `m-04-scroll` de l'accueil ; `m-02` à `m-05` de la carte). Ça ressemble à un bug. Correction : élargir la pastille (min-width en `ch`) ou réduire la fonte, ou afficher un libellé court (« Rolls », « Plats », « Livrer »).
- **F2-2 · Faute d'accord « 1 pièces ».** 37 plats (bao, temaki, etc.) affichent « (1 pièces) » ; la source porte « 1 pièces » (`carte.json`, champ `description`). Correction : normaliser au build (`1 pièces` → `1 pièce`) ; harmoniser aussi « 1 pce » / « 2 pces » / « pièces » (3 écritures).
- **F2-3 · Alt de la façade affirme un fait non confirmé.** `photos/facade.webp` est décrite « Façade rose du restaurant de Namur » et sert sur `/livraison/` et `/maison/` ; le dossier dit « image de la fiche Namur (à confirmer) ». Correction : alt neutre (« Terrasse et auvent rose Sushi World ») ou `placeholder: true` avec la mention déjà utilisée pour les données illustratives.

### F3 (finition)
- **F3-1 · Slogan répété trois fois** (accroche du hero, manifeste de l'accueil, entête de `/maison/`) : l'audit le signale deux fois sur l'accueil. Garder le hero et le manifeste, remplacer l'entête de `/maison/` par une phrase propre à Namur.
- **F3-2 · Menus sans contenu.** Les 4 menus (Love, 3, 4, 5 Party) portent la même description « Plateau de la carte (voir catégorie Les plateaux) » (4 répétitions relevées par l'audit) et aucune composition. Remplacer par un lien d'ancre vers la catégorie ou par le nombre de pièces s'il est dans la carte.
- **F3-3 · Notes d'agence visibles côté public** : « ne figurent pas dans le dossier : à valider avec le restaurant » (`/livraison/`), « Le lien Zenchef correspond à la fiche de l'enseigne » (`/reservation/`). Les étiquettes « À confirmer » sont honnêtes, mais « dossier » est un mot d'interne ; écrire « à confirmer avec le restaurant ».
- **F3-4 · Texte courant petit** : 13 px pour ~900 caractères sur l'accueil (cartes, horaires, pied de page), en bureau comme en mobile ; 11 px pour 106 caractères (étiquettes). Passer le texte courant mobile à 15 px au moins.
- **F3-5 · Procédés répétés (slop léger)** : une étiquette mono au-dessus de chaque bloc (« À LA CARTE », « AMAZING ROLLS », « TROIS FAÇONS DE MANGER »), un mot italique dans chaque titre, quatre tuiles de chiffres égales (« La maison en chiffres ») dont 286 et 9 déjà dits dans la carte « À la carte ». Varier une ou deux sections.
- **F3-6 · Noms de plats hérités de la source non normalisés** : « Budda Roll » / « Buddha bao », « Saumon/ Avocat » (espace après la barre), « PERLE DE COCO » en capitales, « uijin yuzu » en minuscules. Passer par une fonction de nettoyage au build (espace après `/`, casse).

## Points de la QA à corriger (faux positifs, pas des findings du site)
- « 404 : axe `color-contrast` serious (2 nœuds), cible 128 x 20 » : mesuré par moi, ces deux défauts viennent de la 404 générique KYW (`dist/404.html`, titre « Page introuvable · KYW ») que le serveur renvoie pour toute URL inconnue sous `/sushi-world-namur/portfolio/`, pas de `dist/sushi-world-namur/portfolio/404.html`. Cette dernière a 0 violation axe et 0 cible trop petite à 1440 et 390 px. Conséquence à connaître : la 404 dessinée du site n'est servie que si on l'ouvre directement ; sur Vercel, une URL inconnue affiche la page générique. Hors périmètre du site.
- « Pas de robots.txt, pas de sitemap » : `robots.txt` (Disallow: /), `sitemap-index.xml` et `sitemap-0.xml` existent sous `dist/sushi-world-namur/portfolio/` ; l'audit les cherche à la racine du domaine.
- « skipLinkFirst false » : le lien « Aller au contenu » est bien le premier arrêt clavier.
- Les captures complètes ne couvrent que 3 pages sur 6 ; livraison, maison et réservation ont été contrôlées ici (axe, console, débordement, mobile, reduced-motion sur `/maison/` : aucun contenu à opacité < 0,5 après défilement).

## Ce qui est bien (à ne pas casser)
1. Hero plein écran en bureau comme en mobile : titre en trois blocs de couleur sur la photo fuchsia (`d-01-hero`, `m-01-hero`), LCP mobile ~1,1 s, CLS 0.
2. La carte : 286 plats, prix tous conformes au dossier, onglets collants, recherche avec état vide, 0 erreur ; tout ça en JS léger (61 Ko gz).
3. Honnêteté des données manquantes : dimanche « fermé (à confirmer) », e-mail marqué « adresse générale de l'enseigne », formulaire de réservation annoncé comme démonstration sans envoi, aucun avis ni chiffre inventé (chiffres sourcés « site sushiworld.be »).
