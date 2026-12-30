# Anti-slop : cote-meuse · raw-skills (30/12/2026)

Impeccable 4.13.20 sur `dist/cote-meuse/raw-skills/` :

| | total | slop | quality | défauts distincts (slop + quality) |
|---|---|---|---|---|
| avant | 25 | 19 | 6 | 18 (12 + 6) |
| après | 16 | 11 | 5 | 9 (4 + 5) |

## Changements
- UI : surtitres retirés (404, La carte, Infos & accès, Accès, En cuisine, Menu de fête, Le BelRive en coupe, Le bateau) ; date de carte passée sous le titre du menu ; « Réserver ou poser une question » devient le titre visible de la section contact ; repère « Au pied de l'Enjambée » en casse de phrase.
- Texte : « Entrée, plat, dessert : le menu du bord », « Votre table vous attend », la triade des ponts, « Un groupe, une réunion, une fête : … », « authentique et sincère » et la chute de la 404 réécrits. Aucun fait ajouté.
- Qualité : citation de presse à 1,3 d'interligne ; à 390 px, navigation, liens du pied et liens isolés agrandis à 44 px ; chapeau de la page bateau replacé sur une seule rangée.
- Faux contenu : aucun trouvé.

## Signalements gardés
- `cream-palette` (2) : palette protégée (crème du logo, toile du pont).
- `repeating-stripes-gradient` : bastingage, composant déclaré dans DESIGN.md.
- `kicker-above-heading` « Jours de service » : repère de pont (signature) ; le h2 est masqué.
- `cramped-padding` (5 sections) : le retrait est porté par `.cadre` ; rien de collé sur les captures 1440.
- Capitales espacées gardées sur l'accroche de l'accueil, les repères de pont et les rubriques de la carte : écho du logo, déclaré dans DESIGN.md.

## Contrôles
Build OK ; captures 1440 et 390 des 5 pages ; 390, 768, 1440 sans débordement ni erreur JS, aucun texte sous 13 px. Palette, polices, mise en page et concept inchangés.
