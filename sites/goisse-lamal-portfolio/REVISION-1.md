# Révision 1 · portfolio · Goisse-Lamal & Associés

12 findings corrigés, 0 refusé, 0 impossible. Build OK, contrôle métier sans ALERTE (les 3 lignes § 9 sont « expertises / experts » des honoraires, conformes).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| R1 | corrigé | « depuis 1991 rue Pépin 26 à Namur » (`pages/avocats.astro`) | grep `dist/` : phrase présente, « au Rue » 0 |
| R2 | corrigé | « Protection juridique, dépens et aide juridique » (`pages/honoraires.astro`) | grep ; aucun débordement à 320, 390, 1440 |
| R3 | corrigé | `scroll-padding-top` (en-tête + 16 px) et `scroll-padding-bottom` (mobile) (`styles/base.css`) | Tab et Maj+Tab : 0 élément entièrement masqué sur `/rendez-vous/` (390, 1280), `/` (390, 1280), `/avocats/` (390) |
| R4 | corrigé | « un bureau à Bruxelles, boulevard Lambermont 102/1, à Schaerbeek » (`pages/index.astro`) | grep `dist/` |
| R5 | corrigé | portraits secondaires groupés dans une sous-liste sans retour à la ligne (`pages/index.astro`, `styles/pages.css`) ; noms toujours réservés aux lecteurs d'écran, faute de place | même ordonnée des 3 vignettes à 320, 390, 1024, 1440 ; capture 1024x700 |
| R6 | corrigé | `court: 'Droit réel immobilier'` (`data/site.ts`) | grep ; aucun titre coupé |
| R7 | corrigé | « Portrait d’Eléonore Goisse » (`pages/avocats.astro`) | grep |
| R8 | corrigé | phrase sur le premier rendez-vous retirée (`pages/honoraires.astro`) | grep : 0 |
| R9 | corrigé | titre = nom de la matière, description sans préfixe (`pages/matieres/[id].astro`) | grep |
| R10 | corrigé | « pousse une porte » (`avocats.astro`, `contact.astro`) | grep |
| R11 | corrigé | Mentions centrées, liste sur deux colonnes dès 900 px (`styles/pages.css`) | marges égales (208 px à 1440) ; captures 390 et 1440 |
| R12 | corrigé | pied KYW à 17 px, surcharge du site sans toucher au paquet (`styles/base.css`) | taille calculée 17 px, aucun débordement à 320 |

Image OG non régénérée : aucun texte du premier écran de l'accueil ne change.
