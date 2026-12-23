# Anti-slop, atelier-terroirs awwwards (23/12/2026)

Impeccable 4.13.20 (total / slop / distincts) : avant 24 / 5 / 11 ; après 21 / 5 / 10.

## Changements
- Texte (13 passages) : chapô d'accueil sans chute à deux-points ; « Une maison, cinq tables » devient « Dans la maison » ; question « Une table pour ce soir ? » devient « Réservez votre table » ; « au fil des saisons », doublon du comptoir, « nous vous répondons directement », 404, mentions « relevé(e)s le ».
- UI : titres du pied en casse de phrase (plus de capitales espacées) ; `--t-xs` 12 → 13 px ; interligne des noms de plats 1,1 → 1,3.
- Mouvement : la dérive sans fin du moulin (`motion/moulin.ts`) s'arrête après 4 s ; défilement et pointeur le relancent. DESIGN.md (« repos : un tour en 12 s », graine du logo) est à lire avec cette borne.
- Faux contenu : aucun trouvé. Faits corrigés : aucun.
- Contrôle : build, captures 1440 et 390 (accueil, carte, réservation, 404), aucun débordement.

## Signalements gardés
- `low-contrast` « gradient on a.lien / a.nav__l / a.appel__tel » : faux positif, le dégradé est le filet de 1-2 px sous le texte.
- `low-contrast` #e49d95 sur #e9ece8 (404) : faux positif, l'en-tête est en ton Poivre sur fond sombre (vu en capture).
- `repeating-stripes-gradient` : graduations horaires de la frise (données).
- Flèches de l'index, mot accent « Terroirs », « Sel & Poivre » géant, « Le moulin est vide. » : signatures de DESIGN.md.

## À traiter hors anti-slop
- Menu du moment « du 7 au 20 décembre 2026 » (accueil, carte) périmé ; sélection à emporter de la semaine du 11 décembre ancienne.
