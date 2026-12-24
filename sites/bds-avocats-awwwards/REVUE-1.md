# Revue awwwards · BDS Avocats · passe 1

Verdict : BLOQUANT

Lecture en une ligne de l'idée du site (avant DESIGN.md) : « une équipe photographiée au bord de l'eau » ; on choisit une matière et les avocats concernés restent en couleur, soulignés par une ligne d'eau.

Scores /10 :
- design 6 : typographie et palette tenues, cohérentes avec les photos ; mais titre coupé sur Honoraires et mot cassé sur Rendez-vous (`honoraires-1440`, captures 1024 à 1440).
- usabilité 6,5 : téléphone et adresse au premier écran, 0 débordement de page ; filtre par matière non restitué aux lecteurs d'écran et personnes retenues hors écran au téléphone.
- créativité 5,5 : la « ligne d'eau » se réduit à un filet sous la bande de portraits ; la métaphore de la rive n'est jamais expliquée.
- contenu 8 : faits, tarifs (8 frais, 2 taux) et fiches conformes à `donnees.json` ; aucun manquement déontologique trouvé.
- technique 7 : 0 erreur console, CLS 0, LCP mobile 1,77 s (accueil), menu et sans JS fonctionnels ; titres non mesurés avant livraison.

Déontologie : grep du § 9 sans occurrence textuelle (les « % » trouvés viennent du CSS et des URL, plus « 21 % » TVA publié). Formulaire `mailto:` avec la mise en garde au-dessus du bouton. Mentions avec BCE et barreau. `noindex`, mention et logo KYW sur les 7 pages.

Mesures : `dist/` servi en local, 7 pages à 1440 et 390 px (axe, console, débordement), titres de 390 à 1920 px.

## Findings

### F0 (bloquant)

