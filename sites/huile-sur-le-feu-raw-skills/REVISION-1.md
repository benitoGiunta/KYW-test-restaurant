# Révision 1 · L'Huile sur le Feu · raw-skills (F0, F1, F2)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| R1 | corrigé | texte du hero en colonnes 1-5, arche en 6-12, titre réduit à `clamp(4.25rem, 8.4vw, 10rem)`, halo supprimé (`global.css`) | rectangles de texte contre arche et médaillon : 0 chevauchement à 900x700, 1024x768, 1280x720, 1440x900, 1920x1080, 390x844 ; captures relues |
| R2 | corrigé | « Dans le Menu Gourmet », « 3 services 49,90 € » (`data.js`), étiquette élargie (`maison.astro`) | HTML de dist, capture de la rangée à 390 et 1440 |
| R3 | corrigé | `tabindex="0"` et `aria-label` sur les deux listes, focus visible, mention « Faites glisser » sous 900 px | axe (scrollable-region-focusable, aria-allowed-attr, list) sans violation à 390 et 1024 ; flèche droite fait défiler |
| R4 | corrigé | « Des huiles choisies plat par plat » (`index.astro`, `carte.astro`) ; « huile aromatisée » retiré (`maison.astro`) | grep dist : 0 occurrence des anciennes formules |
| R5 | corrigé | aucun libellé quand le prix est `null` (`carte.astro`) | grep dist : 0 « sur place » affiché comme prix |
| R6 | corrigé | `.affiche` marge basse .4em (.2em dans le hero mobile) | écart h1 / suivant : 9 à 20 px à 360 et 390, 37 à 48 px à 1440 |
| R7 | corrigé | sous 760 px, navigation et Réserver sur une ligne, seule cette ligne reste collée ; rubriques à 51 px | partie collée : 51 px (111 px avec les rubriques, contre 164) à 360 et 390 ; en-tête initial 96 px |
| R8 | corrigé | médaillon « Réserver » retiré, grille sur une colonne (`infos.astro`, `global.css`) | grep dist : 0 `reserver__etiquette`, capture 390 |
| R9 | corrigé | « En images » (`carte.astro`) | grep dist, capture 390 |

Build final : `scripts/q.sh revision-build node scripts/build-site.mjs` réussi, aucun débordement horizontal sur les pages mesurées.
Non traité (F3, hors demande) : R10 à R14 ; l'alt « en cuisine ouverte » (R11) est toujours dans l'accueil.
Hypothèse : au téléphone, le logo qui sort de l'écran au défilement est acceptable, Réserver restant visible.
