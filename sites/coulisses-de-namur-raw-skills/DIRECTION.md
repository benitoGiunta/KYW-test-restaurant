# DIRECTION — Les Coulisses (Floreffe) · raw-skills

Méthode : skill `website-art-direction` (copiée dans ~/.claude/skills), audit des preuves visuelles seulement ; les faits viennent de `donnees.json`.

## Audit
### Observations (preuves)
- `photos/logo5-01.png` : logo calligraphique à la plume large, bordeaux #970000, lettres effilées, « l » très haut.
- `photos/lescoulisses-08.jpg` : une ardoise noire bleutée (#15161d) dans un cadre de bois rouge-brun (#82311c), posée sur un chevalet, le nom écrit à la craie en cursive scolaire, derrière une vitre (reflets).
- `photos/lescoulisses-00-table-verres.jpg` (2048 px, seule grande photo) : table dressée, verres à vin, chevalet de table noir « Les Coulisses », lumière de fenêtre et lampes jaunes, mur gris clair (#c0c0c0), set de table taupe (#85705d).
- `photos/b2.jpg`, `lescoulisses-06.jpg`, `b6.jpg` : salle à murs rouge/mauve, cubes rouges et crème, tableaux abstraits, comptoir (petites photos, 400 à 760 px).
- `site-actuel/desktop-haut.png` : WordPress sombre, hero plein écran sur la même table, logo blanc, police à chasse fixe, pop-up de déménagement.
- Données : « Menu des Artistes en 3 actes / 4 actes », nom « Les Coulisses », carte très longue (≈ 240 lignes dont 145 vins sans prix publiés).
### Hypothèses
- Toutes les photos montrent l'ancien local de Namur (index.json) : elles servent d'ambiance et de mémoire, jamais de « salle actuelle ».
- Le vocabulaire de scène (coulisses, artistes, actes) est voulu par la maison : on peut l'utiliser pour nommer les rubriques sans rien inventer.

## Trois directions (chacune sur un objet réel)
1. **L'ardoise au cadre de bois** (`lescoulisses-08.jpg`) — cadre bois rouge-brun + ardoise bleu-noir + cursive à la craie. Système : cadre d'ardoise, trait de craie, pied de chevalet, poussière de craie. La carte devient une ardoise lisible (craie sur noir, contraste élevé).
2. **Le trait de plume du logo** (`logo5-01.png`) — pleins et déliés bordeaux sur fond clair, le « l » vertical comme réglure. Système : réglure verticale, pleins/déliés en séparateurs, initiales. Risque : système décoratif, peu de composants ; une calligraphie « restaurant » générique si on la sort du logo.
3. **Le chevalet de table** (`lescoulisses-00-table-verres.jpg`) — porte-carte noir en plexiglas posé entre les verres. Système : cartes inclinées, reflets. Risque : objet petit et flou dans la photo, peu lisible comme composant ; trop proche d'un gabarit « menu card ».

Éliminée pour généricité : une direction « rideau de théâtre rouge » (aucun rideau dans les photos : invention, valable pour tout lieu nommé « scène »).

## Choix motivé
| Critère | 1 Ardoise | 2 Plume | 3 Chevalet |
|---|---|---|---|
| Singularité (objet propre au lieu, porte le nom) | fort : l'ardoise porte « Les Coulisses » à la craie | moyen | faible |
| Faisabilité avec les photos (1 grande, 11 petites) | fort : petites photos posées sur l'ardoise comme des affichettes | moyen | faible |
| Lisibilité de la carte (240 lignes) | fort : craie sur noir, AA large | moyen | moyen |
| Système de composants (R1) | 5 composants | 2 | 2 |

**Retenue : 1, « L'ardoise des Coulisses ».** Concept en une phrase : *chez Les Coulisses, ce qui se joue en salle s'écrit à la craie sur une ardoise encadrée de bois* (fait : photo 08 ; la cursive scolaire belge de l'ardoise donne la voix d'affiche). Le bordeaux du logo reste l'unique accent (boutons, trait de soulignement).

Exécution (Refero non téléchargé en phase 1, voir ETAT) : contraste ardoise / lin du mur de `00`, photo de table cadrée dans l'ardoise.
