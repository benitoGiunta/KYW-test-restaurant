# Revue raw-skills · La Table du Royal Snail · passe 2

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site : on regarde le restaurant par une ouverture ronde dans un mur blanc (hublots, arcs, pastilles).

Preuves : planches de QA-revue2.md (accueil, carte, 404 du serveur ; `dist/` postérieur à `src/`), plus mes mesures sur les 5 pages du site dont `404.html` : 12 largeurs de 320 à 2560 px, axe complet à 390 et 1440, captures de La table, Infos et 404, mouvement réduit, sans JS. Les images de partage ont été ouvertes.

Scores /10 :
- design 7 : plus aucun texte sur le cercle (marge minimale 35 px de 900 à 1280), mais les images de partage sont coupées.
- usabilité 8 : aucun débordement sur les 12 largeurs, sommaire mobile cliquable à 90 px, ancres sous l'index (titre à 154 px, index à 142).
- créativité 7 : le motif du hublot, issu d'une photo du client, tient sur les 5 pages.
- contenu 8 : mentions inventées retirées (grep du dist : 0), horaires, adresse et citation Michelin conformes au dossier.
- technique 7 : 0 violation axe, 0 erreur console, 0 lien interne mort, LCP mobile 0,85 s et CLS 0 (QA) ; photos agrandies jusqu'à 1,9 fois.

Le `color-contrast` signalé par le QA porte sur la 404 racine servie par `serve.mjs`, pas sur la 404 du site.

## Vérification des corrections de REVISION-1

| Id | État | Preuve |
|---|---|---|
| F0-1 | corrigé | marges texte/cercle : 51, 35, 38, 37, 36 px à 900, 1024, 1100, 1200, 1280 ; h1 de 56 à 82 px |
| F1-1 | corrigé | La table : `scrollWidth` égal à la fenêtre à 900 et aux 11 autres largeurs |
| F1-2 | corrigé | grep « signature », « signe » dans le dist : 0 |
| F1-3 | corrigé dans les pages, pas dans l'image de partage | voir F1-A (« Par l'ouverture ») |
| F1-4 | corrigé | index à 90 px à 320 et 390, atteint par `elementFromPoint` |
| F1-5 | corrigé dans la page, pas dans l'image de partage | voir F1-A (croissant gris dans `og/accueil.jpg`) |
| F2-1 | corrigé | dimanche « fermé / fermé » |
| F2-2 | corrigé | les deux personnes sont visibles à 390, 900 et 1440 (capture du cercle) |
| F2-3 | corrigé | plus de plan dessiné |
| F2-4 | corrigé | 9 plages dans le JSON-LD des 5 pages |
| F2-5 | corrigé | en-tête à 91 px à 320, 360 et 390 |
| F2-6 | corrigé | Infos à 320 : `scrollWidth` 320 |
| F2-7 | corrigé | anciennes phrases absentes du dist ; reste mineur en F3-6 |

## Findings

### F0 bloquant
Aucun.

### F1 majeur
- **F1-A · Images de partage cassées et périmées** (`public/og/*.jpg`, datées de 15:06, avant la révision, copiées dans le dist).
  - `accueil.jpg` : le titre passe sous le cercle, on lit « La Table du Roy ». La photo garde le croissant gris retiré de la page (F1-5).
  - `table.jpg` : titre « Par l'ouverture », qui n'est plus celui de la page (« La cuisine de Carl Gillain ») et reprend le récit du mur retiré (F1-3).
  - `table.jpg` et `infos.jpg` : le titre touche l'anneau. Les 4 images sont composées dans un serif de repli, pas en Cormorant.
  - Correction : régénérer les 4 images avec les titres actuels, la police du site, une colonne de texte qui s'arrête avant le cercle et la photo `03-table-salle-interieur.jpg`. Les ouvrir ensuite.

### F2 mineur
- **F2-A · Photos en cercle agrandies, donc floues** (`src/components/Oculus.astro`, `sizes` dans `la-table.astro` et `carte.astro`). `sizes` donne la largeur du cercle alors qu'une image au format paysage, en `object-fit: cover` dans un carré et à `scale(1.1)`, demande environ 1,9 fois plus.
  - La table, cuisine : agrandie 1,87 fois à 390 (DPR 2), 1,39 à 1440 (DPR 1), 1,56 à 1440 (DPR 2).
  - Carte, verres : 1,61 à 390 (DPR 2), 1,24 et 1,49 à 1440.
  - Correction : multiplier `sizes` par le ratio de la photo (environ 1000 px au bureau, 160vw à 190vw au mobile) ou recadrer au carré à la source.

### F3 finition
- **F3-1 · Typographie** (non traité) : apostrophes droites dans toutes les pages (26 relevées dans le texte affiché), espaces sécables avant « : », « ? » ou « € » (22 sur la carte).
- **F3-2 · « By Carl Gillain »** (non traité) sur l'accueil et La table.
- **F3-3 · Cible** : lien téléphone du pied de page de 118 x 20 px (non traité).
- **F3-4 · 404** : le disque gris en dégradé ressemble à une image non chargée ; « mur » reste seul en deuxième ligne à 390 et 1440.
- **F3-5 · Fromages** (`la-table.astro`) : « à la place du dessert des menus » omet le supplément de 7,50 € (non traité).
- **F3-6 · Rédaction** : « à côté d'une dame blanche » (La table) n'a pas de sens pour un sabayon ; « Avec leur prix. » est du remplissage ; « Une table bistronomique » ouvre à la fois le h1 d'accueil et le chapeau de La table.
- **F3-7 · La table à 1440** : le disque vert de la citation est tronqué à plat en haut et en bas.

## Ce qui est bien

1. Les deux colonnes étanches de l'accueil tiennent de 320 à 2560 px sans chevauchement ni mot coupé.
2. Rien de masqué en mouvement réduit, lien d'évitement au premier Tab, axe vert sur les 5 pages à 390 et 1440.
3. Carte complète et menus lisibles au mobile, sommaire collant et réservation en fin de page.
