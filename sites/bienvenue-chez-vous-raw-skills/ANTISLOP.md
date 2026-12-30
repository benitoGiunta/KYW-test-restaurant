# Anti-slop · bienvenue-chez-vous · raw-skills (30/12/2026)

## Mesure Impeccable 4.13.20 (`detect --json --no-config`)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 39 | 28 | 11 | 30 |
| après | 37 | 28 | 9 | 29 |

## Changements
- UI : surtitres en capitales espacées (accueil, carte) devenus une ligne sous le titre, en casse de phrase ; en-têtes du tableau horaire sans capitales.
- Qualité : interlignage 1,3 sur les noms d'escales, de box, les engagements et les jours ; liens de navigation (en-tête, pied) à 44 px ; sous-navigation mobile de la carte redescendue en conséquence.
- Texte (8 formules) : « Les quatre formules », « Les accords A, B et C », « Box et plats à emporter », « Réserver une table », « La maison de Cédric Delsaut », « Cuisine, service et cave », « Les engagements de la maison », 404 « Cette page est introuvable » ; chutes à deux-points et « Et aussi » réécrits.
- Faux contenu : aucun trouvé. Faits : aucun modifié.

## Gardés (DA protégée ou faux positifs)
- `italic-serif-display` (18) et `overused-font` (5) : Instrument Serif italique, voix d'affiche déclarée au DESIGN.md.
- `repeating-stripes-gradient` (5) : les chaînettes de l'enseigne (signature).
- `cramped-padding` (8) : sections à fond plein dont le `.wrap` porte la marge, et le SVG du plan ; rien de collé aux captures.
- `tight-leading` (1) et h2 de la citation à 1,1 à 390 px : titres display.
- Concept conservé : « La carte en escales », « Le voyage d'octobre », volutes numérotées (les escales sont un ordre réel), carte d'invitation inclinée.
- `overflow-x: clip` sur `body` conservé : mesuré sans lui, aucun débordement à 390 et 1440 px.

## Contrôles
Build OK ; captures 1440 (accueil, carte, maison) et 390 (les 5 pages) reconnaissables ; aucun texte sous 13 px ; `noindex` et pied KYW inchangés.

## À signaler (non corrigé)
- « Les Saveurs du Mois » est daté d'octobre 2026 (donnees.json) : périmé au 30/12/2026, carte à demander au restaurant.
- `verifier-livraison.mjs` réclame `og.png` et refuse `og.jpg`, alors que le site utilise `og.jpg` : script à aligner.
