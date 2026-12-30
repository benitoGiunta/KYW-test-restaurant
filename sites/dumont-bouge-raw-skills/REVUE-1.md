# Revue raw-skills · Dumont Bouge · passe 1

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la vitrine de pâtisserie (étiquettes de prix posées devant les gâteaux, coup de pinceau rose du logo en surligneur et en bord de photo, aplats en diagonale).

Scores /10
- Design : 7. Palette et typographie tirées du logo, vraies photos (planche home) ; le surligneur, geste principal, est cassé sur les titres à deux lignes.
- Usabilité : 7. Recherche de carte efficace, téléphone partout, 0 lien mort ; débordement à 320 px et tableau des formats tronqué à 390 px.
- Créativité : 7. Les étiquettes et le pinceau appartiennent à ce commerce ; les titres qui commentent l'idée graphique la desservent.
- Contenu : 6. 137 lignes de la carte du tea-room concordent avec le PDF, mais le prix des thés manque alors qu'il est connu, et une affirmation contredit « Un atelier ».
- Technique : 8. 0 erreur console, CLS 0, rien de caché sans JS ni en reduced motion ; 2 violations axe sérieuses à 390 px, LCP de `infos/` 3,1 s.

Mesures (build existant, serveur local ; 5 pages à 320/390/768/1024/1440, axe à 390 et 1440) : 0 erreur console, 7 liens internes et 0 mort, un `h1` par page, noindex, mention et logo KYW sur les 5 pages. LCP mobile (CPU x4, 1,6 Mbit/s, 150 ms) : accueil 1,66 s, carte 1,18 s, maison 1,65 s, infos 3,12 s. La violation `color-contrast` de la 404 signalée par QA-revue1 ne se reproduit pas sur `404.html` (0 violation à 390 et 1440).

## Findings

### F0
Aucun.

### F1

**F1-1. Surligneur cassé sur tout titre dont le `.trait` passe à la ligne** (`src/styles/site.css:38-43`)
- Preuve (captures de titres) : à 1440 px « Trois noms sur un couvercl**e** » et « étiquette par étiquett**e** » ne surlignent que la dernière lettre, « du café au go**ûter** » que la fin du mot, « posé devant chaque gâteau » que « que gâteau ». À 390 px « La carte de la maiso**n** » ne surligne que le « n ». Le `::before` absolu d'un élément en ligne fragmenté (2 rectangles mesurés) se cale mal.
- Correction : poser le pinceau en fond de l'élément en ligne (`background` + `box-decoration-break: clone`), ou mettre chaque `.trait` en `display: inline-block` avec un texte assez court pour tenir sur une ligne. Vérifier à 320, 390, 1024 et 1440.

**F1-2. Titres qui récitent le concept graphique, peu compréhensibles pour un client**
- « En vitrine, posé devant chaque gâteau » (`index.astro:36`) : on ne sait pas ce qui est posé.
- « Les heures, étiquette par étiquette » (`infos.astro:28`).
- « Trois noms sur un couvercle » (`maison.astro:37`).
- « Ce qu'on montre du doigt au comptoir » (`carte.astro:27`).
- « Les serviettes le disent avant nous » (`maison.astro:15`) : voix de l'agence, et « le geste rose » ne veut rien dire.
- Correction : titres factuels, par exemple « En vitrine », « Nos heures », « Bouge et Namur », « Au comptoir » ; supprimer la phrase sur les serviettes.

**F1-3. « Ce qui se fait ici, chaque jour » + « Pains pétris et cuits chaque matin » : fait contredit par la source du client** (`maison.astro:26`, valeurs `data.ts:86`)
- Preuve : `site-actuel/dumont1958/page.html` : « Chez Dumont, tout commence à l'atelier : nos pâtissiers et boulangers y préparent chaque jour gâteaux, pains et viennoiseries » et « Un atelier où tout est fabriqué par nos équipes ». La même page `maison/` annonce d'ailleurs « un atelier » juste au-dessus.
- Correction : « Ce qui se fait chaque jour » ; « Pains, gâteaux et viennoiseries préparés chaque jour à l'atelier Dumont ». Ne pas affirmer une cuisson à Bouge. Vérifier aussi « du pain chaque matin » de l'accueil (acceptable tel quel).

**F1-4. Thés Teatower affichés « Prix sur place » alors que le prix est connu** (`carte.astro:57`, `donnees.json` catégorie « The Teatower », prix vides)
- Preuve : `Carte-tearoom-Bouge.txt:49` « Chaque thé — 4,30 € ».
- Correction : afficher 4,30 € pour les 6 thés (compléter `donnees.json` ou porter la mention « 4,30 € le thé » sur la rubrique).

