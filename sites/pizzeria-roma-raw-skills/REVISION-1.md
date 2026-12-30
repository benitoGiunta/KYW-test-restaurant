# Révision 1 · Pizzeria Roma raw-skills (réponse à REVUE-1.md)

Périmètre : F1 et F2 (aucun F0). F3 non traités. Vérification ciblée, sans QA complète.

| Id | Décision | Changement (fichier) | Preuve |
|---|---|---|---|
| F1-1 | corrigé | Mobile : marge négative du texte retirée, arche bornée à `min(62vw, 32svh)` (`site.css`) | Bas de la photo / haut du surtitre : 360x640 337/349, 375x667 347/359, 390x844 441/516 |
| F1-2 | corrigé | « 12 quartiers et communes dès 2 plats, 4 communes de plus dès 3 plats » ; descriptions meta accueil, infos et défaut (`index.astro`, `infos.astro`, `Base.astro`) | 0 « Livraison gratuite dès 2 plats. » dans `dist/` ; chiffres calculés depuis `donnees.json` |
| F1-3 | corrigé | Orthographe corrigée à la copie (`donnees.mjs`) ; noms (dont « Hawai ») et prix inchangés ; `donnees.json` non modifié | 0 occurrence dans `dist/` de moyonnaise, copaux, pinon, Pates, mais, sucré piquante, boeuf, oeuf |
| F1-4 | corrigé | Chapitre III « Puis le Covid » : interruption du service sur place et présence vingt ans après, seuls faits de la source (`maison.astro`) | 0 « et la reprise », 0 « continuent de faire vivre » |
| F2-1 | corrigé | Recouvrement -7rem et dégradé sur la photo retirés, titre réduit (`site.css`) | Texte à droite de l'arche : 1024 467/435, 1440 644/612 ; pizza entière sur capture |
| F2-2 | corrigé | Photos 05 et 10 (pizzas) ; en bureau, deux arches empilées à la hauteur de la liste (`index.astro`, `site.css`) | Capture 1440 de la section |
| F2-3 | corrigé | Vignette « À la carte » (carpaccio) retirée, grille à deux colonnes (`carte.astro`, `site.css`) | Vignettes : Pizzas, Pâtes |
| F2-4 | corrigé | `œ` et `æ` normalisés dans la recherche (`carte.astro`) | « œuf » et « oeuf » : 10 plats ; « bœuf » et « boeuf » : 1 plat (390 et 1440) |
| F2-5 | corrigé | Voile sombre et filet ocre sous le panneau (`site.css`) | Capture 390 menu ouvert |
| F2-6 | corrigé | Arche bornée par `svh` ; réglage sous 700 px de haut (`site.css`) | Fin de l'ouverture : 650 à 1366x650, 768 à 1024x768, 900 à 1440x900 |

Reste : à 360x640 et 375x667, l'ouverture dépasse l'écran de 27 et 14 px (frise du bas), sans contenu masqué utile. Aucune largeur débordante mesurée (`scrollWidth` égal à la fenêtre). La reprise du service en salle reste à confirmer avec le client.
