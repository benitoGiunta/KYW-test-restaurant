# Anti-slop : Don Dino, awwwards (23/12/2026)

Impeccable 4.13.20 (`--no-config`) : avant 12 signalements (1 slop, 6 distincts) ; après 7 (1 slop, 4 distincts).

## Changements
- Texte (11 retouches) : titre pizzas (« du four à la table »), « côtoient », h1 et chapô de la page histoire (redite), « qu’on lui prête »,
  chutes à deux-points (404, méta histoire, description), méta 404 (« Retrouvez… »), note de la carte à l’impératif.
- UI : « Midi / Soir » et titres de colonnes du pied en casse de phrase, sans espacement, en `--t-s`.
- Qualité : fond des CTA au repos `--c-accent-fond: #c93a27` (même rouge, blanc en AA ; avant 4,1:1) ; guillemets insécables « Il Condottiere ».
- Faux contenu : aucun trouvé. Faits corrigés : aucun (horaires, 26 pizzas, 115 plats, accueil sicilien conformes à `data/restaurants/don-dino/`).

## Gardés
- `low-contrast` au survol (texte #12261c sur rouge) : faux positif, le `::before` crème recouvre le bouton (vérifié au navigateur).
- `side-tab` `.sem__case.is-prochain` : marque d’état réel (prochain service) de la grille signature.
- `cramped-padding` `ol.sem` : filet de 2 px, `.sem__nom` a son propre retrait.
- Grille des 14 services, « Quatorze services », « Sept jours, deux services. », « À table. », « Le patron est en salle », 404 « plus à la carte » : concept (DESIGN.md).
- Capitales des titres condensés : typographie de la DA. Pastille « 7/7 » de l’en-tête : porte le concept, fait réel.
- Trotteuse de l’horloge (boucle) : heure réelle, repos déclaré (DESIGN.md), coupée en mouvement réduit.

## À signaler (hors périmètre, antérieur)
- À 1440 px, le numéro de téléphone se coupe sur deux lignes (réservation et pied).
