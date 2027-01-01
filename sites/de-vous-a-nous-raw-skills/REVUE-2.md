# Revue raw-skills · De Vous à Nous · passe 2

Verdict : **A_CORRIGER** (0 F0 · 1 F1 · 2 F2 · 9 F3)

Idée du site : la couverture noire et or du menu devient un cartouche posé de biais sur les photos des plats et de la maison ; la maison se raconte par sa carte.

## Scores /10

- **Design : 6,5.** Cartouche et étiquettes sont réparés, mais tous les fonds « laque noire » s'affichent gris moyen (mesuré 80, 82, 82).
- **Usabilité : 7,5.** Aucun débordement de 320 à 1920, téléphone partout ; les prix des bulles en or sur gris sont peu lisibles.
- **Créativité : 7.** Le cartouche-couverture reste propre au lieu ; le gris affaiblit l'objet dont il vient.
- **Contenu : 8.** Carte et prix conformes à `donnees.json` ; une mention « véranda » sans source.
- **Technique : 8.** Build OK, 0 erreur console, 0 requête en échec, 0 lien interne mort, 0 violation axe sérieuse (5 pages x 11 largeurs).

## Corrections de REVISION-1 vérifiées (14 sur 14 confirmées)

| id | constat passe 2 |
|---|---|
| F1-1 | étiquette « Chef-patron » horizontale sous le cartouche, hors photo ; étiquette de la carte retirée |
| F1-2 | « Vedette » absent du dist |
| F1-3 | « RUE DE GRAND BRY » entier dans le plan, « plan schématique » affiché |
| F1-4 | cartouche sur 5 % de la photo à 1440, titre en trois lignes voulues |
| F1-5 | plus de `scrollable-region-focusable` (axe) |
| F1-6 | « Dans l'assiette » ; « Dressé » absent |
| F2-1 | « côté jardin » absent |
| F2-2 | « Prix relevés à l'ardoise, à confirmer. » présent |
| F2-3 | 45 € / 52 € en tête, « + 22 € / + 27 € » en second rang, « Vins non compris » |
| F2-4 | Menu Dégustation en quatre colonnes par service |
| F2-5 | « Signature » absent |
| F2-6 | réserve du site client reprise, « garde sa forme » absent |
| F2-7 | `scrollWidth` sans excès de 320 à 1920, nav sans retour à la ligne |
| F2-8 | numéros gardés sur l'index de la carte seulement, étiquettes redondantes retirées (reste « Restaurant » sur l'accueil, F3-6) |

## Findings

### F1

**F1-1 · Le grain délave la laque : gris au lieu de noir, or illisible** (`src/styles/site.css:10` et `:29-30`)
- Preuve : `.laque` vaut `rgb(18,20,20)` en CSS mais s'affiche (80, 82, 82). `--grain` applique un bruit blanc d'alpha 0,5 avec `opacity: 1`, alors que `DESIGN.md:54` prévoit 0,06.
- Contraste mesuré (texte masqué, pixels du fond) : « Sur réservation » (15 px) et « Réserver par téléphone » 3,28:1 ; prix des bulles (20 px) 3,44:1 ; p90 vers 2,5:1. Seuil 4,5:1. axe ne le voit pas (fond en image).
- Visible sur `home/planche.png` du QA et sur mes captures : héros, appel final, 2000/2005, numéro de téléphone, bulles, 404.
- Correction : alpha de la matrice `.5` vers `.06` (ou `.laque::before { opacity: .12 }`), puis vérifier le héros et remesurer l'or (attendu au-dessus de 4,5:1).

### F2

**F2-1 · Galerie de la maison collée au bord gauche** (`src/styles/site.css:222`)
- Preuve : au chargement, `.enfilade.scrollLeft` = 72 à 1440 et 20 à 390 ; la première photo et la légende « LA SALLE » sont à x = 0, alors que le titre est en retrait. Le `scroll-snap` avale le padding.
- Correction : ajouter `scroll-padding-inline: var(--g)` à `.enfilade`.

**F2-2 · « Véranda » sans source** (`src/pages/maison.astro:68`)
- Preuve : le mot n'est ni dans `donnees.json`, ni dans `dossier.md`, ni dans `site-actuel/infos.json` ; il vient du nom du fichier `14-salle-veranda-table-ronde.jpg`, dont le sujet dit « près des stores ».
- Correction : « Salle et terrasse ».

### F3

- **F3-1** axe `landmark-no-duplicate-contentinfo` sur les 5 pages (`.pied` + `kyw-footer`) : faire de `.pied` un `div`.
- **F3-2** JSON-LD sans jours d'ouverture ; réservation RestoBookings et carte des vins du site client absentes : à confirmer avec le client.
- **F3-3** Carte à 1440 : « DESSERTS / ET / FROMAGES » sur trois lignes.
- **F3-4** Galerie de la maison sans boutons précédent/suivant : 3 photos sur 6 visibles à 1440.
- **F3-5** « Une maison de chef depuis 2005 » : la source date l'installation du chef. « Un chef à Montigny depuis 2005 ».
- **F3-6** Accueil : « RESTAURANT » flotte seul entre le cartouche et le bouton à 320-768 (`src/pages/index.astro:23`, `fil="Restaurant"`) ; retirer.
- **F3-7** Index de la carte : après un retour en haut instantané (touche Début), « 05 Bulles » reste actif (capture `carte` à 1440 et 390) ; le défilement progressif remet « 01 Menu ». Réinitialiser en haut de page.
- **F3-8** Espaces sécables avant « € » et « : » (8 occurrences sur l'accueil, 26 sur la carte) : U+00A0.
- **F3-9** La phrase « Les produits frais … Rungis-Paris. Des changements peuvent survenir … » est répétée presque mot pour mot sur l'accueil et La maison : raccourcir sur l'accueil.

## Ce qui est bien (à ne pas casser)

1. Carte, prix, suppléments, adresse, téléphone, e-mail et jours d'ouverture conformes au dossier ; mention, logo KYW et `noindex` sur les 5 pages.
2. Responsive solide : aucun débordement sur 11 largeurs, recouvrement du héros réglé, Menu Dégustation lisible par service.
3. Mouvement réduit : aucun élément caché sur les 4 pages à 390 px ; sans JavaScript, le premier écran (accueil, maison, infos) s’affiche complet.

## Preuves et hypothèses

- QA : `.shots-de-vous-a-nous-raw-skills-revue2/{home,de-vous-a-nous-item,404}/planche.png`. Le dist (21:27) est postérieur aux sources.
- Contrôle ciblé (5 pages, y compris Maison, Infos et `404.html`) : `.logs/dvan-r2-check.log`, `dvan-r2-d.log` ; captures temporaires dans `/tmp/claude-0/s/503090168505/scratchpad/dvan-r2/caps/`.
- La violation de contraste de la « 404 » du QA vient de la 404 générique à la racine (hors préfixe du site), pas de ce site.
- Les LCP et CLS sont ceux du QA (environ 990 ms mobile, 0) ; non remesurés.
- F1-1 existait probablement en passe 1 (même feuille de style) sans avoir été relevé.
