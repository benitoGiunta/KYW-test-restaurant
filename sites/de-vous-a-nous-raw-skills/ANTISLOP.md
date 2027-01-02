# Anti-slop · De Vous à Nous (raw-skills), 2027-01-01

Mesure Impeccable 4.13.20 (`--json --no-config` sur `dist/de-vous-a-nous/raw-skills/`) :

| | total | slop | quality | distincts (antipattern + snippet) |
|---|---|---|---|---|
| Avant | 19 | 17 | 2 | 15 |
| Après | 7 | 5 | 2 | 3 |

## Changements
- UI : 9 kickers au-dessus des h2 retirés ; l'équerre d'or (signature) reste, seule (`Angle.astro`, `.angle--nu`).
  Kicker « Sur réservation » de l'appel d'accueil retiré. Titres de colonnes du pied et en-têtes du tableau des
  services passés en casse de phrase. `DESIGN.md` mis à jour (angle d'or sans libellé).
- Texte (Avoid AI Writing FR), 7 réécritures : « Des produits frais de Rungis », « Réserver une table rue de Grand
  Bry », « Réserver par téléphone » (au lieu d'une question rhétorique, p raccourci), « Une carte selon les
  arrivages », chapeau de La maison (répétition « cuisine »), « Réserver avant de venir ».
- Faux contenu : aucun trouvé. Faits corrigés : aucun (aucune incohérence repérée avec `donnees.json`).

## Signalements gardés
- `cream-palette` (5 pages, 1 distinct) : papier de la page intérieure, palette protégée du DESIGN.md.
- `cramped-padding` `.scene` : photo du héros à fond perdu, voulue.
- `cramped-padding` `svg.plan` : faux positif (le plan a ses marges internes).
- Hors détecteur, gardés : numéros 01-05 de l'index de la carte et fil courant en capitales espacées (signatures
  déclarées) ; capitales des boutons et de la navigation (voix d'affiche).

## Contrôles
Build OK. Accueil, carte, maison, infos à 1440 et 390 (captures regardées) ; 390 → 800 → 390 sans débordement, aucune
erreur JS ni réponse 4xx. Palette, polices, mise en page et concept inchangés. Le blanc sous l'ardoise sur la capture
mobile pleine page de la carte est une image différée (vérifiée : chargée, 350 × 233).
