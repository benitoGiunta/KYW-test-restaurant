# Revue raw-skills · Pizza Mania (Florennes) · passe 1

Verdict : BLOQUANT (1 F0 : procédures affirmées sans preuve ; correction courte)

Lecture en une ligne de l'idée du site (formée sur les captures, avant DESIGN.md) : la toque au trait du logo devient le décor de tout le site, avec une carte complète et la commande Takeaway en action principale.

Scores /10 :
- Design 6 : système toque, pinceau et script cohérent, mais le premier écran croise le titre et le trait de 1024 à 1440 px, et aucune image de nourriture.
- Usabilité 6 : commande et appel toujours à portée, filtre utile, mais les ancres de familles arrivent sur des rubriques fermées et 4 familles sur 10 sont cachées à l'accueil.
- Créativité 7 : la toque vectorisée (séparateurs, plis, 404 renversée) ne ressemble pas à un gabarit de pizzeria.
- Contenu 5,5 : carte exacte (noms et prix confrontés à `donnees.json`), mais commande par téléphone inventée et page « La maison » creuse.
- Technique 8 : build OK, 0 erreur console, 0 lien interne mort (19), 0 débordement de 320 à 1440, LCP mobile < 1 s, CLS 0.

Preuves : `QA-revue1.md`, ses planches (accueil, carte = dossier « item », 404), et des scripts ciblés (5 pages à 1440, 390 et 320 px ; accueil à 360, 768, 1024, 1280 et 1920 px).

## Findings

### F0

**F0-1 · T-invente : commande par téléphone et information « en direct »** (`src/pages/infos.astro`, `src/pages/carte.astro`, `public/og/infos.jpg`)
- Preuve : « Commander en ligne ou par téléphone » (meta de /infos/), « commande sur la page en ligne ou par téléphone » (chapeau de /carte/), carte « Par téléphone · Un appel à la pizzeria · pendant le service », titre « Commander, appeler » (page et OG). `donnees.json:643` dit « Commande en ligne via Takeaway.com uniquement » ; le dossier ne prouve que le numéro, pas la prise de commande.
- Même défaut : « Les jours d'ouverture et les éventuelles fermetures sont affichés en direct sur la page de commande » n'a aucune source.
- Correction : garder le numéro et « Appeler » sans promettre de commande par téléphone (ou marquer la mention comme illustrative) ; réécrire le h1, la meta, le chapeau et l'OG ; retirer la phrase « en direct ».

### F1

**F1-1 · Les liens de familles n'ouvrent pas la rubrique visée** (`src/scripts/mouvement.js`, `src/pages/carte.astro`)
- Preuve : `details.open = false` après clic sur « Boissons » dans l'index (1440), sur « Pasta » (390), depuis la carte « Pasta » de l'accueil et par l'URL directe `carte/#boissons`. Seules les 2 premières rubriques sont ouvertes : 8 liens sur 10 mènent à un titre fermé avec « + ».
- Correction : ouvrir le `<details>` ciblé au chargement, au `hashchange` et au clic sur l'index.

**F1-2 · Premier écran : la toque traverse le titre** (`src/styles/global.css:57-63`)
- Preuve : à 1024x768, 1280x720 et 1440x900, le trait noir passe derrière « Mania, » et « Baurain » ; la virgule et le « a » se confondent avec la toque (noir sur noir), le détourage couleur papier découpe les deux formes. À 1280, la toque commence à x = 635 et le titre finit à x = 1114. Propre à 1920, 768 et 390.
- Le chevauchement est voulu (DESIGN R3), son exécution ne tient pas.
- Correction : décaler ou réduire la toque pour qu'elle n'atteigne au plus que la fin du titre, ou la passer en teinte claire derrière le texte.

**F1-3 · Familles cachées dans des rails sans indice** (`global.css:82` et `:125`)
- Preuve : accueil 1440, « Dix rayons sur la carte » montre 6 cartes pile à la largeur (scrollWidth 2224 pour 1296) : Accompagnements, Pasta, Desserts et Boissons sont invisibles. Index de /carte/ : 1722 px pour 1440, coupé à « Pasta ».
- Correction : en bureau, grille de 5 x 2 à l'accueil et index sur deux lignes (ou resserré) ; en mobile, garder le rail avec une carte coupée visible.

**F1-4 · Plan inventé** (`src/pages/infos.astro`, `figure.plan`)
- Preuve : trois rues dessinées au hasard et une « place » rectangulaire, légendées « Place Baurain » ; le libellé accessible ajoute « au centre de Florennes ». Un visiteur le lit comme un vrai plan.
- Correction : tracer le plan d'après la géométrie OpenStreetMap réelle, ou le retirer au profit de l'adresse et de « Ouvrir le plan » ; à défaut, légende visible « plan illustratif ».

