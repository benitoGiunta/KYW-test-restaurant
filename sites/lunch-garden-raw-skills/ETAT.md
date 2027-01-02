# ETAT · lunch-garden-raw-skills · fin de phase 3 (02/01/2027)

Terminé. Voir CONTROLE.md (R1 à R22) et RAPPORT.md. Build OK, vérification R19 OK.

## Reste possible (hors phase)
- Après le 03/01/2027 : rebuild (vol-au-vent de gibier) ; revoir `joursFete` dans `src/data.js` (24, 25, 31/12 et 1/1 passés).
- Rien n'est commité par cette phase.

## Décisions et hypothèses (phase 2)
- Pas de CTA collant mobile : Lunch Garden Jambes n'est pas un restaurant de commande ni de livraison (R16).
- Pas de boucle infinie ; la rotation de l'accueil revient à 0 quand le pointeur sort ; aucun mouvement au toucher.
- View transition en CSS seul (`@view-transition { navigation: auto }`), sans ClientRouter d'Astro ; navigateurs sans support : navigation normale.

## Décisions de phase 1 (rappel)
- Restaurant de Jambes (Avenue Prince de Liège 57), téléphone 0490 47 59 25, e-mail info@lunchgarden.be ; non affichés : petit-déjeuner à volonté, suggestion saumon, note Tripadvisor, reprise CIM Capital.
- « Vol-au-vent de gibier » retiré par la date de build après le 03/01/2027 (R14).
- Numéro en très grand une seule fois (infos) ; un bouton tomate par écran ; pas de réservation en ligne.

## Publication (agent publication)
- Variante raw-skills publiée (REVUE-3 A_CORRIGER, 0 F0, 0 F1) : build OK, index regénéré, commit 6ece96203 poussé sur claude/laughing-wozniak-vxc1fo, vérification locale OK (footer kyw présent, lien dans l index). Non publiées : aucune.
