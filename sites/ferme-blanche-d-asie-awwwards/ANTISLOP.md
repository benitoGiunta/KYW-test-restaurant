# Anti-slop : La Ferme Blanche d'Asie, awwwards (23/12/2026)

## Mesures (Impeccable 4.13.20)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 29 | 2 | 27 | 13 |
| après | 25 | 0 | 25 | 9 |

## Changements
- UI : 4 kickers retirés (accueil, carte, maison, réservation) ; « Malonne, près de Namur » passe dans l'accroche.
- UI : libellés en capitales espacées (titre des avis, pied, liste pratique) passés en casse de phrase.
- Qualité : interligne des citations (1,08) et des noms de plats (1,15) porté à 1,3.
- Texte : 14 passages réécrits (deux-points de chute, triade, « pas X », titres-slogans, CTA « Découvrir la maison »).

## Faits corrigés (source : donnees.json et dossier.md)
- « À l'orée de Malonne » → « À Malonne » : aucune source pour « l'orée ».
- « Parking privé devant le restaurant » → « sur place » : la source dit seulement parking privé.

## Gardés
- `low-contrast` (25, 9 distincts) : faux positifs ; le « gradient » est le soulignement de 1 à 2 px des liens, pas un fond.
- Anneau de texte en capitales et rotation au repos : signature déclarée (DESIGN.md), figée en reduced motion.
- « Plateau vide. », « Servez-vous. », « On pose les plats au centre, chacun se sert. » : concept.
- Avis clients cités tels quels.

## À signaler
- La rotation au repos dure plus de 5 s sans bouton pause (WCAG 2.2.2) ; non modifiée car signature.
