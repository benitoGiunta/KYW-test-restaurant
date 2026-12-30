# Revue raw-skills · La Chine · passe 1

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 4 · F2 : 9 · F3 : 8)

Lecture de l'idée (sans avoir lu DESIGN.md) : la table ronde à plateau tournant et la carte numérotée organisent tout le site (assiette entourée de jetons numérotés, sections en disques).

## Scores /10
- Design : 7,5. Palette brun, laque et crème tenue, accueil fort ; pages La maison et Horaires plus lâches (grands vides, petites images).
- Usabilité : 6,5. Parcours clairs, mais la recherche de la carte échoue sur « boeuf » et « crevettes » et, au téléphone, les titres de famille arrivent masqués.
- Créativité : 7,5. Jetons, couronne et plateau tournant viennent bien de ce restaurant.
- Contenu : 7. Les 104 noms et prix concordent avec `donnees.json` ; piment absent, menu Ti Pan tronqué, une photo mal attribuée.
- Technique : 8. 5 pages x 1440/1024/768/390/320 : 0 débordement, 0 erreur console ; LCP mobile 1,1 à 1,8 s (CPU x4, 1,6 Mbit/s, 2 passes), CLS 0.

Contrôles passés : build OK (QA), noindex, mention et pied KYW, 1 seul h1 par page, JSON-LD avec horaires (vendredi et samedi 23:30, mercredi absent), ancres ouvrant le bon volet, menu mobile et Échap, reduced motion sans contenu caché. Liens externes non testés en ligne. Les WARN « robots.txt/sitemap absents » de l'audit sont faux (présents dans `dist/`).

## Findings

### F1
- **F1-1 Recherche de la carte en échec sur des mots courants.** `src/motion.js:59` et `src/pages/carte.astro:49`. Mesure : « boeuf » → « Aucun plat ne correspond » (« bœuf » → 11 plats) ; « crevettes », pourtant suggéré par le placeholder, → 0 plat (la carte dit « scampis »). Correction : remplacer `œ` par `oe` dans `norme()`, mettre « scampis » dans le placeholder.
- **F1-2 Titre de famille masqué par l'index collant (≤ 60 rem).** `src/styles/site.css:12` et `:229`. Mesure à 390 px : le titre arrive à 88 px, l'index couvre jusqu'à 132 px ; « Canard » et « Poissons et fruits de mer » sont cachés après un clic sur l'index ou sur un plat signature de l'accueil. Correction : `scroll-margin-top` sur `.famille-carte` égal à la hauteur de l'index.
- **F1-3 Photo du nid croquant attribuée au mauvais plat.** `src/pages/carte.astro:14`. Sur le site client, `la-chine-panier-croustillant.webp` (ici `12-plat-nid-croquant.jpg`) illustre « Nid croquant garni aux coquilles Saint-Jacques » (n° 93, 25,00 €). La maquette la présente comme le n° 105 « 5 variétés maison » à 17,50 €. Correction : attribuer la photo au n° 93.
- **F1-4 Piment perdu.** La carte du client marque « Piquant » (●) 14 plats (n° 4, 42, 48, 52, 82, 94, 96, etc. et les « spécial Sichuan ») et des choix de menus (`site-actuel/pages/carte/texte.txt`). La maquette n'affiche aucune marque : un « poulet aux noix de cajou » piquant ne se devine pas. Correction : champ `piquant` par plat, pictogramme avec texte et légende.

### F2
- **F2-1 Recherche par numéro imprécise.** `src/motion.js:70` : « 7 » → 25 plats, « 1 » → 91 (numéros et prix mélangés). Correction : une saisie numérique cherche le numéro exact.
- **F2-2 Index muet pendant un filtre.** `src/motion.js` : avec « canard » saisi, un clic sur « Potages » ne fait rien (section `hidden`). Correction : vider le filtre au clic sur l'index.
- **F2-3 Disque des horaires faux pour vendredi et samedi.** `src/pages/infos.astro:28` : « 12 h–14 h 30 · 18 h–22 h 30 » au centre des sept jours, même un vendredi ou un samedi (horloge simulée) ; le tableau dit 23 h 30. Correction : ajouter « ven. et sam. jusqu'à 23 h 30 » ou afficher les heures du jour.
- **F2-4 Descriptions qui répètent le nom.** `src/pages/carte.astro:56` : n° 93 affiche deux fois « Nid croquant garni aux coquilles Saint-Jacques » ; n° 75 et 86 recopient le nom avant d'ajouter trois mots. Correction : ne garder que le complément (« servi avec ses crêpes », « dans un demi-ananas »).
- **F2-5 Menu Ti Pan tronqué.** Carte, menu 6 : liste finissant par « … », sans « Scampis sauce tomatée piquante », et sans « spécial Sichuan » pour scampis, calamars et bœuf. Correction : reprendre les 8 choix du site client (corriger `donnees.json` à la source).
- **F2-6 Nom écrit deux fois dans l'en-tête.** `src/layouts/Base.astro:79-80` : le logo contient « Restaurant La Chine » (illisible à 46 px) suivi du texte « La Chine » (toutes les captures). Correction : dragon seul à côté du texte.
- **F2-7 « la Famille Chen ».** Majuscule fautive au milieu des phrases (accueil, La maison, pied de page), alors que le hero écrit « la famille Chen ». Venue de `equipe[0].nom` (`src/data.js`). Correction : « la famille Chen ».
- **F2-8 axe serious à 390 px.** `scrollable-region-focusable` sur `.selection` de la carte (2 nœuds ; `src/styles/site.css:226`). Correction : `tabindex="0"` et nom accessible.
- **F2-9 Spécialités absentes de l'accueil.** Les cuisses de grenouilles à l'ail (« spécialité maison », n° 30) et les dim sum vapeur, mis en avant par le client, n'apparaissent que dans la carte ; la section « Depuis 2000 à Namur » se réduit à un titre et un lien. Correction : les citer dans cette section.

### F3
- « -10 % » avec un trait d'union ; écrire « −10 % » comme le client.
- « Menu à 26,50 € » et « Menu à 29,50 € » répètent le prix affiché juste au-dessus.
- La maison : photo d'ouverture rognée par la vague brune (390 et 1440 px).
- La maison : jetons « 80 » et « 00 » décoratifs, « 00 » ne se lit pas.
- La maison : « 2000 … ouvre chaussée de Louvain » ; le dossier prouve l'année à Namur, pas l'adresse d'origine.
- Accueil : le plateau tourne au survol mais montre toujours le canard à l'orange (retourné), jamais le plat survolé.
- Accueil : liste « Numéros des plats signatures » dont tous les éléments sont `aria-hidden` (liste vide pour un lecteur d'écran).
- Horaires et accès : plan dessiné de la chaussée sans mention « schéma ».

## À conserver
- La carte complète en volets, avec index numéroté, ancres qui ouvrent la bonne famille et 104 plats exacts.
- L'accueil : assiette, jetons numérotés et cinq plats avec prix visibles dès le premier écran, « Réserver une table » et téléphone partout.
- Sobriété technique : aucun débordement de 320 à 1440 px, CLS 0, horaires avec le jour courant mis en évidence.

## Hypothèses
- « 2000 » et « années 80 » viennent du site client (auto-déclarés, « à confirmer » au dossier) : non comptés comme inventions.
- DESIGN.md non lu.
