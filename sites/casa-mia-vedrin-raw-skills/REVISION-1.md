# Révision 1 · Casa Mia (Vedrin) · raw-skills

Révision ciblée de REVUE-1.md (F1 1-6, F2 7-14). Vérifications : build OK, `verifier-livraison.mjs` OK, Playwright à 1440, 820, 390, 320 px (0 erreur console, 0 débordement sur les 4 pages), captures pleine page 390 et 1440.

| id | décision | changement (fichier) | preuve |
|----|----------|----------------------|--------|
| 1 | corrigé | `scroll-padding-top` calculé sur la hauteur réelle des barres (`casa.ts`, `site.css`) | titre sous la barre : 242/222 (1440, 820), 123/102 (390, 320), aussi depuis l'accueil |
| 2 | corrigé | `œ`→`oe`, `æ`→`ae`, nom de famille cherché, `margher`→`marghar` (`casa.ts`) | boeuf = 2, pates = 18, margherita = 1 |
| 3 | corrigé | plateaux sur une colonne dès 64rem (`site.css`) | 0 débordement à 820 |
| 4 | corrigé | en-tête réduit à une ligne au défilement (classe `compact`, marge compensatrice) ; recherche placée avant les puces et non collante, sauf pendant la saisie (`casa.ts`, `carte.astro`, `site.css`) | en-tête 107 → 58 px à 390 et 320, hauteur de page inchangée ; en-tête + puces = 102 px |
| 5 | corrigé | `.scene__voute` masquée sous 48rem (`site.css`) | `display: none` à 390 et 320 |
| 6 | corrigé | fausses rues remplacées par une arche typographique avec l'adresse (`infos.astro`, `site.css`) | capture 390 et 1440 |
| 7 | corrigé | pizzas ouvertes par défaut partout (`carte.astro`) | capture 390 |
| 8 | corrigé | sous 23rem : cellules resserrées ; « Vedrin » masqué visuellement dans l'en-tête | 0 débordement à 320 |
| 9 | corrigé | puces sur plusieurs rangées au-delà de 48rem, champ 22rem, invite « Scampis, tiramisu… » | mesure 1440 ; la recherche passe sous l'en-tête au défilement |
| 10 | corrigé | surtitre « Cuisine et bar » ; les deux autres surtitres retirés | capture |
| 11 | corrigé | `openingHoursSpecification` et `image` (`Base.astro`) | 6 créneaux, image présente |
| 12 | corrigé | section des trois arches retirée, une phrase avec les chiffres de la carte (`maison.astro`) | capture |
| 13 | partiel | « sortent du même four », bloc brique resserré, cadre du four 6/5 ; photo non agrandie au-delà de 233 px (source 350 × 309, règle R5) | capture 1440 |
| 14 | corrigé | titre « Quatre plats de la carte » (`index.astro`) | capture |

F3 (15-18) non traités (hors mandat).

## Limites et à prévoir
- Pour agrandir la photo du four (13), il faut un original plus grand du client.
- Les arches à carreaux sans photo visibles sur les captures pleine page sont des images en chargement différé non déclenchées par la capture.
- La recherche n'est plus collante, sur ordinateur comme sur mobile : on remonte en tête de carte pour chercher.
