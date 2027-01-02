# Anti-slop · le-mechoui raw-skills (02/01/2027)

## Mesures (impeccable 4.13.20, dist/le-mechoui/raw-skills/)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| Avant | 9 | 6 | 3 | 3 |
| Après | 8 | 5 | 3 | 2 |

## Changements (texte, plus un sur-titre retiré)
- Accueil : « Du grill au tajine, cinq plats de la carte » → « Cinq plats de la carte et leurs prix » ; « halal, généreusement servi » → « halal, sur toute la carte » ; « Un couscous pour ce soir ? » → « Commander votre couscous » ; chute à deux-points de l'appel réécrite.
- Carte : h1 → « Sept rubriques et leurs prix » ; sur-titre « Couscous composés » retiré ; « Votre choix est fait ? » → « La commande se fait en ligne ».
- Avis : « Ce qu'en disent ceux qui commandent » → « Notes publiques et avis de clients » ; « Et, plus brièvement » → « Des avis plus courts » ; « À votre tour de goûter. » → « La carte se commande en ligne ».
- Faux contenu : aucun trouvé. Faits, prix, horaires et avis cités inchangés.

## Signalements gardés
- `cream-palette` (5) : chaux #f4eee4, palette protégée (DESIGN.md, R9).
- `cramped-padding` (3) : `li.piece`, pièces de la broche à hauteur fixe, texte centré en flex (faux positif, signature).

## Gardé volontairement
- Étiquettes en capitales espacées et filet à pique (signature « Enseigne », reprise du logo), dont « Cent pour cent » dans le h2 d'accueil.
- Grain et lueur radiale des sections Braise (matière déclarée), icône Pique SVG, « Cette pièce a glissé de la broche » (404, concept).

## Contrôles
- Build et `verifier-livraison.mjs` OK. Captures 1440 et 390 de l'accueil, de la carte et des avis : palette, polices et mise en page conservées (prises avant la dernière retouche d'une ligne sur l'accueil).
- Débordement horizontal nul à 1280 et 390 → 800 → 390.
- Non refait : contraste, clavier, Firefox et Safari (aucun changement de style).
