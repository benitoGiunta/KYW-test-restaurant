# Revue raw-skills · Dumont Bouge · passe 2

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site : la vitrine de pâtisserie (étiquettes de prix devant les gâteaux, pinceau rose du logo en surligneur, aplats en diagonale).

Scores /10
- Design : 8. Le surligneur tient sur chaque titre, sur une ou deux lignes, à 390 et 1440 (`preuves/titres-390.png`, `titres-1440.png`).
- Usabilité : 7. Carte lisible et filtrable, mais les en-têtes de format du tableau Dagobert se chevauchent au téléphone.
- Créativité : 7. Étiquettes et pinceau propres à ce commerce ; titres redevenus factuels.
- Contenu : 8. Thés à 4,30 €, numéro de Namur, mention allergies et réserves sur les formules présents et sourcés.
- Technique : 8. 0 erreur console, 0 lien interne mort, CLS 0 ; une violation axe sérieuse à 768 px.

Mesures (build de la révision, serveur local) : 5 pages à 320/390/768/1024/1440, 0 erreur console, `scrollWidth` égal à la fenêtre partout, un `h1`, noindex et mention sur chaque page. Axe à 320, 390, 1440 : 0 violation (la violation `color-contrast` vue une fois sur `.entete__cta` venait de la transition de l'en-tête, 0 après 2 s à 1024 et 1440). LCP mobile (390 px, DPR 2, CPU x4, 1,6 Mbit/s, 2 passes) : accueil 1,68 / 1,66 s, carte 1,19 / 1,18 s, maison 1,73 / 1,72 s, infos 2,18 / 2,20 s ; CLS 0.

Les preuves citées sont dans `/home/user/KYW-test-restaurant/.shots-dumont-bouge-raw-skills-revue2/preuves/`.

## Vérification des corrections de REVISION-1

| Id | État | Constat |
|---|---|---|
| F1-1 surligneur | corrigé | tout le texte marqué surligné, y compris sur deux lignes ; posé aussi sans JS et en mouvement réduit |
| F1-2 titres | corrigé | « En vitrine », « Nos heures », « Bouge et Namur », « Au comptoir » ; serviettes et « geste rose » absents |
| F1-3 atelier | corrigé | conforme à `dumont1958/page.html` |
| F1-4 thés | corrigé | 6 thés à 4,30 €, 0 « Prix sur place » |
| F1-5 320 px | corrigé | `scrollWidth` 320, filtre rempli compris |
| F2-1 Namur | corrigé | 081 61 72 38 en lien `tel:` |
| F2-2 allergies | corrigé | en pied de carte |
| F2-3 formules | corrigé | « Prix à confirmer » sur l'accueil et la carte |
| F2-4 listes | corrigé | focus visible 3 px, défilement aux flèches, axe 390 : 0 |
| F2-5 formats | **partiel, avec régression** | plus de coupure à 320 et 390, mais étiquettes chevauchées (F1-A) et tableau toujours tronqué de 768 à 860 px (F2-A) |
| F2-6 LCP infos | corrigé | 2,2 s mesurées (3,12 s avant) |

## Findings

### F0
Aucun.

### F1

**F1-A. Étiquettes de format du tableau Dagobert chevauchées au téléphone** (`src/styles/site.css:380-384`, régression de F2-5)
- Preuve : `preuves/dagobert-320.png` et `dagobert-390.png` : on lit « 1/3 baguette1/2 baguette3/4 baguette » d'un seul tenant. Largeur du texte contre largeur de cellule : 66 px pour 52 à 320, 66 pour 60 à 360, 78 pour 66 à 390, 78 pour 74 à 430.
- La rubrique est ouverte par défaut et compte 15 garnitures : le défaut se répète sur chaque ligne. `scrollWidth` et axe ne le voient pas.
- Correction : `grid-template-columns: repeat(3, minmax(0, 1fr))` sous 30rem (les 5 formats sur deux rangs), ou laisser l'étiquette passer à la ligne (« 1/3 » puis « baguette »). Vérifier à 320, 360, 390 et 430.

### F2

**F2-A. Tableau Dagobert tronqué à la tablette, avec violation axe sérieuse** (`src/styles/site.css:190-191, 376-383`)
- Preuve : `preuves/dagobert-768.png` : la colonne « Sandwich » est hors cadre. Contenu de 544 px pour 451 visibles à 768, 480 à 800, 498 à 820, 533 à 860 ; correct à 900.
- Axe à 768 : `scrollable-region-focusable` (serious) sur `.formats`.
- Correction : déclencher la mise en lignes selon la largeur du conteneur (`container-type: inline-size` sur `.formats`, `@container (max-width: 34rem)`) et non selon celle de la fenêtre ; la zone défilante disparaît avec la violation.

### F3 (restes de la passe 1, hors périmètre de la révision ciblée)
- **F3-1** Typographie : 3 lignes avec tiret cadratin et 15 avec apostrophe droite dans le texte de la carte ; « 400gr », « 600gr », « 800gr » (13 occurrences).
- **F3-2** En-tête mobile collant de plus de 100 px, ligne sous le logo illisible.
- **F3-3** Plan dessiné : rues transversales non sourcées, plan non dit schématique (`infos/`, sous les horaires de Namur).
- **F3-4** Carte à 390 px : compte et chevron de « Pâtisseries individuelles » et « Boissons rafraîchissantes » renvoyés à la ligne (planche carte, `m-03` et `m-04`).
- **F3-5** Lien « Toute la carte du tea-room » de 23 px de haut (QA-revue2).
- **F3-6** `og.png` de 1,07 Mo.

## À trancher avec le client (non compté)
- Formule Dumont : le site et `donnees.json` donnent 13,80 € (« à confirmer ») ; `dossier.md:10` écrit « 13,50 € corrigé ».
- Marque à porter (Dumont Bouge ou Dumont 1958), déjà signalé en passe 1.

## Ce qui est bien
1. Le surligneur en fond de fragment : net sur une et deux lignes, présent sans JS.
2. Les corrections de contenu sont toutes sourcées et sobres.
3. Robustesse : CLS 0, aucune erreur console, LCP mobile sous 2,5 s sur les 4 pages mesurées.
