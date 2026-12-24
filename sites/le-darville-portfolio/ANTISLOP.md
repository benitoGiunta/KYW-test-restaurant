# Anti-slop : le-darville, portfolio (23/12/2026)

## Mesure (Impeccable 4.13.20)
- Avant : 27 signalements (6 slop, 21 quality), 15 défauts distincts.
- Après : 18 signalements (0 slop, 18 quality), 8 défauts distincts.

## Changements
- UI : surtitres retirés au-dessus des h1 (accueil : adresse sous l'accroche) ; source de la citation sous la citation.
- UI : libellés, navigation et boutons en casse de phrase (capitales gardées sur les titres Boska et les libellés des chiffres).
- UI : rotation automatique des onglets supprimée ; flèche « ↓ », curseur « Voir » (photos non cliquables) et pastilles retirés.
- Qualité : texte 13 px minimum, cibles 44 px, interlignage 1,3 sur les phrases en Boska.
- Texte : « Trois prix, une cuisine », « La salle, elle, » et deux-points de chute réécrits ; appels à l'action précis.
- Faux contenu : aucun trouvé (pas de formulaire ni d'avis).

## Signalements gardés
- cramped-padding (footer, section, citation) : fonds pleine largeur, le retrait vient de `.wrap` (faux positif).
- low-contrast : fond de bouton en `::before` ; survols mesurés au navigateur, texte foncé sur cuivre ou ivoire.
- buried-raster : photos des onglets inactifs (opacité 0 voulue).
- DA protégée : palette, polices, chiffres 73 / 5 / 200 / 20, rideaux.

## À signaler
- Menu « Tendance de saison » : `donnees.json > menus` le dit « d'actualité jusqu'au 20/12/2026 », date dépassée.
- DESIGN.md ne décrit pas la rotation des onglets : rien à y changer.
