# Revue raw-skills · Le Grill des amiS · passe 1

Verdict : BLOQUANT

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le losange du monogramme GS sert de « taille » unique (masques, échiquier, repères) sur fond charbon, crème et rouge, pour raconter la pièce de viande de la découpe à la braise.

## Scores /10
- Design : 7. Système losange et palette tenus sur les 5 pages (`d-01-hero`, planches) ; le plan d'accès en six boîtes vides casse le niveau.
- Usabilité : 4. Sur bureau, l'index de la carte et les 4 cartes de l'accueil n'arrivent pas sur leur cible ; sur mobile elles arrivent sur une famille fermée.
- Créativité : 7. L'échiquier de losanges et la taille ouverte au défilement sont propres à ce restaurant.
- Contenu : 5. 68 plats sur 68 et leurs prix sont exacts ; 2 fautes de français, un plat suggéré qui n'existe pas, des phrases non prouvées.
- Technique : 6. 0 erreur console, 0 violation axe et 0 débordement (5 pages à 1440 et 390 px, 4 pages de 320 à 1920 px), LCP mobile 968 ms, CLS 0 ; navigation par ancres cassée.

## Findings

Chemins relatifs à `sites/grill-des-amis-raw-skills/src/`.

### F0 (bloquant)
**F0-1. La navigation par ancres de la carte est cassée sur bureau.** `pages/carte.astro:80`.
- Preuve, 1440×900, 3,5 s après le clic : index « Cocktails » laisse la cible à `top=2896` px (hors écran, autre passage : 2258) ; les liens « Entrecôte » et « Assiette des Amis » de l'accueil s'arrêtent à `top=1272` px, on voit « Le midi / Les entrées ».
- Cause prouvée : l'`IntersectionObserver` appelle `a.scrollIntoView(…)` sur le lien d'index à chaque famille traversée, ce qui annule le défilement doux en cours. Avec `scrollIntoView` neutralisé : `top=246`. En mouvement réduit : `top=254`.
- Correction : défiler seulement la liste horizontale (`ul.scrollTo({ left })`), jamais `scrollIntoView` ; vérifier les 12 liens d'index et les 4 liens de l'accueil.

### F1 (majeur)
**F1-1. Sur mobile, les liens de l'accueil mènent à une famille repliée.** `pages/carte.astro:76`. À 390 px, `carte/#les-grillades-au-feu-de-bois` et `#a-partager-grillades` donnent `open=false` : la hampe touchée n'apparaît pas. Correction : ouvrir la famille désignée par `location.hash` au chargement et sur `hashchange`.

**F1-2. La recherche propose « tartare », absent de la carte.** `pages/carte.astro:53` (placeholder) et `:96` (état vide). Saisie « tartare » : « Rien pour « tartare ». Essayez « hampe », « tartare » ou « cocktail » ». `donnees.json` contient 0 tartare : plat inventé et impasse. Correction : « hampe, onglet, cocktail… » dans les deux chaînes.

**F1-3. Fautes de français visibles ou en méta.**
- `pages/carte.astro` (description) et `pages/404.astro:7` : « du Le Grill des amiS » → « du Grill des amiS ».
- `pages/maison.astro:30` : « s'occupe de sélection des viandes, découpe, carte et vins » → « s'occupe de la sélection et de la découpe des viandes, de la carte et des vins ».
- `pages/infos.astro:29` : « Pour les autres jours, un appel avant de venir. » (sans verbe) → « Les autres jours, appelez avant de venir. »

**F1-4. Affirmations que le dossier ne donne pas.**
- `pages/maison.astro:36` : « Ici, tout est fait maison ». Le client écrit « des produits faits maison » (carte PDF), pas « tout » ; la carte a des charcuteries de « produits locaux ». La liste dessous répète en plus « maison » trois fois. Correction : « Fait ici » ou « Les sauces et les frites sont maison », liste raccourcie.
- `pages/infos.astro:24` : « Par téléphone pendant les heures d'ouverture » : procédure inventée. Écrire « Par téléphone : ».

**F1-5. Notes de recherche publiées telles quelles sur l'accueil.** `pages/index.astro:35-36`. « Restaurant de viandes : grosses pièces achetées brutes, découpées et maturées sur place, cuites au feu de bois ; cuisine conviviale et suggestions renouvelées. » puis « Viandes maturées sur place (2 chambres de maturation). » Le titre juste au-dessus dit déjà la même chose. Correction : deux phrases écrites pour le visiteur (achat en grosses pièces, deux chambres de maturation, feu de bois), sans « cuisine conviviale ».

