# Revue raw-skills · 6Boulettes · passe 2

Verdict : A_CORRIGER (0 F0, 2 F1, 0 F2, 6 F3)

Lecture en une ligne de l'idée du site : le bol rond est la forme de tout le site (photos rondes, plat en quatre quarts) et on « compose » son plat étape par étape.

## Scores /10

- Design : 7. Le titre de l'accueil ne chevauche plus le bol et les rangées de points décoratifs ont disparu ; à 320-360 px les noms des trois bols percutent les prix.
- Usabilité : 7. La barre des rubriques est visible et cliquable de 320 à 1920 px, la partie collée de l'en-tête mobile fait 59 px ; prix gênés sur l'accueil aux petits téléphones.
- Créativité : 6. Le plat en quatre quarts est juste et le survol isole le bon quart pour les quatre étapes.
- Contenu : 7. Les affirmations vérifiées (30 % des plateformes, comptoir mobile à 75 personnes) sont au dossier ; le potage et le bon cadeau sont rangés sous « Desserts faits maison ».
- Technique : 8. Build OK et `dist/` inchangé après rebuild ; 0 débordement horizontal, 0 erreur console, 0 lien mort sur 5 pages ; LCP mobile 1,2 s et CLS 0 (QA) ; une seule violation axe, modérée.

## Corrections annoncées par REVISION-1

| id | état | preuve |
|---|---|---|
| F1.1 quarts inversés | vérifié | survol des étapes 1 à 4 : seul le quart de même rang reste à 1,00, les autres à 0,45 ; pommes de terre à côté du féculent, courgettes à côté du légume |
| F1.2 rubriques cachées | vérifié | 320 à 1920 px : bas d'en-tête 59 ou 67 px, lien cliquable (`elementFromPoint`), h2 visé sous la barre |
| F1.3 « de environ » | vérifié | 0 occurrence dans le texte des 5 pages |
| F1.4 bon cadeau | vérifié | 0 « Prix sur place », 0 « pour offrir un plat » |
| F2.5 404 | vérifié | h1 sur 2 lignes à 390, 768 et 1440 |
| F2.6 portrait | vérifié | deux visages, plus de légende tronquée (1440 et 390) |
| F2.7 en-tête mobile | vérifié | partie collée 59 px, aucun lien hors cadre à 320 |
| F2.8 titre sur la photo | vérifié | aucune intersection titre et bol de 320 à 1920 |
| F2.9 points décoratifs | vérifié | absents des sections et du pied ; billes seulement sur la 404 |
| F2.10 bandeau de chiffres | vérifié | absent |
| F2.11 desserts | corrigé, mais régression | plus de grille trouée ; voir le finding 2 |
| F2.12 heures limites | vérifié | présentes sur Infos et La maison, avec les prénoms sur les emballages |
| F3.14 phrase 404 | vérifié | « Les six recettes sont à la carte » |

## Findings

### F1

1. **Nom et prix se chevauchent sur l'accueil à 320, 340 et 360 px.** `src/styles/global.css:133-136` : grille `auto minmax(0, 1fr) auto`, bol de 96 px, écart de 1,5 rem, nom à 2 rem minimum. La colonne du nom devient plus étroite que le mot « Couscous », qui passe sous le prix. Mesure (bord droit du mot contre bord gauche du prix) : 320 px, « Italian » -7 px et « Couscous » -46 px ; 340 px, -26 px ; 360 px, -6 px ; rien à 375 et plus. Preuve : capture de la liste à 320 et 360 (« Couscous15,60 € »). Aucun débordement de page, donc invisible pour `scrollWidth` et axe. Correction : sous 24 rem, prix sous le nom (colonne 2), ou réduire le bol, l'écart et le corps du nom ; vérifier à 320, 360 et 390.
2. **« Potage du moment » et « Bon cadeau » listés comme desserts faits maison** (régression de F2.11). `src/pages/carte.astro:77-86` : `horsCategorie.map` est ajouté à la même liste, sous le h2 « Desserts faits maison », avec la photo du potage parmi les photos de desserts. Le dossier les donne à part (« Hors catégorie »). « Bon cadeau » y apparaît en outre comme une ligne sans prix. Correction : seconde liste sous un intertitre (« Et aussi »), photo du potage à côté d'elle.

### F3

3. Carte au téléphone : à l'ouverture, la barre des rubriques montre « En 4 étapes » et « Bols composés », les trois autres sont hors cadre avec un indice à peine visible (capture `six-boulettes-item/m-01-hero.png`). Ajouter un fondu ou laisser dépasser un mot entamé.
4. La maison à 1440 : « Chez les / frères / Marteleur » sur trois lignes ; élargir la colonne ou réduire le h1.
5. axe `landmark-no-duplicate-contentinfo` (modéré), 5 pages à 390 et 1440 : `.pied` et `kyw-footer` sont deux `<footer>` de premier niveau (ancien F3.13, non traité).
6. Français (ancien F3.15) : « boulettes (…) composées en quatre étapes » (`src/pages/index.astro:35`, c'est le plat qui se compose) ; « Chèques-repas » avec majuscule au milieu de l'énumération.
7. Accueil et Infos au chargement : le bouton d'en-tête masqué garde sa place, la navigation s'arrête avant le bord droit (ancien F3.17).
8. Carte à 1440 : bols composés en 5 puis 2 alignés à gauche (ancien F3.19).

## Ce qui est bien (à ne pas casser)

1. Le plat en quatre quarts, juste au survol et lisible à 390 px.
2. La carte : barre des rubriques sous l'en-tête à toutes les largeurs, ancres qui tombent au bon endroit.
3. Faits et mentions : téléphone et horaires partout, JSON-LD d'horaires, `noindex`, mention et logo KYW sur les 5 pages ; contenu visible en mouvement réduit (seul texte masqué : lecteur d'écran d'un bouton caché).

## Limites

- Captures QA : accueil, carte, 404 brute de `serve.mjs`. Maison, Infos et `/404.html` : captures ciblées de cette revue.
- L'erreur ViewTransition de la passe 1 ne s'est reproduite ni au QA ni ici.