**F1-5. Débordement horizontal de la carte à 320 px**
- Preuve : `scrollWidth` 370 pour 320 sur `carte/` ; `.filtre__label`, `.filtre__ligne` et `.filtre__effacer` dépassent de 50 px.
- Correction : `.filtre__champ { min-width: 0; flex: 1 }` et `min-width: 0` sur les parents en grille (`site.css:301`).

### F2

**F2-1. Magasin de Namur sans numéro de téléphone** (`infos.astro:36`)
- Preuve : dumont1958.com donne « Téléphone : 081 61 72 38 » pour la rue de Marchovelette ; le seul numéro affiché sur le site est celui de Bouge.
- Correction : ajouter le numéro en lien `tel:` dans le bloc Namur.

**F2-2. Mention allergies et paiement absente de la carte**
- Preuve : dossier, « Allergie alimentaire ? Nous répondons à vos questions. Un paiement par table, merci. » (aussi dans le PDF, ligne 287) ; 0 occurrence dans `dist/.../carte/index.html`.
- Correction : reprendre cette phrase en pied de carte.

**F2-3. Formules petit-déjeuner mises en avant sans réserve** (accueil et carte)
- Preuve : dossier, « le nouveau PDF ne liste pas les formules (à confirmer) » ; 13,80 € et 14,50 € viennent de l'ancien site, hors ligne.
- Correction : ajouter « prix à confirmer » près des deux formules.

**F2-4. axe `scrollable-region-focusable` (serious) à 390 px**
- Preuve : `.vitrine__rang` (accueil) et `.selection__rang` (carte), absents de l'audit de bureau.
- Correction : `tabindex="0"` + `aria-label` sur les deux listes défilantes (ou un conteneur), avec focus visible.

**F2-5. Tableau des formats Dagobert tronqué à 390 px** (`site.css:196-197`)
- Preuve : `.formats` 544 px de contenu pour 350 visibles ; capture : 3 colonnes de prix sur 5, sans en-tête visible ni indice de défilement (`min-width: 34rem`).
- Correction : sur mobile, une ligne par garniture avec les 5 formats en grille, ou première colonne et en-tête collants avec un indice de défilement.

**F2-6. LCP mobile de `infos/` : 3,12 s** (`infos.astro`, image de façade)
- Preuve : élément LCP `04-facade…_1uMF0g.avif`, 295 Ko ; `sizes="(max-width: 767px) 200vw"` fait charger la très grande variante.
- Correction : `sizes` à 100vw (ou recadrage mobile dédié) et qualité AVIF réduite ; viser moins de 200 Ko.

### F3

- **F3-1. Typographie** : 3 tirets cadratins dans la carte (« Vin rouge, blanc ou rosé — ¼ L », « camomille — vertus ») ; apostrophes droites sur les 5 pages (17 sur la carte) ; « 400gr » au lieu de « 400 g ».
- **F3-2. En-tête mobile** : 109 px collants sur 780 (plus les onglets de la carte) ; son fond à 96 % laisse lire les gros caractères au travers ; la ligne « Pâtisserie-Boulangerie… » du logo est illisible à cette taille. Réduire l'en-tête au défilement, fond opaque.
- **F3-3. Plan dessiné** (`infos.astro`) : les deux rues transversales sont inventées et le plan n'est pas dit schématique. Les retirer ou écrire « schéma ».
- **F3-4. Carte, finitions** : « 11 h 30 – 15 h » n'apparaît que sur la première rubrique Brunch ; à 390 px le chevron ou le compte de « Thés Teatower » et « Boissons rafraîchissantes » passe à la ligne ; « prix en magasin » pour les gâteaux est une formule déduite (« prix non communiqués »).
- **F3-5. Cible** « Toute la carte du tea-room » de 23 px de haut sur l'accueil (QA-revue1).
- **F3-6. `og.png` de 1,07 Mo** : le passer en JPEG ou le compresser sous 300 Ko.

## Hors site (à trancher avec le client)
dumontbouge.com renvoie désormais vers dumont1958.com (mise à jour du dossier du 30/12/2026) : la maquette porte-t-elle Dumont Bouge seul ou la marque Dumont 1958 ? Non compté comme défaut.

## Ce qui est bien
1. L'accueil : la vitrine de tartes plein écran et les trois pâtisseries avec leurs étiquettes de prix disent tout de suite ce qu'on achète ici.
2. La carte : 24 rubriques repliables, recherche avec compte de résultats et message vide, tableau Dagobert par format, 137 prix du tea-room conformes au PDF.
3. Robustesse : tout reste visible sans JS et en reduced motion, CLS 0, horaires, adresses et liens conformes au dossier.