**F1-5 · Aucune image de nourriture sur 5 pages**
- Preuve : planches accueil et carte : uniquement typographie, aplats et la toque répétée. Le dossier (section Photos) prévoit des photos libres marquées `placeholder` pour les sites produits.
- Choix assumé du constructeur (DESIGN R6), à arbitrer ; en l'état, un client de pizzeria ne voit aucune pizza.
- Correction : 2 ou 3 photos libres marquées illustratives (accueil, sélection de la carte, maison).

### F2

**F2-1 · « La maison » ne dit rien de la maison** (`src/pages/maison.astro`)
- Le h1 et le chapeau décrivent le logo ; « Les pizzas del mondo font le tour des cartes de pizzeria » est incompréhensible ; la liste « 40 / 5 familles de pizzas / 8,90 € » répète le texte en pseudo-métriques.
- Correction : recentrer sur des faits (place Baurain, emporter et livraison, Maredsous, pain maison, Mini Mania, avis), réécrire la phrase, retirer la liste chiffrée.

**F2-2 · Accord faux** (`src/pages/index.astro`) : « Marie, client Takeaway » ; écrire « cliente » ou une forme neutre (« avis Takeaway »).

**F2-3 · Section des cinq pizzas déséquilibrée, signature presque invisible** (`index.astro`, `.affiche`)
- Preuve : à 1440, environ 60 % de la largeur reste noire et vide ; garnitures très petites sous des noms géants ; au survol, la « toque qui se pose » mesure 63x49 px et ressemble au petit picto déjà présent.
- Correction : occuper la colonne droite (toque suiveuse grande, ou liste sur deux colonnes) et agrandir les garnitures.

**F2-4 · Filtre : « oeuf » ne trouve rien** (`src/scripts/mouvement.js:2`) : 0 résultat alors qu'Express et Capricciosa contiennent « œuf ». Ajouter `.replace(/œ/g, 'oe')` après la mise en minuscules.

**F2-5 · Titres en script trop serrés**
- 404 : les jambages de « le four » touchent le paragraphe, en bureau et mobile. Infos : la virgule d'« appeler, » mord sur « passer prendre ».
- Correction : interligne ou marge basse plus grands sur ces `h1`.

**F2-6 · Nom du restaurant absent de l'en-tête mobile** : seule la toque reste à 390 et 320 px ; sur /carte/ et /infos/, « Pizza Mania » n'apparaît nulle part au premier écran. Garder la signature, quitte à resserrer la navigation.

**F2-7 · Jours d'ouverture tus** : le site dit « de 17 h 30 à 22 h » sans jours, le JSON-LD n'a pas d'horaires, alors que `donnees.json` donne 7 jours sur 7 (revérifié le 01/01/2027 ; Facebook dit lundi à samedi). Un visiteur ne sait pas s'il peut commander le dimanche. Afficher « tous les soirs » selon le site du client, avec le dimanche signalé à confirmer, et ajouter `openingHoursSpecification`.

**F2-8 · Meta de /carte/** : « 75 lignes : … » est du jargon de production visible dans les résultats de recherche ; commencer par « 40 pizzas… ».

### F3

- F3-1 : téléphone et Facebook du pied à 20 px de haut (cible recommandée : 24 px).
- F3-2 : apostrophes droites partout, sauf « C’est » dans un avis ; unifier en typographiques.
- F3-3 : avis retouchés entre guillemets (`data.js`, « notifié » en « notifiés », majuscules) alors que le commentaire dit « tels quels » ; point final absent sur la grande citation.
- F3-4 : « 4 fromages » a pour garniture « 4 fromages ».
- F3-5 : en-tête à 94 % d'opacité, des titres fantômes transparaissent au défilement.
- F3-6 : images OG, toque coupée par le bandeau rouge.
- F3-7 : axe complet, `region` (modéré) sur `.cta-mobile` à 390 et 320 px.
- F3-8 : à 360 px « place / Baurain » passe sur deux lignes ; à 768 px la toque occupe presque tout le premier écran.
- F3-9 : « Dix rayons » (vocabulaire de magasin), « Commande en ligne chaque soir de service » (meta d'accueil, lourd).

Non retenus du QA : la violation de contraste de la « 404 » n'est pas reproduite sur le vrai `404.html` (axe 0 aux trois largeurs) ; les WARN `robots.txt` et sitemap sont des faux positifs connus sous `base`.

## Ce qui est bien (à ne pas casser)

1. Carte exacte et propre : prix et plats conformes, coquilles du site actuel corrigées, boissons rendues lisibles, filtre par ingrédient.
2. La toque du vrai logo comme système graphique (séparateurs au trait, 404 renversée), lisible en `reduced-motion`.
3. Conversion claire : « Commander en ligne » et « Appeler » en barre mobile, un seul bouton principal par écran, mention, logo KYW et `noindex` sur les 5 pages.
