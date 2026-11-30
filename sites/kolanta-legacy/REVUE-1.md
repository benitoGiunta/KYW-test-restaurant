# Revue legacy · Ko Lanta · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : fiche éditoriale sobre et crème, photos du client en grand, serif Sentient sur sans Hanken, où le téléphone est l'unique outil de réservation et la carte de 56 plats un tableau en deux colonnes.

Base de la revue : `QA-revue1.md` n'existe pas pour legacy (l'agent « captures » n'est pas passé ; `.shots-kolanta-legacy-revue1/` ne contient que des captures partielles de l'accueil, sans report.json). J'ai donc relu le build final (`dist/kolanta/legacy/`, construit à 21:36, après les corrections QA) avec des mesures ciblées Playwright (5 pages × 1440 et 390 px, axe 4.x, liens, titres, méta), captures dans `.shots-kolanta-legacy-rev1c/` (`t-d-home`, `t-m-home`, `t-d-menu`, `t-autres`, `m-burger`). `QA-build.md` est antérieur aux corrections (og:image, niveaux de titres, contraste de la 404 : tous corrigés depuis, vérifiés).

Mesures : build OK ; 0 erreur console et 0 requête en échec sur les 4 pages réelles (l'erreur « 404 » vue sur une URL inexistante est le statut HTTP lui-même) ; 0 lien mort (accueil, menu, galerie, contact, menu-a-emporter.jpeg : 200 ; 9 ancres de la carte résolues) ; 0 débordement horizontal (sw = iw à 1440 et 390) ; 0 texte caché en fin de défilement ; un seul h1, ordre des titres sans saut ; lang=fr ; noindex, mention KYW et logo présents sur les 5 pages ; LCP 100 à 484 ms, CLS ≤ 0,003 (sans throttling) ; 0 tiret cadratin ; axe : 0 violation critique ou sérieuse sur les 5 pages, 1 modérée partout.

## Scores /10
- Design 7 : accueil et carte tenus, hiérarchie claire, photos fortes (`t-d-home`) ; la page contact est mal composée (F1) et la palette crème est celle par défaut.
- Usabilité 8 : appel et horaires à portée de pouce, statut « Fermé en ce moment. Ouverture mercredi à 12 h 00 » exact lundi 22 h 50, burger mobile et Échap fonctionnels (`m-burger`), index de carte sans ancre cassée.
- Créativité 5 : sobre et propre mais sans signature ; hero photo plein cadre + titre bas gauche, sections empilées.
- Contenu 7 : faits fidèles à `donnees.json` (adresse, tél., horaires, deux menus 38,90 et 49,90 €, réseaux) ; alt descriptifs ; un peu de filler repris du site d'origine.
- Technique 8 : propre, sans erreur, rapide, méta complètes, JSON-LD Restaurant avec adresse et horaires.

## Findings
### F0
Aucun.

### F1 (majeur)
- **F1-1 · Contact : bloc « faits » écrasé sur desktop.** `contact.astro` l.15-26 + `page.css` l.207, 212 : à 1440 px `dl.facts` ne fait que 238 px de large, les `dd` 94 px (mesure DOM), si bien que « Chaussée de / Dinant 717 / 5100 / Wépion » et « Derrière le centre médical… » se cassent en 4 à 7 lignes, avec un grand vide à droite du bloc (`t-autres`, colonne centrale). Le numéro `.book__tel` est calé ailleurs (x = 502, hors de l'alignement du `dl` à x = 64). Correction : `.contact__facts { grid-template-columns: minmax(0, 1fr); }`, `dl.facts { width: 100%; }`, `.book__tel { justify-self: start; }` ; contrôler que `dd` dépasse 300 px à 1440 px.

### F2 (mineur)
- **F2-1 · axe `landmark-no-duplicate-contentinfo` (modéré) sur les 5 pages.** Deux `<footer>` de premier niveau : `Footer.astro` l.5 et celui du composant `kyw-footer`. Correction : le pied du site en `<footer role="presentation">`… ou plutôt un `<div class="foot">` (le pied KYW obligatoire reste le seul contentinfo).
- **F2-2 · Cible tactile 22 px.** Lien « Accès et contact » (`Footer.astro` l.27), 105 × 22 px à 390 px sur les 4 pages ; seuil 24 px. Correction : `padding-block: 0.15rem; display: inline-block` ou le sortir de la ligne de crédits.
- **F2-3 · Filler hérité du site d'origine.** Accueil, 2e paragraphe : « ingrédients frais et authentiques », « touche contemporaine », « un dîner en famille, un repas entre amis ou une occasion spéciale » : vrai texte du client (dossier.md l.19) mais applicable à n'importe quel restaurant. Remplacer par ce que le dossier sait de Ko Lanta : plats nommés (Tom Kha, pad thaï, canard à l'orange), piment signalé sur la carte, salle de trente couverts à confirmer, ouverture récente.
- **F2-4 · Écart de formulation sur la cuisine.** Contact « Cuisine : Thaïlandaise, asiatique, végétarien possible » ; la source (`infos.json`) dit « Vegan Friendly ». Écrire « végétalien possible » ou « options végétariennes » (la carte a une rubrique végétarienne de 12,90 à 16,90 €) et le dire de façon cohérente.

### F3 (finition)
- **F3-1** Rubrique « Boeufs » (index et titre de la carte) sans ligature, alors que le reste du site écrit « Bœuf » ; mettre « Bœufs ».
- **F3-2** La phrase « Derrière le centre médical, en face du club nautique, côté Meuse » apparaît deux fois sur l'accueil (À propos et bloc adresse) et deux fois sur contact (audit WARN) ; la garder une fois par page.
- **F3-3** Titre « Un voyage où l'Orient s'invite dans l'assiette. » : cliché repris du site d'origine, sans lien avec un plat de la maison.
- **F3-4** `sitemap-index.xml` et `sitemap-0.xml` publiés alors que toutes les pages sont en noindex ; inoffensif, à retirer pour cohérence.
- **F3-5** Photo « salle » de l'accueil : parking et voitures visibles par la baie vitrée (`t-d-home`, 3e tranche) ; recadrer sur les tables, ou choisir `ronde` ou `banquette`.
- **F3-6** Hero mobile : le recadrage ne montre que les tranches d'orange (`m-burger`, `t-m-home`), ni la sauce ni la fleur ; ajuster `object-position` pour garder l'assiette lisible.
- **F3-7** Police Sentient / Hanken : un `.ttf` de 103 Ko est livré à la place de woff2 (audit antérieur) ; à convertir si le temps le permet.
- **Note hors site** : une URL inexistante sous `/kolanta/legacy/…` sert la 404 générique de la racine (« Retrouvez les maquettes de sites de restaurants namurois »), pas `legacy/404.html` ; comportement de l'hébergeur, non imputable à ce site. `legacy/404.html` mesuré directement : 0 violation sérieuse.

## Ce qui est bien (à ne pas casser)
1. Carte en deux colonnes avec index collant, numéros de plats, piments signalés, 9 ancres valides : lisible et fidèle aux 56 plats (`t-d-menu`).
2. Accueil : hero photo du canard, bloc menus A et B avec prix exacts, horaires avec jour courant et statut d'ouverture corrects, téléphone en grand (`t-d-home`).
3. Mobile pensé : burger en panneau, boutons Réserver / Menu, horaires restackés, aucune ligne de débordement (`t-m-home`, `m-burger`).
