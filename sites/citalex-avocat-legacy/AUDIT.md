# Audit Hallmark · CITALEX · 2026-12-24
Source : `.hallmark/site-actuel/page.html` + captures `data/avocats/citalex-avocat/site-actuel/`. Genre inféré : editorial (cabinet, contenu avant conversion).

## Lecture en quatre lignes
- Pour : joindre le cabinet ; action unique : « Contactez-nous ».
- Reste : routes, matières et situations, tarification, photos réelles (Meuse, Namur), bleu comme couleur de marque.
- Lu comme généré : cartes matières avec photos de banque (83 : photos à 72 % sous le hero), bandeau d’atouts à 4 icônes, accordéon, superlatifs (déontologie § 2).
- Cassé : modale cookies couvrante, titre « déménage » périmé, TVA erronée, formulaire sans mise en garde.

## Structure d’origine
Multi-pages : accueil (diaporama, 3 blocs, 7 cartes, accordéon, atouts), Citalex, Avocates, Équipe, 7 matières + mandats (4), Tarification, Contact. Nav à 5 entrées, pied à 5 colonnes, hero calme à texte sur diaporama.

## Findings (before.txt : 61 FAIL, 16 REFLEX, 11 WARN)
- Floor : focus absent, couleurs hors tokens, cartes imbriquées, eyebrows.
- Reflex : 24b, 26b, 39b, 49b, 59, 77, 78, 83.
- Finish : 40 (3,74:1), 42 (pied par défaut), 49, 58 (608 mots), F1, F2, F21, F22, F26.
- Jugées : 8 (gabarit hero + 3 cartes + CTA), 80 (icônes), 85 (pied réflexe).

## Axes (par coût)
1. Retirer superlatifs, exemples fictifs et clichés. 2. Matières en index. 3. Photos réelles en grand. 4. Système de thème complet (full).
