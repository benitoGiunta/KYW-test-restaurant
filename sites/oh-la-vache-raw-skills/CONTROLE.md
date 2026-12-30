# CONTROLE D5 · oh-la-vache-raw-skills (phase 3, 30/12/2026)

Mesures : Playwright hors dépôt à 390, 768, 1280 et 1440 px, sur les 5 pages ; captures de l'agent « captures » (accueil, carte, 404) et captures pleine page ajoutées (maison, infos).

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | Plaques, taches et poteau du totem sur les 5 pages (captures). |
| R2 | tenu | Motifs rendus conformes à PLAN-SECTIONS.md ; accueil avec scène totem pleine page. |
| R3 | tenu | Captures 1440 du premier écran : texte et image composés, pas de vide de plus de 200 px relevé à l'œil (pas de mesure DOM des vides). |
| R4 | tenu | h1 accueil 124 px à 1440 (110 px à 1280). |
| R5 | tenu, réserve | Source maximale du srcset / largeur affichée à 1440 : 1,88 à 3,55, sauf lustre 1,49 et tente rouge 1,19 avant ajout de la largeur 1440 (sources 1440 px, non remesurées après). Aucune image au-delà de sa largeur native. |
| R6 | tenu | Héros : entrecôte en couleur. |
| R7 | sans objet | Photos disponibles. |
| R8 | tenu | Deux voix (affiche condensée, serif de lecture) ; aucun texte sous 15 px relevé à 390-1440. |
| R9 | tenu | Noir, lait, rouge tente (maison) ; 4 alternances sur accueil ; matière : taches du poteau. |
| R10 | tenu | Mesure de phase 2 (0 lien sous 2 propriétés au survol) ; transition : images d-90 sans superposition lisible. Non remesuré en phase 3. |
| R11 | tenu | 226 lignes en familles repliables, filtre, index collant ; hauteur mobile 5 833 px (< 6 000). |
| R12 | tenu | 231 champs prix de donnees.json : tous les montants (233) retrouvés dans la carte. |
| R13 | tenu | 5 plats nommés avec prix sur l'accueil. |
| R14 | tenu | Aucune mention de méthode ; horaires des données, sans statut « ouvert ». |
| R15 | tenu | Tableau des horaires sur infos seulement ; pied en une ligne. |
| R16 | tenu | Numéro géant une seule fois (infos). |
| R17 | tenu | 390×844 : marque, image, h1 (390-593) et CTA visibles. |
| R18 | tenu après correction | h1 (haut-bas) à 1440 : carte 130-340, maison 122-453 (avant 239-671), infos 114-360 (avant 114-521). |
| R19 | tenu | verifier-livraison.mjs passe ; polices 43,1 Ko. |
| R20 | tenu après correction | Voir ci-dessous. |
| R21 | tenu | 0 glyphe d'icône Unicode dans dist/ (HTML, CSS). |
| R22 | tenu | scrollWidth = largeur à 390, 768, 1280, 1440 et après 800 → 390 ; aucun élément hors bord ; object-position explicites. |

## Relecture R20 (tour 1)
- Corrigé : index « Familles » de la carte (taches du poteau sous les libellés, aspect cassé) : taches limitées à la tranche gauche.
- Corrigé : formules à 1440, seconde rangée aux deux tiers vide : les deux suggestions occupent la largeur.
- Corrigé : en-tête « RÉSERVERAU » (espace avalée par le bouton en flex).
- Corrigé : h1 de maison et infos trop bas ou trop hauts (R18) ; attributs `sizes` des deux grandes taches relevés.
- Vu sans défaut : tableau des horaires, plan d'accès, panneaux d'appel, pied, 404 du site.
- La 404 signalée par axe dans QA-build.md est la réponse brute du serveur de capture, pas celle du site.
