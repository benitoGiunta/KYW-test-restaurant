# Audit Hallmark · THALES Namur · 24/12/2026

Source : https://www.thales.be (copie `data/avocats/davreux-avocats/site-actuel/`), WordPress et Elementor, commun aux bureaux de Bruxelles, Anvers et Namur. Genre inféré : editorial (cabinet, serif Cormorant, photo de façade).

## Lecture
1. Pour quoi : présenter le cabinet et faire contacter un avocat ; à Namur, l'action unique est d'appeler ou d'écrire.
2. Ce qui reste : logo, bleu nuit et or, Cormorant, énoncé en ouverture, portraits, textes de matières.
3. Ce qui se lit généré : hero centré sur photo voilée, grille d'actualités avec images de banque, pied à 6 colonnes (42).
4. Ce qui est cassé : page Namur réduite à cinq noms, aucun téléphone au premier écran, vocabulaire « spécialisés » et « experts » (déontologie).

## Structure d'origine
Pages : accueil, avocats par ville, fiches, spécialités (10), vision, actualités, recrutement, contact, informations juridiques. Nav à logo centré, hero statement sur photo (façade de Bruxelles, non reprise), sélecteur de langue, bandeau cookies, pas de formulaire. 42 liens, 0 champ (`.hallmark/before.json`).

## Findings (`.hallmark/before.txt`, 32 FAIL, 33 REFLEX, 8 WARN ; rendu partiel : polices du site non chargées, lire les captures)
- Floor : voir before.txt (relevés sur HTML sauvegardé).
- Reflex : 7b noir et blanc purs ; 25 mesure trop large ; 39b hauteurs de contrôle ; 44c hero fini à 98 px sur le rendu sans CSS ; 59 et 77 sections minces ; 78 titres de section à 32 px.
- Finish : F1 guillemets droits ; F23 pas de meta description ; F25 contenu masqué au téléphone.
- Jugées : 8 gabarit « hero, actualités » ; 23 images de banque (marteau, pièces) ; 58 copie répétée en trois menus ; 83 photos de stock.

## Axes, par coût
Contact au premier écran (faible) ; index des matières de Namur avec avocat (moyen) ; recomposition complète (full, seul à régler la page Namur vide).
