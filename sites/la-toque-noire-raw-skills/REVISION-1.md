# Révision 1 · La Toque Noire (raw-skills), révision ciblée F0 à F2

| id | décision | ce qui a été changé (fichier) | preuve |
|---|---|---|---|
| R1 | corrigé | lien « Réserver en ligne » supprimé (infos.astro, data.js) | grep dist : 0 « eatbu » ; le seul « en ligne » restant concerne la commande à emporter |
| R2 | corrigé | pied en 2 colonnes sous 1180 px, colonnes rétrécissables (global.css) | 5 pages, 320 à 1440 px : scrollWidth = largeur ; capture du pied à 1024 |
| R3 | corrigé | plancher `min(3.25rem, 13vw)` (global.css) | bord droit du numéro à 300 px pour 320 px |
| R4 | corrigé | compteurs de famille et d'index mis à jour puis restaurés (site.js, carte.astro) | Truffe : 3, 2, 2, 1 ; retour : 11, 11, 5... |
| R5 | corrigé | « Spécialités de la carte » (carte.astro, index.astro) | grep : 0 « vient chercher » |
| R6 | corrigé | plateforme sans « via ... » (data.js) | grep : 0 « Wanderlog », 0 « Restaurant Guru » |
| R7 | corrigé | titres qui nomment le contenu (maison.astro, carte.astro) | grep : 0 ancienne formule |
| R8 | corrigé | « plats », « vins », « boissons » selon la famille (data.js, carte, index, site.js) | grep HTML : 0 « lignes » |
| R9 | corrigé | h1 « Du sud de l'Italie à Temploux » (maison.astro) | build |
| R10 | corrigé | corrections orthographiques à l'affichage, majuscule après point (data.js, maison.astro) | grep : 0 Grecco, Sambucca, al café, poêlés, gambas entiers |
| R11 | corrigé en partie | « N° » et 01 à 07 retirés ; liseré retiré des colonnes du pied. Liserés de section et « Erreur 404 » (ouverture de page) conservés : DESIGN.md (R1, composant Liseré : sur-titre de chaque section) | grep : 0 « N° 0 » |

F3 (R12 à R18) : hors périmètre, non traités.

Build : `pnpm build:site` via scripts/q.sh, exit 0.
