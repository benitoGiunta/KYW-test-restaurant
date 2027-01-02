# Revue raw-skills · L'Essentiel · passe 3

Verdict : **PUBLIABLE** (F0 : 0, F1 : 0, F2 : 0, F3 : 6)
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la maison comme un appareillage de panneaux (ardoise, brique, laiton, chaux), avec le paraphe de l'enseigne repris en trait de plume.

Scores /10 :
- design 7 : panneaux tenus sur les 5 pages et ouverture de `/infos/` réparée sur tablette (`cible/planche-infos.png`) ; l'arche y est recadrée hors champ (F3-6).
- usabilité 8 : message de fermeture entier à 17 largeurs de 320 à 1920, réservation, prix et sous-navigation lisibles.
- créativité 6 : système de panneaux et paraphe cohérent, pages intérieures sages.
- contenu 8 : 7 fermetures identiques à `donnees.json`, alt de `/infos/` repris de la maison, aucun fait faux relevé.
- technique 8 : 0 erreur console, 0 requête en échec, 13 liens internes sans erreur, 0 débordement, axe sans violation sérieuse sur les 5 pages ; LCP mobile 1032 ms au plus et CLS 0 (QA-revue3, accueil et carte).

Périmètre : QA-revue3 (build exit 0 ; accueil, carte, 404) et les planches accueil et carte, complétées par des mesures Playwright sur `/`, `/carte/`, `/maison/`, `/infos/`, `/404.html` à 390, 834 et 1440. Preuves : `.shots-l-essentiel-raw-skills-revue3/cible/` (depuis la racine du dépôt). Liens externes relevés, non appelés.

## Vérification de REVISION-2

| id | état | preuve |
|---|---|---|
| F1-6 | corrigé | largeur de `[data-etat]` : 380 px à 833, 381 à 834, 411 à 900, 468 à 1024, 502 à 1100, 526 à 1152, 224 à 1153, 298 à 1440, 557 à 1920 ; aucun recouvrement par la photo, aucun débordement ; message entier à 390, 834, 1024, 1153, 1280, 1440 (`planche-infos.png`) |
| F2-7 | corrigé | `infos.astro:19` porte l'alt de `maison.astro` ; « Salle sous une arche » : 0 occurrence dans les 5 pages de `dist/` (réserve sur le recadrage : F3-6) |

## Findings

Aucun F0, F1 ou F2.

### F3 finition
- **F3-1** (reste). axe `landmark-no-duplicate-contentinfo` (modéré) sur les 5 pages à 390, 834 et 1440.
- **F3-2** (reste). Apostrophes droites / typographiques mélangées (1/4 accueil, 3/4 carte, 3/3 maison) ; espaces sécables avant « : » ou « ; » (2, 13, 3). Visible à 834 sur `/maison/` : une ligne commence par « ; le chef » (`planche-espaces.png`). Correction : apostrophes « ’ » et U+00A0.
- **F3-3** (reste). L'accueil ne cite en détail que les deux plats à supplément, sans le gibier (planche accueil, `m-03`).
- **F3-4** (reste). L'état de fermeture n'est qu'en bas de l'accueil, loin du premier « Réserver une table » (planche accueil, `m-01`, `m-05`).
- **F3-5** (reste). À 834 × 1112, l'enseigne du hero est coupée à gauche et passe sous la plaque titre (`home-834.png`). Correction : `object-position` propre à ce format.
- **F3-6** (nouveau, étendu jusqu'à 1152 px par REVISION-2). `/infos/` : de 320 à 1152 px, la photo en bandeau 2:1 (`global.css:259`, `object-position: 50% 62%`) ne montre plus l'arche que l'alt annonce (`infos-390.png`, `infos-834.png`, `infos-1024.png`). Correction : `50% 40%`, qui garde arche, marbre et tables (essai à 1024, `planche-crop.png`, moitié droite).

Non retenu : la violation axe et la petite cible de la « 404 » du QA viennent de la réponse brute du serveur ; `404.html` n'a que F3-1. Les zones vides d'une capture pleine page de `/maison/` après défilement rapide sont un artefact : en fenêtre, les photos sont révélées à 390, 834 et 1440 (`planche-espaces.png`).

## Ce qui est bien (à ne pas casser)

1. L'état de fermeture calculé chez le visiteur et la liste datée complète.
2. L'empilement de `/infos/` jusqu'à 72rem et la colonne de texte bornée au-delà.
3. La base technique : 0 erreur console, CLS 0, `noindex` et mention KYW sur les 5 pages.
