# Revue raw-skills · Bayti · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un mur de carrelage (joints, carreaux verts, crème et kraft) sur lequel se posent les mezzés, avec deux portes dans la même rue (le soir au 15, le jour au 6).

Scores /10 :
- design 6,5 : palette et calepinage tiennent sur les 5 pages, mais le héros est masqué à 68 % par son panneau et quadrillé (capture accueil 1440).
- usabilité 7 : parcours réservation et carte clairs, 0 débordement de 320 à 1440 px ; focus peu visible et titres d'ancres sous la barre au mobile.
- créativité 7 : « 15 / 6 », frise des 8 services et plan de la rue sont propres à ce lieu.
- contenu 7,5 : 42 lignes de carte confrontées à `donnees.json`, 0 prix faux, 0 description modifiée ; vocabulaire « carrelage » dans la copie et page Maison répétitive.
- technique 7 : 0 erreur console, CLS 0, LCP mobile 888 ms ; héros mobile agrandi 3,6 fois, 1 violation axe serious.

Contrôles passés : dist postérieur à src (build des captures réutilisé), 5 pages (dont le vrai `404.html`) à 1440, 1024, 768, 390 et 320 px ; liens internes et ancres existants ; `noindex`, mention, logo KYW et un seul `h1` partout ; sans JS et en mouvement réduit, aucun texte ni carreau caché. La violation axe de la « 404 » du QA et ses captures viennent de la réponse brute de `serve.mjs` : faux positif. Liens externes (Barestho, réseaux, plan) non appelés.

## Findings

Aucun F0.

### F1 majeur
- **F1-1 · Héros flou et très recadré au mobile** (`src/pages/index.astro:16`, `src/pages/404.astro:9`, `global.css:92-94`). À 390 px DPR 3, le fichier servi fait 1440×626 pour une boîte de 390×748 en `cover` : agrandissement ×3,58 (404 : ×2,18). À 1440 px : ×1,33 (DPR 1), ×1,59 (DPR 2). `sizes="100vw"` ignore le recadrage, et il ne reste qu'environ un quart de la largeur de la photo (2,3:1). Même mécanique probable sur la photo pleine de l'accueil (boîte 390×488, `index.astro:78`). Correction : `<picture>` avec une source portrait sous 900 px (par exemple `10-mezzes-feuilles-portrait` ou `09-…` recadrée), ou au minimum des `sizes` qui tiennent compte de la hauteur ; vérifier un agrandissement ≤ 1,3 à DPR 2.
- **F1-2 · Indicateur de focus quasi invisible sur les fonds sombres** (`global.css:32`). Contour 3 px `#a3122a` sur le vert de l'en-tête, du panneau héros et du pied : contraste calculé d'environ 1,7:1 (seuil 3:1). Au 6e Tab, le contour autour de « Réserver » se confond avec le fond ; le QA signale aussi un focus invisible sur ce bouton. Correction : contour crème ou kraft sur les fonds sombres (variable `--focus` redéfinie par surface).
- **F1-3 · Violation axe serious `scrollable-region-focusable`** sur `.poses__liste` (`index.astro:63`, `global.css:133`) à 768, 390 et 320 px : la bande « Posés sur le comptoir » défile mais n'est pas atteignable au clavier. Correction : `tabindex="0"` et `aria-labelledby="titre-poses"` sur le conteneur défilant, sans perdre la sémantique de liste (envelopper le `ul`).

### F2 mineur
- **F2-1 · Panneau du héros trop grand au bureau** (`global.css:98`, `max-width: 980px`). Sur 1440 px il occupe environ 980 px et presque toute la hauteur utile ; avec les joints blancs par-dessus, les plats se lisent mal (capture accueil 1440). Correction : panneau ≤ 45 % de la largeur, joints plus fins ou moins opaques sur la photo.
- **F2-2 · Titre héros mobile : la virgule de « Bayti, » touche l'accent de « mezzés »** (390 px, `line-height: 0.9`), et « du » reste accroché à « mezzés » et « rue » à « Levant ». Correction : interligne ≥ 1 au mobile et coupes choisies (« Bayti, / mezzés / du Levant / rue du Pont »).
- **F2-3 · Titre caché sous la barre de rubriques après une ancre** (`carte.astro`) : à 390 px, clic sur « Grillades » : titre à y = 96, barre collante jusqu'à y = 148. Correction : `scroll-margin-top` égal à l'en-tête plus la barre (environ 160 px au mobile).
- **F2-4 · La métaphore du carrelage envahit la copie** : « Les heures du carrelage » (`infos.astro:21`, incompréhensible), « Huit services, huit carreaux » (`index.astro:51`), « Ce qui se pose sur la table » (`maison.astro:34`), « Ce carreau-là est vide » (`404.astro:13`). Correction : « Horaires », « Le menu du soir en huit services », « Ce qui guide la cuisine » ; la 404 peut garder son clin d'œil.
- **F2-5 · Page La maison : remplissage et répétitions.** Trois cartes égales numérotées 01/02/03 (`maison.astro:37`) qui répètent le paragraphe et la devise ; puis « Menus sur mesure. », « Des menus composés pour vos événements. » et « composer votre menu » disent trois fois la même chose, dans de grandes cases presque vides. Correction : retirer la section des trois cartes (ou sa numérotation et ses redites) et réunir le traiteur en un seul bloc.
- **F2-6 · Contresens sur le traiteur** : « Service quelques heures avant l'événement. » Le site client dit que l'équipe arrive chez vous quelques heures avant le service avec sa mise en place et son matériel. Correction : « Nous arrivons chez vous quelques heures avant le service, avec la mise en place et le matériel. »
- **F2-7 · Note Google présentée comme établie** : « note 4,9 sur 5 sur Google » (`index.astro:82`), alors que le dossier la dit affichée par bayti.be et non vérifiée. Correction : « 4,9/5 affiché sur bayti.be » ou retirer la note et garder la citation.

### F3 finition
- **F3-1** « Mezzes froids » et « Mezzes chauds » sans accent (titres et barre de rubriques de la carte), « mezzés » partout ailleurs.
- **F3-2** Graphies du client à harmoniser ou à lui signaler : « Rakatat » (menu 8 services) contre « Rakakat » ; « Houmous » contre « Hummus de betterave » ; « Muhammara du Damas » contre « de Damas » ; « Baklava au pistache » (à la pistache) ; « Purée de Houmous, grenade, Crème de betterave » (majuscules).
- **F3-3** Fermeture dimanche et lundi : « déduit, à confirmer » au dossier, affichée comme certaine. À confirmer auprès du client.
- **F3-4** En-tête mobile sur deux lignes (98 px), 148 px avec la barre de la carte, soit environ 18 % d'un écran de 844 px.
- **F3-5** Survol sans changement visible sur le nom « Bayti » de l'en-tête (QA) ; le lien du pied KYW est dans le paquet commun, ne pas le surcharger.

## Ce qui est bien
1. La lecture « le soir au 15, le jour au 6 » (accueil) et le plan de la rue (Venir) rendent les deux adresses évidentes en quelques secondes.
2. La carte : 42 lignes exactes, prix à la pièce distingués, régimes indiqués, ancres par rubrique, lisible à 320 px.
3. Tenue technique : CLS 0, aucun débordement, contenu entier sans JS et en mouvement réduit, photos du client bien décrites par leurs alt.
