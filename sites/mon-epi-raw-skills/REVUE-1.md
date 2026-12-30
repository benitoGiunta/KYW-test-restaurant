# Revue raw-skills · Monepi Boulangerie · passe 1

Verdict : **A_CORRIGER** (0 F0, 6 F1, 4 F2, 5 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le site est le four à bois lui-même, avec des bouches en arc qui cadrent les photos, des rangs de briques entre les sections, les prix posés sur des pelles et une palette suie, farine et brique.

Base de la revue : build OK (QA-revue1), planches accueil, carte et 404, puis captures ciblées de `/four-et-moulin/`, `/infos/`, du vrai `404.html` et de l'accueil à 320, 360, 390, 768, 1024, 1280, 1440 et 1920 px. Sur les 5 pages à 1440 et 390 px : 0 erreur console, 0 violation axe, 0 débordement horizontal, 0 image cassée, un seul `h1`, `noindex` présent. 0 lien interne mort. Les 29 produits et leurs prix concordent avec `donnees.json`.

La planche « 404 » du QA montre la page brute du serveur, pas celle du site. La vraie `404.html` est correcte. Le « focus invisible » signalé sur le CTA par le QA n'est pas retenu (règle `.bouton:focus-visible` présente, non revérifié en capture). Le lien d'évitement est bien le premier arrêt Tab.

## Scores /10

- Design : 6. Le système four, arcs et briques est cohérent, mais le titre du héros tombe sur le pain (`vp-1280`) et la meunerie montre quatre cases vides.
- Usabilité : 5. Sous 960 px il n'y a aucune navigation (liens d'en-tête de largeur 0 à 768, 360 et 320 px).
- Créativité : 7. Les bouches de four, les prix sur pelle et la voûte de la 404 sont propres à ce lieu.
- Contenu : 5. Carte exacte, mais deux affirmations fausses sur les farines et une photo de petits pains vendue comme cramique.
- Technique : 8. LCP mobile 1,0 s, CLS 0,005 au plus, 362 Ko pour la page la plus lourde, JSON-LD avec l'horaire du vendredi.

## Findings

### F1

**F1-1 · Aucune navigation sur mobile ni tablette.** `src/styles/site.css:275-276` (`@media (max-width: 60rem) { .entete__nav { display: none } }`), sans bouton de menu (`Base.astro:89-97`).
Preuve : largeurs des liens d'en-tête à 0 à 768, 360 et 320 px. Les planches mobiles ne montrent que le logo et « Appeler ». Depuis le haut d'une page, « Le four et le moulin » ne s'atteint que par le pied de page (environ 5 300 px sur l'accueil, 9 300 px sur la carte).
Correction : ajouter un menu (bouton avec `popover` ou `<details>`), ou une seconde ligne d'en-tête avec les 3 liens. Vérifier à 320, 390 et 768 px.

**F1-2 · Texte faux sur les farines.** `src/pages/index.astro:70` « quatre farines pour toute la carte » et `src/data.ts:37` « Les mêmes farines, levées à la levure ».
Preuve : la carte du site utilise aussi la farine de blé complète, de seigle complète, d'épeautre blanche (toutes les viennoiseries, la petite boulangerie, le cramique, le pur épeautre blanc), de blé blanche, et pour le sans gluten la châtaigne, le riz, le sarrasin et le quinoa. L'épeautre blanche ne fait pas partie des quatre farines moulues sur place. La section levure contient des farines absentes de la section levain.
Correction : « À l'atelier, quatre farines sont moulues sur pierre : … » sans « pour toute la carte ». Pour la levure : « Les pains levés à la levure. »

**F1-3 · La photo de trois petits pains aux raisins est vendue comme « Cramique 5,60 € ».** `src/pages/index.astro:52-55`.
Preuve : `home-1440-full`, et l'alt dit lui-même « Trois petits pains aux raisins sur fond noir » (même `sujet` dans `photos/index.json`). Le cramique de la carte est un pain de 800 g.
Correction : retirer le nom et le prix sous cette photo, ou la remplacer. Ne l'associer à un produit (boule aux raisins, 1,30 €) que si la photo le prouve.

**F1-4 · Le titre du héros chevauche la photo de pain et devient peu lisible.** `src/styles/site.css:116-118` (`.scene__texte { grid-column: 1 / 3 }`, corps `8.2vw`).
Preuve : `vp-1024`, `vp-1280`, `home-1440-top`, où « four » et « Loyers » passent sur la croûte farinée. Sous la partie chevauchante du `h1` (109 à 144 px), 34 à 38 % des pixels de fond donnent un contraste inférieur à 3:1 avec l'encre crème (minimum 1,0:1). axe ne le voit pas.
Correction : arrêter le titre avant la photo (colonne 1 et corps réduit), ou poser un voile suie sur le bord gauche de l'image. À 1920 px, sans chevauchement, la composition tient.

