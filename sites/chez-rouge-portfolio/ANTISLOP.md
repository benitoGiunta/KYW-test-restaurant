# Repasse anti-slop : Chez Rouge, portfolio (2026-12-23)

Impeccable 4.13.20 : avant 41 signalements (18 slop, 20 distincts), après 19 (6 slop, 4 distincts).

## Changements
- Surtitres au-dessus des titres retirés (toutes les pages, 404 et menu du moment compris).
- Libellés et boutons en casse de phrase ; tampons en capitales gardés. Flèches « ↑ » des annotations et numéros des « valeurs » retirés.
- Texte : formules et chutes à deux-points réécrites, notes de production retirées, « Ce qu'on tient » devient « La maison en bref ».
- Formulaire : annoncé d'emblée comme n'envoyant rien. Rebond du loader retiré.
- Qualité : interlignage 1,3 ; annotations sans opacité 0,85 ; espaces insécables dans les heures.

## Gardé
- `cream-palette` : papier déclaré au DESIGN.md.
- `cramped-padding` (dos, couverture) : faux positif, le `.wrap` intérieur porte la gouttière (vérifié à 1440 et 390).
- `low-contrast` 1,1:1 papier sur blanc : non retrouvé au navigateur (repos 1440/390, survols desktop accueil et presse).
- Tampon qui claque et rebond de la feuille, numéros du sommaire, folios : signatures du cahier.
- Mention du pied de page KYW à 12 px : composant partagé, hors périmètre.

## Faits corrigés
- Tampon du prochain midi : service de midi clos à 14 h 30 (et non 14 h), d'après `data/restaurants/chez-rouge/donnees.json` (horaires).
