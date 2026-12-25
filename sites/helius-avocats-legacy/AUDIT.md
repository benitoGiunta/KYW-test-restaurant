# Audit Hallmark · Helius Avocats · 2026-12-24

Source : https://helius-avocats.be (copie `.hallmark/site-actuel/index.html`, captures `data/avocats/helius-avocats/site-actuel/`). Genre inféré : editorial (cabinet, texte long, ton sobre).

**Lecture en quatre lignes**
- Pour quoi : présenter un cabinet de droit administratif et immobilier ; action unique : le joindre.
- Ce qui reste : logo, bleu ardoise #456782 et #292929, portraits, salle de réunion, textes des matières, quatre modes d'intervention.
- Ce qui se lit généré : images de banque (gate 83), sections collées (59), vide sous le hero (44c, 79), cinq graisses (F19).
- Ce qui est cassé : menu hamburger sur bureau, téléphone non cliquable en tête, pas de page Mentions, textes à 8 px (75), lien du code de déontologie périmé.

**Structure d'origine** : accueil, Notre cabinet, Nos compétences, FAQs, Contact, Vie privée, Cookies ; hero photo pleine largeur et titre à droite ; matières en numéros ; pied avec adresse ; mobile en une colonne.

**Findings** (détail `.hallmark/before.txt`) : 14 FAIL, 19 REFLEX, 7 WARN ; principaux REFLEX 44c, 59, 71, 75, 79 ; WARN 19 (« All rights reserved »), 77, F1, F19.

**Axes** (du moins cher au plus cher) : navigation visible et téléphone cliquable ; page Mentions ; matières en index avec les avocats ; fiches par avocat ; composition du hero autour d'une vraie photo.
