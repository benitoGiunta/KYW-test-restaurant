# Audit Hallmark · Terra Law · 2026-12-24

Source : https://www.terra.law/fr/ (copie `.hallmark/site-actuel/`, captures `data/avocats/terra-law/site-actuel/`). Genre inféré : editorial (cabinet, lecture, articles datés).

## Lecture en quatre lignes
- Pour quoi : dire ce que traite le cabinet et permettre de joindre un avocat.
- Ce qui reste : bleu nuit et blanc, logo, serif de titre et sans, cadres à grands angles opposés, portraits, photos du cabinet, routes.
- Ce qui se lit généré : douze tuiles à icône identiques (3), formules vides (69), eyebrow en capitales espacées (54).
- Ce qui est cassé : racine sans titre, ni mentions ni vie privée, « spécialisés » sans titre prouvé, réseaux sans adresse.

## Structure d’origine
Accueil (hero photo plein cadre et texte posé, associés, grille de matières, articles, bandeau contact), Avocats et 8 fiches, Matières (une page), Actualités, Contact (formulaire, mobiles). Nav : logo, trois liens, bouton Contact, NL. Animations au défilement, carrousel.

## Findings
- Floor (sloplint --before sur le HTML sauvegardé, 13 FAIL) : 2a, 26a, 34, 48, 7a (détail `.hallmark/before.txt`, en partie des feuilles WordPress).
- Reflex (7) : 7b, 26b. Finish : F23 (pas de meta description).
- Jugées : 8 (hero, cartes, bandeau), 9 (conservé en ordre, recomposé), 54 (eyebrow), 63 (néant), 69 (« Découvrez l’univers novateur »), 80 (icônes dessinées), 18 (carrousel).

## Axes, par coût
Texte et métier (retraits) ; matières en sommaire et en rangs avec situations et avocats ; pages Mentions et 404 ; formulaire avec mise en garde. Seul le full règle la grille de tuiles et le hero.
