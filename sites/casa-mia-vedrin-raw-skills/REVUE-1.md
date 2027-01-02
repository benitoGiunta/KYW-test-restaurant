# Revue raw-skills · Casa Mia (Vedrin) · passe 1
Verdict : A_CORRIGER (F0 : 0 · F1 : 6 · F2 : 8 · F3 : 4)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la coupole carrelée du four (arches à carreaux vert, blanc, rouge) sert de fenêtre sur la salle, le feu et les plats, pour une pizzeria de village dont la carte complète est le cœur.

Scores /10
- Design : 7. Système d'arches, palette et DM Serif tenus sur 5 pages ; l'arche extérieure se déchire sur mobile (`home/m-01-hero.png`).
- Usabilité : 5. Toutes les puces de la carte atterrissent sous la barre collante ; « boeuf » ne trouve rien.
- Créativité : 7. La coupole et les carreaux viennent de la salle réelle ; les trois arches « Simplicité / Convivialité / Générosité » retombent dans le générique.
- Contenu : 7,5. 150 lignes de carte, adresse, heures et téléphone conformes au dossier, aucun fait faux relevé ; une carte schématique inventée.
- Technique : 7. 0 erreur console, 25 liens internes sans 404, CLS ≤ 0,008, LCP mobile ≤ 1,05 s ; débordements à 820 et 320 px.

Contrôles passés : build exit 0, mention + logo KYW + `noindex` sur les 5 pages, `lang="fr"`, un seul `h1` par page, 0 violation axe sur les pages du site. La violation `color-contrast` du QA sur la « 404 » n'est pas reproduite sur `404.html` (pied #55646a sur #f3f2ef).

## Findings

