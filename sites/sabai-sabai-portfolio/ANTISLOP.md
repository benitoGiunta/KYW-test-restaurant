# ANTISLOP : sabai-sabai / portfolio (23/12/2026)

## Mesures (Impeccable 4.13.20, sur dist/)
- Avant : 20 signalements (14 slop, 6 quality), 12 défauts distincts.
- Après : 4 signalements (0 slop, 4 quality), 3 défauts distincts.

## Changements
- Texte : lead des pages Formules et La maison, 404, photos, carte, bloc « Sur place, à emporter, livré », méta-descriptions ;
  « En savoir plus » → « Détails et réservation » ; « Aux fourneaux » → « Les chefs de la carte ».
- UI : 8 surtitres retirés, flèches « → » retirées, libellés en casse de phrase (navigation, boutons, barre basse),
  plus petit texte porté à 13 px (nav mobile comprise), écart des onglets réduit sous 360 px.
- Barre d'état : bandeau défilant remplacé par une ligne fixe (DESIGN.md parle encore de « marquee »).
- Qualité : image d'aperçu avec un `src` (GIF transparent) au lieu d'un `<img>` vide.

## Signalements gardés
- `cramped-padding` (.clair, .section, .salle) : fonds pleine largeur, le contenu est dans un `.wrap` avec marges (vu en capture).

## Gardés (DA ou identité)
- Titres en capitales, mots géants « Currys / Woks / Dim sum », cercle à la craie du prix, widget du jour, chargeur.

## À savoir
- Le widget du jour affiche le même lunch les 7 jours (fait réel, comportement du gabarit).
- La barre d'état ignore les fériés (« Ouvert » le 25/12 et le 01/01) : horaires de ces jours inconnus au dossier.

## Faits
- Aucun fait corrigé. KioBox : le chiffre de 5 millions est désormais attribué au groupe (donnees.json, champ histoire).
