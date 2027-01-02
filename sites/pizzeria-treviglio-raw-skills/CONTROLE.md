# CONTROLE D5 — pizzeria-treviglio, raw-skills (phase 3, 01/01/2027)

| R | État | Preuve |
|---|---|---|
| R1 | Tenu | Voûte, Sole, Rang de briques (DESIGN.md) visibles sur les 5 pages (captures 1440 et 390). |
| R2 | Tenu | Formes propres : sole de pizzas (accueil), index + familles (carte), 4 gestes (four), tableau + plan (infos). |
| R3 | Tenu | 1440×900 : accueil plein ; intérieures titre + voûte ; horaires passés en 2 colonnes (moitié droite était vide). Jugé sur capture. |
| R4 | Tenu | h1 accueil 120 px à 1440, « quoi + où ». |
| R5 | Tenu | Largeurs affichées ≤ source / 1,5 (photo 15 : 800 ≤ 853 ; photo 19 limitée à 333, elle montait à 460 à 768 ; vignettes 200). |
| R6 | Tenu | Pizza en couleur dans la voûte au premier écran. |
| R7 | Sans objet | Des photos existent. |
| R8 | Tenu | Alfa Slab One / Figtree ; aucun texte < 15 px (mesure 4 largeurs) ; axe 0 violation (QA-build, accueil et carte). |
| R9 | Tenu | Fonds farine, sole, braise ; brique = accent ; grain et briques. |
| R10 | Tenu | Entrée, révélations, lueur, transition à voûte partagée (phase 2, planches d-90) ; 0 survol « couleur seule » (report.json) ; reduced motion sans animation. |
| R11 | Tenu | 68 lignes : familles repliables, sélection, index collant ; 5 130 px à 390. |
| R12 | Tenu | 68 plats à prix, 68 noms retrouvés, 69 montants sur /carte/ (68 + vedette). |
| R13 | Tenu | 5 pizzas avec prix sur l'accueil. |
| R14 | Tenu | Aucun statut ouvert/fermé ; horaires issus de donnees.json. |
| R15 | Tenu | Corrigé : horaires retirés du pied sur accueil et infos ; adresse non répétée en tête d'infos. L'accueil garde la phrase d'horaires (appel), les intérieures la résument au pied. |
| R16 | Tenu | Numéro en grand une fois (infos). |
| R17 | Tenu | 390×844 : voûte, h1, « Réserver une table » dans l'écran. |
| R18 | Tenu | Bas du h1 intérieur ≤ 478 px à 1440×900. |
| R19 | Tenu | verifier-livraison.mjs : OK, 5 pages, polices 41 Ko. |
| R20 | Tenu | Voir ci-dessous. |
| R21 | Tenu | Aucun glyphe d'icône dans le texte rendu. |
| R22 | Tenu | scrollWidth = fenêtre à 390, 768, 1280, 1440 et 390 → 800 → 390. |

## Relecture R20 (pleine page 1440 et 390, 5 pages)
Corrigés : guillemet et « ! » orphelins (avis), heures coupées dans le tableau mobile, texte de l'appel collé aux bords en mobile, moitié vide des horaires à 1440, liens de 19 à 23 px de haut.
Vus sans défaut : voûtes, crénelages, carte en colonnes, tableau, plan, carrousels mobiles (amorce visible), boutons.
