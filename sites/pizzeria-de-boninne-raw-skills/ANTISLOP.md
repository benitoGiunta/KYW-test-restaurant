# Anti-slop — pizzeria-de-boninne · raw-skills (30/12/2026)

## Impeccable 4.13.20 (dist/)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| Avant | 18 | 7 | 11 | 13 |
| Après | 15 | 5 | 10 | 10 |

## Changements
- Surtitres au-dessus des h1/h2 : retirés (infos, maison, carte, le nombre de plats passe dans le chapeau) ou placés sous le titre (sélection de la carte, trois parts de l'accueil).
- Capitales espacées : casse de phrase pour les libellés, la navigation, le badge « nouveau » et l'adresse du héros (interlettrage 0,08em retiré).
- Texte : « Ce que la maison sert en premier », « recettes de toujours » (triade), « Une table ce soir ? » (question rhétorique), « L'esprit de la maison », « Ce qui fait une Dolce Vita », « Ouvrez celle qui vous tente » remplacés par du concret ; « à table comme en cuisine » et la phrase de remplissage sur les réseaux retirées ; titre « Le four à bois, depuis 12 ans » reformulé (l'âge du four n'est pas sourcé) ; étape d'itinéraire sans répétition ; CTA de fin d'accueil avec le numéro.
- UI : flèches déjà en SVG, aucun caractère-icône, aucune boucle. Faux contenu : aucun trouvé.

## Gardé
- Étiquettes des cartouches et « BONINNE » du médaillon en capitales espacées : écho du lettrage du logo (DESIGN.md). Ailleurs, la ligne « étiquette en capitales espacées » de DESIGN.md › Typography n'est plus suivie.
- `repeating-stripes-gradient` ×5 : les huit coupes du médaillon (signature).
- `low-contrast` 1,1:1 : faux positif, chiffre romain clair posé sur la part tomate dessinée en `::before`.
- `cramped-padding` ×8 : faux positifs (fonds de section pleine largeur, contenu en retrait dans `.enveloppe` ; photo du médaillon), vérifié en captures.
- Lueur de braise, ombre de lisibilité du h1, numéros I à VIII, h1 « part par part » : identité déclarée.
- « Les gratinés passent quinze minutes au four » : sourcé (carte de donnees.json, 15 min, osso bucco 30 min).

## Contrôles
Build et `verifier-livraison.mjs` OK ; 0 débordement à 390, 800 et 1440 sur accueil, carte, infos, maison ; captures 1440 et 390 relues, site reconnaissable. Palette, polices, mise en page, pied KYW, noindex et mention inchangés.
