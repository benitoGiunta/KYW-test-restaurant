# Anti-slop · les-potes-au-feu · raw-skills (01/01/2027)
## Mesure Impeccable 4.13.20 (`dist/les-potes-au-feu/raw-skills/`)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| Avant | 15 | 9 | 6 | 8 |
| Après | 8 | 5 | 3 | 2 |

## Texte (12 retouches)
- Accueil : ligne Michelin « Dans la sélection du … » ; « Envie d'offrir ? » devient « Pour offrir … ».
- Carte : chapô sans chute à deux-points ; « Passées par l'assiette » devient « Trois assiettes des Potes » ; « Le midi et les bons cadeaux » ; appel final sans deux-points.
- Les Potes : « passionnés » retiré de l'accroche (reprise du client, `donnees.json` → baseline) ; deux chutes à deux-points réécrites ; « rien qui se la raconte » (titre) et « cuisiner, et servir » réécrits.
- 404 : « Erreur 404 » passe du surtitre à la phrase.

## UI
- Surtitres retirés au-dessus des cinq h1 ; leurs règles CSS supprimées.
- En-têtes du tableau d'horaires et moments des formules en casse de phrase.
- Interlignage 1,3 : citation Michelin, noms de plats et de formules.
- Faux contenu : aucun trouvé. Faits : aucune correction.

## Signalements gardés
- `cream-palette` (5) : crème protégée par DESIGN.md.
- `cramped-padding` (3) : frise de la page Les Potes, filet de 2 px servant d'axe, sans retrait voulu.

## Gardé en cas de doute
- « 1er service » … « 4e service » en capitales espacées : signature déclarée (étiquette de service).
- « la pétillante Sara » et « qui ne se la raconte pas » (valeurs) : voix du client, sourcée.
- Flèches en SVG inline sur les CTA et liens externes.

## Contrôles
Build OK ; cinq pages à 1440 et 390 (390 → 800 → 390) : aucun débordement, aucune erreur de chargement ni de script.
