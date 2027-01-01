# Revue raw-skills · La Ferme Blanche d'Asie · passe 1

Verdict : A_CORRIGER (F0 : 0 · F1 : 7 · F2 : 12 · F3 : 8)

Lecture en une ligne de l'idée du site : on mange autour du plateau tournant (salle ronde, disques, numéros réels de la carte). Limite : DESIGN.md et DIRECTION.md ont été ouverts avant les captures, la lecture n'est pas à l'aveugle.

Base : QA-revue1.md et ses planches ; compléments ciblés (dist servi sur 4739, arrêté) sur les 5 pages à 390, 768, 1024 et 1440, plus 320, 360, 960, 1180 et 1280 pour l'accueil. Build OK (QA), 0 erreur console, 0 lien interne mort, aucun écart de prix, horaire, adresse ou téléphone relevé à la relecture contre donnees.json, mention, logo et noindex présents.

## Scores /10
- Design : 6 (salle ronde et fonds alternés réussis ; titre mobile qui découpe le disque, centre du tour de table vide).
- Usabilité : 6 (téléphone et horaires faciles à trouver ; débordements à 390 et 1024, en-tête mobile de 110 px).
- Créativité : 7 (le plateau tournant vient bien du lieu : disques, tour de table, plan rond).
- Contenu : 6 (faits fidèles ; cinq plats écrits deux fois, fautes dans des noms de plats, phrases qui décrivent l'interface).
- Technique : 6 (CLS 0, LCP mobile 968 ms ; deux débordements, une violation axe sérieuse).

## Findings

### F1 majeur
- F1-1 Débordement horizontal de l'accueil à 960 et 1024 px : scrollWidth 1004/960 et 1050/1024. Cause : « Poulet sauce coriandre » (li absolu de 176 px du tour de table). `src/pages/index.astro:115`. Correction : réduire le rayon ou la largeur des items, ou passer en liste sous 1100 px.
- F1-2 Débordement horizontal de la carte à 390 px pendant le défilement : scrollWidth 407 à 410 pour 390, le mobile dézoome. Éléments fautifs : `svg.anneau` qui tourne avec le défilement (`src/components/Anneau.astro`, `src/styles/motion.css`). Correction : `overflow: clip` sur le conteneur du Plateau/section vedette, puis mesurer en défilant.
- F1-3 Accueil mobile, premier écran : le fond crème des `span` du h1 découpe un rectangle dans le disque et l'anneau (« La Ferme »), effet de bug d'affichage (capture 390x844 et m-01-hero.png). `src/pages/index.astro:93`. Correction : h1 sous le disque sans chevauchement en mobile, ou sans fond.
- F1-4 Tour de table, bureau et 1024 : le centre est un grand disque brun vide (environ 260 px à 1440), lu comme une image manquante (d-03-scroll.png). `src/pages/index.astro:43,112-113`. Correction : y mettre la photo de la table (10-table-ronde) ou le prix 29 € avec « dès 2 personnes ».
- F1-5 Accueil, menu découverte : le paragraphe énumère les 5 plats, que le tour de table répète juste à côté (en mobile, juste dessous). « Prix par personne » suit aussi « 29,00 € par personne ». `src/pages/index.astro:~39`. Correction : paragraphe réduit à « À partir de 2 personnes ».
- F1-6 Fautes visibles dans les noms de plats : « Raviolis au crevette (hao kao) » (aux crevettes ; aussi dans l'anneau), « Bœuf sauté basilic thai » (thaï), « Scampi tipan » à côté de « Poulet ti-pan » et « Canard ti-pan », « St-Jacques » (Saint-Jacques). `src/data/site.ts:35-47` (ajouter aux `corrections`).
- F1-7 /domaine/ à 390 px : violation axe sérieuse `scrollable-region-focusable` sur `ol.tour__rail` (le rail des espaces n'est pas accessible au clavier). `src/pages/domaine.astro:37,97`. Correction : `tabindex="0"` et nom accessible.

### F2 mineur
- F2-1 « 109 Nouilles aux scampis » apparaît deux fois dans « Les plats » (Fruits de mer et Riz/nouilles), à cause de la regex `/scampi/`. `src/data/site.ts:80,84`.
- F2-2 Carte : les pastilles 1 à 4 des rubriques ont la même forme que les numéros de plats, alors que le chapô annonce les numéros du restaurant (« 2 Les potages » face au plat n° 2). Retirer les chiffres de rubrique.
- F2-3 Textes sans sens pour le client : « Quatre espaces, un plateau chacun. » décrit le composant (`domaine.astro:35`) ; « Les plats que l'on se passe d'un bout à l'autre du plateau » contredit le plateau qui tourne (`carte.astro:59`).
- F2-4 /domaine/ : la photo « Salle principale » est titrée « La grande salle », puis la même page annonce une « grande salle privée » d'environ 300 personnes : association non prouvée. `domaine.astro:13`. Titrer « La salle principale ».
- F2-5 /infos/ : le plan stylisé place kiosque, maison, parking et allée à des positions que le dossier ne donne pas, sans mention « schéma illustratif ». `infos.astro:51`.
- F2-6 /infos/ à 390 px : `.jour { display: none }` laisse « Lu, Ma » à l'écran et vide les en-têtes de ligne pour un lecteur d'écran (pastille `aria-hidden` ; axe `empty-table-header`, 7 nœuds). `infos.astro:104`.
- F2-7 Anneau de plats : texte rouge posé sur la photo, peu lisible, coupé à droite à 1440, et « Scampis à l'ail » y figure deux fois (n° 57 et 30). `site.ts:111`, `Anneau.astro`.
- F2-8 Carte, signatures : la photo du wok est un disque presque noir (d-02-scroll.png, m-02-scroll.png). Recadrer sur les scampis et éclaircir, ou retirer.
- F2-9 Accueil à 1024 px : le h1 passe sur 4 lignes (« La / Ferme / Blanche / d'Asie ») et touche l'anneau.
- F2-10 Accueil mobile : le surtitre « Cuisine chinoise · Malonne, Namur » est masqué (`display: none`), le premier écran ne dit plus la cuisine.
- F2-11 En-tête mobile collant de 110 px (13 % de 844), environ 160 px avec l'index de la carte. Passer la navigation sur une ligne plus basse ou la laisser défiler.
- F2-12 Toutes les pages : deux `contentinfo` (footer.pied et pied KYW), axe `landmark-no-duplicate-contentinfo`. `src/layouts/Base.astro:91` (remplacer le footer du site par un `div`).

### F3 finition
- F3-1 Liens du pied et téléphone : hauteur 22 px (< 24 px), 7 cibles par page (report.json).
- F3-2 /infos/ « Parking privé, Salle climatisée, Service rapide. » : majuscules après les virgules.
- F3-3 Détails non présents au dossier : « plats sautés au wok » (`carte.astro:21`), « Au bout de l'allée » (`domaine.astro:24`).
- F3-4 Avis : la marque de citation se réduit à un petit triangle rouge qui ressemble à un défaut de rendu.
- F3-5 Index de la carte : « potages, entrées, plats » en minuscules à côté de « À partager ».
- F3-6 Entrée de nav « Venir » peu parlante pour qui cherche les horaires (« Horaires et accès »).
- F3-7 Accueil, tour de table : le paragraphe colle au h2, sans marge.
- F3-8 Images OG composées avec une police de substitution (DejaVu au lieu de Cinzel).

Écarté : la violation `color-contrast` du QA sur la « 404 » vient de la sonde d'URL inconnue (404 racine de `dist/` servie par serve.mjs), pas du `404.html` du site, qui n'a que F2-12.

## Ce qui est bien (à ne pas casser)
1. Héros bureau : la salle à plateau tournant en disque, le nom en grand, « Réserver une table » et l'adresse dans le premier écran.
2. /infos/ : numéro en grand, tableau des horaires midi/soir clair, données structurées avec horaires.
3. Carte complète en HTML, numérotée, avec prix et allergènes, index collant et rubriques lisibles.
