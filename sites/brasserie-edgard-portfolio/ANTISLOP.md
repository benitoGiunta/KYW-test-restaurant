# ANTISLOP — Brasserie Edgard, portfolio (23/12/2026)

## Mesure (Impeccable 4.13.20)
Avant : 102 signalements (69 slop, 33 quality), 33 distincts. Après : 49 (24 slop, 25 quality), 23 distincts.

## Changements
- Texte : 11 passages réécrits (maison, manifeste, chapôs salle/groupes/lunch, 404, réservation, libellés de boutons).
- UI : 6 surtitres retirés ; libellés en casse de phrase ; rebonds (CSS et GSAP) remplacés par des sorties amorties ;
  bandeau d'état rendu fixe (état et horaires seuls à 390 px) ; flottement des objets limité à un cycle de 4,5 s ;
  pastille tournante « attrapez-moi » retirée (la consigne est écrite sous le titre de la table).
- Faux contenu : formulaire de réservation étiqueté « non transmis » (champs obligatoires retirés).
- Qualité : rail mobile de la table masqué sur desktop (`.rail` l'emportait) ; légendes en interligne 1,3 ;
  prix longs de la carte qui débordaient de leur pastille à 390 px.

## Signalements gardés
- `italic-serif-display` (17) : italique d'accent Zodiak du gabarit, DA.
- `cream-palette` (7) : lin de la palette protégée.
- `low-contrast` au survol (1,0:1) et 2,7:1 : faux positifs (remplissage `::before` masqué au repos).
- `low-contrast` 4,0:1 : slogan corail à 27 px et plus (grand texte, seuil 3:1).
- `cramped-padding` : pied et sections pleine largeur, contenu en retrait par `.wrap`.
- Noms de plats en capitales espacées : typographie de la carte du gabarit, pas un surtitre.

## Faits
Aucun fait corrigé. « Tables de toutes tailles » (non sourcé) retiré de la page salle.
