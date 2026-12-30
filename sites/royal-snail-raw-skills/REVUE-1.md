# Revue raw-skills · La Table du Royal Snail · passe 1

Verdict : BLOQUANT

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : on regarde le restaurant par une ouverture ronde dans un mur blanc (hublots, arcs, pastilles).

Preuves : planches de QA-revue1.md (`.shots-royal-snail-raw-skills-revue1/*/planche.png`), plus des mesures ciblées sur les 5 pages (axe et débordement à 1440 et 390, débordement aussi à 768 et 360, géométrie et fenêtres de 320 à 2560 px).

Scores /10 :
- design 5 : signature forte à 390 et 1440, mais le titre d'accueil passe sur l'anneau noir de 1024 à 1280 px.
- usabilité 5 : réservation et téléphone partout, mais sommaire de la carte caché sur mobile et page La table coupée à 900 px.
- créativité 7 : le motif du hublot vient d'une vraie photo du client et tient sur les 5 pages.
- contenu 6 : carte et prix repris de donnees.json, mais « signature de la maison » et récit du mur non sourcés.
- technique 7 : 0 violation axe, 0 erreur console, 0 lien interne mort, LCP mobile 0,9 s (QA), CLS 0 (QA).

## Findings

### F0 bloquant

- **F0-1 · Accueil : titre et chapeau illisibles de 900 à 1280 px** (`src/styles/global.css:83-87`).
  - Preuve : le h1 entre de 167 px dans le cercle à 900×800, 146 px à 1024×768, 126 px à 1100×800, 98 px à 1200×900 et 23 px à 1280×800. Le chapeau entre aussi (81 px à 1024, 35 px à 1200).
  - À 1024 (tablette en paysage), « bistronomique » et le paragraphe sont en texte sombre sur l'anneau noir et la photo. À 1440 la virgule touche l'anneau (marge 4 px).
  - Correction : séparer les colonnes (oculus sur 7/13, ou diamètre borné par la place restante) et baisser le plancher de 88 px du h1. Contrôler à 900, 1024, 1200, 1280 et 1440 que la marge entre texte et cercle reste d'au moins 24 px.

### F1 majeur

- **F1-1 · La table : débordement et texte coupé à 900 px** (`global.css:123` et `:128`). `scrollWidth` 935 pour 900. Le titre s'affiche « l'ouvertur » et le chapeau est tronqué à droite. L'oculus de 520 px force sa colonne. Correction : `--d: min(100%, 520px)` et `minmax(0, …)` sur les colonnes.
- **F1-2 · « Signature de la maison » inventée** (`src/pages/carte.astro`, `src/pages/index.astro` « Ce que la cuisine signe », pastilles rouges). `grep` de « signature » et « spécialité » dans `site-actuel/` : aucun résultat. Le dossier ne désigne aucun plat signature ; la clé `specialites` de donnees.json n'a pas de source. Correction : retirer la mention et les pastilles, titrer « Cinq plats de la carte ».
- **F1-3 · Récit du mur non sourcé et sans rapport avec la cuisine**.
  - Accueil : « on la découvre par l'ouverture ronde du mur, puis on s'attable ».
  - La table : « se regarde d'abord à travers le mur : la salle, la cuisine, puis la table ».
  - Infos : « Trouver l'ouverture ronde », qui ne dit rien pour trouver l'adresse.
  - Accueil : « Dehors, tout est rond aussi ».
  - Le dossier ne décrit aucun parcours de ce type. Correction : parler des plats, du chef et de l'hôtel ; titrer « Accès » ou « Avenue de la Plante 23 » ; garder le motif dans l'image.
- **F1-4 · Mobile : sommaire de la carte caché sous l'en-tête** (`global.css:142`). Il colle à `top: 76px` alors que l'en-tête mesure 126 px. Après défilement, il occupe 76 à 128 px et `elementFromPoint` renvoie l'en-tête. Correction : `top` égal à la hauteur réelle de l'en-tête sous 700 px, et `scroll-margin-top` ajusté (`:147`).
- **F1-5 · Hero : croissant gris flou en bas à gauche de l'oculus** (`src/pages/index.astro`, `pos="58% 55%"`). La photo 03 contient déjà un hublot ; recadrée dans un second cercle, son mur blanc flou ressemble à un défaut de rendu (`d-01-hero.png`, et visible à 390). Correction : recadrer le fichier à l'intérieur du hublot d'origine, ou agrandir et décentrer jusqu'à faire disparaître le mur.

### F2 mineur

- **F2-1 · Horaires : case « Midi » du dimanche vide** (`src/pages/infos.astro`, `j.midi ?? (j.soir ? 'fermé' : '')`). Visible à 390 et 1440. Correction : `j.midi ?? 'fermé'`.
- **F2-2 · Alt faux sur la photo de cuisine** (`src/pages/la-table.astro`). L'alt annonce « Deux personnes » ; à 390, 900 et 1440 on n'en voit qu'une, la seconde est masquée par l'embrasure. L'homme seul sous « By Carl Gillain » le désigne comme le chef, ce qui n'est pas confirmé (dossier, vérification du 30/12). Correction : recadrer pour montrer les deux personnes.
- **F2-3 · Plan dessiné fictif** (`infos.astro`, SVG). La rue et le croisement sont inventés, et les traits dépassent du cercle à gauche et à droite (capture infos à 390 et 1440). Correction : retirer le plan ou le tracer d'après la vraie géographie.
- **F2-4 · JSON-LD sans horaires** (`src/layouts/Base.astro`) : ajouter `openingHoursSpecification`.
- **F2-5 · En-tête mobile trop haut** (`global.css:228-234`). 126 px collants sur 844 à 390. À 320 il passe sur trois lignes (capture 320×640).
- **F2-6 · Infos à 320 px : tableau des horaires trop large**. `scrollWidth` 332 pour 320, la colonne « Soir » sort de l'écran.
- **F2-7 · Répétitions et remplissage**. « Une table bistronomique » puis « Une cuisine bistronomique au cœur de… » ; « La table est dressée. » ; « Une table vous attend Avenue de la Plante. » (majuscule à « Avenue » en milieu de phrase, minuscule dans le h1).

### F3 finition

- **F3-1 · Typographie**. 31 apostrophes droites et aucune apostrophe courbe dans le HTML. Environ 33 espaces simples avant « : », « ? » ou « € » au lieu d'espaces insécables.
- **F3-2 · « By Carl Gillain »** : « Par Carl Gillain », ou citer la mention comme un nom de marque.
- **F3-3 · Cibles et 404**. Lien téléphone du pied de 118×20 px (moins de 24). Sur la 404, le disque gris en dégradé ressemble à une image non chargée.
- **F3-4 · Fromages** (`la-table.astro`) : « à la place du dessert des menus » omet le supplément de 7,50 €.

## Ce qui est bien

1. La carte complète (19 plats, deux menus) est lue depuis donnees.json, lisible à 390 comme à 1440, avec réservation en fin de page.
2. Aucune violation axe sur les 5 pages à 1440 et 390, aucune erreur console, rien de masqué en mouvement réduit, lien d'évitement au premier Tab.
3. Le motif du hublot, des arcs et des pastilles noires donne une identité propre ; mention KYW, logo et `noindex` sont sur chaque page.
