# Revue raw-skills · Brasserie 126 · passe 1

Verdict : BLOQUANT (un seul F0, fait de quelques phrases ; le reste est à corriger)

Lecture en une ligne de l'idée du site (avant lecture du DESIGN.md) : la brasserie est une maison au n° 126 que l'on traverse pièce par pièce (plaque de rue, imposte en éventail, porte bordeaux).

Réserve de publication hors site : faillite de la SRL GODELFRAY ouverte le 06/03/2026, activité non confirmée (dossier.md, « ALERTE »). À confirmer avec le client avant toute diffusion.

## Scores /10
- Design : 5. Typographie et palette tenues, mais le mot « Brasserie » entre dans la photo et trois pages sur quatre n'ont aucune image.
- Usabilité : 6. Téléphone et horaires clairs ; héros cassé à 768-1024 px et deux numérotations contradictoires sur l'accueil.
- Créativité : 6,5. La plaque 126 et l'imposte sont propres à l'adresse ; le motif de l'éventail vide est répété jusqu'au remplissage.
- Contenu : 3,5. Page carte sans un plat ni un prix, et des procédures que le dossier ne donne pas.
- Technique : 8. Build OK ; 5 pages x 390/768/1024/1440/1920 : 0 erreur console, 0 requête en échec, 0 violation axe, 4 liens internes en 200, CLS 0, LCP mobile 856 ms au plus (QA).

## Findings

