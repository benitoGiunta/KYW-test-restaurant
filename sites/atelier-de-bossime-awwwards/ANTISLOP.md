# Anti-slop : atelier-de-bossime, variante awwwards (23/12/2026)

## Mesures (impeccable 4.13.20, dist)
- Avant : 11 signalements (0 slop, 11 quality), 7 défauts distincts.
- Après : 10 signalements (0 slop, 10 quality), 6 défauts distincts.

## Changements
- Texte (10 passages) : tournure « pas X » (mur d'assiettes), triade et chute (chapô Histoire), chutes à deux-points
  (carte, Histoire, réservation, 404), « aux portes de » (pied), affirmation « le plus simple » (téléphone).
- UI : le balancement autonome des accents s'arrête 5 s après l'arrivée sur la page (vérifié : `--vent` à 0 à 6 s) ;
  le suivi du pointeur reste.
- Qualité : image d'aperçu de la carte avec un `src` (GIF vide) au lieu d'aucun.
- Faux contenu : aucun trouvé.

## Fait neutralisé
- Lunch 2 services : « puis deux plats » retiré. `donnees.json` et la page carte du client écrivent « trois plats »
  pour le lunch (2 et 3 services confondus) : nombre à confirmer auprès de la maison.

## Signalements gardés
- `tight-leading` 1,02 (×5) : phrase de pied en corps display (titre), hors règle des 1,3.
- `undersized-ui-text` 5,12 px (×4) : faux positif, unités en `em` ; mesuré 26,5 px à 1440 et 13,3 px à 390.
- `cramped-padding` « trois » : faux positif, scène collante pleine hauteur (mise en page protégée).
- Signatures gardées : accents corail, mot « bossimé » géant, rangs « Premier accent », h1 « Une par accent ».

## Vu, non traité (antérieur)
- Accueil, bureau : le « « » en retrait de la devise paraît rogné à gauche (`.devise__phrase`, lignes découpées).
