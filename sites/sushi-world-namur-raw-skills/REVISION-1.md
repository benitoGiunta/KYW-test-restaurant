# Révision 1 · Sushi World Namur (raw-skills)

F0 3/3, F1 5/5, F2 9/9 corrigés ; 0 refusé, 0 impossible. F3 non traités (hors mandat). Build exit 0.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | résidus « menu », « grand sashimi world 24 » retirés (site.json) | grep dist/carte : 0 |
| F0-2 | corrigé | allergènes rétablis (Tiger Roll saumon grillé, Salmon Burger), avertissement en tête de carte (carte.astro) | grep : « incomplète » 1 |
| F0-3 | corrigé | nombre de pièces à la place des convives, titre « Quatre plateaux, de 26 à 96 pièces » (index.astro) | capture 390 et 1440 |
| F1-1 | corrigé | « Tous les plateaux et leurs prix sont sur la carte… » (index.astro) | capture 1440 |
| F1-2 | corrigé | ancre `#push-pop` sur le premier Push-Pop, la famille s'ouvre et défile (index, carte) | clic : famille ouverte, plat à 240 px du haut |
| F1-3 | corrigé | pièces en grand dans les galets, 2 x 2 en mobile (index.astro, global.css) | capture 390 |
| F1-4 | corrigé | les 3 liens se partagent la largeur (global.css) | nav 390/390 et 360/360, aucune page ne déborde |
| F1-5 | corrigé | « Réserver et suivre » (infos.astro) | source |
| F2-1 | corrigé | pièces, Allergènes, légèrement, teriyaki, sésame, roll frit ; aussi « coriandre Crevette », « végétarien » dans deux noms (site.json) | grep dist : 0 |
| F2-2 | corrigé | ombre 3px 3px sous 860 px (global.css) | capture 390 |
| F2-3 | corrigé | Tulipe en fin de « Nouveautés », mention « Spécialité des fêtes, disponibilité à confirmer » (site.json) | source |
| F2-4 | corrigé | livraison 15 km et commande en ligne vers sushiworld.be (infos.astro) | capture infos |
| F2-5 | corrigé | mention « schéma, pas à l'échelle » (infos.astro) | capture infos |
| F2-6 | corrigé | titre contextualisé, `lang="en"` sur le titre anglais (maison.astro) | source |
| F2-7 | corrigé | texte « Minute » reformulé, jeton Famille retiré, « familiale » allégé (maison.astro) | source |
| F2-8 | corrigé | padding vertical sur `.lien` et liens du pied (global.css) | aucun sous 24 px à 390 et 360 |
| F2-9 | corrigé | soleil fixe au tactile, `box-shadow` retiré de la révélation (Base.astro, mouvement.css) | CPU x4, 390 : 32/37 i/s avant, 60/60 après (pire image 17 ms) |

À valider avec le client : lien de commande (page d'accueil de l'enseigne, pas de lien direct Namur connu) ; disponibilité des Tulipe.
