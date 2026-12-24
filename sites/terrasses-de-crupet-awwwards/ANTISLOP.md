# Anti-slop : Terrasses de Crupet, awwwards (23/12/2026)

Impeccable 4.13.20 : avant 4 signalements (0 slop, 3 distincts) ; après 4 (0 slop, 3 distincts), tous faux positifs.
DA inchangée : palette nuit verte et `stone`, Young Serif + DM Sans, mise en page, hublots.

## Changements
- Texte (12) : deux titres à formule de l'accueil, chapeaux 404 et carte, métas 404 et « Le lieu », « au cœur de » (hors slogan),
  « au rythme des beaux jours », « cafés signés », bons cadeaux, note de réservation, libellé de pied « Table » devenu « Réserver ».
- UI : fin des capitales espacées (`.ui` en casse de phrase) ; `--t-xs` de 12 à 13 px.
- Boucle : l'éclat du grand miroir tournait sans fin ; il avance 4,8 s puis se fixe (suit toujours le pointeur).
- Contraste : menu mobile, « Fermer » au survol ou au focus passait en pierre sur cuivre (2,1:1) ; bleu nuit désormais.
  Sur la carte (thème `stone`), le panneau héritait du vert encre et du cuivre foncé : couleurs du panneau fixées.

## Gardés
- `low-contrast` #f1e7d6 sur #e0904f (4) : boutons contour, remplissage `::before` hors champ au repos ; au survol le texte est bleu nuit.
- Slogan « Un moment hors du temps au cœur du village. » : slogan du client (`donnees.json`, `baseline`).
- « Cette table n’existe pas » (voix de la 404, DESIGN.md), « où il fait bon se restaurer » (voix du client), grand « T » et « 404 ».

## Faits
- Réservation : le texte annonçait « un nouvel écran », le lien s'ouvre dans le même onglet ; phrase corrigée (Zenchef, `donnees.json`, `reservation`).

## À signaler
- Menus de fêtes : les dates limites de commande (20 et 27/12, `donnees.json`, `menus`) ne sont pas affichées.
- `tokens.css` : chemin de polices codé en dur.
