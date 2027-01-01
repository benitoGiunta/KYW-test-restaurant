# Revue raw-skills · Phở Bo (Namur) · passe 1

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 3 · F2 : 8 · F3 : 7)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un comptoir à emporter où chaque plat a un code que l'on note pour composer sa boîte, sur fond kraft et rouge cerise, avec les bols posés dans des couvercles ronds.

## Scores /10

- Design : 7. Titres condensés, kraft et rouge tenus sur les 5 pages ; cartes à moitié vides et vignettes minuscules (F2-6, F2-7).
- Usabilité : 6. Aucun débordement de 320 à 1440 px, mais la note couvre le pied et ne transmet rien à la boutique (F1-1, F1-2).
- Créativité : 7. Les codes de la carte deviennent l'interaction du site ; elle s'arrête à un aide-mémoire.
- Contenu : 6. 40 plats et prix conformes à `donnees.json` (0 écart de prix) ; une procédure inventée et des fautes sur la carte (F1-3, F2-2).
- Technique : 8. 0 erreur console, 0 lien interne mort (40 liens testés), CLS 0, LCP mobile 1,3 s, aucune violation axe sérieuse sur les 5 pages du site.

## Périmètre vérifié

- QA-revue1.md (accueil, carte), postérieur au build. Pages absentes du QA mesurées ici : la-boite, infos, `404.html`.
- La « 404 » du QA (2 violations de contraste, cible 128x20, fond blanc) est la 404 racine de `serve.mjs`, pas celle du site. `404.html` du site est dessinée et propre : ne rien corriger à partir de cette planche.
- 5 pages x 1440, 1024, 768, 390, 320 px : débordement, h1, console, axe (1440 et 390) ; clics sur les codes ; sans JS (40 plats visibles, note masquée).
- noindex, `lang="fr-BE"`, h1 unique, og:image existante, JSON-LD Restaurant avec adresse et horaires conformes.

## Findings

### F1

**F1-1 · La note « Votre boîte » recouvre la mention et le logo KYW en bas de carte.** `src/pages/carte.astro:129-142` (`position: fixed`, aucun espace réservé).
Preuve : un code coché, page défilée au bout, `elementFromPoint` rend `#boite-note` sur la mention ET le logo à 390x844 (note 644-844, mention 665-714, logo 723-745) et sur le logo à 1024x768. À 390 la note occupe 240 px sur 844 avec tous les codes, sans moyen de la replier hormis « Vider ». À 1440 elle couvre la colonne « Pages » du pied.
Attendu : réserver sous le pied la hauteur réelle de la note (`body.a-note`), ou la replier en barre d'une ligne ; mention et logo visibles à 390, 1024 et 1440 note ouverte.

**F1-2 · La note a l'allure d'un panier mais rien n'est transmis.** `src/pages/carte.astro:63` et script en fin de fichier.
Preuve : total, « Commander en ligne » et « Vider » dans la note ; le bouton ouvre `https://www.phobo.be/shop/` sans les codes. Après navigation la-boite puis retour sur la carte : 0 code coché, note masquée. Aucun texte ne dit qu'il faut reprendre les plats dans la boutique. Pas de quantité (un plat au plus).
Attendu : écrire clairement que c'est un aide-mémoire (« À reprendre dans la boutique en ligne : rien n'est envoyé d'ici ») et conserver la sélection (`sessionStorage`). Libellé du bouton : « Ouvrir la boutique ».

**F1-3 · Procédure inventée (T-invente) : « c'est lui qu'on note sur la boîte ».** `src/pages/carte.astro:28-29`, `src/pages/index.astro:31`, `src/pages/la-boite.astro:36`.
Preuve : ni `donnees.json` ni `dossier.md` ne disent qu'un code est noté sur la boîte ni qu'il existe un bon de commande ; les codes sont seulement des préfixes de noms de plats. Formules concernées : « c'est lui qu'on note sur la boîte », « noter sur votre boîte », « Quatre plats à noter sur la boîte », « tient sur un bon de commande ». « Chaque plat porte un code » est faux aussi : les 2 boissons n'en ont pas (38 boutons pour 40 plats).
Attendu : présenter les codes comme des numéros de carte pour retrouver un plat, sans geste attribué au restaurant.

### F2

**F2-1 · Action principale sous la ligne de flottaison.** `src/pages/index.astro:71-75`.
Preuve : « Commander en ligne » du héros à y 801-854 pour 768 px de haut (1366x768), à 770-823 pour 720 (1280x720). À 390x667 il est à 655-708 et la barre collante est masquée (haut à 674, hors écran) parce que 12 px du bouton sont visibles ; l'en-tête mobile n'a pas de « Commander » : aucune action utilisable au premier écran.
Attendu : réduire le corps du h1 selon la hauteur (`min(vw, svh)`) ; n'escamoter la barre que si le bouton est visible en entier (`threshold: 1`).

