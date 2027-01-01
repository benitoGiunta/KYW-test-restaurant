# Revue raw-skills · Le Royal Namur · passe 3

Verdict : **PUBLIABLE** (F0 : 0 · F1 : 0 · F2 : 0 · F3 : 9)

Les 6 corrections annoncées par REVISION-2 sont confirmées, sans régression F0, F1 ou F2 relevée.

Lecture en une ligne : la couronne et les crénelures du Royal comme signature d'une brasserie de place, en brique, crème et noir parasol.

| Axe | Note /10 | Preuve |
|---|---|---|
| Design | 8 | Titres d'Infos et de La place dégagés de la photo de 821 à 1440 px ; identité tenue sur les 5 pages. |
| Usabilité | 8 | Noms de familles trouvés par la recherche, 14 liens d'index justes pendant un filtre, trois liens d'en-tête entiers dès 320 px. |
| Créativité | 7 | Découpe couronne, frises crénelées et repère d'index, inchangés. |
| Contenu | 8 | 60 lignes et 4 vins présents ; coordonnées, horaires, liens et note Google conformes à donnees.json ; réserves affichées. |
| Technique | 9 | Build OK (QA), 0 erreur console, 0 réponse >= 400, 23 URL internes sans lien mort, 0 débordement de 320 à 1920, CLS 0, LCP mobile 1,2 à 1,8 s (QA). |

Méthode : QA-revue3 et planches accueil et carte (dist postérieur aux sources) ; scripts ciblés sur 5 pages dont `404.html`, 19 largeurs de 320 à 1920 ; axe complet à 320, 390, 1024 et 1440 ; filtre et index à 1440 et 390 ; serveur arrêté. La-place et infos, absentes du QA, sont couvertes par ces mesures et captures.

## Corrections de REVISION-2

| id passe 2 | Résultat | Preuve mesurée |
|---|---|---|
| F1-1 Infos, titre sous la photo | confirmé | Bord droit du texte / bord gauche de la photo : 821 326/406, 900 345/424, 1024 375/434, 1100 394/440, 1101 394/440, 1280 332/451, 1440 441/560 ; captures 821, 1024, 1280, 1440. |
| F1-2 « Infos » coupé | confirmé | 320, 360, 375, 389, 390, 412 : navigation sans défilement ni lien hors cadre, sur toutes les pages ; captures 320 et 360. |
| F1-3 familles introuvables | confirmé | dessert 2, bière 7, poisson 2, entrée 6, en-cas 3, cocktail 7, boisson 6, enfant 3, boucher 6, pâtes 5, salade 4 ; chouffe 2, boeuf et bœuf 4 ; « zzzz » donne le message vide. |
| F2-1 index inerte pendant la recherche | confirmé | 14 liens, au clic (filtres « chouffe » et « zzzz ») et au clavier, 1440 et 390 : 0 écart (famille visible et ouverte, repère et ancre justes). |
| F2-2 404 débordante | confirmé | `404.html` : débordement 0 de 320 à 1920 ; capture 320 : chapeau entier, 9 couronnes visibles. |
| F2-3 La place à 821 | confirmé | Texte / photo : 821 385/418, 900 388/424, 1024 393/434, 1100 452/496 ; captures 821 et 1024. |

## Findings

Aucun F0, F1 ni F2.

### F3 finitions

- **F3-1** Bande crème sous le pied KYW sur mobile (`src/styles/mouvement.css:29`, `body { padding-bottom: 4.75rem }`) ; planche accueil `m-06-scroll`. Correction : porter cette réserve sur le pied ou lui donner son fond.
- **F3-2** Apostrophes droites dans le texte visible (accueil 3, carte 2, La place 3, 404 2 : « L'élégance », « n'est pas ») ; les remplacer par U+2019 et poser les espaces insécables avant « : » et « ? ».
- **F3-3** axe modéré : `landmark-no-duplicate-contentinfo` sur les 5 pages ; `region` sur `.barre-mobile` (carte, La place). Correction : un seul `footer` de premier niveau, barre mobile dans une `nav` ou un `aside` nommé.
- **F3-4** « Sept bières à la pompe » illustré par des bouteilles (reprise de REVUE-2, non réobservée dans cette passe).
- **F3-5** Accueil à 360 et 390 : la frise de couronnes mord sur l'ardoise en bas de la photo (capture 360, planche `m-01-hero`).
- **F3-6** Après effacement de la recherche, les 13 familles restent ouvertes contre 2 au départ. Correction : mémoriser l'état avant filtre et le rétablir (`src/pages/carte.astro`, écouteur `input`).
- **F3-7** JSON-LD : `openingHours` en une seule chaîne (`src/layouts/Base.astro:39`) ; passer à un tableau.
- **F3-8** Sous 390 px, le logo réduit à 60 px rend « BRASSERIE » presque illisible (capture 320) ; effet de la correction F1-2, sans gêne de navigation.
- **F3-9** Infos à 1280 : titre sur quatre lignes (361 px de haut) dans une colonne de 403 px contre une photo de 778 px (`src/styles/site.css:179`) ; donner plus de largeur au texte.

Écartés : contraste sérieux du QA sur la « 404 » (page 404 racine servie par `serve.mjs`, pas celle du site) ; cibles de 20 px de haut (espacement suffisant, exception WCAG 2.5.8) ; `skipLink: non` du QA (le premier Tab donne « Aller au contenu » sur les 5 pages).

## Ce qui est bien (à ne pas casser)

1. Recherche et index des familles : filtre par nom de famille, liens qui vident le filtre quand la cible est masquée.
2. Carte complète et honnête : desserts et ardoise marqués « à confirmer », mention, logo KYW et `noindex` sur les 5 pages.
3. Socle : 0 erreur console, CLS 0, aucun débordement de 320 à 1920, lien d'évitement en premier.

Hypothèses : mode figé respecté (rien modifié dans `agents/` ni dans les sources) ; `donnees.json` fait foi pour les horaires (la carte PDF dit « 11h à 23h », contradiction notée au dossier).
