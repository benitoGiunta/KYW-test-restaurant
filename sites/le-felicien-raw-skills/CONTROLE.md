# Contrôle D5 (phase 3, 01/01/2027)

Mesures : Playwright hors dépôt, mouvement réduit, 390 / 768 / 1280 / 1440 px.

| R | État | Preuve |
|---|---|---|
| R1 | tenu | Cadre-couverture, Bandeau, filets, croquis sur chaque page ; couverture entière sur infos et carte (carte mobile corrigée en `contain`). |
| R2 | tenu | Motifs rendus conformes à PLAN-SECTIONS.md ; scène pleine page sur l'accueil seulement ; 1 photo/texte au plus par page. |
| R3 | tenu, réserve | Horaires (infos) recomposés en deux colonnes ; h1 de la maison élargi. Vides non mesurés boîte par boîte : jugés sur capture. |
| R4 | tenu | h1 à 1440 : accueil 121, carte 101, maison 104, infos 95, 404 92 px. |
| R5 | partiel | Largeurs affichées <= source / 1,5. Écarts assumés : filet du cadre sur les photos de tête (accueil, maison) ; la couverture (dessin, objet directeur) ouvre carte et infos. |
| R6 | tenu | Salle en couleur au premier écran. |
| R7 | sans objet | Photos présentes. |
| R8 | partiel | Deux voix ; textes de contenu et libellés >= 15 px (corrigé) ; un seul > 100 px par page (h1 infos ramené à 95). Échelle non limitée strictement à 5 niveaux. Contraste : seul échec axe connu, le pied KYW (4,36:1), paquet non modifiable. |
| R9 | tenu | Papier, lavis, vert ; accent cognac ; grain papier. |
| R10 | tenu, réserve | Entrée, tracé du cadre, index qui suit la lecture, transition sur le h1 (planches d-90). Survols 102/102 mesurés en phase 2, non remesurés ; pied KYW non surchargé. |
| R11 | tenu | Familles repliables, filtre, index collant ; carte mobile 5 979 px (< 6 000). |
| R12 | tenu | 70 champs prix de donnees.json, aucun montant absent de la carte. |
| R13 | tenu | 5 plats avec prix sur l'accueil (ligne à double prix corrigée en mobile). |
| R14 | tenu | Retiré : « confirmée par la brasserie », « à toute heure » (non prouvés). Aucun « à confirmer » visible. |
| R15 | tenu | Tableau d'horaires sur infos seulement, une ligne au pied. |
| R16 | tenu | « Réserver » en en-tête collant ; numéro géant une seule fois (infos). |
| R17 | tenu | 390x844 : h1 et bouton dans le premier écran sur les 5 pages ; 404 sans image. |
| R18 | tenu | Bas du h1 à 1440x900 : carte 500, maison 382, infos 479 px. |
| R19 | tenu | verifier-livraison.mjs : OK, 3 polices 56,1 Ko. |
| R20 | tenu | Voir ci-dessous. |
| R21 | tenu | 0 glyphe d'icône dans dist. |
| R22 | tenu | scrollWidth = largeur à 390, 768, 1280, 1440 et 390 → 800 → 390. Le débordement d'image signalé au shoot initial ne se reproduit pas (scrollWidth 1440). |

## Relecture R20
- Corrigé : ligne « Croquette » écrasée en mobile ; bandeau « Midi ou soir » illisible sur fond vert ; h1 de la maison illisible sur la photo ; croquis qui coupait le lettrage de la couverture ; moitié vide à côté des horaires.
- Vérifié sans défaut : carte (rubriques, filtre), frise, générique, plan stylisé, appels, pied, 404.
