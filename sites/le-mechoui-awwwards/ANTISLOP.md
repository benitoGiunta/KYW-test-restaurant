# Anti-slop : le-mechoui awwwards (23/12/2026)

Mesure Impeccable 4.13.20 (total / slop / défauts distincts) : avant 2 / 0 / 2 ; après 2 / 0 / 2.

## Changements
- Texte : questions et slogans remplacés par des phrases factuelles (accueil, carte, 404, à propos).
- Faux contenu : la section « L’histoire de la maison », sans histoire, devient « Nous trouver » (adresse, plan).
- Libellé « Réserver » → « Commander » (menu, pied, titre) : aucune réservation de table en ligne n’existe.
- Mobile : titre « Commander » réduit pour ne plus être rogné à 390 px.
- Mouvement : la rotation de repos de la pique (`motion/broche.ts`) s’arrête en moins de 5 s ; le défilement la relance.

## Faits (source : data/restaurants/le-mechoui/donnees.json et dossier.md)
- Avis coupé sans marque : « … » ajouté, date « janvier 2026 » ; ponctuation du second avis rétablie (`extraits_avis`).
- Ligne fixe et « terrasse et jardin » : non confirmés, désormais attribués (annuaires, resto.be).
- Vérifiés : 59 plats, 14 couscous, 6 tajines, prix de 2 à 25 € (mêmes 59 valeurs), 752 avis à 5/5. Aucun allergène affiché.

## Signalements gardés
- `tight-leading` 0,95 (.statement, accueil) : phrase en corps de titre display, interlignage du système.
- `undersized-ui-text` 6,4 px « à 25 € » : faux positif, mesuré à 17,6 px (390) et 39,9 px (1440).
- Pied KYW à 12 px : composant partagé `packages/kyw-footer`, hors périmètre.
- Pique, losanges, « pièces », carte « 17-18 » : signatures du concept.
