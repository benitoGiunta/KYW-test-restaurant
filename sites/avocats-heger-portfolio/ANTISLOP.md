# Anti-slop, avocats-heger portfolio (24/12/2026)

## Mesures Impeccable 4.13.20
| | total | slop | quality | distincts |
|---|---|---|---|---|
| Avant | 77 | 21 | 56 | 7 |
| Après | 75 | 21 | 54 | 6 |

## Changements
- Texte : « Vous êtes dans cette situation ? » (6 fiches matières) devient « Des situations que le cabinet traite » ; chapô des honoraires « Voici les modes de calcul, le barème et ce qui s’ajoute. » devient « Modes de calcul, barème, frais et débours. ».
- UI : curseur clignotant de la phrase limité à 4 cycles (moins de 5 s) au lieu d'une boucle sans fin.
- Qualité : interligne de `.citation` porté de 1,15 à 1,3 (tight-leading).
- Faux contenu : aucun trouvé. Faits corrigés : aucun.

## Signalements gardés
- cream-palette : béton #E4E1DA, palette protégée (DESIGN.md).
- low-contrast au survol (#fff sur #F2694E) : faux positif ; au survol, le fond `::before` est l'encre #1F2328 (vérifié au navigateur).
- cramped-padding (section, entete) : faux positif ; les fonds sont pleine largeur et le texte est dans `.wrap` (marges `--gutter`, captures 390 et 1440).
- border-accent-on-rounded : filet de focus du champ montant (accessibilité).
- italic-serif-display (h2 de l'accueil) : style du gabarit, police et échelle non modifiées.
- « Un conseil ? Prenons le temps d’en parler. » : phrase du cabinet (data/avocats/avocats-heger/site-actuel), voix conservée.

## Contrôle
Build OK (19 pages) ; accueil et honoraires capturés à 1440 et 390, aucun débordement. Palette, polices, mise en page et concept inchangés ; pied KYW et noindex non touchés.
