# ANTISLOP : Le Myconos, portfolio (23/12/2026)

Impeccable 4.13.20 : 77 signalements (52 slop, 28 défauts distincts) avant ; 34 (20 slop, 20 distincts) après.

## Texte
« au cœur du vieux Namur » (baseline, méta, terrasse), « cadre familial et authentique », titre en triade
« Simple, frais et familial » (devenu « Cuisine fraîche, en famille »), chutes à deux-points (carte, réservation, méta),
404 répétitive, slogan du héros.

## UI
- Surtitres retirés (La maison, Le menu, Ils en parlent, Horaires, Erreur 404) ; libellés en casse de phrase.
- Bandeau d'état fixe (état seul à 390 px) ; soleil et badge sans rotation ; flottement des objets joué une fois.
- Rebonds retirés hors héros et boutons (table, nav, plats, tirages) ; `--t-xs` 13 px ; interligne des avis 1,35.

## Qualité
- Rail mobile de la table affiché en double sur desktop : masqué.
- Manifeste à 390 px : parasol réduit et remonté pour ne plus couvrir le titre.

## Signalements gardés
- `italic-serif-display` : italique d'accent des titres (DA). `cream-palette` : palette du DESIGN.md.
- `bounce-easing` (1) : remplissage des boutons, « Verbe : rebondit (hero et boutons) » déclaré au DESIGN.md.
- `low-contrast` / `gray-on-color` : remplissage `::before` au repos et lecture statique ; aucun écart mesuré au navigateur.
- `cramped-padding` : sections pleine largeur dont le contenu est dans `.wrap`.
- Texte circulaire du badge en capitales (dessin) ; pied KYW à 12 px (`packages/`, hors périmètre).

## Faits
Aucune correction : horaires, fermetures, adresse et téléphone concordent avec donnees.json.
