# Révision 1 · 6Boulettes raw-skills

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1.1 | corrigé | quarts féculent et légume permutés (`index.astro`) | ordre 14, 18, 28 pommes de terre, 23 courgettes ; survol : étape 3 allume les pommes de terre, étape 4 les courgettes |
| F1.2 | corrigé | `--h-entete` par palier, `.rubriques top`, `scroll-padding-top` (`global.css`) | bas d'en-tête = haut de barre de 320 à 1920 (59 ou 67 px), lien cliquable, h2 visé sous la barre |
| F1.3 | corrigé | « d’environ 2,5 km » (`infos.astro`) | grep dist : 0 « de environ » |
| F1.4 | corrigé | bon cadeau sans prix ; « Disponible. » (`carte.astro`, `infos.astro`) | grep dist : 0 « Prix sur place », 0 « pour offrir un plat » |
| F2.5 | corrigé | corps du h1 de la 404 plafonné (`global.css`) | 2 lignes aux 8 largeurs |
| F2.6 | corrigé | portrait recadré au-dessus de la légende incrustée (`src/assets/photos`, original du dossier intact) | capture maison 1440 |
| F2.7 | corrigé | sous 52 rem la navigation défile, le rang nom + Commander reste collé ; sous 24 rem « Infos » et bouton sans flèche (`global.css`, `Base.astro`) | partie collée 59 px à 320, 360, 390, 768 ; aucun lien hors cadre |
| F2.8 | corrigé | titre dans sa colonne, taille en `cqi`, sans halo ni chevauchement (`global.css`) | aucune intersection titre/bol de 320 à 1920 |
| F2.9 | corrigé | rangées retirées des sections et du pied ; sur la 404, billes de tailles variées, une manquante (`Six.astro`) | capture 404 |
| F2.10 | corrigé | bandeau de chiffres supprimé, livraison dans l'appel final (`index.astro`) | grep dist : 0 `chiffres` |
| F2.11 | corrigé | liste compacte (desserts, potage, bon cadeau) et quatre photos à part (`carte.astro`) | capture carte desserts 1440 |
| F2.12 | corrigé | heures limites 11 h 45 / 17 h 45 et prénoms sur les emballages (`infos.astro`, `maison.astro`) | grep dist |

Hors liste : la phrase de la 404 « Les six autres vous attendent » devient « Les six recettes sont à la carte » (F3.14, une ligne). Les autres F3 ne sont pas traités.

Vérification : build OK ; 0 débordement sur 5 pages à 320, 360, 390, 768, 1024, 1280, 1440, 1920 ; 0 erreur console. Pas de QA complète (revue suivante).
