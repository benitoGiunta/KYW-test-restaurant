# Anti-slop : ne5t portfolio (23/12/2026)

## Mesures (Impeccable 4.13.20, dist/ne5t/portfolio)
| | total | slop | quality | distincts |
| --- | --- | --- | --- | --- |
| avant | 29 | 8 | 21 | 17 |
| après | 20 | 0 | 20 | 8 |

## Changements
- UI : 8 surtitres au-dessus des h1 retirés (adresse de l'accueil placée sous l'accroche) ; capitales espacées des libellés
  passées en casse de phrase ; flèche « ↓ » retirée ; survol retiré des pastilles de suites (non cliquables).
- Texte : « Au cœur de », chutes à deux-points et « La maison ne s'arrête pas à la salle » réécrits ; « Découvrir la maison »
  devient « Voir le menu du mois » ; 404 et descriptions ajustées ; répétitions du menu mensuel réduites.
- Qualité : interlignage 1,3 sur les sous-titres ; texte 13 px mini ; cibles 44 px (bouton Réserver, navigation mobile).
- Faux contenu : liste inventée « repas de famille, réunion d'amis, table d'entreprise » remplacée par « proposition sur
  mesure » (data/restaurants/ne5t/dossier.md, privatisation 45 couverts).
- Contrôle : 7 pages à 1440 et 390, aucun débordement horizontal.

## Signalements gardés
- cramped-padding (12) : sections et pied de page à fond pleine largeur, le retrait est porté par `.wrap` (faux positif).
- low-contrast (6) : couleur de survol lue contre le remplissage `::before` masqué au repos (lecture du CSS : faux positif).
- buried-raster (2) : photos des onglets inactifs, opacité 0 voulue.
- Capitales gardées : navigation, boutons, onglets, libellés des chiffres héros (signature Velours).
- Texte 12 px de la mention du pied de page : `packages/kyw-footer`, hors périmètre.

## Faits
- Aucun fait corrigé. « Hôtel CosyNe5t » (dossier.md) passe de l’ancien surtitre de /sejour/ au chapô.
