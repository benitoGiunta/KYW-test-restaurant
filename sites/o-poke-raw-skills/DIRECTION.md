# O'Poké · direction (raw-skills, phase 1)

## Audit
### Observations (preuves)
- `photos/05-logo.png` (465×320) : cercle rouge épais qui enferme un bol vu de profil et une paire de baguettes noires ; logotype « O–Poké » : un O rouge à empattements, un tiret long, « Poké » en lettres noires pinceau.
- `photos/01-bowls-bandeau.jpg` (1600×360, qualité 2) : trois bols vus du dessus sur un plan de travail béton gris ; le bol de droite est rouge. Image générique de plateforme : illustrative.
- `site-actuel/` : site de commande Takeaway en marque blanche, aucune photo propre, bannière cookies.
- `donnees.json` : Marché Saint-Rémy 4, 5000 Namur ; poké bowl petit 15,90 € / grand 19,90 € ; bento 20,90 € ; 9 entrées ; 11 sauces avec une note de goût chacune ; 16 boissons ; ouvert du mercredi au dimanche, deux services ; commande en ligne Takeaway ; pas de réservation de table connue, pas d'e-mail, pas de réseaux.
### Hypothèses
- Le lieu vend surtout à emporter et en livraison : l'action principale est « Commander », pas « Réserver ».
- Le cercle rouge est l'élément le plus reconnaissable de la marque (logo, favicon Takeaway).

## Trois directions
1. **L'anneau rouge (bol vu du dessus)** — objet : le O rouge du logo (`05-logo.png`). Le O est un bol vu d'en haut ; tout le site se compose comme une table de bols vus du dessus (anneaux, recadrages ronds, baguettes en séparateur). Propre à O'Poké : ce O et ces baguettes sont leur logo.
2. **Les onze sauces** — objet : la liste des sauces de la carte (`donnees.json`, notes de goût). Étiquettes de ramequins, nuancier de goûts. Riche mais pas un objet visuel du lieu ; seule, elle pourrait servir à n'importe quel poké.
3. **Le ticket de commande Takeaway** — objet : le bouton et le ticket de commande du site actuel (`site-actuel/desktop-haut.png`). Éliminée : c'est l'objet d'une plateforme, valable pour des milliers de restaurants.

## Choix : direction 1, l'anneau rouge
| Critère | 1 Anneau | 2 Sauces | 3 Ticket |
|---|---|---|---|
| Singularité | forte (logo réel) | moyenne | nulle |
| Faisabilité photo | bonne : les 3 bols du bandeau sont vus du dessus, recadrables en rond | faible | faible |
| Lisibilité de la carte | bonne (anneau vedette, tirets) | bonne | moyenne |
| Système de composants (R1) | anneau, bol, baguettes, tiret | étiquettes seules | ticket seul |

La direction 2 est gardée comme contenu : la page « esprit » dispose les onze sauces sur l'anneau (roue des goûts).

**Concept en une phrase** : le O rouge du logo O'Poké est un bol vu du dessus ; le site se lit comme une table de bols.
**Objet directeur** : le logo, `data/restaurants/o-poke/photos/05-logo.png` (visible en entier dans l'en-tête de chaque page).
