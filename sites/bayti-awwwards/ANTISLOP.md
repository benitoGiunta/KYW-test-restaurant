# Anti-slop : bayti, awwwards (23/12/2026)

Impeccable 4.13.20 (`dist/bayti/awwwards/`) : avant 37 (15 slop, 17 distincts), après 34 (14 slop, 14 distincts).

## Changements
- Texte (10 passages) : chute « La rue s’arrête là où commence votre table » retirée, « Le Moyen-Orient pour l’âme, l’Europe pour la touche », question rhétorique (réservation), 404, « Toute la carte » → « Voir toute la carte ».
- Libellés : surtitre « Traiteur événementiel » passé dans le paragraphe ; sur la carte, numéro de porte et horaires sous les h2 ; capitales espacées retirées (`.xs`, titres du pied, régimes) ; points médians des régimes → virgules.
- Qualité : `--t-xs` 12 → 13 px, citation interlignée à 1,3, titres du pied h3 → h2, bouton « Menu » 44 px de large.
- Mouvement : l’écoulement des pavés du fil s’arrête après 4,5 s (plus de boucle sans fin) ; le fil suit toujours le défilement.
- Faux contenu : aucun. Faits : aucun modifié. Aucun « à confirmer » affiché.

## Signalements gardés
- `italic-serif-display` (9) : italique Zodiak d’enseigne, signature déclarée.
- `low-contrast` blanc sur #e3e9e1 (5) : faux positif, `#fil` en `mix-blend-mode: difference`.
- `gray-on-color` (12) : #a9bdb5 sur #164240, palette « carreau », contraste AA.
- `repeating-stripes-gradient` (5) : pavés du fil (signature). `cramped-padding` (2) : filet `.rue__fil` de la rue.
- Capitales gardées : plaque d’émail « Rue du Pont » et libellé du fil. 01 à 08 : numéros réels des services.
- Titres « X, Y en italique » et baseline du client gardés (concept). Extrait d’avis réel cité tel quel.

## Hors périmètre
- Mention du pied KYW à 12 px (`packages/kyw-footer`).
- `DESIGN.md` point 36 (repos continu du fil) : désormais limité à 4,5 s ; une mesure `idleMotion` tardive le verra immobile.
