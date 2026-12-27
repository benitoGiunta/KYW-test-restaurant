# Revue raw-skills · Carré d'herbes · passe 1

Verdict : BLOQUANT

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le menu vu comme un potager, avec une case par assiette, des étiquettes de semis par « rang » et une tige tirée du logo.

Sources : QA-revue1.md et ses 3 planches, `donnees.json`, `dossier.md`, `site-actuel/pages/_texte.txt`, captures ciblées des 5 pages à 390, 768, 1024 et 1440 px.

## Scores /10
- Design : 7. Palette, photos et grille des cases cohérentes ; le titre et le chapeau du hero débordent sur la photo (1440 et 1024).
- Usabilité : 6. Téléphone accessible partout et aucune ancre morte ; en-tête collant de 162 px sur la carte mobile, horaires écrits à la verticale à 390 px.
- Créativité : 7. L'idée « une case par assiette » est propre au lieu ; les étiquettes « Rang 1, 2, 3 » la surjouent.
- Contenu : 5. Plats et prix détaillés, mais un plat principal est présenté comme une entrée ajoutée, une photo affiche un ancien prix et les conditions de réservation (régimes, lunch) manquent.
- Technique : 9. 0 erreur console, 133 URL internes sans échec, 0 violation axe sur les 5 pages du site aux 4 largeurs, 0 débordement, CLS 0, LCP mobile 1,2 s.

## Findings

### F0 (bloquant)
- **F0-1 · T-faux : le poisson est un plat au choix, pas une entrée ajoutée.** `src/pages/carte.astro:47` et `:79`, `src/data/site.ts:63`. La carte titre « Chaque assiette de plus ajoute une entrée », puis liste « Poisson » sous « Ajoutées aux menus en 4 et 5 assiettes » avec une case « + », à côté de Saint-Jacques et du ris de veau. La Biche reste l'assiette 2 « du menu ». Preuve : `_texte.txt`, menus en 4 et 5 assiettes : « Plat Poisson … ou Biche … ». Un client lit qu'il recevra poisson ET biche.
  Correction : présenter « Plat au choix : Biche ou Poisson (poisson proposé dans les menus en 4 et 5 assiettes) ». Ne garder en « ajouts » que Saint-Jacques (4 et 5) et ris de veau (5).

