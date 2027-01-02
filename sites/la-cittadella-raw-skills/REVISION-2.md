# Révision 2 · La Cittadella · raw-skills

Liste traitée : F0 (aucun), F1-1, F2-1, F2-2, F2-3. Les F3 ne sont pas traités (révision ciblée).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | fond kraft et bord franc aussi sur `.selection__signatures .etiquette` (`src/styles/site.css`) | captures de `.selection` à 1440 et 390 : trois tickets visibles |
| F2-1 | corrigé | liens en `nowrap`, en-tête resserré de 721 à 860 px (`src/styles/site.css`) | 4 pages à 721, 750, 768, 800, 860 px : une ligne, 72 px à 768, aucun débordement (aussi 320, 390, 1024, 1440) |
| F2-2 | corrigé, doublon partiel | carte : `02-detail-garniture.jpg` 850 × 485 (`carte.astro`) ; maison : `01-detail-garniture.jpg` 1440 × 660, cadre 24/11 (`maison.astro`, `site.css`) ; OG carte, maison, infos régénérées (`og-composer.mjs`) | affiché à 1440 : carte 414 px pour 850 px source, maison 688 px pour 1440 px ; captures nettes à la taille affichée |
| F2-3 | corrigé | h1 « Venir, commander, se faire livrer », chapeau sans code postal (`infos.astro`), OG infos alignée | h1 vérifié dans `dist`, capture à 390, 768 et 1440 : adresse une fois au premier écran |

Build : `pnpm build:site` exit 0.

## Limites
- La pizza de la maison reste celle du héros de l'accueil : aucune autre source du dossier n'atteint 2× à cette taille. Les OG carte et infos ne la montrent plus.
- Photo libre pour la carte : Wikimedia Commons a répondu 429, aucune image ajoutée ; le repli de la revue (photo de boîte du dossier) est appliqué, avec la source 02 (1160 px) au lieu de 07 (810 px). La photo d'origine a une faible profondeur de champ.
- `04-detail-garniture.jpg`, devenu inutile, est supprimé de `src/assets/photos/`.
