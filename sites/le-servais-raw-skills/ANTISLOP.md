# Passe anti-slop · le-servais-raw-skills (01/01/2027)
## Mesure Impeccable 4.13.20 (dist copié sous `le-servais/raw-skills/` pour que le CSS soit lu)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 8 | 6 | 2 | 4 |
| après | 8 | 6 | 2 | 4 |
Aucun changement de chiffre : les 4 signalements sont gardés (ci-dessous). La passe est surtout manuelle (texte).
## Texte (Avoid AI Writing FR)
- Accueil : « Du premier café au dernier verre » devient « La journée au Servais » ; « Une table pour ce soir ? » devient « Réserver une table » ; triade « une pression, un repas, une grande tablée » réécrite ; chute à deux-points du chapeau retirée ; « Découvrir le lieu » devient « Voir le lieu et la Verrière ».
- Lieu : h1 « Un bar de quartier… » devient « Bar et brasserie au pied du téléphérique » (« de quartier » absent de donnees.json) ; triade « Un comptoir, une terrasse, une Verrière » retirée ; « Des voisins dans l'assiette et dans le verre » devient « Les producteurs de la carte » ; « On en a parlé » devient « Dans la presse ».
- Carte : chapeau « Du croissant… au shaker… : » réécrit ; « Trois raisons de passer » devient « Les rendez-vous de la semaine ».
- Venir : « Un coup de fil ou… » devient « Réserver par téléphone ou en ligne ».
## Faits corrigés
- Venir, description du cadran (lecteurs d'écran) : cuisine « de 11 h 30 à 22 h » complétée par « minuit le vendredi et le samedi » (`cuisineLigne` de `src/data.js`, déjà affichée sur la page).
## UI, faux contenu, qualité
- Rien à changer : flèches déjà en SVG, aucune boucle infinie, ni rebond, ni `outline: none` ; pas de faux avis ni de formulaire.
- Contrôle navigateur (5 pages, 1440 et 390 → 800 → 390) : aucun débordement, aucun texte HTML sous 13 px, aucune erreur JS. Build OK.
## Signalements gardés
- `cream-palette` (5 pages) : palette protégée (DESIGN.md).
- `border-accent-on-rounded` : faux positif, la règle mobile `.formules li` pose `border-top` avec `border-radius: 0`.
- `cramped-padding` (`.assiette`, `.scene`) : composition voulue (photo à fond perdu, disque masquant son image) ; rien de serré sur les captures.
## Gardé en cas de doute (identité)
- Capitales espacées (voix d'affiche de l'enseigne, déclarée dans DESIGN.md), lettrage en arc, « Bar-brasserie » dans le h1, « Rien dans cette assiette » (404), h2 « Des boulets, des croquettes et des pancakes » (trois plats réels, R13).
## À signaler (non traité, graphisme)
- Le cadran de Venir trace la cuisine jusqu'à 22 h seulement, sans la prolongation du vendredi et du samedi.
