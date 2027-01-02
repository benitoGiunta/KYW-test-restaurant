# Contrôle D5 : zorba-jambes / raw-skills (phase 3, 02/01/2027)

Mesures : script Playwright hors dépôt (390, 768, 900, 1024, 1280, 1440), axe sur les 5 pages à 390 et 1440, `verifier-livraison.mjs`, planches pleine page.

| R | Statut | Preuve |
|---|---|---|
| R1 | tenu | Faîtière, Fenêtre à jardinière, Enseigne, Tube, Nappe ; la Faîtière néon est visible sur les 5 pages. |
| R2 | tenu | Motifs rendus = PLAN-SECTIONS.md (scène façade, index néon, trois fenêtres, plan stylisé) ; jamais 2 sections photo/texte de suite. |
| R3 | tenu | Premiers écrans 1440×900 relus sur planche : titre et image composés, pas de colonne vide anormale. |
| R4 | tenu | h1 accueil 125 px, plus gros élément du premier écran. |
| R5 | tenu | naturalWidth / largeur affichée : minimum 1,67 (panorama et bandeau carte). |
| R6 | tenu | Façade néon (photo 01) au premier écran, bureau et mobile. |
| R7 | sans objet | Photos disponibles. |
| R8 | tenu (corrigé) | Syncopate + Literata ; plus aucun texte sous 15 px hors pied KYW (paquet, non modifiable) ; axe : 0 violation. |
| R9 | tenu | Nuit, crème, nappe brique + accent bleu ; points géranium en ornement ; séparations dessinées. |
| R10 | tenu | 85 liens, 0 avec moins de 2 propriétés au survol ; transition vérifiée image par image en phase 2 et dans les captures de build (avant les retouches de mise en page de cette phase). |
| R11 | tenu | 82 lignes en familles repliables, filtre, sélection à 3 niveaux, index collant ; 5 112 px à 390. |
| R12 | tenu | 82 prix sur 82 (la fourchette des bouteilles est écrite « 45 à 130 € »). |
| R13 | tenu | 4 plats avec prix sur l'accueil. |
| R14 | tenu (corrigé) | Aucun statut ouvert/fermé ni note d'avis ; la frise dit « Aujourd'hui » et non l'année du build. |
| R15 | tenu | Horaires détaillés sur « Venir » seulement, une ligne en pied. |
| R16 | tenu | Numéro en très grand une seule fois. En mobile, sur carte et maison, « Réserver » est dans l'en-tête collant. |
| R17 | tenu (corrigé) | 390×844 : façade et bouton (bas à 791 px) sur l'accueil ; sur-titres sortis des photos (accueil, maison). |
| R18 | tenu (corrigé) | h1 intérieurs entre 162 et 352 px à 1440. |
| R19 | tenu | `verifier-livraison.mjs` : OK ; polices 55,1 Ko. |
| R20 | tenu | Voir ci-dessous. |
| R21 | tenu | 0 glyphe d'icône dans dist/ ; flèches en SVG. |
| R22 | tenu (corrigé) | scrollWidth = largeur ; débordement de la frise à 768 corrigé. |

## Relecture R20
- [x] Tableau des horaires (padding, mardi distinct), formulaire de filtre, index des familles.
- [x] Frise maison (boîtes carrées, une colonne sous 900 px).
- [x] Boutons lisibles à 390 et 1440 ; ornements au repos.
- [x] Aucune image sous 200 px hors signature KYW (« Poisson » : 159 × 175 à 390, vignette de sélection, gardée).
- [x] Accents des capitales des titres.
- [x] Plan stylisé : libellés agrandis en mobile, plus de coupure.
