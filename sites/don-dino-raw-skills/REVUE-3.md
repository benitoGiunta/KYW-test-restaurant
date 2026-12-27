# Revue raw-skills · Don Dino · passe 3

Verdict : A_CORRIGER (F0 : 0, F1 : 1, F2 : 1, F3 : 8)

Lecture en une ligne de l'idée du site : la carte lue comme sur papier, avec les traits vert et rouge de l'enseigne qui relient nom et prix.

Base : `QA-revue3.md` et ses trois planches, puis des sondes ciblées : 5 pages à 10 largeurs (320 à 1920, écran 2x sous 800 px) avec défilement, liens et netteté des images, axe à 320, 390, 768 et 1440 ; chevauchement de l'accueil jusqu'à 2560 ; LCP et CLS à 390 px sous CPU ×4 et réseau ralenti.

Constats propres : 0 erreur console, 0 requête en échec, 0 lien ou ancre interne mort, 0 violation axe (20 cas), 0 débordement, CLS 0, LCP à 390 px de 976 à 1004 ms sur l'accueil et de 1636 à 1648 ms sur `/maison/`, mention, logo KYW et noindex sur les 5 pages. Carte non re-comparée à `donnees.json` : la révision 2 n'a touché ni `carte.astro` ni les données.

## Vérification des corrections de REVISION-2

| id | état | preuve |
|---|---|---|
| F1-1 légende « En salle » | tenu | légende 8 px sous la photo à 320, 360, 390, 768, 899, 900, 1024, 1280, 1440 et 1920 ; 60 px au moins sous la légende dans la section ; lisible sur les captures à 900 et 1440 |
| F2-1 spaghetti et pizzaïolo | tenu | pixels utiles / servis : 360 à 1920, pizzaïolo 0,80 à 1,05 ; spaghetti 0,73 à 1,04, sauf 768 en 2x (1,17, source de 2000 px atteinte) ; LCP de `/maison/` conforme à l'annonce |

Aucun défaut créé par la révision 2 n'a été trouvé. Les deux constats ci-dessous sont antérieurs et n'avaient pas été vus.

## Scores /10

- Design : 7. Palette et traits tirés du logo ; une vignette qui mord sur un prix en grand écran.
- Usabilité : 8. Ancres et recherche inchangées ; le menu ne revient qu'en haut de page sur téléphone.
- Créativité : 6. La ligne nom, filet, prix reste la seule signature.
- Contenu : 8. Aucune invention trouvée.
- Technique : 8. axe, CLS et liens propres ; une photo servie trop petite au bureau.

## Findings

### F1

**F1-1. Accueil en grand écran : la vignette pizza recouvre le « € » du prix de l'osso bucco.**
- Où : `src/styles/site.css:84` (`.vedettes__petite { left: -12% }`), avec `:83` (`.vedettes__grande img { max-width: 560px }`).
- Preuve : recouvrement horizontal de 1 px à 1760, 3 px à 1800, 10 px à 1920, 44 px à 2560, sur 17 px de haut. À 1920 × 1080, « 27,80 € » est visiblement coupé par la photo. Rien à 1440 et en dessous.
- Cause : la colonne des photos s'élargit avec l'écran, la grande photo reste à 560 px, mais le décalage de la vignette suit 12 % de la colonne.
- Attendu : borner le décalage, `left: max(-12%, -3rem)` ; vérifier à 1920 et 2560.

### F2

**F2-1. La photo de la salle est agrandie et molle sur les bureaux de 900 à 1380 px environ.**
- Où : `src/pages/maison.astro:46` (`sizes="(min-width: 900px) 28vw, 80vw"`).
- Preuve : à 1280, fichier de 400 px de large pour un cadre de 366 × 458 recadré en `cover` (agrandi 1,73 fois) alors que la variante de 640 px existe ; 1,35 fois à 1024. Capture de l'élément à 1280 : bouteilles et chaises floues.
- Cause : la même que le F2-1 de la passe 2 (`sizes` ignore le recadrage 4/5), sur une photo non traitée.
- Attendu : `sizes="(min-width: 900px) 50vw, 140vw"` (`max={640}` inchangé, c'est la largeur réelle de la source).

### F3

- **F3-1.** Plan des infos : la route noire mord sur le bas de « ← Namur », à 390 comme à 1440. Attendu : remonter l'étiquette de quelques unités.
- **F3-2.** Photo du héros de l'accueil un peu molle sur téléphone : 1600 px servis à 390 en 2x (1,36 fois), 1280 px à 320 (2,0 fois) alors que 2000 px existent. Attendu : `sizes` plus large sous 700 px, en contrôlant le LCP.
- **F3-3.** `Photo.astro` : `max={510}` et `max={566}` ne génèrent que la variante 400 px (les paliers ignorent `max`). Attendu : ajouter `max` à la liste des largeurs.
- **F3-4.** Menu du téléphone toujours masqué quand on remonte la carte (vérifié à 390).
- **F3-5.** Plan des infos aux textes petits sur téléphone (passe 2, code inchangé).
- **F3-6.** Moignon de trait vert au bord bas de l'en-tête compact (visible sur les planches mobiles).
- **F3-7.** Filet réduit à un tiret sur « Mayonnaise - Ketchup - Moutarde » (passe 2, code inchangé, non re-mesuré).
- **F3-8.** Texte : apostrophes droites (« d'homme »), « Les pizzas sont dépliées, ouvrez les autres rubriques », redite sur `/maison/` entre « En cuisine » et « Spécialités italiennes et cuisine française ».

Les liens du pied signalés en passe 2 mesurent 25 px de haut à 390 : point clos.

## Ce qui est bien

1. Les deux corrections annoncées tiennent à toutes les largeurs, sans régression.
2. Aucun saut de mise en page, aucun débordement, axe propre.
3. Informations pratiques et carte appuyées sur le dossier.

## Hypothèses

- La violation axe « 404 » et les survols sans changement du QA viennent de la 404 racine servie par le serveur local, pas du `404.html` du site (axe propre sur ce dernier).
- Les photos de la salle (640 px réels) et de l'homme à la pizza (510 px) restent limitées par leur source ; seul ce que `sizes` ou les paliers peuvent corriger est compté.
- Les tirets des horaires (« 12 h – 14 h 30 ») signalés par l'audit sont des plages horaires, non retenus.
