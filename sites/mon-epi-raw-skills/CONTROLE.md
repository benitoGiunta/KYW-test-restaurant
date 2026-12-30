# Contrôle D5 · mon-epi raw-skills (phase 3, 30/12/2026)

Mesures : Playwright hors dépôt (390, 768, 1280, 1440), pleines pages 1440 et 390, captures ciblées après correction.

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | Bouche (arc), briques, pelle à prix visibles sur les captures des pages |
| R2 | partiel | Carte et infos ouvrent sur la même grille (titre à gauche, bouche à droite) ; le reste diffère. Non corrigé |
| R3 | tenu (visuel) | Pas de colonne vide manifeste à 1440 ; pas de mesure DOM des vides |
| R4 | tenu | h1 accueil 118 px à 1440 |
| R5 | tenu (visuel) | Sources 1280 ou 2400 px, petits formats sous 760 px, plein écran en 2400 ; `sizes` corrigés |
| R6 | tenu | Héros : pains au levain sur la pelle |
| R7 | sans objet | Photos disponibles |
| R8 | tenu | Aucun texte de contenu sous 15 px (seul le repère externe, devenu icône) ; contrastes brique corrigés |
| R9 | tenu | Fonds farine, brique, suie, alternés |
| R10 | tenu | Survol : 0 lien sous 2 propriétés (5 pages, pied KYW exclu) ; transition et mouvement réduit repris de la phase 2 |
| R11 | tenu | 29 lignes : grille et index collant ; 9 616 px mobile avant correction (limite réservée à plus de 60 lignes) |
| R12 | tenu | 29 valeurs de prix de donnees.json retrouvées sur la carte, 0 manquante |
| R13 | tenu | Trois pains et le cramique avec prix sur l'accueil |
| R14 | tenu | Seul le vendredi est affirmé ; phrase d'appel pour les autres jours |
| R15 | tenu (relecture) | Numéro en grand et horaire détaillé sur infos, résumé au pied |
| R16 | tenu | Numéro en grand une fois par page infos ; CTA d'en-tête collant |
| R17 | tenu | 390×844 : logo, image, h1, CTA ; liseré de photo sous l'étiquette corrigé |
| R18 | tenu | h1 intérieurs à 326-371 px du haut |
| R19 | tenu | verifier-livraison.mjs OK, polices 52,3 Ko |
| R20 | tenu | Relecture ci-dessous |
| R21 | tenu après correction | 10 « ↗ » remplacés par `Externe.astro` (SVG) ; 0 glyphe dans dist/ |
| R22 | tenu (partiel) | Aucun débordement à 390, 768, 1280, 1440 ; séquence 390-800-390 non rejouée |

## R20
Grilles de la carte, frise, gestes, plan d'accès, citations, pieds : propres à 1440 et 390. Corrigés en mobile : colonne étroite des trois pains, encart sans gluten (titre sous la liste, texte sur une colonne étroite). Focus du bouton principal visible (contour 3 px) : le signalement de l'audit est un faux positif.