### F0
- **F0-1 · T-invente · procédures et services absents du dossier, non marqués.**
  - `carte.astro:16` « Les prix sont affichés sur place. »
  - `carte.astro:39-40` « Une table près de la cuisine » et « Les suggestions de la semaine se découvrent sur place ».
  - `index.astro:71` « La réservation se fait par téléphone, pour la salle comme pour la terrasse. »
  - `maison.astro:40` « pour prendre un cocktail ou des tapas dehors » (le dossier rattache cocktails et tapas au chalet, écarté par ailleurs) ; `index.astro:60` « pour les beaux jours ».
  - Preuve : aucune de ces affirmations dans `dossier.md` ni `donnees.json` ; texte extrait du dist.
  - Correction : supprimer, ou réduire au prouvé (« Réservation par téléphone au 0478 60 75 05 », « Une terrasse privative, à l'arrière, au calme »).

### F1
- **F1-1 · Page carte vide.** `carte.astro` : l'offre tient en « Viandes grillées, Poisson, Suggestions, Tapas, Cocktails ». Le dossier demande de combler « carte et prix » par des données fictives marquées. Preuve : carte-1440.png, la moitié haute du cadre « ardoise » est un éventail vide d'environ 350 px. Correction : carte illustrative (entrées, grillades, poisson du vendredi, desserts, prix), chaque bloc marqué « illustratif » ; la phrase sur les prix disparaît.
- **F1-2 · Une seule photo, des cadres vides à la place des autres.** maison-1440.png : trois demi-disques bordeaux identiques avec I, II, III là où l'on attend la salle, la cuisine, la terrasse (trois cartes égales). Infos : encore un demi-disque vide au-dessus de « Les heures de la maison ». Accueil : sous la photo, un aplat bordeaux de 280 px qui se lit comme une image non chargée (`global.css:107`, home-1440-v.png ; idem og.png). Correction : photos libres marquées placeholder dans les trois fenêtres et dans la porte du héros (ou porte réduite et réellement dessinée), chiffres romains retirés.
- **F1-3 · « Brasserie » percute la photo.** À 360, 390, 1024, 1440 et 1920 px, le bas des lettres (surtout « ss ») passe sur l'imposte, encre sombre sur photo sombre (hero-390.png, hero-1440 = home-1440-v.png). `global.css:104-105` et `:123` (`margin-top` négatifs, `line-height: .82`). Correction : faire commencer l'imposte sous la ligne de base (`margin-top` ≥ 0) aux deux points de rupture.
- **F1-4 · Héros cassé entre 768 et 1024 px.** « Réserver une table » sur trois lignes dans une pastille ronde, adresse sur quatre lignes (768 et 1024). À 768 px, titre de 96 px seulement et environ 150 px vides entre le titre et l'imposte. Correction : jusqu'à 1099 px, adresse et boutons sous l'imposte sur toute la largeur, bouton en `white-space: nowrap`, titre fluide entre 701 et 900 px.
- **F1-5 · Deux numérotations des pièces se contredisent sur l'accueil.** Section « Traverser le 126 » : 1 La rue, 2 La salle, 3 La cuisine ouverte, 4 La terrasse (`index.astro:57-60`). Bandeau « Pièce suivante », juste en dessous : 1 Le seuil, 2 La salle, 3 La cuisine ouverte, 4 La rue (`data.ts`, `pieces`). « La rue » est 1 puis 4, et le menu dit encore La maison, La carte, Infos (home-1440.png). Correction : un seul jeu de noms et de numéros, aligné sur le menu, ou bandeau sans numéros ni renommage.
- **F1-6 · T-invente graphique : plan d'accès fictif.** `infos.astro:58-66` dessine une rue perpendiculaire, des îlots et une position de la maison inventés, avec le vrai nom de l'avenue. « Plan stylisé » n'existe que dans l'`aria-label`, rien de visible (infos-1440.png). Correction : retirer la rue et les îlots inventés, ou légender visiblement « Schéma illustratif » ; le lien « Itinéraire » reste la référence.

### F2
- **F2-1 · En-tête mobile.** 112 px sur deux rangs, fixe, fond à 96 % (`global.css:85`) : les grands titres transparaissent derrière « La maison / La carte / Infos » (enf-390.png). Correction : fond opaque ; si possible, menu non collant sur mobile.
- **F2-2 · Rail des pièces sur mobile.** Accueil 390 px : 1092 px de contenu dans 350, deuxième carte coupée au milieu des mots, consigne « Faites défiler les pièces » (enf-390.png). Correction : empiler les quatre pièces sous 700 px.
- **F2-3 · Photo du héros sous-dimensionnée.** À partir de 1024 px, la variante 560 x 207 est affichée en 560 x 280 (agrandie 1,35 fois). `index.astro:19`, `sizes="… 560px"`. Correction : `sizes` calculé sur la hauteur (environ 760px).
- **F2-4 · Français des meta descriptions.** « au Brasserie 126 » (carte) ; « pour en faire Brasserie 126 » (maison). Correction : « à la Brasserie 126 » ; « pour en faire la Brasserie 126 ».
- **F2-5 · Redites.** Sur l'accueil, « maison de maître rénovée par Del et Geo » est écrit deux fois à la suite (titre puis carte « La salle ») ; « La cuisine ouverte / Une cuisine ouverte » se répète. Trois navigations s'empilent (menu, bandeau des pièces, pied). Correction : réécrire la carte « La salle » et « La cuisine ouverte » avec un autre fait du dossier.

### F3
- F3-1 : les hachures de « La terrasse » passent derrière le texte (home-1440.png).
- F3-2 : pied de la page Infos sans colonne Horaires, d'où une colonne vide à droite (infos-1440.png).
- F3-3 : tableau des horaires, lundi : cellule « Soir » vide (`infos.astro`) ; fusionner les deux cellules en « Fermé ».

## Vérifié, sans défaut
Nom, adresse, téléphone, e-mail, Facebook, horaires (page et JSON-LD) conformes à `donnees.json`. Mention, logo KYW et `noindex` sur les 5 pages ; un `h1` par page. Premier Tab sur « Aller au contenu » (l'alerte du QA est un faux positif). Reduced-motion : aucun texte à opacité 0 sur /maison/ à 390 px. Le contraste 4,36:1 et la cible 128 x 20 de la « 404 » du QA n'apparaissent pas sur `404.html` du site (0 violation axe). Les 11 tirets d'Infos sont des plages horaires.

## Ce qui est bien (à garder)
1. La plaque émaillée « 126 » (marque, héros, 404) : identité propre à l'adresse.
2. Le tableau des horaires et le numéro en très grand sur Infos, lisibles d'un coup d'oeil à 390 px.
3. La 404 « Cette porte n'existe pas au 126 », avec deux sorties claires.
