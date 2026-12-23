# Anti-slop, don-dino portfolio

## Mesures (Impeccable 4.13.20)
| | total | slop | distincts |
|---|---|---|---|
| avant | 94 | 55 | 33 |
| après | 43 | 19 | 20 |

## Changements
- Texte : 9 passages réécrits (histoire, manifeste, groupes, carte, terrasse, réservation, 404), chutes à deux-points et « belle pour tous les goûts » retirés.
- UI : eyebrows retirés (accueil, réservation, 404) ; libellés et boutons en casse de phrase ; easings à rebond remplacés.
- Boucles : bandeau lié au défilement (fixe si non pris en charge) ; badge et objets animés une seule fois (< 5 s).
- Contraste : corail #e8483a éclairci en #ea4f41 (encre sur corail AA) ; légendes à 1,3 d'interligne.
- Faux contenu : le formulaire ne transmettait aucun champ à dondino.be ; il est désormais étiqueté.

## Signalements gardés
- italic-serif-display (13) : italique d'accent, identité du gabarit.
- cream-palette (6) : lin, palette protégée.
- cramped-padding (16) : bandeau et sections pleine largeur, contenu dans `.wrap` (faux positif).
- low-contrast au survol 1.0:1 (6) : fond `::before` masqué au repos (faux positif).
- low-contrast lin sur corail (2, carte et histoire) : aucun texte dans ce cas au navigateur (faux positif).
- Noms de plats en capitales (typographie de la carte) et « bonne ambiance », phrase du site du client : gardés.

## Faits corrigés
- Méta de la carte : « La carte et les formules » alors qu'aucune formule n'est connue (donnees.json, `menus: []`).

## À signaler
- Vrai formulaire ou simple lien vers dondino.be : à décider avant mise en production.
