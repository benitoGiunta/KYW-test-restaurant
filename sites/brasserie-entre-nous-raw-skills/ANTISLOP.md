# ANTISLOP · brasserie-entre-nous raw-skills (01/01/2027)

## Mesures Impeccable 4.13.20 (dist/)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 5 | 0 | 5 | 4 |
| après | 5 | 0 | 5 | 4 |

## Changements
- UI : la ligne adresse passe sous le h1 de l'accueil (ce n'est plus un surtitre) ; interlettrage retiré ; ombre dure du bouton au survol remplacée par une ombre douce.
- Texte : chute à deux-points de l'accueil et de /maison/ réécrites, méta-descriptions de l'accueil et de /maison/ reformulées (« L'esprit de » retiré).
- Texte : question de fin de /carte/ passée en affirmation ; « un coup de fil » devient « Réserver par téléphone » ; « Le reste est sur la carte » devient « La carte complète » ; « Six sauces maison au même prix » ; « Le tartare en N façons ».
- Faux contenu : la 404 numérotait ses liens « page 1 » à « page 4 » ; remplacé par le contenu de chaque page.
- Qualité : aucun débordement à 390 et 800 px sur les 5 pages ; interligne de la ligne adresse porté à 1,3.

## Gardés
- `low-contrast` #ff6a5c sur #3f3f3f (3,7:1), les 5 signalements : faux positif. Mesuré au navigateur, ce texte fait au moins 36 px en gras sur les éléments relevés (seuil AA grand texte 3:1). Palette protégée.
- Signatures du DESIGN.md : bandeau, points de suite, trait de feutre, cercle au survol, rotation « feutre », sauces penchées, chiffre géant des tartares, vignettes penchées.
- Flèches SVG des CTA (`Fleche.astro`) : utiles, pas de glyphe Unicode.
- « Venir, du lundi au samedi » : titre de page composé, gardé en cas de doute.

## Faits
Aucun fait corrigé : adresse, horaires, téléphone, e-mail et carte de `src/donnees.json` comparés à `data/restaurants/brasserie-entre-nous/donnees.json`.
