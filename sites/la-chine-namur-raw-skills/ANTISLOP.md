# Passe anti-slop · la-chine-namur / raw-skills (30/12/2026)

## Mesure Impeccable 4.13.20 (`detect --no-config` sur `dist/`)
| | Total | Slop | Quality | Défauts distincts |
|---|---|---|---|---|
| Avant | 14 | 13 | 1 | 10 |
| Après | 6 | 5 | 1 | 2 |

## Changements
- UI : 9 surtitres retirés au-dessus des titres (8 signalés, plus « Depuis 2000 à Namur », repris dans le paragraphe).
- UI : `.etiquette` passe des capitales espacées à la casse de phrase (libellés du pied, cadran, filtre, réservation).
- UI : le glyphe « ● » (piquant) est remplacé par une pastille CSS de même couleur.
- UI : plan SVG, « Chaussée de Louvain » en casse de phrase, corps porté de 18 à 26 (lisible à 390 px).
- Texte : deux titres en question deviennent « Réserver une table ou commander à emporter » et « Réserver ou commander à emporter ».
- Texte : « Une famille, deux maisons » devient « La maison de la famille Chen » ; la chute de la 404 est réécrite.
- DESIGN.md : interlettrage des étiquettes retiré, typographie mise à jour.
- Faux contenu : aucun trouvé dans les textes repris. Faits : aucun ajouté ni corrigé.

## Gardés
- `cream-palette` (5) : papier `#F7F1E8` de la palette déclarée, DA protégée.
- `cramped-padding` « plan » (1) : faux positif, la route du dessin SVG va volontairement jusqu'au bord.
- « Une carte qui tourne comme le plateau de verre » : énonce le concept.
- « Ce numéro n'est pas à la carte » (404) : reprend la numérotation des plats.
- Flèches SVG des CTA et liens externes, Plateau, Couronne, Jeton, Rebord, Nappe : inchangés.
- Capitales espacées : le logo les porte, l'image du logo n'est pas modifiée.

## Contrôle
Build OK. 5 pages capturées à 1440 et 390 px (mouvement réduit) : `scrollWidth` égal à la fenêtre partout.
Palette, polices, mise en page inchangées ; pied KYW, `noindex` et mention « Maquette KYW » présents. Non commité.
