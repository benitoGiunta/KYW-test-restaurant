# Revue raw-skills · Brasserie Entre Nous · passe 1

Verdict : A_CORRIGER (0 F0, 8 F1, 7 F2, 4 F3)

Lecture en une ligne de l'idée du site (avis formé sur les captures) : le site se lit comme la carte de la maison, avec des vignettes à bandeau gris, un titre manuscrit rouge, des points de suite jusqu'au prix et un trait de feutre.

Scores /10 :
- Design : 6. L'objet « vignette de carte » est tenu et reconnaissable (home, carte), mais le soulignement ondulé ressemble à une faute d'orthographe et les h1 se coupent mal.
- Usabilité : 7. Téléphone visible partout, index de carte collant qui suit la lecture, 4 liens internes en 200. Au téléphone la carte mesure 5751 px.
- Créativité : 6. La forme « nom … prix » appliquée aux horaires et à la 404 est propre au lieu ; la page « La maison » n'apporte rien de neuf.
- Contenu : 5. Les prix comparés à `donnees.json` concordent, mais les accompagnements et les services du dossier manquent et plusieurs phrases sont fausses ou bancales.
- Technique : 8. 0 erreur console, 0 requête en échec, pas de débordement à 390 et 1440, axe à 0 sur 4 pages (1 « moderate » sur la 404), 0 animation en reduced motion, CLS 0,001 au plus (QA-revue1).

Mesures : QA-revue1 (3 pages) et un script ciblé sur les 5 pages à 1440 et 390 px. La « 404 » et le contraste 4,36:1 de QA-revue1 viennent de la 404 racine servie par `serve.mjs` : faux positif, le vrai `404.html` du site est conforme.

## Findings

### F1 · majeurs

- **R01 · Les accompagnements des viandes ont disparu.** La carte du restaurant écrit « Tous nos plats sont accompagnés de : frites, croquettes, pomme au four, pâtes ou gratin dauphinois » (`carte-img/le-coin-du-boucher.png`, `dossier.md:54`). `grep -i "gratin|accompagn"` sur les HTML construits : 0 résultat. Correction : ajouter la phrase sous « Le coin du boucher » (`src/pages/carte.astro`) et sur l'accueil près des sauces.
- **R02 · Aucun service n'est annoncé.** Terrasse, plats à emporter, événements privés, animaux acceptés, carte bancaire et Ticket Restaurant, climatisation, coin fumeurs (`dossier.md:23`, `57-58`) sont absents des 5 pages (`grep` : 0). Correction : un bloc « Sur place » sur `/infos/`, reliant chaque service à sa valeur.
- **R03 · « Une table pour ce midi ou ce soir ? »** (`src/pages/carte.astro:47`). Du lundi au jeudi la maison ferme à 15 h 30 ou 16 h 30 : pas de « ce soir ». Correction : « Une table à midi ? Ou le vendredi et le samedi soir ? », ou une formule sans moment.
- **R04 · Phrase bancale sur l'accueil** (`src/pages/index.astro:31`) : « la carte d'une brasserie belge, écrite à la main, de lundi à samedi. » On lit que la carte est écrite du lundi au samedi, et il faut « du … au ». Correction : finir la phrase à « écrite à la main. »
- **R05 · Faute de français dans la description de l'accueil** (`src/pages/index.astro:14`, reprise en `og:description`) : « Brasserie belge au Rue des Carmes 83 à Namur ». Correction : « Brasserie belge au 83, rue des Carmes à Namur ».
- **R06 · Le soulignement ondulé rouge se lit comme une faute d'orthographe** (`src/styles/global.css:49`, `.suite__ligne--signe`). Il marque 13 lignes environ de `/carte/` et barre la description « Façon thaï, légèrement piquant » sous « Scampis Maison » (capture pleine page 1440). L'image de carte du client porte justement des vagues du correcteur sous « Steack » et « Tartufatta ». Correction : trait de feutre continu (`Souligne`) ou aucune marque, et un décalage qui ne touche pas la description.
- **R07 · Plan inventé sur `/infos/`.** Le dessin montre la rue des Carmes coupée par deux rues transversales et un point « 83 » placé sans source. Rien ne dit que c'est un schéma (capture `/infos/` à 1440 et 390). Correction : retirer le dessin et garder l'adresse avec le lien Google Maps, ou tracer d'après des données réelles avec leur crédit.
- **R08 · « La maison » est un doublon de la carte** (`src/pages/maison.astro`). Après un paragraphe de deux lignes, la page recopie 18 lignes et prix de `/carte/` (tartares, boulettes, scampis) et 3 pièces au poids. L'adresse, les services et le lieu, qui définissent la maison, n'y sont pas. Correction : réduire les listes à une ou deux, ajouter terrasse, services et accompagnements (R01, R02), ou fusionner la page avec `/infos/`.

