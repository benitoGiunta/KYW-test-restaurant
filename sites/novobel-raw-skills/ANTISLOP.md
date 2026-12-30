# Anti-slop · Novobel raw-skills (30/12/2026)

Impeccable 4.13.20 sur `dist/novobel/raw-skills/` : **avant 24** (slop 23, quality 1, 14 défauts distincts), **après 13** (slop 12, quality 1, 3 distincts).

## Changements
- UI : surtitres retirés des six titres de tête (Plaque) et des cinq sections ; numéros 01 à 04 retirés (accueil, métier).
- UI : libellés en casse de phrase, sans capitales espacées (`.etiquette`, nom de rue du plan) ; `DESIGN.md` mis à jour.
- Texte : « une nouvelle vie » devient « Quatre bâtiments rénovés » ; « Votre bâtiment est le prochain ? » devient « Confiez-nous votre bâtiment » ; deux autres questions passées en phrases (accueil, contact).
- Texte : « Nous gérons aussi votre projet » devient « Gestion de votre projet » ; 404 « Cette page n'existe pas » ; méta-descriptions accueil et métier en phrases.
- Qualité : le nom de rue n'est plus coupé sur le plan à 320, 360 et 390 (R-12 de REVUE-2).
- Faux contenu : aucun trouvé. Aucun fait modifié.

## Signalements gardés
- `cream-palette` (6) : plâtre #F2F0EB, palette protégée (murs rénovés de la photo 09).
- `repeating-stripes-gradient` (6) : Trame isométrique, signature déclarée dans `DESIGN.md`.
- `cramped-padding` (1) : la bande de rue du plan déborde volontairement du cadre.
- Gardés aussi : ombre pleine des marches du métier (extrusion, concept), filet jaune, flèches en SVG, baseline du client.

## Contrôles
- Build, captures 1440 et 390 des six pages : palette, polices, mise en page et concept inchangés.
- Aucun débordement horizontal (six pages ; 320, 360, 390, 768, 800, retour 390, 1280).

## Restes (hors anti-slop)
- Findings F3 de REVUE-2 non liés à l'anti-slop (CTA sous le pli, petit cube, `twitter:card`).
- Novobel n'est pas un restaurant : à trancher par la session mère.
