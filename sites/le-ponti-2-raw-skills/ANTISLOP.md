# Anti-slop · Le Ponti 2 (raw-skills) · 01/01/2027

## Mesure Impeccable 4.13.20 (`--no-config`, dist/)
| | total | slop | quality | distincts (slop / quality) |
|---|---|---|---|---|
| Avant | 23 | 10 | 13 | 12 (4 / 8) |
| Après | 20 | 8 | 12 | 9 (2 / 7) |

## Changements
- Texte (10 reformulations) : « du début à la fin » retiré ; chute à deux-points (accueil, carte) ; questions rhétoriques des trois appels ; « Ce que l'on sert ici » → « À la carte » ; « où l'on vient pour » ; « Nous contacter » → « Téléphone et réservation ».
- UI : surtitre « La maison » au-dessus du h1 retiré ; capitales espacées des libellés (familles des signatures, têtes du tableau d'horaires) passées en casse de phrase ; italique synthétique de « du Ponti 2 » retiré (seul le romain est chargé).
- Qualité : survol des liens en or sur crème (3,1:1) passé en bordeaux, or clair sur fonds sombres (pire mesuré à 1440 : 6,0:1) ; lien actif de l'index survolé au téléphone en blanc sur bordeaux (règle CSS, non mesuré) ; interligne de l'adresse 1,15 → 1,3 ; heures insécables (F3-1) ; apostrophe courbe dans « repas d’entreprise » (F3-3) ; F3-10 traité.
- Faux contenu : aucun trouvé dans la passe. Aucun fait ajouté ni corrigé.

## Contrôles
Build et `verifier-livraison.mjs` (R19) passent. À 1440 et 390 : `scrollWidth` égal à la largeur sur accueil, carte, maison, infos ; planches relues, palette, polices, mise en page et arches inchangées.

## Signalements gardés
- `cramped-padding` (12) : faux positif, sections pleine largeur à tablier ; texte mesuré à 72 px du bord (1440) et 16 px (390).
- `cream-palette` (5) : crème du logo, palette protégée.
- `border-accent-on-rounded` (3) : repère de travée en arche (signature DESIGN.md).

## Gardés par choix
- « Ristorante italiano » et « restaurant italien à Jambes » en capitales espacées : reprise du logo (DESIGN.md, Deux voix).
- Numérotation I · II · III (travées déclarées), « Ce pont ne mène nulle part » (404 de marque), flèches SVG.

## Non traité
F3-2 et F3-4 à F3-9 de la revue 3 (mise en page, poids, og.png) : hors passe anti-slop.
