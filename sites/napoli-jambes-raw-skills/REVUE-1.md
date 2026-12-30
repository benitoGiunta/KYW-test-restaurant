# Revue raw-skills · Pizzeria Napoli Jambes · passe 1

Verdict : BLOQUANT

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le nœud papillon tricolore du logo devient la structure, avec 30 cm à gauche, 50 cm à droite et le nom de la pizza au nœud.

## Scores /10

- Design : 6. Bodoni, crème, encre et aplats tiennent bien ; les bandes rayées (frise horaire, 404) ressemblent à un défaut de rendu.
- Usabilité : 6. La carte est claire et la bascule 30/50 fonctionne ; le CTA du héros tombe sous la ligne de flottaison à 1440 × 900.
- Créativité : 7. Les « ailes » de prix sont propres à ce restaurant et à sa carte en deux tailles.
- Contenu : 5. Les prix et la carte suivent le dossier, mais un faux article de panier est publié et les boissons sont des libellés bruts de la plateforme.
- Technique : 7. 0 erreur console, 0 violation axe grave à 5 largeurs, LCP mobile 1768 ms, CLS 0 ; la page Infos déborde à 320 px.

## Findings

### F0 bloquant

**F0-1 · « Votre commande 0,00 € » est affiché comme une boisson** (`src/data.ts`, `simple()` et `nbReferences`)
- Preuve : `dist/.../carte/index.html` contient `<h3 class="ailes__nom">Votre commande</h3>` suivi de `0,00 €`. L'article vient de `donnees.json`, catégorie Boissons, à 0.0 (artefact de la capture du panier).
- Effet : les « 144 références » (accueil, carte, maison, meta descriptions) et les « 21 » boissons sont fausses.
- Correction : écarter dans `data.ts` les articles « Votre commande » ou à prix 0, avant tous les comptes (ruban de l'accueil compris). On doit obtenir 143 références et 20 boissons. Signaler aussi l'artefact côté données.

### F1 majeur

**F1-1 · La légende « Photo d'illustration » est invisible** (`src/styles/site.css:91-93`, `src/pages/index.astro`)
- Preuve : à 1440, 1920 et 390 px, `elementFromPoint` au centre de la légende rend le `h1` ou le surtitre. Aucune capture ne la montre.
- Effet : la photo générique de Takeaway passe pour celle du restaurant.
- Correction : placer la légende au-dessus du bloc texte (z-index supérieur) ou dans une zone non recouverte par `margin-top: -9%`. Revoir aussi l'alt « Pizzas sorties du four » : la photo montre aussi d'autres plats.

**F1-2 · Le CTA « Commander en ligne » du héros est hors du premier écran à 1440 × 900** (`src/styles/site.css:91`)
- Preuve : bas du bouton à 977 px pour 900 px de haut ; la capture s'arrête sur le chapeau.
- Correction : réduire la hauteur du nœud photo (facteur 1.15) ou l'interligne du titre, pour que le bas de `.scene__actions` soit ≤ 880 px.

**F1-3 · « Chaque spéciale se noue en deux tailles » est faux** (`src/pages/index.astro`)
- Preuve : la pizza spéciale Fior di latte n'existe qu'en 30 cm (14 spéciales en 30 cm, 13 en 50 cm).
- Correction : « Les spéciales, en 30 et en 50 cm », sans « chaque ».

**F1-4 · La commande par téléphone n'est prouvée nulle part** (`src/pages/infos.astro`)
- Preuve : « Commander, venir, appeler », « Par téléphone », puis « Ou sur le site de commande ». Le site client n'affiche aucun téléphone. Le numéro vient d'annuaires et `telephone_note` le marque « à confirmer ». Voir la leçon commune sur les procédures inventées.
- Correction : titrer « Horaires, adresse, téléphone » et « Téléphone ». Remplacer « Ou sur le site… » par « Commande en ligne, livraison ou à emporter ». Ajouter « numéro à confirmer » à côté du numéro en grand.

**F1-5 · Les boissons sont des libellés bruts de la plateforme** (`src/data.ts`, `nomPropre`)
- Preuve : « Coca-Cola Zero Sugar Coke Soft drink 330 ml », « SPRITE Lemonade SLEEKCAN 330 ML », « Fuze Tea Black Tea Peach Hibiscus Iced Tea 400 ml », « Eau pétillante 1L » (capture de la section Boissons à 1440 px).
- Correction : table de libellés français (« Coca-Cola Zero Sugar 33 cl », « Sprite 33 cl »), unités homogènes et espacées, tri par type puis par format.

### F2 mineur

- **F2-1 · Débordement à 320 px.** Infos : `scrollWidth` 355 (tableau `.horaires__table`, `td` en `nowrap`, `site.css:264`). Carte : 322. Correction : autoriser le retour à la ligne ou empiler midi et soir sous 360 px.
- **F2-2 · Frise horaire illisible** (`infos.astro`, `.barre`). Les plages sont des bandes rayées effilées qui paraissent hachées ; le lundi midi est un confetti. Correction : barres pleines d'une seule couleur, midi et soir, avec des repères alignés.
- **F2-3 · Plan d'accès faux à l'œil** (`site.css:201-203`). Le repère « 55 » flotte au-dessus de la bande « avenue », à 1440 comme à 390 px. Ce faux plan n'apporte rien de plus que l'adresse. Correction : poser le repère au bord de la voie, ou remplacer par un bloc adresse et itinéraire.
- **F2-4 · Le nœud « dénoué » de la 404 ressemble à une image cassée** : ruban de chantier rayé, tronqué, avec un filet parasite. Correction : deux ailes en aplat qui s'écartent du nœud.
- **F2-5 · « Neuf familles » sur l'accueil, sept sur la carte**, et la grille se casse en 6 + 3 à 1440 px avec des filets inégaux. Correction : reprendre les 7 familles de la carte (ou une grille 3 × 3).
- **F2-6 · Français lourd ou obscur.** « La maison travaille pour la commande » et « pour la commande » (`maison.astro`), « Ce que fait la maison, en quatre plis », « 4,5 sur 5, sur 952 avis » qui répète le grand « 4,5 / 5 » (`index.astro`). Correction : « Ici, on commande : à emporter ou en livraison », « La maison en quatre points », « 952 avis laissés sur Takeaway.com après commande ».

### F3 finition

- **F3-1 · Coquilles reprises de la carte** : « jambon de parme » (Parme, 3 fois), « Sauce tomates, fruits de mer », « Tomates crème, scampis » (virgule). À corriger dans `propre()`.
- **F3-2 · Titre du héros à 390 px** sur quatre lignes (« Pizzas à / Jambes, / en 30 / et 50 cm »). Réduire le corps pour tenir en trois.
- **F3-3 · Recettes visuelles répétées** : un mot rouge en italique dans les titres de l'accueil, de la carte, de la maison, des infos et de la 404, et un surtitre au-dessus de presque chaque titre. Alléger sur Maison et Infos.
- **F3-4 · axe `region` (modéré)** : `.cta-mobile` est hors de tout repère, de 320 à 768 px (`Base.astro`).
- **F3-5 · Image du héros à 780 Ko** en grande largeur (audit) : baisser la qualité de la variante 2130.
- **F3-6 · La mention « Hallal »** du titre de la page avis (`type_cuisine`) est absente. Ne l'ajouter qu'avec « à confirmer ».

## À vérifier hors du site (hypothèses)

- `dossier.md` donne les pizzas « de 12,00 à 14,50 € » et les pains « 5,50-6,00 € » ; `donnees.json` contient une margherita à 11,00 € et des pains normaux à 3,50 €. Le site suit `donnees.json` : pas de finding.
- La violation `color-contrast` de la 404 dans `QA-revue1.md` n'est pas reproduite sur `/404.html` (note KYW en `#55646a`, 17 px, axe propre). Le QA a sans doute mesuré la 404 racine servie par `serve.mjs`.
- Le WARN « sitemap/robots » de l'audit est un faux positif : les deux fichiers sont dans `dist/`.

## Ce qui est bien

1. La ligne « ailes » (30 cm, nom au nœud, 50 cm), tenue sur mobile, avec « en 30 cm seulement » dit clairement et la bascule qui met un format en avant.
2. La carte complète avec ses prix, ses familles repliables et l'ouverture par ancre depuis l'accueil.
3. Une base technique saine : noindex, mention et pied KYW sur les 5 pages, un seul `h1`, JSON-LD avec horaires, pas de débordement de 390 à 1440 px, CTA collant sur mobile.

## Méthode

Planches du QA (accueil, carte), captures pleine page ajoutées pour Maison, Infos et 404, contrôle maison (5 pages × 1440, 1024, 768, 390 et 320 px : axe, console, débordement, liens) et captures ciblées (héros, bascule, boissons, frise). Liens externes non testés.
