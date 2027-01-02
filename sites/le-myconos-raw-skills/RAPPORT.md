# Rapport · Le Myconos · variante raw-skills

## Livré
5 pages (accueil, carte, groupes, la maison, venir) et une 404. Sortie : `dist/le-myconos/raw-skills/`. Build final OK, contrôle de livraison OK.

## QA
- Détail R1 à R22 : `CONTROLE.md`. Audit avant correction (`QA-build.md`) : 0 FAIL, 7 WARN.
- Corrigé en phase 3 : fiches vides de la carte, navigation mobile coupée, filtres mobiles, photo écrasée, conditions de groupe répétées, adresse répétée, tirets des horaires (« 12 h à 14 h 30 »), en-tête de dépêche « NAMUR – » retiré de la citation, nom accessible du logo, h1 intérieurs portés à 89 px, photo d'ouverture bornée sur tablette, survol de l'onglet courant.
- L'audit complet n'a pas été relancé après correction (contrôles ciblés seulement).
- Restent, sans action : contraste 4,36:1 de la mention du pied KYW sur la 404 (paquet partagé, non surchargé) ; phrase « Spécialités du chef : poissons et crustacés » répétée entre index et titre de famille ; pas de `robots.txt` (pages en noindex).
- Transition de page vérifiée en Chromium headless seulement ; pas d'essai sur appareil réel.

## Ce qui manque au dossier (à dire au client)
- Des photos de vos plats : le site compose la carte en typographie.
- Des photos récentes, en haute définition, de la salle et de la terrasse.
- Votre logo en fichier vectoriel, s'il existe : le nom est composé en texte.
- La réservation se fait par téléphone : aucun lien de réservation en ligne n'est proposé.
- La note Google n'est pas affichée tant qu'elle n'est pas confirmée.

Aucun texte provisoire visible dans les pages. Mention « Maquette KYW, certaines données sont illustratives » au pied.
