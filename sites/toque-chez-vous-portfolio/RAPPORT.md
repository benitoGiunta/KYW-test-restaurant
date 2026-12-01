# RAPPORT QA : toque-chez-vous / portfolio (01/12/2026, phase 3)

## Placeholders
Aucun. Données illustratives signalées : adresse affichée = La Salle sur Demande (Spontin, adresse BCE non confirmée), photo « salle » (`chef-service`, alt neutre, à confirmer avec le client), agenda 2026 (à retirer après le 31/12), aucun avis, horaires ni GPS.

## Résultat QA (shoot ciblé sur 8 pages, audit.mjs)
- Console : 0 erreur, 0 requête en échec sur accueil, menus, toque-box, salle, chef, devis, agenda, 404.
- Axe : 0 violation sur les 8 pages après corrections (2 éléments `contrastNeedsReview` sur l'accueil, non bloquants).
- Audit : 0 FAIL ; WARN restants : robots.txt et sitemap (faux positifs sous `base`), phrase « Fusion : 3 services, Prestige : 4 services » répétée (note de donnée par formule, conservée).
- Pas de débordement horizontal (accueil, vu en capture), premier arrêt clavier = lien d'évitement.

## Corrections
1. Contraste du pied de page : `.muted` (#4a4a46) sur fond noir, 2,21:1 → `.footer .muted` hérite de la couleur du pied (opacité 0,85). Vérifié : 0 violation sur l'accueil.
2. `label-content-name-mismatch` sur le lien du logo (menus et autres pages) : `aria-label` remplacé par un `sr-only` portant le nom. Vérifié : 0 violation sur les 8 pages.
3. Menus : la phrase « Les menus ci-dessous sont des exemples » était répétée 3 fois (une par section) alors que le chapeau le dit déjà : retirée des sections. Vérifié dans le HTML et par audit.

## Points ouverts
- `gabarits/UTILISATION.md` (protégé) : ajouter « collage | toque-chez-vous » (session mère).
- Défaut de gabarit `.nav__menu` à reporter (voir data/usage/test-3/lecons-proposees/toque-chez-vous.md).
- Capture de la 404 : fichier `/404.html` (la réponse brute du serveur n'est pas la page).

## Leçons structurelles
- Un `aria-label` sur un lien dont les cases visibles sont `aria-hidden` déclenche `label-content-name-mismatch` : utiliser un `sr-only`.
