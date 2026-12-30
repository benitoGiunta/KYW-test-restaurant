# Revue raw-skills · La Bergerie de Lives · passe 1

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 4 · F2 : 5 · F3 : 7)

Lecture en une ligne de l'idée du site : un domaine de pierre (maison d'hôtes, mariages, séminaires) vu à travers les vitres d'une verrière à pignon.

## Scores /10
- **Design : 7.** La travée à meneaux et le pignon tiennent sur les 6 pages ; le héros bureau assombrit la moitié de la façade et la bande « Piscine / Sauna / Jacuzzi » paraît vide.
- **Usabilité : 6.** Aucun débordement, 0 erreur ; mais trois légendes sont invisibles, l'en-tête mobile fait 115 px collants et « Réserver » envoie un futur marié vers la réservation de chambres.
- **Créativité : 7.** L'objet « verrière » est propre à ce lieu (véranda du client) et décliné jusqu'au plan et à la 404.
- **Contenu : 4.** Le week-end de mariage privatisé, la piscine chauffée, le wifi, la cuisine partagée et la journée piscine manquent ; « piscine, sauna, jacuzzi » revient partout.
- **Technique : 8.** Axe 0 violation (6 pages × 390/768/1440), CLS 0, LCP mobile 1,3 à 1,6 s, 0 lien interne mort, noindex, mention et logo KYW sur chaque page.

## Findings

### F1 (majeurs)

**F1-1. Les trois légendes du mariage sont invisibles** (`src/styles/site.css:186-187`, page Recevoir).
- Preuve : `figure` fait 766 px (bureau) ou 404 px (mobile) de haut et `img` en `height: 100%` occupe tout ; la `figcaption` (53 px) commence sous la figure. Sa couleur `rgb(246,242,233)` (crème) tombe sur le fond crème de la page. « La cérémonie au jardin », « Le repas sous la verrière » et « La table des mariés » n'apparaissent sur aucune capture (`recevoir-1440`, `recevoir-390`). Axe ne le signale pas.
- Correction : `.jour figure { display: flex; flex-direction: column }`, `.jour figure img { flex: 1; height: auto; min-height: 0 }`, pour que la légende reste sur le fond anthracite. Contrôler à 390 et 1440 que le bas de la légende est dans la figure.

**F1-2. Le plan place le domaine sur la mauvaise rive** (`src/pages/infos.astro:18-31`).
- Preuve : le SVG dessine la Bergerie au nord de la Meuse (domaine à y 110-168, fleuve à y 250-300). OpenStreetMap (30/12/2026) place la Meuse vers 50,479 à la longitude 4,966 et le domaine est à 50,4754 (`donnees.json.geo`), donc au **sud** du fleuve.
- Correction : faire passer le fleuve au-dessus du domaine (Namur à gauche, au nord du fleuve ; Bergerie en dessous à droite), sans que le pointillé suggère un trajet réel.