- **F0-1 · Titre « Honoraires » coupé** (`src/pages/honoraires.astro:7`, `src/styles/site.css:6` et `:72`). On lit « Honorair » à 1440 px. Le texte dépasse sa boîte de +91 px à 1024 (boîte 381), +97 px à 1280 (476), +100 px à 1440 (535) ; 390, 768 et 1920 sont corrects. Cause : `h1.col-a` (colonnes 1 à 5) à `--t-mega`, et le masque de ligne SplitText rogne. `scrollWidth` et axe ne le voient pas.
  Correction attendue : donner au h1 une taille qui tient dans la colonne (ou l'étendre à `grid-column: 1 / -1`), puis vérifier à 901, 1024, 1180, 1280, 1440 et 1920 px que le texte reste dans la boîte (`Range.getClientRects().right`).

### F1 (majeur)

- **F1-1 · « rendez-vous » cassé en « rendez- / vous »** (`src/pages/rendez-vous.astro:8`). h1 sur trois lignes à 1024, 1280 et 1440 px (capture `rendez-vous-1440`). Même cause que F0-1.
  Correction attendue : même règle que F0-1 ; « Prendre / rendez-vous » au plus sur deux lignes.
- **F1-2 · Résultat du filtre « Qui pour votre question ? » invisible hors de la vue** (`src/components/QuiSurLaRive.astro:16-35`). Les avocats retenus ne sont désignés que par le gris, l'opacité et le filet : un lecteur d'écran entend les 8 mêmes liens quel que soit le choix (WCAG 1.3.1 et 4.1.3). Seul le cas « aucun avocat » est annoncé (`role="status"`).
  Correction attendue : une ligne `role="status"` visible, par exemple « Droit pénal : Didier D'Harveng, Guillaume Tellier », avec des liens vers leurs fiches.

### F2 (mineur)

- **F2-1 · Au téléphone, les personnes retenues restent hors écran** (`src/motion/rive.ts`, `placer`). À 390 px, « Droit pénal » ne montre que D'Harveng ; Tellier est hors champ et rien n'indique combien sont retenus. « Droit de l'insolvabilité » : 1 retenu visible sur 5. Correction : la ligne de F1-2 suffit ; sinon placer les retenus en tête de bande (`order`).
- **F2-2 · Le filet souligne des avocats non concernés** (`rive.ts`, `cible`). « Droit pénal » : le filet rouge va du 2e au 7e portrait et passe sous Delforge, Philippot, Delahaut et Lebrun, grisés (mesure 224 à 1218 px à 1440). Correction : un segment par avocat retenu, ou regrouper les retenus côte à côte.
- **F2-3 · Lien d'évitement visible en haut à gauche** (`src/styles/engine.css:35-40`). Bande sombre de 6 px sur toutes les pages à 1440 px (bas du lien à y = 6), visible sur toutes les captures bureau. Correction : `transform: translateY(calc(-100% - var(--gutter) - 1rem))`.
- **F2-4 · Logo illisible** (`src/layouts/Base.astro:59`, `site.css:26` et `:186`). Le logo vertical du cabinet est rendu en 17 × 60 px (environ 12 × 44 au téléphone) : une barre noire aux lettres minuscules, qui ressemble à un défaut d'affichage. Correction : l'agrandir (environ 24 × 84 bureau), sans le redessiner ni le recadrer.
- **F2-5 · Corps de texte sous 17 px** (`tokens.css:15` ; `site.css:50, 64, 85, 103`). Noms de fonction sous les portraits, légende et vignettes des matières à 13 px ; filtres, libellés du formulaire et navigation à 15 px. La déontologie § 8 demande 17 px pour un public en stress ou âgé. Correction : `--t-xs` à 15 px au moins, `--t-s` à 17 px pour les filtres, libellés et fonctions.
- **F2-6 · Métaphore de la rive non rattachée** (`src/pages/index.astro:10`, `Base.astro` pied, `404.astro`). « Huit avocats, une même rive. », « Parlons-en de ce côté de l'eau. », « l'autre rive » : aucune page ne dit de quelle eau il s'agit, ni le dossier ; le cabinet secondaire d'Embourg la contredit. Le titre principal ne dit rien à la personne qui cherche un avocat. Correction : titre factuel (équipe, Namur) ; au pied « Parlons-en. » ; la métaphore peut rester sur la 404.
- **F2-7 · Photo d'équipe tranchée au premier écran** (`index.astro`, `.panorama`). À 1440 × 900, la photo commence à y = 757 et les visages sont coupés à la bouche (`d-01-hero`). Correction : resserrer la hauteur du héros pour montrer les visages entiers, ou commencer la photo sous la ligne de flottaison.

### F3 (finition)

- **F3-1** « baux à loyers » (`site.ts:40` et fiche D'Harveng) : écrire « baux à loyer », comme dans l'introduction des matières.
- **F3-2** Rapprochement des matières inégal (`site.ts:73-75`) : la page annonce « une matière proche », mais « Droit économique » reste vide alors que David et Philippot citent le droit commercial. Soit les y ajouter (et le noter au dossier), soit garder le renvoi au téléphone en retirant « proche » si la règle n'est pas appliquée.
- **F3-3** « les avocats qui la citent » (`QuiSurLaRive.astro:17`) : « les avocats qui la mentionnent parmi leurs matières ».
- **F3-4** Rendez-vous : bouton « Écrire au cabinet » puis titre identique juste dessous ; titre collé à son paragraphe.
- **F3-5** Grand aplat vide au-dessus des adresses quand le pied est compact (Rendez-vous, 404 : environ 270 px à 1440).
- **F3-6** `landmark-no-duplicate-contentinfo` (axe modéré, 7 pages) : le pied du site et `kyw-footer` sont deux `contentinfo`.
- **F3-7** Numéro de téléphone d'en-tête à 42 px de haut à 390 px (cible 44).
- **F3-8** JSON-LD sans l'adresse d'Embourg.

Signalements du QA écartés : « focus invisible » sur le champ de l'accueil (bouton radio masqué, l'étiquette porte le contour) ; « mouvement réduit non respecté » (`reduced.hiddenText: 0`, `moving: false`, façade visible en mouvement réduit et sans JS) ; contraste du pied sur la « 404 » du QA (non reproduit sur `404.html` du site).

Non couvert par `QA-revue1.md` : Cabinet, Honoraires, Rendez-vous, Mentions (vus ici par captures ciblées).

## Ce qui est bien (à ne pas casser)

1. Contenu strictement sourcé : huit fiches complètes, honoraires et frais repris en entier, aucun chiffre ni promesse inventés.
2. Les portraits réels au même endroit et la photo d'équipe portent le site ; la palette s'en déduit et reste lisible (0 violation de contraste sur les pages du site).
3. Contact immédiat (téléphone en en-tête et au premier écran, mise en garde au formulaire) ; filtre fonctionnel sans JavaScript et menu mobile propre (Échap, fermeture après navigation).
