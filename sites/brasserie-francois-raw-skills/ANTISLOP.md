# ANTISLOP · brasserie-francois · raw-skills (30/12/2026)

## Mesures (Impeccable 4.13.20, `dist/brasserie-francois/raw-skills/`)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 17 | 5 | 12 | 10 |
| après | 17 | 5 | 12 | 10 |
Aucun signalement restant n'est un tell à retirer (voir ci-dessous) : les corrections portent sur ce que le détecteur ne voit pas.

## Changements
- Texte (15) : métaphores et slogans (« Ce qui arrive sur la nappe », « Une banquette, des verres, Paris à Namur », « Cette table n'est pas dressée »), « au cœur de », chutes à deux-points, question rhétorique, « peu de restaurants peuvent montrer » (invérifiable), virgule mal placée dans la méta de la carte.
- UI : numéros 01-05 décoratifs retirés des pastilles (l'anneau reste, survol inchangé), liste `ol` devenue `ul`.
- Qualité : 404, espace entre le bouton et le lien.
- Faux contenu : aucun trouvé. Flèches : déjà en SVG `currentColor`, sur des CTA et liens, gardées.

## Signalements gardés
- `kicker-above-heading` (5) : le Ruban « Namur » est la signature déclarée dans DESIGN.md (il signe chaque rubrique). Capitales espacées Oswald : typographie `label` déclarée, reprise du logo.
- `cramped-padding` (11) : faux positif, fonds pleine largeur dont le contenu est en retrait par `.conteneur` (captures 1440 et 390).
- `undersized-ui-text` (1, « Brasserie » 9,92px) : faux positif (0.62em sous clamp) ; au navigateur, aucun texte sous 13px à 390 et 1440.

## Contrôles
Build OK ; 5 pages à 1440 et 390 : aucun débordement, aucune erreur JS ; palette, polices, mise en page et concept inchangés.

## À noter
- Faits inchangés. Les mentions « 75 € / 50 € jusqu'au 31 décembre 2026 » dépendent de la date du build : reconstruire à partir du 01/01/2027.
