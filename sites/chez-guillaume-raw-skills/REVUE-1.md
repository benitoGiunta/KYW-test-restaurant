# Revue raw-skills · Chez Guillaume · passe 1

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site (avant tout DESIGN.md) : le restaurant mis en scène (rideaux, arcs de lumière, rampe de projecteurs qui raconte la semaine), du dîner au micro.

Scores /10
- design : 6,5. La scène d'accueil (rideaux, arcs, arche) est propre à ce lieu ; le voile blanc du héros et les vignettes orphelines l'affaiblissent (`cg-p1440.png`, `d-01-hero.png`).
- usabilité : 6. Réservation visible partout, mais sur téléphone le dimanche est hors écran et l'en-tête prend 112 px.
- créativité : 6,5. La rampe comme calendrier est une bonne signature, mais elle disparaît à 768 px et moins.
- contenu : 5,5. La carte de janvier concorde avec le relevé ; la semaine suggère un mardi vide, le buffet date d'un ancien relevé, privatisation et bon cadeau manquent.
- technique : 8. 0 erreur console, 0 lien interne mort, 0 débordement de page de 360 à 1920 px, CLS 0, LCP mobile 0,9 s (QA) ; 1 violation axe sérieuse.

Vérifications (pour PUBLIABLE) : build OK (QA) ; 0 erreur console ; 0 lien interne mort ; mention, logo KYW et `noindex` sur les 5 pages ; 0 violation axe critique. Liens externes : 200/301/302, sauf kyngroup.be (pied KYW), sans réponse depuis le conteneur, non vérifié.
Mesures ciblées : script maison sur 5 pages x 360, 390, 768, 1024, 1440, 1920 px (`.logs/cg-rev1.log`, `.logs/cg-rev1b.log`).

## Findings

F0 : aucun.

### F1

**R1 · T-faux : le mardi est présenté comme un jour sans rien** (`src/pages/index.astro:15-22,41`, `src/components/Pied.astro`)
- Preuve : lampe du mardi éteinte, colonne vide, titre « Sept jours, six projecteurs allumés ». Le pied de la même page annonce « Du lundi au samedi 18 h – minuit ». Le site client écrit : « certains lundis ou mardis : spectacles sans repas, avec uniquement une offre de restauration rapide » (`site-actuel/infos.json`). Le site présente aussi « Face à la crise » comme un rendez-vous de chaque lundi.
- Correction : écrire « certains lundis et mardis : spectacle sans repas complet, petite restauration » (12 € croque-monsieur et boisson pour les lundis « face à la crise »), ne pas éteindre le mardi comme un jour fermé, revoir le titre, et reporter la même logique sur la rampe du pied.

**R2 · Sur mobile et tablette, la semaine perd sa signature et cache le dimanche** (`src/styles/global.css:206-214`)
- Preuve : jusqu'à 768 px, `.semaine__rampe .rampe__barre { display: none }`, alors que le titre parle de « projecteurs allumés ». La liste défile horizontalement (1160 px pour 358 px à 390 px). On voit « Lundi », un « Mardi » vide et « Mer » coupé ; le brunch du dimanche commence à x = 1024 (`cg-p390.png`, `m-02-scroll.png`). La rampe et la liste de presse de `maison/` suivent le même schéma (1136 px pour 358 px).
- Correction : à 768 px et moins, liste verticale de 7 lignes (ou jours regroupés : lundi-mardi, mercredi-samedi, dimanche), avec un projecteur par ligne ; presse empilée verticalement.

**R3 · Deux offres majeures du client sont absentes** (les 5 pages)
- Preuve : `grep` sur `dist/` de « privatis », « bon cadeau », « team building », « anniversaire » et « Saint-Aubain » : 0 occurrence. Le dossier donne la privatisation (team building, anniversaires, stand-up privé), le bon cadeau (virement ou papier sur place) et le repère « en face de la place Saint-Aubain » ; le site actuel a une page pour les deux offres.
- Correction : bloc « Privatiser » (avec e-mail et téléphone) et bloc « Bon cadeau » sur `infos/` ou `maison/`, plus un renvoi depuis l'accueil ; ajouter « en face de la place Saint-Aubain » à la place de « au centre de Namur » répété.

### F2