**F1-5 · Les quatre « sacs » de farine se lisent comme des images non chargées.** `src/pages/index.astro:72-74`, `src/styles/site.css:145-146`.
Preuve : `home-1440-full` et `home-390-full` montrent quatre grands aplats crème (3:4), vides sauf le nom en bas. À 390 px ils occupent environ un demi-écran.
Correction : réduire en une liste compacte, ou les remplir avec une donnée du dossier (taux d'environ 75, 65, 75 et 80 %, `dossier.md:18`, à reporter avec la mention « environ » et à expliquer).

**F1-6 · Une photo de gaufres à l'épeautre est posée seule sous le bloc « Sans gluten ».** `src/pages/carte/index.astro:71-73`.
Preuve : `carte-full`, une image de gaufres sans titre ni légende juste sous l'encart « Sans gluten », entourée de vide. La gaufre de la carte contient de la farine d'épeautre blanche, donc le rapprochement peut tromper une personne intolérante.
Correction : déplacer la photo dans « Viennoiseries » ou la supprimer.

### F2

**F2-1 · « Trois pains sur la pelle » montre quatre produits, avec une phrase bancale.** `src/pages/index.astro:40-41`. « Le levain, la farine, le sel marin, l'eau : la carte complète compte 29 pains… » : les deux-points relient deux idées sans rapport. Correction : accorder le titre avec le contenu après F1-3, et couper la phrase en deux.

**F2-2 · Le chapeau de la carte promet ce qu'elle ne donne pas.** `src/pages/carte/index.astro:31` « Chaque pain dit sa farine, son poids et sa levée ». Pistolet, ficelle, sandwich, mendiant et baguette n'ont aucun poids (absent du dossier). Correction : « Farines et poids quand ils sont connus », ou retirer le poids de la promesse.

**F2-3 · Infos pratiques : une section de remplissage, et une information utile absente.** `src/pages/infos/index.astro:58-59` : un grand bandeau brique pour « Monepi publie sur Facebook » (le dossier ne connaît aucune publication récente). En revanche, le magasin n'est ouvert que le vendredi (seul jour connu) et les points de vente du dossier (Biomanie à Wanze, Ferme de Graux à Fernelmont, Bio&Co à Andenne, L'épicerie d'Ernest à Thon) ne sont cités nulle part. Correction : les lister avec « à confirmer » et réduire le bloc Facebook à un lien.

**F2-4 · La page « Le four et le moulin » ne dit presque rien du four.** La voûte de 75 cm, la forme ovale (« four à arômes ») et la chauffe de 3 h à 4 h (`dossier.md:17`) manquent, alors que c'est le sujet du site et la matière la plus propre à ce boulanger. Correction : ajouter ces faits, sans date de construction (2000 ou 2002, contradictoire).

### F3

- **F3-1** En-tête à 94 % d'opacité (`site.css:46-47`) : les titres transparaissent derrière le logo pendant le défilement (« Meunerie à meules de granit » à 390 px). Passer à un fond plein.
- **F3-2** Frise des dates (`site.css:207-209`) : « 1980 » et « 1996 » touchent leur filet, alors que « 1990 » et « 1992 » sont décalés de 40 px ; l'effet ressemble à un défaut d'alignement (capture `frise`).
- **F3-3** Carte : « 35% » sans espace ; compositions brutes (« levain ou levure ; variantes… », « levain ou levure, les tresses contiennent… »). Ajouter l'espace insécable et mettre en phrases.
- **F3-4** `<title>` de l'accueil à 71 caractères (WARN de l'audit). Raccourcir.
- **F3-5** `/infos/` : l'adresse apparaît trois fois (ouverture, plan, pied), et le plan quadrillé est décoratif plus qu'utile. Les avis ne disent pas qu'ils viennent de monepi.be.

## Ce qui est bien (à ne pas casser)

1. Le vocabulaire du four (arcs, briques, pelles, voûte, 404 « Cette fournée n'est pas sortie ») est tenu sur les 5 pages et propre à Monepi.
2. La carte est exacte (29 produits, 0 écart de prix ou de nom), lisible, avec index collant par famille utilisable sur mobile.
3. Les données incertaines sont traitées honnêtement : seul le vendredi est affirmé, pas de salle ni de réservation de table, pas de note Google inventée, mention et pied KYW présents, performances très bonnes.

## Hypothèses

- Les effets de survol et la transition entre pages n'ont pas été rejoués : jugés sur les frames des planches (aucune anomalie visible).
- En `reducedMotion`, l'accueil n'a aucun texte à opacité 0 (vérifié sur cette page seulement).
