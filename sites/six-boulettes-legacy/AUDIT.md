# Audit Hallmark · 6Boulettes · 2026-12-01

Source : https://6boulettes.be/fr (HTML sauvegardé `site-actuel/page.html`, captures `site-actuel/*.png`), genre inféré : editorial (restauration rapide artisanale, one-page à carte).

## Lecture en quatre lignes
1. Pour quoi : composer son plat de mini-boulettes (boulette, légume, féculent, sauce) et le commander par téléphone, SMS ou WhatsApp ; action unique : appeler ou venir au comptoir.
2. Ce qui reste : le principe en quatre étapes, les prix, les sept classiques, les horaires, les services, les contacts.
3. Ce qui se lit généré : texte gris sur noir sous 3:1 (gate 40), h1 hors du pli (44b), 351 mots sur un écran (58), dix familles de police (37), hero qui dépasse le pli (44c), écarts entre sections de 17 px (59), sections minces (77), titres de section plus petits que le hero (78).
4. Ce qui est cassé : la carte est chargée par JavaScript (absente du HTML initial), « Où nous trouver » est un cadre vide, bandeau de cookies qui masque la copie.

## Structure d'origine
Une page (À propos, Menu, Horaires, Informations, Où nous trouver, Coordonnées) plus huit pages de menu MimP ; fond #1b1b1d, or #d5ac5c ; hero bandeau photo avec le mot « 6BOULETTES » ; pas d'animation notable ; mobile non audité en détail ; copie longue, souvent soulignée en gras.

## Findings par tier (before.txt)
- Floor : 40 contraste, 44b, 44d, 58.
- Reflex : 26b (:active, :disabled), 37, 39b (boutons 17 px), 44c, 59, 64 (étiquettes en mono), 77, 78.
- Finish : 28a (première image en lazy), F1 (guillemets droits), F3, F26 (fin de ligne orpheline).
- Jugées : 8 (gabarit hero, étapes, CTA), 54 (casse), 69 (horaires dits plusieurs fois), 77 à 79 (sections minces).

## Axes d'amélioration
Peu coûteux : contrastes, boutons à 44 px, titres. Moyens : carte en HTML statique, hero à un écran. Seul full règle : la composition (système et page entière), la matière du thème, la carte comme route lisible.
