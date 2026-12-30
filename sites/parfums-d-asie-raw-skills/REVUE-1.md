# Revue raw-skills · Parfums d'Asie · passe 1

Verdict : **BLOQUANT** (1 F0, 10 F1, 5 F2, 6 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une carte qu'on commande au numéro, sous les lanternes rouges de la salle, chaque bloc pendu à un cordon.

## Scores /10

- Design : 6. Palette et cadres-lanternes cohérents et tirés des photos ; le titre d'accueil est barré par le cadre et la photo de tête montre l'enseigne d'un commerce voisin.
- Usabilité : 5. Les liens de familles de la carte mènent à des volets fermés, « boeuf » ne trouve rien, « Menus » est hors écran à 1440.
- Créativité : 7. La lanterne (cadre, médaillon numéroté, cordon, 404 « Ce numéro n'est pas à la carte ») est propre à ce restaurant.
- Contenu : 5. Carte complète et lisible, mais mention « prix à emporter » perdue et trois affirmations fausses ou inventées.
- Technique : 7. Build OK, 0 erreur console, 0 lien interne mort, CLS 0, LCP mobile 1,1 s ; violation axe sérieuse à 390 et 768 px que le QA (desktop) n'a pas vue.

Base des preuves : `QA-revue1.md` et ses planches, puis mesures Playwright ciblées sur les 5 pages à 1440, 768 et 390 px (axe, débordement, images, ancres, filtre). Non re-mesurés par moi : mouvement réduit et transitions entre pages.

## Findings

### F0 bloquant

**F0-1 · Les prix sont présentés sans la mention « pour plats à emporter ».**
`src/pages/carte.astro` (en-tête de page, ligne 16), accueil (« Ce que la maison met en avant »).
Preuve : le site actuel titre sa carte « À LA CARTE (PRIX POUR PLATS À EMPORTER) » (`data/restaurants/parfums-d-asie/site-actuel/desktop-pleine-page.png`) et `donnees.json` le relève dans `points_faibles`. Aucune des 5 pages construites ne contient cette mention. La carte invite au contraire à annoncer le numéro « à table » : un client en salle peut se voir facturer autre chose que le prix affiché.
Correction : afficher « Prix pour plats à emporter » en tête de carte et près de chaque bloc de prix de plats (accueil compris) ; retirer « Annoncez le numéro au téléphone ou à table » (procédure absente du dossier).

### F1 majeurs

**F1-1 · T-faux : « Sept jours sur sept, midi et soir ».**
`src/pages/infos.astro:25`. Le tableau placé juste dessous affiche « Mar. midi : Fermé sauf jour férié ». La description (ligne 13) répète la formule avec une parenthèse.
Correction : « Midi et soir, sauf le mardi midi » ; même formule dans la description.

**F1-2 · T-invente : « Une lanterne au-dessus de chaque table ».**
`src/pages/salle.astro:30` (h1) et `:25` (description). Rien dans le dossier ; les photos du site le contredisent : la « longue banquette » est éclairée par des appliques (le texte de la même page le dit), les lanternes pendent près de la vitrine.
Correction : « Les lanternes de la salle » ou « Sous les lanternes, côté vitrine ».

**F1-3 · T-faux : « 122 plats numérotés ».**
`index.astro:13` et `:23`, `carte.astro:10` et `:16`, `data.js:34` (`nbPlats`). `donnees.json` donne 116 plats numérotés et 6 boissons sans numéro ; `nbPlats` additionne les deux. « 122 lignes [...] chacune avec son numéro » est faux, et le volet Boissons annonce « 6 plats » (`carte.astro:46`).
Correction : compter hors Boissons (116 plats), écrire « 6 boissons » pour la dernière famille.

**F1-4 · La barre des familles n'ouvre pas la famille choisie.**
Clic sur « Volailles » à 1440 et 390 px : `details#volailles.open === false`. À 1440, le haut du volet est à 96 px alors que la barre collante finit à 130 px : on arrive sur un titre coupé et fermé (capture ciblée de la revue). C'est la navigation principale de 122 lignes.
Correction : au clic et sur `hashchange` (ainsi qu'au chargement avec une ancre), ouvrir le `details` visé puis défiler avec un `scroll-margin-top` égal à en-tête + barre.

**F1-5 · La recherche « boeuf » ne trouve rien.**
`src/scripts/lanterne.js:54`. Mesuré : « boeuf » donne « Aucun plat ne correspond », « bœuf » donne 16 plats. NFD ne décompose pas « œ ».
Correction : dans `norme`, `.replace(/œ/g,'oe')` après mise en minuscules.

**F1-6 · axe `scrollable-region-focusable` (serious) à 390 et 768 px.**
Accueil `.rangee__liste` (`index.astro:33`) et salle `.frise__liste` (`salle.astro:54`) : rails horizontaux inatteignables au clavier. À 390 px, l'accueil ne montre que 2 menus sur 6 et un bord du troisième, sans indication de défilement.
Correction : passer les rails en grille sous 900 px (préférable), sinon `tabindex="0"`, `role="region"` et nom accessible.

**F1-7 · Le titre d'accueil est barré par le cadre rouge.**
`home/d-01-hero.png` : la traverse basse (656 à 674 px) passe au milieu de « Parfums d'Asie » (h1 de 604 à 714 px). Même collision à 390 px (h1 522 à 625, traverse 547 à 557). Cela se lit comme un défaut de mise en page sur le premier écran.
Correction : poser le titre entièrement sur la photo (avec voile) ou entièrement sous le cadre.

**F1-8 · La photo de tête met en avant un autre commerce.**
`home/d-01-hero.png` : l'enseigne « ZEEMAN textielSupers » de l'immeuble d'en face est lisible au centre, avec le lettrage du restaurant à l'envers (vu de l'intérieur).
Correction : recadrer sur les lanternes, l'orchidée et les tables (`object-position` ou recadrage à l'import), ou ouvrir sur une autre photo de salle (`05-tables-vitrine`, `01-table-dressee`).

**F1-9 · Notes d'avis non vérifiées publiées comme des faits.**
`src/pages/infos.astro:62-66` : « 3,8/5 Google, 197 avis » et « 4,3/5 Tripadvisor, 14 avis ». `dossier.md` : Google via un agrégateur (Wanderlog, « à confirmer sur Google Maps »), Tripadvisor « à confirmer ». Aucune réserve ni date à l'écran.
Correction : retirer la section (recommandé : 3,8 affiché par le restaurant sur son propre site le dessert), sinon la marquer illustrative et non confirmée.

**F1-10 · T-invente : « Ce que la maison met en avant ».**
`src/pages/index.astro:52`. Le site actuel ne cite que le canard laqué pékinois et le bœuf teppan. Les lignes « Spécialités à la vapeur » et « Plats thaïs » sont ajoutées. « Plats thaïs 6,90 € » se lit comme le prix de tous les plats thaïs, alors que c'est le n° 15 (rouleaux de printemps).
Correction : garder les deux plats cités par la maison ; pour les autres, changer le titre (« Quelques numéros de la carte ») et nommer le plat, pas la famille.

### F2 mineurs

- **F2-1** Le lien « Menus » de la barre des familles est hors écran : position 1386 à 1496 px à 1280 et 1440 de large, à peine visible en fondu (« Me »). `global.css:114`. Correction : retour à la ligne sur bureau, ou « Menus » en première position.
- **F2-2** Plan inventé sur Infos : une route grise en diagonale sur une grille, avec coordonnées, qui ne correspond à aucune géographie vérifiée (`infos-1440`, `infos.astro:48`). Correction : retirer le faux tracé (garder adresse et lien Maps) ou utiliser un vrai fond de plan attribué.
- **F2-3** La note sur les allergènes du site actuel (« renseignements sur la présence d'allergènes [...] la composition des produits peut changer ») a disparu de la carte. Correction : la reprendre sous la carte.
- **F2-4** Tous les boutons « Réserver » sont des `tel:` (`Reserver.astro:8`), sans effet sur la plupart des ordinateurs et sans numéro visible dans le bouton. Correction : sur bureau, mener vers `infos/` ou afficher le numéro à côté.
- **F2-5** Aucune image ni description de cuisine sur les 5 pages : un restaurant montré uniquement par sa salle. Le dossier demandait des photos libres marquées placeholder. Correction : 2 ou 3 photos de plats marquées illustratives, ou reprendre le texte de présentation du site actuel (cuisine traditionnelle, anniversaire, dîner d'affaires).

### F3 finitions

- **F3-1** Le pied de page dit « le mardi le soir seulement » sans « sauf jour férié » (`Pied.astro`, toutes les pages).
- **F3-2** Salle : « serviettes fuchsia » alors que l'accueil montre des serviettes orange ; « Deux autres vues, côté comptoir et côté mur. » est du remplissage.
- **F3-3** « Lunch à emporter 8,00 € par personne » : « par personne » n'a pas de sens à emporter, et la carte répète le lunch sur place.
- **F3-4** Un trait vertical rouge au-dessus de presque chaque titre et des médaillons « 1 » et « 2 » sur la salle : décor répété qui affaiblit le cordon des vraies lanternes.
- **F3-5** Carte à 390 px : la photo de tête n'occupe que deux tiers de la largeur, vide à droite.
- **F3-6** Infos à 1440 px : quatorze grands pavés d'horaires presque identiques ; resserrer le tableau.

## Ce qui est bien (à ne pas casser)

1. L'objet lanterne tiré des photos (cadre, cordon, médaillon numéroté) tient d'une page à l'autre, 404 comprise.
2. La carte : numéro, nom et prix très lisibles, familles repliables, message clair quand la recherche ne donne rien ; 5 786 px à 390.
3. La base technique : aucun débordement à 390, 768 et 1440, aucune erreur console ni requête en échec, noindex, mention, logo KYW, JSON-LD avec horaires, titres et descriptions uniques, lien d'évitement en premier arrêt.
