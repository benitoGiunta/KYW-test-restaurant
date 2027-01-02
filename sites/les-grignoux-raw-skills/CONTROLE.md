# CONTROLE · les-grignoux · raw-skills (phase 3, 02/01/2027)

Mesures Playwright à 390, 768, 1280 et 1440 px sur les 5 pages (script hors dépôt).

| R | État | Preuve |
|---|---|---|
| R1 | tenu | Composants Écran, Générique, Ticket, Lettres ; au moins un sur chaque page (carte : Lettres, Générique, Ticket, sans Écran). |
| R2 | tenu | Rendu conforme à PLAN-SECTIONS.md ; une forme exclusive par page. |
| R3 | tenu | 1440 × 900 : héros composé, aucun vide de colonne de plus de 200 px (captures). |
| R4 | tenu | h1 accueil 124,8 px à 1440, plus gros élément. |
| R5 | tenu, réserve | Bureau : panoramas 1200 px sur 771 (1,56), label 357 sur 238 (1,5, mobile corrigé). À 390 en DPR 2, les autres écrans plafonnent à la largeur source. |
| R6 | tenu | Premier écran : la salle (photo 08). |
| R7 | sans objet | Photos du lieu disponibles. |
| R8 | tenu | Aucun texte sous 15 px ; contraste du surtitre et du détail de carte sur ardoise corrigé ; téléphone ramené à 96 px (un seul effet au-delà de 100 px sur Infos). |
| R9 | tenu | Fonds encre, toile, ardoise ; accent lime ; lumière du projecteur. |
| R10 | tenu | 93 survols de liens, 0 à moins de 2 propriétés (pied KYW exclu, non modifiable) ; entrée, view(), faisceau ; transition carte sans superposition (5 images, titre 440 ms, corps à 320 ms). |
| R11 | tenu | Grille et index collant ; hauteur mobile 5 544 px. |
| R12 | tenu | 43 prix sur 43 retrouvés sur la page carte. |
| R13 | tenu | Accueil : 2 boulets et La Grignoux dorée, avec prix. |
| R14 | tenu | Avis hors saison affiché (build de janvier). |
| R15 | tenu | Tableau horaire sur Infos, résumé au pied ; heures de la formule au format « 12 h ». |
| R16 | tenu | Une action par écran ; numéro en grand sur Infos seulement. |
| R17 | tenu | 390 × 844 : marque, image, CTA (bas 617) dans le premier écran. |
| R18 | tenu | Bas des h1 intérieurs à 468 px au plus. |
| R19 | **échec en l'état** | Seul écart : 6 jpg d'origine, non référencés par les pages, dans dist/_astro. Voir RAPPORT.md. |
| R20 | tenu, réserve | Liste ci-dessous ; panoramas mobiles à 169 px de haut (seuil 200). |
| R21 | tenu | verifier-livraison : aucun glyphe signalé. |
| R22 | tenu | scrollWidth = largeur à 390, 768, 1280, 1440 et 390 → 800 → 390. |

## R20, relu composant par composant
En-tête (logo sur fond clair), Lettres, Écran (dont panoramas), Générique de carte, Ticket, index collant, frise, cartons (plus de carton orphelin), label, tableau horaire, plan d'accès, pied du restaurant et pied KYW : relus à 390 et 1440.
