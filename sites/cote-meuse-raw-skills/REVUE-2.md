# Revue raw-skills · Côté Meuse · passe 2 (30/12/2026)

Verdict : PUBLIABLE

Lecture en une ligne de l'idée du site : le restaurant vu depuis le bateau BelRive, hublots pour les photos et ligne de flottaison entre les sections.

Base : `QA-revue2.md` et ses planches (accueil, carte, captures postérieures au `dist/`), plus une mesure ciblée sur le `dist/` : 5 pages (dont le vrai `404.html`) à 1440, 1280, 1024, 768, 390, 360 et 320 px, mouvement réduit, sans JavaScript, clavier. Résultat : 0 erreur console ou réseau, 0 violation axe, 0 débordement, 0 lien interne mort, un `h1`, `noindex`, mention et logo KYW sur chaque page, « Aller au contenu » au premier Tab. Les « 404 » et « lien d'évitement absent » du QA sont des faux positifs (réponse brute du serveur, lecture de `skipLinkFirst`).

## Corrections de REVISION-1

| id | état | preuve |
|---|---|---|
| F1.1 réveillon daté | corrigé | « Réveillon », « 31 décembre », `startDate` : 0 dans `dist/` ; « Un menu de fête, par exemple » (planche carte) |
| F1.2 carte d'été | corrigé | « Carte de l'été 2026 (dernier menu publié) » sur l'accueil et la carte |
| F2.3 quatre services | corrigé | mises en bouche hors liste, services numérotés de 1 à 4 |
| F2.4 titre d'appel | corrigé | « Réservez votre table à bord » ; ancienne phrase : 0 |
| F2.5 hublots mous | corrigé | aucun hublot agrandi au-delà de 1,15, à DPR 1 et 2 |
| F2.6 « l'enjambée » | corrigé | minuscule : 0 ; « l’Enjambée » : 7 |
| F2.7 français | corrigé | « De 100 à 150 personnes en événement, sur tout le bateau » |
| F2.8 cercles | corrigé | 256 px à 1440, 220 px à 768, blocs de 148 px de haut sous 760 px |
| F2.9 en-tête mobile | corrigé | `position: relative` et fond opaque à 390, 360 et 320 ; 106 px, défile avec la page |
| F2.10 ouverture « Le bateau » | corrigé | titre et chapeau au-dessus de la photo, deux colonnes à 1440, sans chevauchement |

## Scores /10

- Design : 7. Système hublots et flottaison cohérent, ouverture du bateau rééquilibrée ; les trois cercles de l'accueil restent peu remplis au bureau.
- Usabilité : 8. Adresse, téléphone et réservation faciles à trouver ; sur mobile « Réserver » ne suit plus le défilement (choix assumé de la révision).
- Créativité : 7. La coupe du bateau est propre à ce restaurant.
- Contenu : 8. Offres passées et saisonnières désormais dites comme telles ; faits conformes au dossier.
- Technique : 9. Axe propre aux 7 largeurs, CLS 0, LCP mobile 1112 ms (QA), environ 694 Ko au plus.

## Findings

Aucun F0 ni F1.

### F2

1. **Espace sécable avant « : » (antérieur à la révision, non vu en passe 1).** `src/pages/le-bateau.astro:25` (chapeau) et `:67` (titre d'appel). Preuve : à 390 px, la deuxième ligne du chapeau commence par « : on dîne » (mesure par `Range`, capture pleine page). Correction : `&nbsp;:` aux deux endroits, et de même dans le titre de presse à l'affichage (`presse.titre`).

### F3

2. `src/pages/carte.astro`, menu de fête : « 68 € par personne » est le prix du réveillon 2026 et peut se lire comme une offre réservable. Retirer le prix ou l'annoncer comme « dernier prix pratiqué ».
3. « Le bateau » à 768 px : « Le restaurant, derrière les baies » se casse en quatre lignes (« Le » seul) dans la colonne étroite (`site.css:185`). Passer ce bloc en une colonne sous 900 px.
4. « Le bateau » à 320 px (DPR 2) : photo du quai agrandie 1,6 fois, terrasse 1,36 fois (hauteur imposée en `cover`, `sizes` calé sur la largeur).
5. Reste de la passe 1 (n° 11) : « Votre table vous attend sur la Meuse », phrase de gabarit.
6. Reste (n° 12) : apostrophes droites et courbes mélangées (« l'Enjambée » droite 3 fois dans `dist/`, « l'eau »).
7. Reste (n° 13) : `twitter:card` absent des pages.
8. Reste (n° 14) : liens de 21 px de haut (pied, téléphone, e-mail, « Lire la carte », « Ouvrir le plan »).
9. Reste (n° 15) : surtitre en capitales au-dessus de presque chaque titre.
10. Reste (n° 16) : titre de l'article Paris Match mis en exergue comme un éloge.
11. Reste (n° 17) : JSON-LD `telephone` écrit « +32 81/61 57 95 » (`Base.astro:34`).

## Ce qui est bien (à garder)

1. Le héros : titre, réservation, adresse et le vrai BelRive dès le premier écran.
2. La carte : plats et descriptions du dossier, saison annoncée, menu 3 services à 48 € bien encadré.
3. La base technique : axe propre, aucun débordement de 320 à 1440 px, contenu visible sans JavaScript et en mouvement réduit.

## Hypothèses

- « Pas de service le midi » (jeudi à samedi) suit le site actuel du client ; la divergence avec Paris Match reste à confirmer par le restaurant.
- Build non relancé : `QA-revue2.md` le donne réussi (sortie 0) et aucun fichier de `src/` n'est plus récent que `dist/`.
