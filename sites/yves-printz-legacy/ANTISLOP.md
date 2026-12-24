# Anti-slop · yves-printz-legacy (avocat v1, 24/12/2026)

## Mesures Impeccable 4.13.20 (dist/yves-printz/legacy/)
| | total | slop | quality | défauts distincts |
| --- | --- | --- | --- | --- |
| avant | 18 | 18 | 0 | 2 |
| après | 18 | 18 | 0 | 2 |

Signalements gardés (DA protégée) : `overused-font` (Lato, police de la marque, sur 9 pages) ; `cream-palette` (#f7f5f1, fond du DESIGN.md, 9 pages).

## Changements (7 textes, src/)
- Responsabilité : ouverture creuse « La vie en société comporte des risques. » retirée ; « vous épaule dans ces situations angoissantes » devient « vous assiste dans ces situations ».
- Valeurs : phrase sur les années d'activité et « la passion du métier » retirée (cliché, argument d'ancienneté).
- Contact : question rhétorique « Vous cherchez le bureau ? » devient « Le bureau ».
- Avocat : chapeau sans la répétition du mot « avocat ».
- Méta-descriptions Activités et Valeurs : chutes à deux-points réécrites en phrases.

UI, faux contenu, qualité : aucun changement nécessaire (ni capitales espacées, ni eyebrow, flèche, halo décoratif ou boucle ; formulaire déjà étiqueté ; aucun avis ni chiffre). Aucun fait corrigé.

## Gardés en cas de doute (voix du cabinet ou signature)
- « à visage humain », « Un cabinet « artisan » », « Dévoués à notre vocation », « la même conviction et la même énergie », « période douloureuse » : textes du site du cabinet.
- Voile « lampe » (dégradé radial, joué une fois) et filets tracés : signature et motion du DESIGN.md, coupées en mouvement réduit.
- Pied KYW à 12 px : composant `packages/`, hors périmètre.

## Contrôle
Build passé ; 1440 et 390 (accueil, contact, activités) : aucun débordement, site identique à la DA ; `noindex` et mention KYW présents.
Grep déontologie : reste « expertise » (débours d'expert judiciaire).
