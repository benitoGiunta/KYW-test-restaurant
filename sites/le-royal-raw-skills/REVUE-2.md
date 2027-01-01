# Revue raw-skills · Le Royal Namur · passe 2

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 3 · F2 : 3 · F3 : 7)

Les 11 corrections annoncées par REVISION-1 sont confirmées. Les 6 findings F1 et F2 ci-dessous sont des défauts que la passe 1 n'avait pas relevés ; aucun ne vient d'une correction.

Lecture en une ligne : la couronne et les crénelures du Royal comme signature d'une brasserie de place, en brique, crème et noir parasol.

| Axe | Note /10 | Preuve |
|---|---|---|
| Design | 7 | Identité cohérente ; La place nettement resserrée ; titre d'Infos recouvert par la photo entre 821 et 1100 px. |
| Usabilité | 5 | Ancres et filtre de plats réparés ; « dessert » ou « bière » ne donnent rien ; « Infos » coupé dans l'en-tête à 375 px et moins. |
| Créativité | 7 | Découpe couronne, frises et repère d'index intacts. |
| Contenu | 8 | Réserves rétablies, procédure retirée, 64 lignes présentes, liens vers les adresses du dossier. |
| Technique | 7 | Build OK, 0 erreur console, 0 requête en échec, 0 lien interne mort, CLS 0, LCP mobile 1,63 s ; débordement sur la 404. |

Méthode : QA-revue2 et ses planches (accueil, carte, 404 brute) ; mesures ciblées sur le même build, 5 pages dont `404.html`, largeurs de 320 à 1920 (recouvrement des textes par `elementFromPoint`, filtre, 14 ancres, axe, LCP CPU x4) ; serveur arrêté.

## Corrections de REVISION-1

| id passe 1 | Résultat | Preuve mesurée |
|---|---|---|
| F1-1 recherche | confirmé | « chouffe » : Chouffe et Chouffe Cherry seuls, 1440 et 390. |
| F1-2 ancres | confirmé | 14 ancres, au clic et au chargement, 1440 et 390 : accordéon ouvert, position et repère justes. Reste le cas filtré (F2-1). |
| F1-3 desserts | confirmé | « Desserts (suggestions vues en photo, à confirmer) » dans le titre et l'index. |
| F1-4 procédure | confirmé | « Sélection de la carte. » (2 fois), « présentée à table » absent. |
| F2-1 « boeuf », « verre » | confirmé | « boeuf » et « bœuf » : 4 lignes ; « verre » : « Le verre ». |
| F2-2 ardoise | confirmé | Un titre, « Relevé sur l'ardoise en 2026, à confirmer », 20,00 €. |
| F2-3 La place | confirmé | Section couronne retirée, trois faits en liste, bières sur fond brique. |
| F2-4 surtitres, « 13 » | confirmé | Un surtitre au plus par page ; « 13 » dans la couleur du titre. |
| F2-5 plan | confirmé | Photo de terrasse à la place du SVG. |
| F2-6 LCP | confirmé | 390 px, CPU x4, 1,6 Mbit/s : 1,63 s (DPR 3), 1,25 s (DPR 2). |
| F2-7 jargon | confirmé | « 64 plats et boissons ». |

Le « 0 débordement » annoncé portait sur 4 pages : il ne couvrait ni la 404 (F2-2) ni les recouvrements (F1-1).

## Findings

### F1 majeurs

- **F1-1 · Infos : le titre passe sous la photo de 821 à 1100 px.** `src/styles/site.css:172` : `minmax(0, 1fr) minmax(0, 800px)` réduit la colonne de texte à 101 px à 1024 (titre large de 239 px, 168 px de colonne à 1100). On lit « Réser… au Roya… place du Théâ… », le reste est caché par la façade (capture Playwright 1024 x 700). Aucun défilement horizontal, donc invisible à `scrollWidth`. Correction : colonnes en `minmax(0, 1fr) minmax(0, 1.4fr)` ou passage à une colonne sous 1100 px ; vérifier à 821, 900, 1024 et 1100.
- **F1-2 · En-tête mobile : « Infos » coupé à 375 px et moins, sur toutes les pages.** `src/styles/site.css:46-53` : la navigation (258 px) défile dans 192 à 247 px, barre masquée et sans indice. Lien à 306-366 px : absent à 320, « In » à 360, rogné à 375 ; entier à 390. Correction : réduire l'écart, le corps ou le logo sous 390 px pour faire tenir les trois liens.
- **F1-3 · Recherche : les noms de familles ne trouvent rien.** `src/pages/carte.astro:106` : seul le texte de la ligne est comparé. « dessert », « bière », « poisson », « entrée », « en-cas », « cocktail », « boisson », « enfant » et « boucher » donnent « Aucun plat ne correspond », alors que ces familles existent. « pâtes » montre 2 lignes, dont une seule des 4 de « Pâtes fraîches » ; « salade » en montre 3 sur 4. Correction : comparer `titre de famille + texte de la ligne`, comme pour les vins du patron, et tolérer le singulier (« dessert », « bière »).

### F2 mineurs

- **F2-1 · Liens d'index inertes pendant une recherche.** Les 14 liens restent affichés ; avec « chouffe », un clic sur « Salades » fait défiler et marque « Salades » alors que la famille est masquée (`checkVisibility` faux). Correction : au clic sur une famille masquée, vider le filtre avant d'ouvrir (`src/scripts/mouvement.js`, `viser`), ou masquer ces liens.
- **F2-2 · 404 : débordement à 320 (+49 px) et 360 px (+9 px).** La frise `n={9}` (349 px) élargit la grille `.perdu` (`src/styles/site.css:191`) ; à 320, le chapeau est coupé (« Retrou… ») (`404.html`). Correction : `.perdu { grid-template-columns: minmax(0, 1fr) }` et `.frise { overflow: hidden }`.
- **F2-3 · La place à 821 px : le titre touche la photo.** `src/styles/site.css:158` : la colonne photo de 560 px laisse environ 180 px au texte ; « Théâtre, » et « numéro » passent sous l'image, titre sur six lignes. Correction : même traitement que F1-1.

### F3 finitions (reprises de la passe 1, hors périmètre de la révision, toujours présentes)

- **F3-1** Bande crème de 76 px sous le pied KYW sur mobile (`src/styles/mouvement.css:29`).
- **F3-2** Apostrophes droites (« L'élégance », « n'est pas », « Pays d'Oc ») et espaces sécables avant « : » et « ? ».
- **F3-3** axe modéré : `landmark-no-duplicate-contentinfo` sur les 5 pages. Aucune violation sérieuse sur `404.html` (le contraste du QA vise la 404 brute du serveur).
- **F3-4** « Sept bières à la pompe » illustré par cinq bouteilles (La place).
- **F3-5** Accueil à 390 : la frise de couronnes touche l'ardoise en bas de la photo.
- **F3-6** Après effacement de la recherche, 9 familles restent ouvertes contre 2 au départ.
- **F3-7** JSON-LD : `openingHours` en une seule chaîne (`src/layouts/Base.astro:39`).

## Ce qui est bien (à ne pas casser)

1. Ouverture des accordéons par ancre et repère d'index : justes sur les 14 familles, au clic comme au chargement.
2. Carte complète (64 lignes) et honnête : desserts et ardoise marqués « à confirmer », mention, logo KYW et `noindex` sur les 5 pages.
3. Performance et socle : CLS 0, LCP mobile sous 2 s, 0 erreur console, 0 requête en échec.

Hypothèses : mode figé respecté (rien modifié dans `agents/` ni dans les sources) ; tirets demi-cadratins des plages horaires jugés corrects.
