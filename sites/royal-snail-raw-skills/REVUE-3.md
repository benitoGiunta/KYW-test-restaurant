# Revue raw-skills · La Table du Royal Snail · passe 3

Verdict : PUBLIABLE

Lecture en une ligne de l'idée du site : on regarde le restaurant par une ouverture ronde dans un mur blanc (hublots, arcs, pastilles).

Preuves : planche d'accueil de QA-revue3.md et ses chiffres ; mes mesures sur les 5 pages (dont `404.html`) à 320, 390, 600, 899, 900, 1100, 1440 (DPR 1 et 2) et 2560 px (`.logs/revue3-mesure.log`) ; captures pleine page des 5 pages à 390 et 1440 ; les 4 images de partage de `dist/` ouvertes.

Scores /10 :
- design 8 : images de partage nettes, titres entiers, police du site ; hublots cohérents sur les 5 pages.
- usabilité 8 : aucun débordement sur les 45 couples page et largeur ; liens internes de l'accueil, La carte, La table et Infos en 200.
- créativité 7 : le motif du hublot, tiré d'une photo du client, tient de l'accueil à la 404.
- contenu 8 : 19 assiettes annoncées et 19 listées ; horaires, téléphone, e-mail et adresse conformes à `donnees.json`.
- technique 8 : 0 erreur console, 0 requête en échec, LCP mobile 0,85 s et CLS 0 (QA) ; `lang="fr-BE"`, noindex sur les 5 pages.

## Vérification des corrections de REVISION-2

| Id | État | Preuve |
|---|---|---|
| F1-A | corrigé | les 4 `og/*.jpg` de `dist/` sont identiques (md5) à `public/og/`, 1200 x 630 ; titres actuels et entiers, Cormorant et Instrument Sans, texte à l'écart du cercle, plus de croissant gris ; chaque page pointe sur la sienne (la 404 reprend l'accueil) |
| F2-A | corrigé, à la limite de source près | agrandissement mesuré : La table 0,84 à 390 DPR 2, 0,78 à 1440 DPR 1, 1,00 à 1440 DPR 2 ; Carte 0,97, 0,93 et 1,49 (original de 800 px). Les chiffres annoncés sont exacts. `scrollWidth` égal à la fenêtre partout. Fichier de 2000 px en AVIF : 35 Ko |

## Findings

### F0 bloquant
Aucun.

### F1 majeur
Aucun.

### F2 mineur
Aucun.

### F3 finition
- **F3-1 · Typographie** (reste) : 26 apostrophes droites, aucune courbe ; espaces sécables avant « : », « ? » ou « € » (environ 36, dont 24 sur la carte).
- **F3-2 · « By Carl Gillain »** (reste) sur l'accueil et La table ; écrire « Par Carl Gillain ».
- **F3-3 · Cible** (reste) : lien téléphone du pied de page de 118 x 20 px (QA), sous les 24 px.
- **F3-4 · 404** (reste) : le disque gris en dégradé ressemble à une image non chargée (`p-m` et `p-d`, `404.astro`) ; « mur » seul en deuxième ligne à 1440.
- **F3-5 · Fromages** (reste, `la-table.astro`) : « à la place du dessert des menus » omet le supplément de 7,50 €, donné sur la carte.
- **F3-6 · Rédaction** (reste) : « à côté d'une dame blanche » n'a pas de sens pour un sabayon ; « Avec leur prix. » est du remplissage.
- **F3-7 · La table à 1440** (reste) : disque vert de la citation tronqué à plat en haut et en bas.
- **F3-8 · Netteté sur écran Retina** : hublot d'accueil agrandi 1,65 fois à 1440 DPR 2 (`03-table-salle-interieur.jpg`, 1000 px, limite du recadrage) ; façade d'Infos 1,17 fois (`infos.astro:18`, `sizes` de 420px à porter à 600px). Une photo de salle plus grande du client règlerait le premier.
- **F3-9 · `og:image:alt`** : nom répété (« La Table du Royal Snail : La Table du Royal Snail · … ») et il ne décrit pas l'image.
- **F3-10 · Surtitres** : un surtitre au-dessus de chaque h1 ; celui de La carte (« Mises en bouche, entrées, plats, desserts ») double le sommaire.

## Ce qui est bien

1. Les images de partage reprennent le hublot du site et se lisent d'un coup d'oeil.
2. Carte et menus lisibles à 320 et 390 px, sommaire et réservation en place.
3. Horaires en tableau sur Infos, identiques au pied de page et aux données.

## Pour la publication

Hors site : `dist/royal-snail/raw-skills/` et les sources du site ont des changements non commités (`git status`), à commiter avant de publier.