**F2-2 · Fautes de français sur la carte.** `src/data/site.ts:32` et suivantes (table `corr`).
Preuve (texte du dist) : « arachide concassées » (R5, R6, accord cassé par la normalisation) ; « oignons frite » (R1) ; « Galettes de ciboulette salées végétarien » (E8) ; « oignons immergés » (R2, à vérifier) ; la même phrase sans virgules sur N1 à N4 (« Vermicelles de riz froids carotte concombre salade… »).
Attendu : « arachides concassées », « oignons frits », « végétariennes » ; virgules dans les énumérations.

**F2-3 · Le même plat porte deux noms.** `index.astro`, `carte.astro`, `la-boite.astro`.
Preuve : accueil et La boîte « Phở spécial » ; carte « Phobo spécial petite / grande ». Accueil « Loc-lac de bœuf, riz et crudités » ; carte « Riz et crudité au bœuf Loc-lac » (singulier).
Attendu : un seul libellé par plat (« Phở spécial », « Loc-lac de bœuf, riz et crudités »).

**F2-4 · L'index affiche « D » pour Extras.** `src/pages/carte.astro:20`.
Preuve : la lettre vient du premier code (D11, le dessert) alors que 10 des 12 plats sont en E et le riz blanc en T10 (planche carte, d-02 et m-05).
Attendu : lettre « E » pour la rubrique Extras (cas explicite).

**F2-5 · Phrases répétées et section de remplissage sur l'accueil.** `src/pages/index.astro`.
Preuve : « Pas de livraison » 2 fois dans le corps et le pied de l'accueil, 2 à 3 fois sur les autres pages ; la section rouge ne montre que le logo et la baseline anglaise en h2, déjà répétés dans le pied (planche home d-05, m-04).
Attendu : une mention de livraison par page hors pied ; donner à la section rouge un titre français porteur (les deux cuisines).

**F2-6 · Carte « Spécialités maison » aux deux tiers vide.** `src/pages/carte.astro:97`.
Preuve : à 1440, la rubrique (2 lignes) est étirée à la hauteur de « Rice paper rolls » : grand aplat blanc sous M2 (capture avec note, 1440).
Attendu : `align-items: start` sur `.rubriques`, ou photo plus grande dans la rubrique.

**F2-7 · Vignettes minuscules dans les couvercles.** `src/pages/la-boite.astro` (Trois gestes), `carte.astro` (têtes de rubrique), composant `Couvercle`.
Preuve : à 1440 les nems et les pâtes font environ 85 px dans des cercles de 142 px ; les sources 600 px ont un tiers de marge transparente. On ne lit pas le plat (la-boite 1440 et 390).
Attendu : recadrer les transparences à l'import (`sharp.trim()`) ou agrandir l'image dans le couvercle.

**F2-8 · Plan avec des rues qui n'existent pas forcément.** `src/pages/infos.astro:52-61`.
Preuve : SVG dessiné à la main avec deux rues transversales sans nom ; « Plan stylisé » n'apparaît que dans l'`aria-label`, aucune mention visible (infos 1440).
Attendu : légende visible « Plan schématique », ou tracé tiré des données OpenStreetMap.

### F3

- **F3-1** Apostrophes droites mêlées aux typographiques (carte 2, infos 1, 404 1) et espace sécable avant « : » « ? » (la-boite 3, carte 2, accueil 1) : passer en U+2019 et U+00A0.
- **F3-2** Infos, h1 coupé « Rue du Président / 9, Namur » à 1440 et 390 : lier « Président 9 » par une espace insécable ; le paragraphe sous « Passer prendre » est collé au titre.
- **F3-3** Héros bureau : le bord du couvercle passe derrière « emporter, / rue » (chevauchement d'environ 50 px à 1366 et 1440).
- **F3-4** axe (modéré) : `landmark-no-duplicate-contentinfo` sur les 5 pages (`.pied` + `kyw-footer`) ; `region` sur `.cta-mobile` à 390 (carte, la-boite, infos).
- **F3-5** La boîte : la photo réelle montre surtout deux couvercles de sauce, on devine à peine les rouleaux ; préférer un cadrage plus large ou le visuel 17.
- **F3-6** « Pas de salle à réserver » et « au comptoir » vont un peu plus loin que le dossier (« consommation sur place à confirmer ») : écrire « Pas de réservation de table » et « sur place ».
- **F3-7** Badge « S1 » seul au-dessus de « petite ou grande » sur l'accueil : « S1·S2 » comme ailleurs.

## Ce qui est bien (à ne pas casser)

1. Tenue responsive : 5 pages x 5 largeurs sans débordement, élément hors cadre ni texte rogné ; cibles des codes 41x34 px.
2. Page Infos : frise des horaires lisible et exacte (11 h à 18 h, dimanche fermé), numéro en très grand, mêmes horaires dans le JSON-LD.
3. Identité propre au restaurant : logo, rouge cerise, kraft, codes réels de la carte, aucune donnée d'avis, d'histoire ou d'équipe inventée.

## Hypothèses

- Les codes visibles dans la boutique en ligne n'ont pas été vérifiés (pas de visite du site externe) ; F1-2 tient dans les deux cas.
- `DESIGN.md` non lu.
