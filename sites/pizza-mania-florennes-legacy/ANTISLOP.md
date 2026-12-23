# Anti-slop : Pizza Mania Florennes, variante legacy (23/12/2026)

Impeccable 4.13.20 : avant 6 (5 slop, 2 distincts), après 6 (5 slop, 2 distincts), tous gardés (voir plus bas).

## Changements
- Contact : triade « Appelez, passez ou commandez » remplacée par « Commandez en ligne ou par téléphone. »
- 404 : « La carte, elle, est toujours là. » remplacé par « Retournez à la carte pour choisir une pizza. »
- Mentions légales : chapô redondant retiré (marge ajoutée au-dessus de la liste).
- Panneau des rubriques : « 8 lignes » (terme de maquette) remplacé par « 8 choix ».

## Contrôles
- Survols au navigateur (1440) : aucun texte sous 4,5:1. Aucun débordement ni texte sous 13 px à 1440 et 390.
- Carte comparée à `donnees.json` : seules des coquilles corrigées (œuf, amande, hachée, prosciutto…).

## Signalements gardés
- `cream-palette` (×5) : palette Halftone protégée (DESIGN.md).
- `low-contrast` :hover 1,3:1 : faux positif (`.panel a:hover` passe le fond en encre ; mesuré au navigateur).
- Trame de points, grand chiffre Mini Mania, dégradé de fond des cadres photo : signatures ou fond de chargement.
- « 7 jours sur 7 » : conforme à `donnees.json` (17:30-22:00 chaque jour) ; Facebook indiquerait lundi-samedi.
- Extraits d'avis : mots des clients, non retouchés.
