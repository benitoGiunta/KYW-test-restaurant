# Révision 1 · yummy-ramen raw-skills (révision ciblée de REVUE-1)

14 findings F1/F2 corrigés (0 F0), 0 refusé, 0 impossible. F3 non traités. Vérification : build OK ; mesures Playwright ciblées (`.logs/revision-yr-raw-mesure.log`, `…-filtre.log`), greps dans `dist/`, une planche de captures. Pas de QA complète.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1.1 | corrigé | filtre en tête de la liste, collant en bureau, défilement vers la liste, `role="status"`, compteurs par famille (`carte.astro`, `global.css`) | après clic : 6 / 4 lignes visibles à 1440, 4 à 390 ; « 6 lignes végétariennes » |
| F1.2 | corrigé | titre réduit, chevauchement ramené à -4vw, `margin-top` du bol mobile à 0 (`global.css`) | part du mot sous le disque : 0 à 1 % à 390, 768, 1024, 1101, 1280, 1440, 1920 |
| F1.3 | corrigé | « Avis Takeaway, mai 2026 » sous la citation, note Google séparée par un filet (`index.astro`, `site.js`) | 1 occurrence dans `dist/` |
| F1.4 | corrigé | un seul sous-titre : « ramen + accompagnement vegan » (`index.astro`) | grep `dist/` |
| F1.5 | corrigé | photo `01-ramen-signature.jpg` à la place du disque « bol » (`esprit.astro`) | capture 1440 |
| F1.6 | corrigé | menus en liste verticale sous 760 px (`global.css`) | capture 390, axe sans `scrollable-region-focusable` |
| F2.7 | corrigé | corps réduits sous 380 px, `min-width: 0` | aucun débordement à 320/360/390/768/1024/1440 sur 5 pages |
| F2.8 | corrigé | pied du site en `<section aria-label>` (`Base.astro`) | axe sans `landmark-no-duplicate-contentinfo` |
| F2.9 | corrigé | deux colonnes dès 901 px, titre en 9vw jusqu'à 1360 px | 1024×768 : bol de y=215 à 625 |
| F2.10 | corrigé | `animation-range: entry 0% entry 100%` (`mouvement.css`) | 0 trait partiel à l'écran à 1440 |
| F2.11 | corrigé | phrases de remplissage retirées ou remplacées par un fait (accueil, bol, infos) ; signature dite une fois | grep `dist/` : 0 |
| F2.12 | corrigé | « Paiement : Visa, espèces, sans contact » (site client, dossier.md), « sauf jours fériés » au pied, plan et coordonnées retirés | grep `dist/` |
| F2.13 | corrigé | mention « ramen en bol en pierre » annoncés (`esprit.astro`), sans prix ni photo 05 | grep `dist/` |
| F2.14 | corrigé | glacé, d'algues, (2 pcs), « Chaque menu » (`site.js`, `index.astro`) | grep `dist/` |

Restant hors liste : axe `region` (moderate) sur le bouton mobile collant `.cta-mobile`, non cité par la revue.
