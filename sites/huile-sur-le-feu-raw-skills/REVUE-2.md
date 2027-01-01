# Revue raw-skills · L'Huile sur le Feu · passe 2
Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site : une boutique d'huiles devenue table, où chaque assiette pend à son huile et où l'arche de la façade encadre les photos.

## Scores /10
- Design 7 : hero net à 900, 1024, 1280 et 1920 (captures ciblées, 0 recouvrement texte/photo), palette et vagues cohérentes ; flacons sans nom sur La maison.
- Usabilité 8 : 26 liens relevés, 0 lien interne mort ; bandes défilantes au clavier ; partie collante 51 px (111 px sur la carte).
- Créativité 7 : chaîne d'étiquettes, arches, 404 « Ce flacon est vide » ; la rangée de flacons perd son sens tant que les huiles sont masquées.
- Contenu 7 : 51 plats et prix confrontés à donnees.json, 0 écart ; la section « L'huile d'abord » ne dit aucune huile à l'écran.
- Technique 9 : 0 erreur console, 0 débordement (5 pages x 8 tailles de 360x740 à 1920x1080), axe sans violation grave, CLS 0 et LCP mobile ~1 s (QA).

## Vérification de REVISION-1
| id | verdict | preuve |
|---|---|---|
| R1 | tenu | 0 intersection texte/photo à toutes les tailles ; captures 900, 1024, 1280x720, 1920 relues |
| R2 | tenu | dist : « Dans le Menu Gourmet », « 3 services 49,90 € » |
| R3 | tenu | `scrollable-region-focusable` absent ; Tab atteint `.chaine` et `.rangee__flacons`, contour 3 px, flèches font défiler ; « Faites glisser » visible à 390 |
| R4 | tenu | « Des huiles choisies plat par plat », 0 ancienne formule |
| R5 | tenu | 0 « sur place » |
| R6 | tenu | écart titre/suite : 9 à 17 px à 360 et 390, 37 à 48 px à 1440 |
| R7 | tenu | à 390, partie collante 51 px (111 px avec les rubriques de la carte) |
| R8 | tenu | médaillon « Réserver » absent (`infos-390`) |
| R9 | tenu | « En images » |

Hors QA : maison, infos, 404.html capturées à 390 et 1440 ; 1 h1, noindex, mention et logo KYW sur les 5 pages ; JSON-LD avec adresse et horaires ; premier Tab sur « Aller au contenu ». La « 404 » du QA (2 contrastes) est la page racine servie par `serve.mjs`, pas celle du site.

## Findings
### F0 (bloquant)
Aucun.

### F1 (majeur)
- **R15 · Les sept noms d'huile de La maison sont entièrement masqués par les étiquettes.** `src/pages/maison.astro:45-50`, `src/styles/global.css:216-218` : `.flacon__huile` (Truffe, Piment, Ail, Toscane, Mandarine, Menthe, Persil plat) est en bas du flacon, sous le disque remonté de `-6.5rem`. Preuve : `.shots-huile-sur-le-feu-raw-skills-revue2/maison-flacons-1440.png` (sept flacons muets) ; à 360, 390, 768, 1024, 1440 et 1920 le texte (27 px de haut) commence 26 px sous le haut du disque, `elementFromPoint` rend `etiquette__titre`. La section annonce « Les huiles de la carte, et les plats où elles entrent » sans montrer une seule huile. Manqué en passe 1 (seul le « bas masqué » était noté, R14).
  Correction attendue : placer le nom dans le haut du flacon (`.flacon__corps { align-items: start; padding-top: 2.5rem }`, le disque le plus haut commence vers 72 px), puis vérifier les sept noms à 390 et 1440.

### F2 (mineur)
Aucun.

### F3 (finition)
- **R10** (persiste) Deux repères `contentinfo` (axe `landmark-no-duplicate-contentinfo`, 5 pages) : remplacer le `<footer>` de `Pied.astro` par un `<div>`.
- **R11** (persiste) Alt du hero « en cuisine ouverte » : « à confirmer » au dossier ; retirer.
- **R12** (persiste) Plan d'Infos : tracé imaginaire, « n° 19 » barré par le pointillé (`infos-1440`, `infos-390`).
- **R13** (persiste) Accueil : phrase d'horaires deux fois à la suite (bandeau puis pied).
- **R16** Ancres de la carte : le titre de rubrique arrive à 272 px du haut à 390 (barre collante : 111 px), car `scroll-padding-top: 8rem` (`global.css:16`) s'ajoute à `scroll-margin-top: 9rem` (`global.css:187`). N'en garder qu'un.
- **R17** Accueil à 360 : sur l'étiquette « Huile de Toscane » (Linguine), les coins du texte sortent du disque de 10 px ; sur La maison, ce libellé reste sur 5 lignes en petit corps (reste de R14). Raccourcir le libellé d'affichage sans changer le nom sur la carte.
- **R18** Premier écran mobile : « Feu » seul sur la seconde ligne à 390 (`m-01-hero.png`, `text-wrap: balance` à essayer) ; à 360x740, « Réserver une table » finit à 761 px, sous le pli (le Réserver de l'en-tête reste visible).
- **R19** La maison publie un extrait d'avis Mapstr que le dossier classe « tiers non vérifiés » : à faire confirmer par le client.

## Ce qui est bien
1. Le hero tient à toutes les largeurs : titre, chapeau et actions à gauche, arche et médaillon « 19 » à droite.
2. Carte exacte et lisible (rubriques ancrées collantes, prix alignés) et bandes défilantes désormais utilisables au clavier.
3. Identité propre au lieu : arches, vagues d'huile, étiquettes nommées par huile sur l'accueil.

Hypothèses : « depuis 2005 » et l'authenticité des photos restent à confirmer par le client (couvertes par la mention de maquette).
