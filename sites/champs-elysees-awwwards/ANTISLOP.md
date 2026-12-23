# Anti-slop : champs-elysees awwwards (23/12/2026)

## Mesure Impeccable 4.13.20
| | total | slop | défauts distincts |
|---|---|---|---|
| Avant | 42 | 1 | 9 |
| Après | 28 | 1 | 8 |

## Changements
- Texte : colons, triades, « maison fait le reste », « lignes », « bières de caractère » retirés (accueil, histoire, réservation, carte, méta).
- UI : pastille du statut retirée ; libellés du rail, du pied et du menu de fêtes en casse de phrase.
- Qualité : `--t-xs` 12 → 13 px, horloge mobile à 13 px, retrait de 0,5 rem avant le trait des heures, « 22 h » insécable dans le titre.

## Faits corrigés (data/restaurants/champs-elysees/donnees.json)
- « Momo et Teresa, ensemble depuis les débuts » et « Depuis le 13 juillet 1984, Momo et Teresa tiennent la salle » : Teresa a rejoint la maison quelques mois plus tard (champ `histoire`).
- « De 11 h à 22 h, sans fermer » (méta) : le dimanche ferme à 16 h.

## Gardés
- `gray-on-color` (15) : encre secondaire de la palette sur le sol du soir, contraste AA.
- `low-contrast` au survol (8) : remplissage en `::before` masqué au repos (faux positif).
- `low-contrast` 3,7:1 : accent de la palette sur le titre géant « Élysées » (grand texte, seuil 3:1).
- `cramped-padding` « sec » (3) : sections qui prolongent le même sol.
- `tight-leading`, `flat-type-hierarchy` : titres display et petits libellés, échelle protégée.
- Heures en colonne, horloge et trotteuse au repos (arrêtée par toute entrée, immobile en mouvement réduit), « 1984 » en accent, 404 « 149 » : signatures de DESIGN.md.

## Signalé, non modifié
- `tokens.css` : chemins de polices codés en dur (`/champs-elysees/awwwards/fonts/`).
- Horloge affichée à 390 px (site.css, media mobile) alors que DESIGN.md la dit masquée : non modifié.
