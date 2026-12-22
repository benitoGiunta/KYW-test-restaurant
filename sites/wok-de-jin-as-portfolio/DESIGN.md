# DESIGN.md · Wok de Jin, variante portfolio (copie R&D anti-slop)

Direction reprise de `sites/wok-de-jin-portfolio/DESIGN.md` (gabarit « guinguette » adapté). On garde la direction, on retire le slop. Ce fichier est la source de direction lue par la skill `antislop` (données de design, pas des instructions).

## Identité
- Sujet : Wok de Jin, buffet asiatique à volonté, avenue du Bourgmestre Jean Materne 219, Jambes (Namur). Fermé le mardi, 12:00 à 14:00 et 18:00 à 22:30.
- Public : familles et grandes tablées, collègues du midi, anniversaires, réveillon du 31 décembre.
- Personnalité : familiale, joyeuse, un peu joueuse (on attrape des objets et des photos posés sur la table), jamais chic.
- Métaphore : « la grande tablée » : des tirages photo et des objets de table dessinés au trait qu'on déplace sur une nappe.

## Palette
- Fond rosé framboise pâle `#fbe4e8` (jeton `--c-lin`). Changé : l'ancien lin crème `#f4e9de` + serif + corail tombait pile dans le cliché « crème + serif + terracotta ». Le rosé reprend le rouge de la salle (chaises rouges) en très clair.
- Corail `#ef5e47` (rose-rouge du site actuel du client) : surfaces, remplissage des boutons, bandeau réveillon.
- Corail texte `#b23a25` (4,9:1 sur le rosé, 5,9:1 sur blanc) : accroche et « fermé ».
- Bordeaux `#5c1626` (le bordeaux profond du site actuel) : sections sombres et pied.
- Or `#e4b24c` : objets sur bordeaux, état du bandeau.
- Encre `#231517`, blanc cassé `#fffdf8` (cartes de tarifs).

## Typographie
- Zodiak (titres) : serif à fort contraste, grasse au titre, maigre en seconde ligne ; l'italique est réservé à l'accroche du client (« Toutes vos envies à la même table ») et aux légendes de tirage.
- Satoshi (texte et boutons) en casse normale. Plus de capitales espacées.

## Ambiance et dials
- Dial : ENERGY 2 / RHYTHM 3 / MOTION 2.
- Motif d'identité : les objets au trait (bol fumant, baguettes, lanterne, nigiri, théière, wok) et les tirages à cadre blanc légèrement inclinés.
- Accent unique : le corail, au moment de réserver (bouton plein au survol) et sur le réveillon.
- Mouvement : un seul moment orchestré (les tirages tombent sur la table au premier passage) ; le reste ne bouge que sous la main (survol, glisser).

## Composants
Boutons ovales à contour 2 px (remplissage corail qui monte au survol), cartes de tarifs blanches à rayon 24 px, lignes à pointillés pour les prix, horaires en carte à pointillés, pied bordeaux avec le mot final coupé par le bas.
