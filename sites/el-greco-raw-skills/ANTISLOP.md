# Anti-slop · el-greco · raw-skills (28/12/2026)

## Mesures Impeccable 4.13.20 (`detect` sur dist/el-greco/raw-skills/)
| | total | slop | distincts |
|---|---|---|---|
| avant | 41 | 28 | 26 |
| après | 36 | 25 | 21 |

## Changements
- UI : surtitres retirés au-dessus des titres (accueil, carte, 404) ; libellés en casse de phrase, sans capitales espacées.
- Texte : « Cuisine grecque familiale » déplacé dans le chapô d'accueil ; « Une table ce soir ? » et « Goûter tout cela sur place » deviennent « Réserver une table » ; « Passer la porte du 22 » devient « Venir au 22 » ;
  « Avant de prendre la route » devient « Appeler avant de venir » ; « Pour réserver, un numéro » devient « Réserver par téléphone » ; chutes à deux-points réécrites (carte, 404) ; méta-description de la maison.
- Qualité : interligne de la grande citation 1,15 → 1,3 ; guillemet fermant rendu insécable (il passait seul à la ligne à 390 px).
- Faux contenu : aucun trouvé. Aucun fait modifié.

## Signalements gardés
- `italic-serif-display` (15), `overused-font` (5) : Instrument Serif italique, signature déclarée dans DESIGN.md.
- `cream-palette` (5) : fond chaux, palette protégée.
- `low-contrast` blanc sur chaux (10) : faux positif, le texte est posé sur l'image du lavis (vérifié sur les captures).
- `low-contrast` « 1986 » eau sur chaux (1) : chiffre décoratif `aria-hidden` déclaré au DESIGN.md ; l'année figure en clair dans la citation juste dessous.
- Flèches ↗ des liens externes : signalement fonctionnel voulu (R16).
- Citation « avec passion et fierté » : texte du client, gardé tel quel.

## Contrôle
Rebuild ; captures 1440 et 390 des 5 pages avant la dernière retouche des guillemets : site reconnaissable, aucun débordement horizontal.
