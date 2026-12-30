# ANTISLOP : kolanta / raw-skills (30/12/2026)

## Impeccable 4.13.20 sur `dist/kolanta/raw-skills/`
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 7 | 4 | 3 | 6 |
| après | 1 | 0 | 1 | 1 |

## Changements
- UI : surtitres « La carte », « La maison », « Venir », « Erreur 404 » retirés. La mention de l'enseigne passe sous le h1 de l'accueil.
- UI : libellés (`.label`, nom des menus, en-têtes de la matrice) en casse de phrase, espacement 0,02em (DESIGN.md mis à jour).
- Qualité : interlignage de `.fin__phrase` 1,25 à 1,3 ; initiales des jours au pied 12 px à 13 px.
- Texte : h1 carte (« du Tom Yum au homard » retiré), note des currys sans deux-points, question rhétorique de fin de carte supprimée.
- Texte : h2 « Se repérer au centre médical » ; 404 sans formule (« Cette page n'existe pas ») ; paragraphe de l'enseigne sans chute à deux-points.
- Texte : « les chefs combinent les techniques classiques avec une touche contemporaine » reprend les mots du site client (`data/restaurants/kolanta/dossier.md`).
- Faux contenu : aucun trouvé. Faits : aucun modifié.

## Gardés
- `low-contrast` 1,4:1 (#2a0e14 sur #5e1a27, 12 occurrences) : faux positif. Ce texte (jours d'ouverture) est posé sur l'arche SVG or, pas sur le bordeaux.
- Marque « KO LANTA » en capitales espacées : reprise de l'enseigne.
- Arche, plaques à double filet, pointes, matrice : signatures du DESIGN.md.
- Ombre de texte du h1 mobile (lisibilité) ; points médians des liens sociaux.
- Flèches : déjà en SVG inline.

## Contrôles
- Captures 1440 et 390 des 5 pages : site reconnaissable ; `scrollWidth` égal à la largeur ; aucun texte sous 13 px hors pied KYW (non mesuré).
- Palette, polices, mise en page et concept inchangés.
