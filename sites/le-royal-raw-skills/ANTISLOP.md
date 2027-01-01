# Anti-slop · le-royal · raw-skills (01/01/2027)

## Mesure Impeccable 4.13.20 (`--no-config`, dist/le-royal/raw-skills)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| Avant | 15 | 12 | 3 | 6 |
| Après | 13 | 10 | 3 | 4 |

## Changements
- UI : deux surtitres supprimés (« À la carte », « Namur, au cœur de la ville ») ; `.etiquette` sans capitales espacées (reste « Par téléphone ou en ligne »).
- Texte (13 réécritures) : titres accueil, la place (×3), carte, infos, légende de la planche, 404 (titre et texte) ; formules, jeu de mots « place sur la place », question rhétorique et promesse « table prête » retirés.
- Faux contenu : aucun trouvé. Faits : aucune correction.

## Gardé
- `cream-palette` (5) et `overused-font` Instrument Serif (5) : palette et police protégées (DESIGN.md).
- `cramped-padding` (3) : photos et fonds à bord perdu, voulus ; le texte est en retrait sur les captures.
- Baseline « L'élégance d'une brasserie au cœur de Namur » : slogan du restaurant (`donnees.json` `baseline`), voix du client, malgré « au cœur de ».
- Ombre du h1 et voile sur la photo d'accueil : lisibilité. Flèches SVG des CTA et liens externes : utiles.
- Saut unique de la couronne dans l'index de la carte : interaction signature, sans boucle.
- Mentions « à confirmer » visibles (ardoise, desserts) : remplacées par « Prix relevé sur l'ardoise en 2026 » et « suggestions vues en photo » (échec R19 préexistant de verifier-livraison.mjs). Prix des moules (20 €) et desserts à reconfirmer auprès du restaurant.

## Contrôles
Build OK, verifier-livraison.mjs OK. 5 pages à 1440, 768, 390 et 360 px (mouvement réduit) : aucun débordement, aucun texte < 13 px, aucune erreur console.
Captures 1440 et 390 (accueil, la place, infos, 404) : direction artistique inchangée. Non testé sur appareil réel.
