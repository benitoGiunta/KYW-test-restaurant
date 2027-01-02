# Revue raw-skills · Pizzeria Treviglio · passe 3

Verdict : PUBLIABLE (0 F0, 0 F1, 0 F2, 9 F3)

Lecture en une ligne de l'idée du site : le four à bois comme fil conducteur (voûtes, briques, sole, pelle sur les boutons), du premier écran à la carte.

Scores /10
- Design : 8. Le premier écran est composé de 320 à 1920 px, sans le vide tablette de la passe 2 ; au bureau l'intro reste intercalée entre devise et titre (R24).
- Usabilité : 8. Bouton au premier écran sur 12 tailles, 6 ancres de carte justes à 390, parcours clavier sans piège.
- Créativité : 7. Système d'arches, rangs de briques, plan stylisé et séquence en quatre gestes propres à ce lieu.
- Contenu : 8. 68 plats et prix conformes à `donnees.json`, horaires et contacts exacts, avis réels et sans note inventée.
- Technique : 9. Axe 0 (5 pages x 320, 390, 768, 1440), console 0, débordement 0 (5 pages x 12 tailles), CLS 0, LCP mobile 1 032 ms (QA-revue3).

Mesures : QA-revue3 et ses planches (accueil, carte), puis scripts ciblés sur les cinq pages (four et infos absentes du QA). `dist/` (00:25) est postérieur à `src/`. Liens externes : adresses comparées au dossier, non appelées.

## Vérification des corrections de REVISION-2

| id | état | preuve |
|---|---|---|
| R16 (F1) | tenu | Devise à h1 : 8 px jusqu'à 960 px ; devise à intro : 32 px au-delà. Bouton de 52 px sur une ligne, bas dans le premier écran à 320x700, 360x740, 390x844, 768x1024, 860x900, 900x700, 960x800, 961x800, 1024x768, 1280x800, 1440x900, 1920x1080. h1 et boutons ne recouvrent pas la voûte. Captures 360, 768, 900, 1440, 1920 vues. |
| R17 (F2) | tenu | À 390, les 6 ancres ouvrent leur famille ; h2 à y = 146, bas de l'index collant à y = 129. |
| R18 (F2) | tenu | Cartes de 300 px à 768 et 860 ; aucune photo agrandie au-delà de 1,15x (mesure sur les pixels du fichier servi). |
| R19 (F2) | tenu | « Secondi, 20 à 26 € » dans l'arche à 390 et 1440, sans débordement ; fourchette conforme aux 19 secondi, Ossobuco présent à la carte (25 €). |

## Findings

### F0, F1, F2
Aucun.

### F3

**R23 · F3 · « Quatre gestes » : le fondu reste en fin de défilement**
`src/styles/global.css:204` (`mask-image` fixe sur `.sequence ol`). À 390, liste défilée jusqu'au bout, la 4e carte et sa légende (bord droit à 370, fondu dès 318) restent voilées : « sur la » est pâle. Correction : `padding-right: 15%` sur la liste, ou retirer le masque quand la fin est atteinte.

**R24 · F3 · Bureau : l'intro sépare la devise du titre**
`src/pages/index.astro`, premier écran au-delà de 960 px : devise, intro, puis h1 (à 1440 : y = 242, 350, 428), alors que l'ordre mobile est devise, h1, intro. Correction : reprendre l'ordre mobile.

**R25 · F3 · Deux attributions différentes pour des avis de même origine**
`src/pages/index.astro:49` : « Avis d’un client » ; la page four dit « Avis relevé sur le site du restaurant ». Correction : la seconde formule partout.

Restes des passes 1 et 2, non traités (hors périmètre annoncé) :
- **R20 · F3** : plage coupée au pied de page à 390, « 17 h 30 – / 22 h » (planche carte m-06, capture four 390).
- **R21 · F3** : photo de la 404 agrandie 1,30x à 360, 1,26x à 1024, 1,18x à 961 (`src/pages/404.astro`, `sizes` sans le recadrage `cover`).
- **R22 · F3** : `.sorties-liste` garde `tabindex="0"` et « liste à faire défiler » à 1024 où elle ne défile pas.
- **R13 · F3** : apostrophes droites dans la devise (`src/site.ts:6`) et les avis, courbes ailleurs.
- **R14 · F3** : nom peu lisible dans le logo d'en-tête.
- **R15 · F3** : « Réservez par téléphone, ou passez voir la carte avant. » et « Une table près du four ? » (page four).

## Faux positifs à ne pas corriger
- `kbStuck` sur la carte : les liens « Voir à la carte » et les liens d'index répètent la même cible ; Tab atteint la fin du document (35 arrêts à 390, 36 à 1440).
- Contraste et petite cible de la 404 du QA : réponse brute du serveur de test ; `404.html` passe axe.
- `sitemap-index.xml` existe ; les tirets signalés sont ceux des plages horaires.
- Barre d'onglets au milieu des captures pleine page mobile : barre fixe.

## Ce qui est bien
1. Premier écran : devise, titre et bouton réunis, photo du four dans sa voûte à toutes les largeurs.
2. Carte : ancres justes, index collant, 68 plats lisibles à 390.
3. Base propre : axe, console et débordement à 0, mention, logo KYW et noindex sur les cinq pages.
