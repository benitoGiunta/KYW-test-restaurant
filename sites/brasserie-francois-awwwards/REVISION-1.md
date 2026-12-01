# Révision 1 · brasserie-francois · awwwards
| id | décision | changement | preuve |
|---|---|---|---|
| F1-1 | corrigé | nom du lien-logo visually-hidden sous 40 rem au lieu de display:none (site.css) | axe link-name : 0 violation, 4 pages x 390/360/1440 ; scrollWidth = largeur de fenêtre |
| F1-2 | corrigé | grille calendrier masquée sous 40 rem (aria-hidden), liste texte à la place (index.astro, site.css) | capture 390 px : 3 lignes lisibles ; axe scrollable-region-focusable : 0 |
| F2-1 | corrigé | « Elle accueille aussi réceptions et réunions. » (site.ts) | grep dist : « se loue » absent |
| F2-2 | corrigé | gibiers retirés du graphique, gardés en texte « saison automnale » | grep + capture |
| F2-3 | corrigé | hero passe de « table » à « poisson » (index.astro) | build OK ; saumon reste sur « La salle » (accueil) et a-propos, 1 fois par page |
| F2-4 | corrigé | chapeau « 23 h 30 les vendredis et samedis » ; dimanche « brunch 11 h à 15 h, repas 18 h à 23 h » (à confirmer) | grep dist |
| F2-5 | corrigé | terrasse : « Tables en bois et parasols le long d'un mur de pierre » ; « en retrait » et « haies » (alt) retirés | grep dist : 0 |
| F3-1 | corrigé | « 23 h 30 » avec espace insécable | site.ts |
| F3-2 | corrigé | « (adresse à confirmer) » | grep dist |
| F3-6 | corrigé | « dès 29,50 € » | grep dist |
| F3-3, F3-4, F3-5 | non traités (hors périmètre F0-F2) | | |