### F2 (mineur)
**F2-1. Photos rattachées à des plats sans preuve, et photo en double.** `pages/carte.astro:9-13`. La photo 09 (« viande tranchée, purée orange ») illustre « L'Assiette Découverte » (2 entrecôtes pour 2) et la 02 « L'Entrecôte du moment » ; aucune légende de `photos/index.json` ne nomme ces plats. La 02 est aussi la photo d'ouverture de la même page (`grill-des-amis-item/d-01-hero` puis `d-02-scroll`). Correction : autre photo d'ouverture ; images présentées sans les attribuer à un plat, ou sélection en texte seul.

**F2-2. « boeuf » ne trouve rien.** `pages/carte.astro:86`. « bœuf » : 6 lignes ; « boeuf » : 0. La normalisation NFD ne décompose pas « œ ». Ajouter `.replace(/œ/g, 'oe')`.

**F2-3. Plan d'accès factice.** `pages/infos.astro:36-50`. Six rectangles vides et une bande « Rue Saint-Joseph » : il ne renseigne rien, suggère une géographie inventée, et à 390 px ses libellés sont illisibles (environ 8 px). Correction : le retirer au profit de l'adresse et du bouton itinéraire, ou le remplacer par la photo de façade ou de terrasse.

**F2-4. Fente entre les deux barres collantes sur mobile.** `styles/global.css:183`. L'en-tête finit à 93 px, l'index colle à 104 px : le texte défile dans les 11 px (on lit des bouts de « Les plats »). Aligner `top` sur la hauteur réelle de l'en-tête. Les deux barres prennent 166 px sur 844.

**F2-5. Titres de l'échiquier qui traversent le filet or.** `styles/global.css:114-119`. « L'Assiette des Amis (1 kg) » et « La Hampe de bœuf » sont coupés par le contour du losange à 1440 et à 390 px. Réduire le corps ou élargir le losange.

**F2-6. Titres de remplissage et promesses.** « Trois raisons de revenir » (`carte.astro:33`, dont un Pornstar Martini dans une maison de viandes), « La grille chauffe au service du soir » (`carte.astro:105`), « On vous garde une place près du feu » (`infos.astro:64`, aucune place près du feu n'est documentée). Remplacer par des titres factuels (« À la carte », « Réserver pour ce soir »).

### F3 (finition)
- **F3-1.** « G · S » isolé en bas à droite du héros (`index.astro:26`) : il se lit comme une commande de carrousel sur les vignettes. Le retirer.
- **F3-2.** Survol du CTA « Réserver une table » imperceptible (`report.json` : `hover.noHoverChange`) : seul le biseau change de 14 à 22 px. Changer aussi le fond.
- **F3-3.** Sur mobile, « 18 h– / 21 h 30 » se coupe au milieu de la plage (`m-06-scroll`, accueil) : insécables, et « de … à … » plutôt que le tiret demi-cadratin (les 2 tirets signalés par l'audit).
- **F3-4.** À 320 px, l'en-tête passe sur trois rangées (« Réserver » seul sur la deuxième).
- **F3-5.** Carte en deux colonnes : l'index marque « Les entrées » alors qu'on lit les grillades (`scrollIntoView` et observateur, à revoir avec F0-1).
- **F3-6.** H1 des infos coupé « Rue Saint- / Joseph, 10 / à Namur » à 1440 px : titre plus court ou `Saint‑Joseph` insécable.

## Vérifications sans finding
- 68 noms et prix de `donnees.json` retrouvés sur `/carte/`, 0 écart. Adresse, téléphone, horaires, réservation et JSON-LD conformes ; aucun avis ni e-mail inventé.
- Mention KYW, logo unique et `noindex` sur les 5 pages ; un seul `h1`, `lang="fr-BE"`, lien d'évitement.
- Le menu à 59 € du « jeudredi » est omis (coquille ambiguë du PDF) : choix accepté, à confirmer avec le client.
- La photo des patrons sous « Chez Elise et Gaëtan » reste à faire confirmer par le client (dossier : identité à confirmer).
- Les petits losanges des captures pleine page viennent de l'animation liée au défilement, pas d'un défaut : à la lecture, les images sont entières.

## Ce qui est bien
1. Le système losange : héros, échiquier, frise des quatre étapes et repères parlent d'un seul langage, tiré du logo du client.
2. La carte en HTML : complète, prix alignés, recherche avec compteur, familles repliables sur mobile.
3. La tenue technique : 0 erreur, 0 violation axe, CLS 0, mouvement réduit respecté, aucun débordement de 320 à 1920 px.
