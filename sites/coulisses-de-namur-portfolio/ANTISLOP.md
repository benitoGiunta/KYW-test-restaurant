# Anti-slop : Les Coulisses, portfolio (23/12/2026)

Impeccable 4.13.20 (total / slop / distincts) : avant 27 / 14 / 13, après 11 / 0 / 4.
DA inchangée : palette bordeaux et craie, Cabinet Grotesk et Schibsted Grotesk, mise en page ardoise.

## Changements
- Texte : 13 réécritures (deux-points de chute, formules creuses, triade répétée, boutons et métadescriptions).
- UI : 8 surtitres retirés au-dessus des titres, flèches retirées, libellés en casse de phrase, bandeau d'état fixe.
- Faux contenu : le formulaire indique qu'il ne transmet rien et ouvre Resto.be.
- Qualité : libellés de 11-12 px portés à 13 px ; aperçu photo inutilisé (img sans src) retiré ; « Formules » du pied de page aligné sur « Menus ».

## Gardés
- `cramped-padding` « etat » (7) : texte centré au-dessus d'un filet de 1 px (faux positif).
- `cramped-padding` « clair », « section », « salle » (4) : fonds pleine largeur, retrait porté par `.wrap` (faux positif).
- Titres et marque en capitales (`.cap`) : signature du gabarit.

## Faits
Prix, horaires et menus comparés à `data/restaurants/coulisses-de-namur/donnees.json` : aucun écart, aucun fait corrigé.
À signaler : menus de Noël (retrait le 24/12, commande avant le 21) périmés à la date de la repasse ; année probable 2025 selon donnees.json.
