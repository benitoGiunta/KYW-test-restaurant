# Audit Hallmark · Ko Lanta · 2026-11-30

**Source** : https://kolanta.be (captures du 30/11 dans `data/restaurants/kolanta/site-actuel/`, HTML sauvegardé dans `.hallmark/site-actuel/`). Genre inféré : atmospheric au départ (fond bleu nuit et or), editorial retenu au deal.

## Lecture en quatre lignes
1. Pour quoi : réserver chez un thaïlandais de Wépion ; l'action unique est d'appeler le 081 13 88 53 (aucun outil en ligne).
2. Ce qui reste : le plat plein écran en hero, le bandeau téléphone, adresse et horaires, le texte « voyage gastronomique », les deux menus, la galerie, les réseaux.
3. Ce qui se lit généré : gabarit Colorlib (hero, bandeau, texte sur carte translucide, bouton doré, galerie), capitales dorées espacées (54, 67), carte translucide sur photo, sections minces (77), titres de section à 24 px (78), hero qui dépasse le pli (44c).
4. Ce qui est cassé : carte seulement en images JPEG (12 412 px de haut), non indexable ; titre du hero dupliqué sept fois ; lien « Réservation » commenté ; aucun `:focus-visible` ; défilement horizontal à 7208 px (carrousel) ; crédit Colorlib ; texte d'ouverture « 12hoo ».

## Structure d'origine
Pages : `index.php` (one-page), `menu.php` (deux boutons vers les images de carte), `photo.php` (galerie), `contact.php` (carte Google, infos pratiques). Nav : Accueil, Menus, Galerie, Contact. Pied : contact, heures, infos pratiques (cuisine, climatisation, paiement). Hero : slider plein écran avec titre et deux boutons. Animations : AOS et owl carousel. Images : 16 photos du client, toutes sans description. Mobile 375 : voir `mobile-pleine-page.png`, le carrousel élargit la page. Copie : « Bienvenue chez Ko Lanta », « À propos de nous », « Venez vivre un voyage gastronomique où l'Orient s'invite dans votre assiette ! ».

## Findings par tier (`before.txt`, 30 FAIL, 20 REFLEX, 17 WARN)
- Floor : 26a pas de focus visible (4 pages) ; 33 SVG sans nom accessible (4) ; 34 pas de `overflow-x: clip` et scrollWidth 7208 (6 largeurs) ; 44d texte du hero à 8 px du bord à 1920.
- Reflex : 39b boutons de 17 px ; 44c hero trop haut ou trop bas ; 59 écarts de 20 px entre sections ; 77 sections minces ; 78 titres de section sous le titre du hero.
- Finish et jugées : 6b, 8 gabarit hero-cartes-appel, 19 « All rights reserved » et crédit Colorlib, 23, 29, 44, 54 capitales, 58 texte sur le hero, 63, 66, 69 horaires dits trois fois, 77-79 minces, 80-85 aucune illustration, aucun mur de logos, aucun faux avis (46a respecté).

## Axes d'amélioration
Par coût : (1) carte en texte, prix en `tabular-nums` ; (2) horaires en une table ; (3) focus, tailles de bouton, `overflow-x: clip` ; (4) hero à un titre, un sentier de lecture ; (5) rythme des sections et un registre pour les menus. Seul `full` règle : le système (papier clair, serif, filets), la composition de chaque section et la nav.
