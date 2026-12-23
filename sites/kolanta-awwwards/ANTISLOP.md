# Anti-slop : kolanta awwwards (23/12/2026)

Impeccable 4.13.20 : avant 0 signalement (0 slop, 0 distinct), après 0. Passe manuelle.

## Changements
- Texte (7) : « curries » → « currys » ; « on s’occupe du reste » retiré ; page Histoire sans « authentiques » ni triade, propos attribués à la maison ; « Deux menus, deux prix » → « Les menus A et B » ; stationnement et emporter reformulés ; libellé de la bande de plats d'Histoire corrigé (« Photos de plats »).
- UI : capitales espacées retirées des boutons, navigation, sommaire et libellés (casse de phrase) ; `--t-xs` 12 → 13 px.
- Mouvement : le ticket ne feuillette plus sans fin, il s'arrête avant 5 s (défilement, pointeur et survol inchangés).
- Mise en page : prix des menus renvoyé à la ligne si besoin (débordait de 8 px à 720 px).

## Gardés
- « Dites un chiffre. », « Un numéro ? » : phrases du concept (DESIGN.md).
- Ticket d'en-tête en capitales espacées : imitation d'un bon de commande, élément déclaré.
- Titres en Big Shoulders capitales, palette, rideau, remplissage des boutons au survol.

## Faits
- Aucun corrigé. Riz blanc, emporter, homard, horaires, menus : conformes à dossier.md / donnees.json.
- Non vérifié : les « un ou deux piments » sont annoncés en texte mais aucun rang de la carte ne les affiche, alors que donnees.json porte un champ `piment` (à traiter par l'agent de correction).
