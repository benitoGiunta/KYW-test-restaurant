# Anti-slop : Épices & Nous, portfolio (23/12/2026)

## Mesures Impeccable 4.13.20 (total / slop / défauts distincts)
Avant : 28 / 7 / 15. Après : 18 / 0 / 7.

## Changements
- Texte : « bat son plein », triades des espaces, « L'art de recevoir : », « La salle, elle, vous attend », « maison tenue en famille » réécrits ; CTA « Découvrir… » remplacés par la destination.
- Libellés en capitales espacées passés en casse de phrase (`.petite-cap`, valeurs) ; surtitres déplacés sous le H1 (accueil, pages intérieures, citation) ; « Erreur 404 » retiré du surtitre.
- Flèche « ↓ », curseur « Voir » sur des images non cliquables et cadres des « valeurs » retirés.
- Carte : « à partir de, jusqu'à X € » (bancal) devient « De X à Y € » ; « 3 services » en double retiré.
- Qualité : interlignage 1,15 porté à 1,3 (trois sous-titres).

## Signalements gardés
- `low-contrast` (6) : remplissage des boutons en `::before` masqué au repos (lu dans le CSS), faux positif.
- `cramped-padding` (10) : sections dont le `.wrap` porte le retrait (vu sur capture), faux positif.
- `buried-raster` (2) : photos des onglets non actifs, à opacité 0 par fonctionnement.
- DA : capitales de la navigation, des boutons, des onglets, du nom et des H1 (gabarit Velours) ; numéros 01 à 03 du menu (services réels).
- Baseline « Là où la passion de la cuisine se mêle à l'art de recevoir » : texte du client (meta description de son site).

## Faits
Horaires, prix du menu et suppléments comparés à donnees.json : aucune incohérence (carte non revérifiée ligne à ligne).
