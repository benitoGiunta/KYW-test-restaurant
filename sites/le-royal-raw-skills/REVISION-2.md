# Révision 2 · le-royal · raw-skills (REVUE-2, liste F0/F1/F2)

F0 : aucun. Corrigés : 6 (3 F1, 3 F2). Refusés : 0. Impossibles : 0. Les F3 sont hors périmètre.
Build `pnpm build:site` : OK, 5 pages. Serveur arrêté. Mesures Playwright sur `dist/`.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | `.infos-ouverture` : colonne de texte d'au moins min(22rem, 45 %) (`site.css`) | 821, 900, 1024, 1100, 1101, 1280, 1440 : bord droit du texte à gauche de la photo partout (ex. 821 : 326 < 406 px) ; capture 821 et 1024 |
| F1-2 | corrigé | sous 390 px : logo 60 px, écart 0,75rem, repère couronne remplacé par un soulignement (`site.css`) | 5 pages à 320, 360, 375, 389 : nav 189/189 px ; 390 : 258/258 ; débordement du document 0 |
| F1-3 | corrigé | la recherche compare titre de famille + ligne (`carte.astro`) | 1440 et 390 : dessert 2, bière 7, poisson 2, entrée 6, en-cas 3, cocktail 7, boisson 6, enfant 3, boucher 6, pâtes 5, salade 4 ; chouffe 2, boeuf 4, verre 1 inchangés |
| F2-1 | corrigé | un lien vers une famille masquée vide le filtre avant d'ouvrir (`mouvement.js`, `viser`) | « chouffe » puis « Salades », 1440 et 390 : filtre vide, famille visible et ouverte, top 96 px, repère `#salades` |
| F2-2 | corrigé | `.perdu` en `minmax(0, 1fr)` ; les 9 couronnes rétrécissent au lieu d'être coupées (`site.css`) | 404 de 320 à 390 : débordement 0 ; capture 320 |
| F2-3 | corrigé | `.place-ouverture` : colonne de texte d'au moins min(22rem, 50 %) (`site.css`) | mêmes 7 largeurs : texte à gauche de la photo (821 : 343 < 418 px) ; capture 821 et 1024 |
