# Révision 1 · raw-skills · Le Grill des amiS

Vérifications ciblées : script Playwright (1440×900 et 390×844 ; losanges de 320 à 1920 px), grep de `dist/`, planche de 6 captures. 0 erreur console. Pas de QA complète ni d'axe.

| Finding | Décision | Changement (fichier) | Preuve |
|---|---|---|---|
| F0-1 | corrigé | `scrollIntoView` remplacé par un `scrollTo` de la seule liste d'index (`carte.astro`) | 11 liens d'index et 4 liens d'accueil : cible à top 146 (1440) et 157 (390), ouverte. La revue en annonçait 12, la page en a 11 |
| F1-1 | corrigé | famille du `hash` ouverte et amenée à l'écran, au chargement et sur `hashchange` (`carte.astro`) | à 390 px, les 4 liens d'accueil donnent `open=true` |
| F1-2 | corrigé | « hampe, onglet, cocktail » | « tartare » propose hampe, onglet, cocktail ; « onglet » trouve 1 ligne |
| F1-3 | corrigé | « du Grill » (carte, 404), chapeau maison, « Les autres jours, appelez avant de venir. » | grep `dist/` : 0 ancienne formule |
| F1-4 | corrigé | « Fait ici », « Produits faits maison » retiré de la liste, « Par téléphone : » | grep : 0 |
| F1-5 | corrigé | deux phrases pour le visiteur (`index.astro`) | grep « cuisine conviviale » : 0 |
| F2-1 | corrigé | trois plats en texte seul ; la photo 02 ne sert plus qu'à l'ouverture (`carte.astro`, `global.css`) | captures 1440 et 390 |
| F2-2 | corrigé | `œ` et `æ` normalisés | « boeuf » et « bœuf » : 6 lignes |
| F2-3 | corrigé | faux plan retiré (`infos.astro`) | capture ; grep « Plan stylisé » : 0 |
| F2-4 | corrigé | `.index { top: var(--h-entete) }` | 390 px : en-tête finit à 93,4, index à 93 |
| F2-5 | corrigé | titres en `cqi`, équilibrés, descriptions masquées sous 1280 px (`global.css`) | texte dans le losange de 390 à 1920 px ; à 320 px, « L'Entrecôte du moment » dépasse de 1 px |
| F2-6 | corrigé | « Trois plats de la carte », « Réserver pour ce soir », « Votre table à Namur » | grep : 0 |

F3 hors périmètre, non traités. Reste à confirmer avec le client : menu à 59 € du « jeudredi », identité des personnes sur la photo « Chez Elise et Gaëtan ».
