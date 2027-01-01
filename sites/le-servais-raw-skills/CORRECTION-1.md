# Correction 1 · le-servais-raw-skills (01/01/2027)

Anti-slop : avant 8/4 → après 8/4 (Impeccable 4.13.20). Les 4 signalements sont ceux gardés dans ANTISLOP.md.
Libellés brouillon : 0 avant, 0 après.

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| 1 | fonctionnel | corrige | `overscroll-behavior: contain` retiré de l'index (global.css) | molette réelle sur l'index : bas de page atteint à 1440x900 (4519/4519) et 1366x768 (4696/4696) |
| 2 | lisibilite | corrige | masque de l'index mobile remplacé par un fondu `::after` sur fond opaque | capture 390 px |
| 3 | contenu | corrige | cadran : arc cuisine 22-24 h ajouté, légende précisée | src/pages/infos.astro |
| 4 | disposition | corrige | date de presse sur sa propre ligne, virgule retirée, dernier mot du titre lié à sa flèche | src/pages/lieu.astro |
| 5 | lisibilite | corrige | en-tête collant opaque | couleur calculée rgb(246, 241, 233) |
| 6 | disposition | corrige | index de carte replacé sous l'en-tête (à 320 px : 9,25rem ; ailleurs 6,2rem au lieu de 6,4rem) | à 320 px, en-tête jusqu'à 148,5 px, index à 148 px |

## Points signalés par le développement
- Photo de salle : `05-salle-veranda.jpg` (préfixe de la bibliothèque Wix) n'est ni dans `src/assets/photos/` ni affichée (DESIGN.md l'avait écartée). Rien à retirer. Le comptoir (`01-bar-comptoir`) vient des envois du site du restaurant et reste.
- « Thibault » (L'Avenir, 21/09/2025), « début mai 2025 » (RTBF, 15/05/2025), Instagram et Facebook (`reseaux`) sont dans donnees.json : gardés. Aucun avis Google affiché.

## À vérifier
Aucune valeur affichée sans source.