**F1-3. Des informations confirmées par le site du client manquent** (`src/data.ts:26-47`, Séjourner, Recevoir, Infos).
- Preuve : `grep` sur le `dist/` : aucune occurrence de « avril », « wifi », « cuisine partagée », « 20 € » ni « week-end » (la seule correspondance est la date de presse d'avril 2013). Sources : `site-actuel/texte-accueil.txt` et `texte-mariage-et-location.txt` ; `dossier.md`, « Matière à site » 3, 5, 7, 8, 10.
- Manquent : mariage **tout un week-end, domaine privatisé** (argument principal du client) ; piscine extérieure chauffée d'avril à octobre ; sauna extérieur et jacuzzi toute l'année ; wifi gratuit et télévision ; cuisine partagée ; journée piscine à 20 € par personne (sur réservation au 0493 86 10 29) ; petit déjeuner en chambre ou en salle ; séminaires « différentes salles et formules » ; autres événements privés ; visite citadelle, musées, marché du samedi.
- Correction : les ajouter là où les sections sont creuses (Séjourner « Pour les hôtes », Recevoir).

**F1-4. La section presse dessert le client** (`src/pages/esprit.astro:30-48`, `donnees.json.presse`).
- Preuve : « La DH · 19 avril 2013 · La Bergerie est toujours ouverte » parle de l'ancien restaurant étoilé, fermé, d'avant les propriétaires actuels (`dossier.md`). « Lisa et Christophe » contredit le pied du site du client, « © 2023 par Lisa et Martin » (`texte-reservations.txt`), que le dossier note « à confirmer ».
- Correction : retirer la section, ou au minimum l'article de 2013 et le titre portant un prénom non confirmé.

### F2 (mineurs)

**F2-1. Répétitions et sections creuses.** « Piscine, sauna et jacuzzi » : carte d'accueil, bande d'accueil (`src/pages/index.astro:56`, plus la phrase sous la bande), chapeau et liste 01-02-03 de Séjourner. « Petit déjeuner varié et bio » : trois fois. Visite de 30 minutes : accueil (deux fois), Recevoir, Infos. La bande d'accueil (trois mots entre des barres, barre orpheline à droite, `home-1440`) et « Trois manières de se poser » (`sejourner.astro:37`, trois mots numérotés) n'apprennent rien. Correction : une seule liste d'équipements, avec les faits de F1-3 (saison, extérieur, accès).

**F2-2. Héros bureau : la photo principale est à moitié éteinte.** Sur `home-1440` et `d-01-hero`, le voile noie le puits et l'aile gauche de la façade ; la même photo est nette sur `og.png` et à 390 px. Correction : limiter le voile à la zone du texte ou décaler la travée à droite du titre.

**F2-3. « Réserver » ne sait pas qu'on vient pour un mariage.** Le bouton d'en-tête sur Recevoir (`Base.astro:88`) et le « Réserver » sous « Venir voir le domaine avant de choisir » (`index.astro:66-69`) ouvrent `/reservations`, qui porte le widget Wix « Book a Room » (vérifié le 30/12/2026). Correction : sur ces deux emplacements, « Demander une visite » (téléphone, e-mail ou Recevoir) ; réserver « Réserver une chambre » au widget.

**F2-4. En-tête mobile collant de 115 px** (13,6 % d'un écran 390 × 844), sur deux rangées, y compris à 768 px où tout tient sur une (`site.css:61-63`, `recevoir-390-fold`). Correction : une rangée à 768, et sur téléphone un en-tête compact ou qui ne colle que sa première rangée.

**F2-5. Privatisation hors mariage à confirmer.** « Domaine privatisable pour les équipes » (`data.ts:43`) et « privatise pour un mariage ou un séminaire » (`recevoir.astro:23`) reposent sur `donnees.json.positionnement` ; le texte du site du client ne parle d'exclusivité que pour le mariage. Correction : limiter la privatisation au mariage ; pour les séminaires, reprendre « différentes salles et formules ».

### F3 (finitions)

- **F3-1. Tics de gabarit** : surtitre capitales au-dessus de presque chaque titre, trois cartes égales sur l'accueil, numéros 01-02-03 décoratifs, ligne du h1 colorée.
- **F3-2. JSON-LD `Restaurant`** (`Base.astro:26`) pour un lieu qui n'est pas un restaurant. Ce type est exigé par R19 et testé par `verifier-livraison.mjs:18` : **à ne pas changer en révision** ; arbitrage à rendre (`BedAndBreakfast` + `EventVenue`).
- **F3-3. Apostrophes droites** dans la baseline (« Maison d'hôtes » sur l'accueil et le JSON-LD) et « L'Avenir », typographiques ailleurs.
- **F3-4. Pied de page** : la colonne « Accueil » (horaires d'accueil) côtoie le lien « Accueil » (page d'accueil) ; la renommer « Horaires ». La phrase des horaires est en double sur Infos (audit WARN).
- **F3-5. Finition visuelle** : l'illustration 404 ressemble à un emplacement vide (aplat beige, deux barres) ; sur Séjourner et Infos, la bande d'appel sombre et le pied sombre, séparés par une mince bande crème, font un double pied.
- **F3-6. Cibles et poids** : liens téléphone, e-mail, itinéraire et presse hauts de 20 à 22 px (< 24) ; `og.png` pèse 638 Ko.
- **F3-7. Photos** : « Dormir au domaine » s'ouvre sur le bassin, la seule chambre vient après ; l'alt « Chaises des mariés « Mr. » et « Mrs. » » décrit un cadrage qui ne montre que « Mr. ».

## Ce qui est bien (à ne pas casser)
1. La travée à meneaux et pignon, tirée de la véranda réelle, avec photos nettes et bien cadrées (mobile compris).
2. La sobriété sur les inconnues : aucun tarif, horaire, capacité, nombre de chambres ni avis inventé.
3. Le socle technique : axe 0, CLS 0, aucun débordement, reduced-motion complet (seul le CTA d'en-tête est masqué, à dessein), 404 à la marque, page Infos claire avec le numéro en grand.

## Hypothèses et limites
- Captures de l'agent captures (accueil, Séjourner) complétées par un script ciblé sur les 6 pages à 390, 768 et 1440 ; la « 404 » de `QA-revue1.md` est la réponse brute du serveur, la vraie `404.html` a été contrôlée.
- La page de réservation « vide » du dossier est un artefact : le widget est dans un iframe. Aucun finding à ce titre.
- Build repris de `QA-revue1.md` (code 0), non relancé. Transitions et survols non remesurés.
