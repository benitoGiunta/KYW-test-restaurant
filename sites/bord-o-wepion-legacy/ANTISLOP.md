# Anti-slop : bord-o-wepion legacy (23/12/2026)

## Mesures (Impeccable 4.13.20)
Avant : 27 signalements (6 slop, 6 distincts). Après : 10 (5 slop, 2 distincts).

## Changements
- Texte : sous-titre « à propos », titre des six plats, colonnes du pied, mentions « site d’origine », « WIFI ».
- UI : ombres dures (nav, menu mobile, encadrés) retirées ; liseré latéral du jour courant remplacé par un filet bas.
- Qualité : survol du bouton clair de la bande brune (texte or sur fond or, 1:1) corrigé.
- Horaires : jours fériés belges traités comme le dimanche (ligne et phrase « Aujourd’hui ») ; ligne « Dimanche et fériés ».

## Faits corrigés (data/restaurants/bord-o-wepion/donnees.json)
- `horaires.dimanche` : 12 h à 22 h 30, dimanche et jours fériés.
- `horaires_note` : les plages sont celles de la cuisine (« Horaires de la cuisine »).
- `carte` : tartare signature (8 €) et os à moelle (21 €) sans prix ni description sur l’accueil (apostrophe de catégorie).

## Gardés
- `cream-palette` (5) : palette protégée (DESIGN.md, Solstice).
- `low-contrast :hover` #c9212e sur #3a1e0e (5) : faux positif, aucun survol sous 4,5:1 au navigateur (1440, 4 pages).
- Titre « La gastronomie française rencontre le monde », baseline et citation sur Semih : voix du client.

## À vérifier avec le restaurant
- Menu Saint-Valentin : édition non datée (affiche du site) ; affiché « date et disponibilité communiquées par le restaurant ».
- Second lien de réservation (seat-flex) : à confirmer d’après donnees.json.
- Annonce de l’Écailler (5 décembre au 1er janvier) : à retirer après le 1er janvier.
