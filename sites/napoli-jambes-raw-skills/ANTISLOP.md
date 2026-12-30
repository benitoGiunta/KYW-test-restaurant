# Passe anti-slop : napoli-jambes / raw-skills

## Mesures Impeccable 4.13.20 (--no-config, dist)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 24 | 19 | 5 | 16 |
| après | 20 | 15 | 5 | 12 |

## Changements
- UI : 5 surtitres en capitales retirés (accueil x2, carte, maison, infos) ; « Téléphone » devient un titre en casse de phrase.
- UI : capitales espacées retirées des libellés (30 cm / 50 cm, légende de la carte, en-têtes d'horaires, avenue du plan).
- UI : ombres dures au survol remplacées par un changement de fond (boutons).
- Texte : question rhétorique de l'appel (accueil, carte), chute à deux-points (maison, carte), h1 en triade (infos),
  « la grande pour partager » (non sourcé) retiré. 9 textes réécrits.
- Qualité : libellé du plan à 320 px porté de 12 à 13 px.
- Faits : aucun changé. Le nombre de références, affiché au-dessus du h1 de la carte, passe dans le chapeau.

## Signalements gardés
- `cream-palette` (5) : palette protégée (DESIGN.md).
- `repeating-stripes-gradient` (5) : plis des ailes, matière déclarée au DESIGN.md.
- `italic-serif-display` (5) : italique d'accent des h1 en Bodoni, signature et police protégées.
- `cramped-padding` (5) : sections à fond perdu dont le contenu est dans `.enveloppe` ; rien de collé aux bords en capture.

## Contrôles
- Build OK ; captures 1440 et 390 (accueil, carte, infos, maison) : site reconnaissable, aucune erreur JS.
- 390 → 800 → 390 px sans débordement ; CTA mobile collant visible au premier écran.