### F1 (majeur)
- **F1-1 · La photo de façade affiche « Lunch 20€ ».** `src/pages/maison.astro:31` (`06-facade-maison.webp`). Le drapeau publicitaire occupe environ un tiers de l'image, et son texte reste dans le cadrage rendu (`pos="70% 40%"`). Il contredit le lunch à 38 € et masque la façade que la légende présente.
  Correction : recadrer sur la tour (le drapeau finit à gauche d'elle en bas mais la recouvre presque en haut, vérifier le rendu), effacer le texte du drapeau, ou retirer la photo. La source ne fait que 600 px.
- **F1-2 · Offre à emporter : date limite fausse et section périmée.** `src/data/site.ts:71` et `:75`. Le site écrit « au plus tard le 27 décembre », la source « AVANT le 27 décembre ». Le build du 27/12 montre encore l'offre ouverte. Le test `<= 27/12 23:59` se fait au build : le `dist/` statique gardera la section et l'ancre « Fêtes » indéfiniment.
  Correction : comme les commandes sont closes au 27/12, retirer la section (ou afficher l'état fermé) et rebuilder. Sinon, masquer aussi côté client après la date et écrire « avant le 27 décembre ».
- **F1-3 · Conditions pratiques omises.** Le `dist/` des 4 pages ne contient ni « végétarien », ni « vegan », ni « lactose », ni « allerg », ni « arrivage ». La source demande de signaler régimes et allergies à la réservation, précise que vegan et sans lactose sont impossibles, que la composition peut changer, et que le lunch est « non modifiable, servi pour l'ensemble des convives d'une même table ».
  Correction : ajouter ces phrases sur la carte (près du lunch et sous les menus) et sur Infos, près de « Réserver ».
- **F1-4 · Le texte du hero passe sur la photo.** `src/styles/site.css:157-160`. À 1024 px, « saison » et le chapeau « entre Namur et » traversent la dentelle orange. À 1440 px, « d'herbes, » et « saison » la recouvrent aussi (captures de fenêtre et `home/planche.png`, d-01-hero). Le halo `text-shadow` ne s'applique qu'au titre, et la collision se lit comme un défaut de mise en page.
  Correction : réduire la colonne de la photo (commencer en colonne 8) ou la largeur du texte. Aucun mot ne doit croiser l'image à 1024, 1280 et 1440 px.

### F2 (mineur)
- **F2-1 · Le menu en 3 assiettes annonce « Poire » comme 3e assiette.** `src/data/site.ts:44`. La poire est l'un de quatre desserts au choix. Correction : « Dessert », comme en 4 et 5 assiettes.
- **F2-2 · Ris de veau à emporter.** `src/data/site.ts:79`. « jambon et champignons de Paris » a disparu de la description (ingrédient porcin). « 22 € / 32 € » n'est pas expliqué. La source dit : 22 € à la carte, + 10 € s'il est pris en plat dans le menu. Sans objet si la section est retirée (F1-2). La même omission est dans `donnees.json`.
- **F2-3 · Horaires peu lisibles.** `src/styles/site.css:359`. À 390 px, les 14 cases sont écrites à la verticale (`writing-mode: vertical-rl`). À 768 px, « 12 h – 16 h » se coupe avec un « h » seul à la ligne. Correction : sous 48rem, tableau transposé (un jour par ligne) et espaces insécables dans les heures.
- **F2-4 · JSON-LD sans horaires.** `src/layouts/Base.astro:22` : pas d'`openingHoursSpecification` (0 occurrence dans `dist/`).
- **F2-5 · En-têtes collants sur mobile.** 113 px d'en-tête plus 49 px de sommaire, soit 19 % d'un écran de 844 px. Le sommaire (`top: 6.6rem`, `site.css:237`) passe 7 px sous l'en-tête. L'ancre « Fromages » place son titre à 144 px pour un bas de sommaire à 155 px, donc partiellement caché. Correction : en-tête sur une ligne au défilement, `scroll-margin-top` sur les sections.
- **F2-6 · Vocabulaire de maquette et numérotation incohérente.** « une case par assiette, un prix par rang » décrit l'interface et pas le restaurant. « Rang 1 » est seul sur l'accueil. La carte commence à « Rang 2 ». « 404 / Rang vide » et « Les autres rangs du jardin » n'aident pas. Correction : étiquettes sans numéro, titre d'accueil parlant des menus (« Quatre formules, de 38 à 85 € »).
- **F2-7 · Informations utiles absentes d'Infos.** Le parking privé de 10 voitures (accès Route de Saint-Gérard) n'apparaît nulle part. Le bon cadeau omet « paiement en espèces ».
- **F2-8 · L'accueil ne dit rien du chef ni de la maison.** `src/pages/index.astro` enchaîne hero, menus, salle avec avis, puis appel. Damien Herbay, le fait maison et le potager ne sont que sur « La maison ».

### F3 (finition)
- « Apprentissage auprès d' » avec apostrophe droite (`maison.astro:53`), ailleurs typographique.
- « Perfectionnement · » répété trois fois dans le parcours.
- Replis WebP de plus de 600 Ko sur `/maison/` et `/infos/` (audit).

Non retenu : les WARN robots/sitemap (`sitemap-index.xml` existe) et le `color-contrast` de la 404 du QA (c'est la 404 racine servie par `serve.mjs`, pas `404.html` du site, qui a 0 violation). `prefers-reduced-motion` n'a pas été capturé à part : lu dans le code seulement (la classe `rv` n'est pas posée).

## Ce qui est bien
1. La rangée de cases par assiette avec le prix en bout de ligne se compare d'un coup d'œil, au bureau comme au téléphone.
2. Le bouton « Réserver » par téléphone est présent partout, cohérent avec la réservation réelle, et le grand numéro sur Infos est net.
3. Aucune donnée inventée repérée : ni note Gault&Millau ou Google non vérifiée, avis attribué à sa source, mention, pied KYW et `noindex` sur les pages.
