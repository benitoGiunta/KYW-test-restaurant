# Anti-slop · le-servais legacy (23/12/2026)

Impeccable 4.13.20 : avant 7 signalements (7 slop, 1 distinct) ; après identique (7 slop, 1 distinct).
DA inchangée : palette Overprint, Anybody / Archivo / Archivo Narrow, surimpression orange, photos en une encre.

## Changements
- Texte (accueil, carte, carte cadeau, événements) : « au cœur de Namur », « Ce qui se prépare », « ce qui se passe »,
  « Offrir un moment », « Du sharing food à la brasserie » et l'énumération du bloc téléphérique réécrits.
- Événements : deux phrases qui répétaient leur titre ou la date retirées ou raccourcies.
- Horaires : l'intro ne redit plus la cuisine (elle omettait la fermeture à minuit le vendredi et le samedi) ;
  la ligne « Cuisine sans interruption de … » porte l'information complète.
- UI : aucun changement (pas d'eyebrow, de flèche, de boucle ni de dégradé décoratif ; 0 texte < 13 px, pas de débordement à 390 et 1440).

## Signalements gardés
- `cream-palette` (7 pages) : papier gris du thème, palette protégée.
- Grandes capitales des titres et de la nav : échelle typographique déclarée dans DESIGN.md.

## Faits
- Corrigé : horaires cuisine de l'intro (donnees.json, `horaires_cuisine`).
- Bolo à 12 € : `donnees.json` dit « (menu enfants) », mais le PDF cuisine (`site-actuel/…06da….pdf`, p. 2) place
  l'encadré « Mardi spaghetti » sous les pâtes adultes. Le site suit le PDF ; donnees.json est à corriger.
