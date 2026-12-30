# Revue raw-skills · Bayti · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un mur de carrelage sur lequel se posent les mezzés, avec deux portes dans la même rue (le soir au 15, le jour au 6).

Scores /10 :
- design 7 : le héros laisse voir les plats (panneau de 648 px sur 1440, 461 px sur 1024), calepinage tenu sur les 5 pages.
- usabilité 8 : 0 débordement et 0 titre tronqué de 320 à 1440 px, ancres sous la barre, contours de focus à 3,09:1 au minimum.
- créativité 7 : « 15 / 6 » et la frise des 8 services restent propres à ce lieu.
- contenu 8 : les 7 reformulations de F2 sont en place ; il reste des redites sur La maison et des graphies à confirmer avec le client.
- technique 8 : 0 violation axe, 0 erreur console, 0 lien mort, CLS 0, LCP mobile 888 ms (QA) ; une photo mal dimensionnée sur La maison.

Mesures : build du QA réutilisé (dist postérieur à src) ; 5 pages (dont `404.html`) à 320, 390, 768, 1024 et 1440 px (axe, console, débordement, liens et ancres, mention, noindex, un seul h1) ; Tab sur les 5 pages à 1440 et 390. Liens externes non appelés.

## Vérification de la révision 1

| id | état | preuve |
|---|---|---|
| F1-1 héros flou | corrigé | agrandissement à DPR 2 : 1,27 à 1,29 à 1440 et 1,27 à 1024 sur l'accueil ; source portrait au mobile ; 404 à 390 DPR 3 : 1,31 (limite de la source) |
| F1-2 focus | corrigé | 3,09:1 au minimum (accent sur kraft), 11,25:1 sur vert ; seule alerte : lien d'évitement superposé à l'en-tête (faux positif de mesure) |
| F1-3 `scrollable-region-focusable` | corrigé | 0 violation ; à 390 les flèches font défiler `.poses__defile` de 0 à 289 px |
| F2-1 panneau héros | corrigé | captures 1024 et 1440 |
| F2-2 titre mobile | corrigé | « Bayti, / mezzés / du Levant / rue du Pont » à 320, 360 et 390, sans contact |
| F2-3 ancres | corrigé | titre à y = 168 à 181, barre jusqu'à 148 à 157 (320, 390, 768, 899) |
| F2-4 métaphore dans la copie | corrigé | anciens libellés absents de `dist/`, « Le menu du soir en huit services » présent |
| F2-5 page La maison | corrigé | trois cartes retirées, traiteur en un bloc (captures 390, 1024, 1440) |
| F2-6 traiteur | corrigé | « Nous arrivons chez vous quelques heures avant le service… » |
| F2-7 note Google | corrigé | « 4,9/5 affiché sur bayti.be » |

## Findings

Aucun F0, aucun F1.

### F2 mineur
- **F2-1 · Photo traiteur agrandie sur La maison** (`src/pages/maison.astro:44`, `global.css:235`). La photo occupe toute la largeur du bloc (1317 px à 1440) mais déclare `sizes="(min-width: 900px) 50vw, 100vw"`. Agrandissement : ×1,37 à 1440 DPR 1 (fichier de 960 px servi), ×1,83 à 1440 DPR 2, ×1,30 à 1024 DPR 2. Défaut déjà présent en passe 1, non relevé. Correction : `sizes="(min-width: 900px) 92vw, 100vw"` (la source fait 2048 px).

### F3 finition
- **F3-1** « Mezzes froids » et « Mezzes chauds » sans accent sur la carte (reporté).
- **F3-2** Graphies du client à signaler : « Rakatat » contre « Rakakat », « Houmous » / « Hummus », « Muhammara du Damas », « Baklava au pistache » (reporté).
- **F3-3** « Fermé dimanche et lundi » affiché comme certain alors que le dossier le dit déduit : à confirmer avec le client (reporté).
- **F3-4** En-tête mobile sur deux lignes, 148 px avec la barre de la carte (reporté).
- **F3-5** Pas de survol visible sur le nom « Bayti » de l'en-tête (reporté de la passe 1, non revérifié).
- **F3-6** Coupures : « MOYEN- / ORIENT » dans le surtitre à 1024, « Ce carreau- / là » sur la 404 mobile. Correction : trait d'union insécable.
- **F3-7** Au bureau, `.poses__defile` ne défile pas (1325 / 1325 px) mais reste un arrêt de tabulation.
- **F3-8** La maison dit « foyer » trois fois de suite (titre, mot géant « Bayti » puis paragraphe).

Note hors finding : entre 768 et 900 px, le titre héros garde un interligne de 0,9 ; la virgule de « Bayti, » frôle la ligne suivante sans la toucher. La violation de contraste du QA sur la « 404 » vient de l'URL inexistante servie par `serve.mjs` (404 racine du dépôt), pas de `404.html` du site (0 violation).

## Ce qui est bien
1. « Le soir au 15, le jour au 6 » rend les deux adresses évidentes.
2. Héros : photo nette et plats lisibles du mobile au bureau.
3. Tenue technique : 0 violation axe à 5 largeurs, aucun débordement, CLS 0.