**R4 · T-faux : composition du buffet brunch périmée** (`src/pages/carte.astro:71`, `donnees.json` menus[2].description)
- Preuve : le site liste « Pancakes » et « Viennoiseries » (relevé d'octobre, `pages/restaurant/`). Le relevé du 01/01/2027 (`pages/restaurant-2027-01/page.html`) dit « Crêpes & accompagnements », « Préparations salées », « Yaourt, fruits & douceurs maison », sans pancakes ni viennoiseries.
- Correction : reprendre la liste de janvier dans `src/donnees.json` (et signaler l'écart dans la donnée source).

**R5 · Français fautif « de 11 h 30 – 14 h »** (`index.astro:22`, `carte.astro:69`, `infos.astro:47`)
- Preuve : « Buffet à volonté de 11 h 30 – 14 h », « À volonté de 11 h 30 – 14 h », « Buffet de 11 h 30 – 14 h ».
- Correction : « de 11 h 30 à 14 h » (une variante sans « de » là où le tiret reste).

**R6 · Plan inventé** (`src/pages/infos.astro:59-68`)
- Preuve : trois traits tracés au hasard et une épingle « Rue Lelièvre 4 » présentés comme un plan (`cg-p1440.png`, page infos). La géométrie des rues ne correspond à aucune source et rien de visible ne dit qu'elle est illustrative (seul l'`aria-label` dit « Plan stylisé »).
- Correction : fond de carte réel (image OpenStreetMap avec attribution) ou retirer les rues et garder adresse, repère Saint-Aubain et lien « Ouvrir le plan ».

**R7 · « Ce qu'en a dit la presse » contient le site du fondateur, et « sans date »** (`src/pages/maison.astro:38-50`)
- Preuve : la cinquième entrée est GuiHome.be (site du fondateur, pas un média), datée « sans date ».
- Correction : retirer GuiHome.be de la liste (4 articles), ou le présenter hors presse.

**R8 · Contraste insuffisant sur « Mardi »** (`global.css:75`, `.jour.est-eteint { opacity: .55 }`)
- Preuve : axe `color-contrast` sérieux, #7c7671 sur #f1ede6, 3,83:1 (seuil 4,5:1), à toutes les largeurs.
- Correction : supprimer l'opacité sur le texte (n'éteindre que la lampe) ; se règle avec R1.

**R9 · JSON-LD `Restaurant` sans horaires** (`src/layouts/Base.astro:31-40`)
- Preuve : ni `openingHours` ni `openingHoursSpecification` dans `dist/.../index.html`.
- Correction : ajouter `openingHoursSpecification` depuis `d.horaires`.

**R10 · Répétitions et remplissage** (`index.astro`, `maison.astro`, `carte.astro`)
- Preuve : « Cuisine et bar maison. », « Produits locaux et recettes de saison. » et le vin bio reviennent en puces sur l'accueil, la maison et la carte. « Trois soirs pour ouvrir le rideau » raconte la semaine d'ouverture de janvier 2025 puis répète la semaine type. « La salle ouvre à 18 h, le micro attend » est faux le dimanche (10 h).
- Correction : une seule liste de valeurs (carte ou maison) ; remplacer le récit d'ouverture par un fait sur le lieu ou le supprimer ; reformuler l'appel (« Le soir, la salle ouvre à 18 h »).

**R11 · Mobile : en-tête fixe haut et bouton de réservation sous le premier écran** (`global.css`, en-tête et `.scene__niche img`)
- Preuve : en-tête de 112 px sur deux rangs (17 % de 640 px). « Réserver sa place » du héros va de 630 à 681 px dans un écran de 390 x 664, et de 607 à 658 px à 360 x 640 (`cg-folds.png`).
- Correction : en-tête d'un rang au défilement (ou nav compacte) ; image du héros réduite à environ 36svh pour que titre et bouton tiennent.

### F3

**R12 · Héros : voile blanc et bords durs** (`global.css:66`)
- Preuve : le masque à 58 % efface le public et laisse une arête droite sous l'arche ; les arcs lumineux sont coupés en rectangle à x = 160 et x = 1280 (`d-01-hero.png`).
- Correction : fondu plus court et sans arête ; arcs non rognés ou fondus sur les bords.

**R13 · Vignettes orphelines** (`index.astro`, section « Une vraie table » ; `maison.astro`, section cuisine)
- Preuve : petite arche « expresso » et petite arche « trois personnes sur scène » flottant sous les puces, sans rapport avec la section cuisine (`cg-p1440.png`).
- Correction : les agrandir dans la grille, les déplacer (les humoristes vont au récit ou à la scène) ou les retirer.

**R14 · Contacts sur mobile** (pied, `carte.astro`)
- Preuve : liens téléphone et e-mail de 22 px de haut (seuil 24 px) ; le numéro se coupe en « 081 / 26 25 65 » dans le paragraphe brunch de la carte (`m-04-scroll.png`) ; aucun effet au survol du lien e-mail (QA).
- Correction : `padding-block` sur les liens, `white-space: nowrap` sur le numéro, style de survol.

**R15 · Apostrophes droites** (textes des pages et de `data.js`)
- Preuve : « Dos d'églefin », « Ce qu'en a dit la presse », « l'humoriste » rendus avec « ' ».
- Correction : apostrophe typographique U+2019.

## Ce qui est bien (à ne pas casser)
1. La scène d'accueil : rideaux, arcs de lumière repris du vrai mur de la salle, arche de la photo, CTA « Réserver sa place » ; elle ne peut aller qu'à ce lieu.
2. La carte : prix et plats conformes au relevé du 01/01/2027, cinq formules lisibles d'un coup d'oeil, suppléments expliqués, titre du menu conditionné au mois.
3. La tenue technique : pages légères (386 Ko au plus), CLS 0, lien d'évitement en premier, focus visible, reduced-motion sans contenu caché, 404 dans le ton (« Ce sketch n'existe pas »).

## Notes et hypothèses
- Prix « 3 services 34 € / 4 services 44 € » retenus malgré le texte du client « 2 ou 3 services » (contradiction du site client, à confirmer auprès de lui).
- Aucune capture complète relancée ; `maison/`, `infos/` et `404.html`, absentes du QA, ont été capturées de façon ciblée. Serveur 4871 arrêté (PID 27217).