### F2 · mineurs

- **R09 · Coordonnées non confirmées affichées** (`src/pages/infos.astro:10`, et `geo` du JSON-LD). `donnees.json` note « GPS issu de Rankeat (rue de l'Inquiétude) : à confirmer ». « 50,4677 N · 4,8634 E » n'aide pas le visiteur et peut viser la mauvaise adresse. Correction : retirer la ligne et le bloc `geo`.
- **R10 · « Le vendredi et le samedi, service jusqu'à 21 h. »** (`src/pages/infos.astro:24`). Le dossier donne l'heure de fermeture, pas l'heure du dernier service. La phrase répète en outre le tableau et flotte à côté de lui. Correction : la supprimer.
- **R11 · Chapeau de la carte** (`src/pages/carte.astro:16`, `src/data.js:35`) : « 46 lignes en six rubriques, de 9,90 € à 25,50 €. Les tartares et les scampis sont soulignés au feutre. » La ligne « Les sauces maison 3,00 € » est dans les 46 et sous le minimum annoncé. « Lignes » et l'explication du décor sont du commentaire de fabrication. Correction : « Six rubriques, du coin du boucher aux pâtes. »
- **R12 · Carte au téléphone : chaque plat prend deux lignes.** Les points de suite et le prix passent sous le nom, même pour « Calamars frits » (capture `brasserie-entre-nous-item/m-01` à `m-05`), d'où 5751 px de haut à 390 px. Correction : nom, points et prix sur une ligne tant que le nom tient, avec retour à la ligne pour les seuls noms longs.
- **R13 · Coupures de h1.** À 1440 : « Une brasserie entre nous, rue / des Carmes » (accueil), « familiale, à / Namur » (maison). À 390 et 1440 : « Rue des / Carmes 83, » (infos). Correction : insécables (« rue des Carmes », « à Namur ») ou `text-wrap: balance` avec une mesure plus large.
- **R14 · Images de partage.** Les 4 `public/og/*.jpg` sont visuellement identiques (aucun titre de page), en police de repli, avec la photo de banque sans la mention « Photo d'illustration ». `og:image:alt` répète le nom (« Brasserie Entre Nous : Brasserie Entre Nous · … »). Correction : un titre par image en Kalam, la mention, un alt simple.
- **R15 · Remplissage et répétitions.** « Ce qu'on vient chercher rue des Carmes » (affirmation sans source), « à des prix de brasserie », « À tout de suite, entre nous », « écrite comme au comptoir » (sans sens établi). Sur `/infos/`, l'adresse revient 3 fois et les horaires 2 fois. Correction : titres factuels (« Quatre plats de la carte », « Les prix », « Réserver ») et un seul bloc adresse par page.

### F3 · finition

- **R16 ·** 404 : « page 1 » à « page 4 » est une pagination fictive ; axe signale `landmark-unique` (moderate) sur `.vignette--penchee`.
- **R17 ·** `/maison/` : « 250 g » et « 400 g » perdent le « ± » présent sur la carte ; le « 6 » géant est un chiffre décoratif.
- **R18 ·** Cibles de 20 px de haut (liens du pied, nom du restaurant dans l'en-tête mobile) sous les 24 px demandés.
- **R19 ·** Bureau : grandes bandes sombres vides (moitié droite du 3e bloc de l'accueil, fin de `/carte/` et de `/infos/`).

## Ce qui est bien (à ne pas casser)

1. La vignette « bandeau gris, titre manuscrit rouge, points de suite » reprend la vraie carte du lieu et tient sur les 5 pages, 404 comprise.
2. La réservation par téléphone est visible au premier écran (1440 et 390) ; horaires et prix concordent avec `donnees.json`, et le prix absent est dit « Prix sur place ».
3. Technique propre : JSON-LD `Restaurant`, noindex, mention et logo KYW partout, index de carte qui se recale au retour en haut, reduced motion sans animation.