### F1 majeur
1. **Les ancres de la carte cachent le titre de la famille et les premiers plats.** `src/styles/site.css:156` (`.index` collant) ; aucun `scroll-margin-top` dans la feuille. Mesure après clic sur « Pizzas », ou sur « Les 43 pizzas » depuis l'accueil : titre à y=132 sous la barre 68–213 (1440 px) ; à y=164 sous la barre 100–242 (390 px). Même résultat à 320 px. La capture montre une liste qui commence à « Margharita » sans titre. Attendu : `scroll-margin-top` égal à en-tête + barre sur `details.famille` et sur le `summary`, à vérifier à 1440, 390 et 320.
2. **La recherche ignore la ligature.** `src/scripts/casa.ts:58` : « boeuf » donne « Aucun plat ne correspond », « bœuf » donne 2 plats. Un clavier belge ne tape pas « œ ». Attendu : remplacer `œ`→`oe` et `æ`→`ae` dans `norm()`. Dans la même passe, chercher aussi dans le nom de la famille (« pates » ne donne qu'1 plat sur les 17 pâtes) et accepter « margherita » (0 résultat, la carte écrit « Margharita »).
3. **Débordement horizontal de 68 px sur La maison à 820 px (tablette).** `src/styles/site.css:197` : `.plateaux__grille` garde une colonne de 626 px, et le passage en une colonne n'arrive qu'à 48rem. « Des antipasti à partager » et son paragraphe sortent de l'écran. Attendu : colonnes fluides ou une colonne dès 64rem.
4. **Mobile : l'en-tête et la barre de carte mangent l'écran.** En-tête collant sur deux lignes : 107 px à 390 px, 149 px à 320 px (« Appeler » passe à la ligne). Sur la carte, en-tête + puces + recherche font 242 px sur 844 (29 %), environ 284 px sur 640 à 320 px (44 %). Preuve : `casa-mia-vedrin-item/m-02-scroll.png` à `m-05-scroll.png`. Attendu : en-tête compact sur une ligne au défilement, barre de carte à une seule rangée (recherche repliée en icône ou non collante).
5. **Héros mobile : l'arche extérieure est rognée en lambeaux.** `home/m-01-hero.png` : une bande de carreaux en diagonale sort à gauche (y≈820–990 sur la capture ×2) et un second morceau reste à droite. Cela ressemble à un bug d'affichage dès le premier écran. Attendu : masquer la troisième arche sous 48rem ou la contenir entière dans le cadre.
6. **Carte schématique inventée sur Venir.** `src/pages/infos.astro:56-60`, `site.css:214-218` : deux rues qui se croisent à un angle arbitraire, un repère placé au hasard, libellé « Rue de la Sitrée ». Le tracé n'a pas de source et se lit comme un plan. Attendu : tracé réel à partir de `geo` (50.5031132, 4.8730307, SVG statique depuis OpenStreetMap avec attribution), ou arche typographique avec l'adresse, sans rues.

### F2 mineur
7. **Les pizzas sont repliées par défaut sur mobile** (`carte.astro:49`, `open` si ≤ 5 plats). Les cuisses de grenouille sont visibles, « Pizzas 43 plats + » ne l'est qu'en bas (`m-04-scroll.png`). Ouvrir les pizzas par défaut, ou les placer en tête.
8. **Débordement de 27 px sur Venir à 320 px** : le tableau des heures est plus large que l'écran (colonne « Soir » et badge « aujourd'hui »). Réduire le padding des cellules sous 24rem.
9. **Barre de carte tronquée sur ordinateur** : à 1440 px, « Softs » est estompé et « Bières » est hors champ sans indication ; l'invite de recherche est coupée (« Chercher : scampis, tiramis », `casa-mia-vedrin-item/d-01-hero.png`). Laisser les puces passer à la ligne et élargir le champ. Le libellé visible « Chercher un plat » répète l'invite.
10. **Surtitre interne** « 150 lignes, toutes avec leur prix » (`carte.astro:21`) : « lignes » est un terme de production, et le total mêle boissons et plats. Le supprimer ou écrire « Cuisine et bar ». Les surtitres « Pizzeria familiale » et « Heures, accès, réservation » n'apportent rien non plus.
11. **JSON-LD sans horaires** (`layouts/Base.astro:20`) : ni `openingHoursSpecification` ni `image`. Ajouter les heures de `donnees.json`.
12. **La maison, remplissage** : trois grandes arches vides avec un mot chacune (`maison/`, section « Trois mots que la maison s'est donnés »), soit trois cartes égales sans information. « Une équipe de famille, une carte large… un grand nombre de pizzas » répète l'accueil en plus vague. Réduire à une phrase et utiliser les faits de la carte.
13. **Accueil, bloc du four** : « passent par la même bouche » se comprend mal (bouche du four). La photo du four est minuscule (environ 260 × 180 px) dans un aplat brique d'environ 680 px de haut, et répète le four du héros. Écrire « sortent du même four » et agrandir l'image.
14. **« Ce que la maison signe »** range la Margharita (base tomate et mozzarella) parmi les signatures. Le dossier ne le dit pas. Titre neutre (« Quatre plats de la carte ») ou retirer la Margharita.

### F3 finition
15. `404.html` : canonique vers `/casa-mia-vedrin/raw-skills/404/`, adresse qui n'existe pas dans le build. Retirer le canonique sur la 404.
16. `og.png` est composée avec une police serif de repli, pas DM Serif : la régénérer avec la police du site.
17. Tableau des heures : « — » pour « pas de service le midi » (12 tirets signalés par l'audit sur `infos/`). Écrire « fermé » en petit, ou laisser vide avec un texte pour lecteur d'écran.
18. La maison en 1440 px : le `h1` touche ou franchit le contour de la coupole sombre, qui se lit comme une tache grise. Élargir l'arche ou rentrer le texte.

## À confirmer avec le client (pas des findings)
- La salle du héros (tables noires) et celle de La maison et Venir (nappes à carreaux) n'ont pas le même décor : vérifier que les deux sont actuelles.
- Orthographe « Margharita » : reprise telle quelle de la carte.

## Ce qui est bien
1. La carte : 150 lignes, prix alignés, familles dépliables, recherche avec compteur et message vide. Aucun écart de nom relevé hors apostrophes typographiques.
2. La coupole et les carreaux tirés de la salle réelle donnent une identité propre, tenue aussi sur la 404 (« Cette page n'est pas sortie du four »).
3. Téléphone et heures toujours à portée (en-tête, héros, page Venir avec jour courant mis en avant), formulations exactes sur midi et soir.

## Méthode et limites
Planches et captures de `QA-revue1.md` (accueil, carte), plus captures ciblées de La maison et Venir à 1440, 820, 390 et 320 px, essais de recherche et d'ancres (Chromium local). Aucun lien externe ouvert. Serveur local arrêté.
