# Audit Hallmark · Pizzeria Roma · 2026-12-01

Source : https://www.pizzeriaroma.be (E-net Business), HTML et captures de `data/restaurants/pizzeria-roma/site-actuel/`. Genre inféré : editorial (pizzeria familiale de quartier, texte et photos de plats).

## Lecture en quatre lignes
- Pour quoi : réserver (formulaire de contact) ou commander au 081 73 49 38 ; sur place, livraison, à emporter.
- Reste : la baseline, les deux boutons, les quatre slogans, l'histoire de 2003, les zones de livraison.
- Se lit généré : gabarit hero, trois vignettes, slogans à icônes (gates 3, 8), orange sur noir générique, bandeau cookies de 200 px (59), 659 mots (58).
- Cassé : la carte n'existe qu'en PDF (page Menu vide), vignettes de 400 px, © 2024, coquilles, jQuery absent hors ligne, logo et deux images en 404 dans la capture.

## Structure d'origine
7 pages (Accueil, Pizzeria Roma, Menu, Sur place, Livraison, À emporter, Contactez-nous). Nav à 4 entrées, pied à 4 colonnes. Hero photo de pizza plein cadre avec deux boutons, trois vignettes, texte de bienvenue, 4 slogans à icônes, carrousel, accordéon. Animations : carrousel et accordéon. Mobile 375 : lisible mais bandeau cookies envahissant. Copie : générique, mêlée de faits précieux (2003, zones, UNESCO).

## Findings par tier (`.hallmark/before.txt`, 55 FAIL, 14 REFLEX)
- Floor : 73 texte sous un bouton, 76 images absentes, rendu jQuery ; 24b espacements hors échelle (widget Facebook).
- Reflex : 39b boutons de 17 px, 44c hero à 934 px, 49b liens sur deux lignes, 59 écart de 35 px entre sections, 77 sections minces, 78 h2 de 24 px sous un h1 de 32 px.
- Finish et jugées : 42 pied à 4 colonnes par défaut, 49 libellés longs, 58 659 mots, F1 onze guillemets droits.

## Axes d'amélioration
Peu coûteux : carte en HTML, guillemets, libellés, un seul pied. Coût moyen : hiérarchie typographique, horaires. Seul le full règle : un système (papier, encre, un pigment) et une composition par écran, aujourd'hui interchangeables avec n'importe quelle pizzeria de gabarit.
