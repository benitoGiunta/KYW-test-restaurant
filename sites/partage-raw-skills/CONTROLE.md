# Partage · raw-skills · contrôle D5 (phase 3, 01/01/2027)

Mesures : Playwright hors dépôt (1440×900, 390×844, 390/768/1280/800), `verifier-livraison.mjs`, captures pleine page.

| R | État | Preuve |
|---|---|---|
| R1 | tenu | Lame, Demi-lune, Emboîtement, Signe visibles sur les 5 pages ; signe photographié entier (maison) |
| R2 | tenu | Motifs conformes à PLAN-SECTIONS.md ; au plus 2 sections photo/texte par page, jamais de suite |
| R3 | tenu | Scène d'accueil pleine à 1440×900 ; pas de colonne vide de plus de 200 px à l'écran |
| R4 | tenu | h1 accueil 135 px à 1440 (autre texte du premier écran : 28 px) |
| R5 | tenu | largeur source / largeur rendue ≥ 1,5 pour toutes les photos (min. 1,50 ; salle 08 ramenée à 350 px) |
| R6 | tenu | Premier écran : assiette et citron pressé, lames resserrées en phase 3 pour dégager le sujet |
| R7 | sans objet | Photos de plats et de salle disponibles |
| R8 | tenu | Syncopate / Spectral ; texte sous 15 px : 0 (corrigé, 12 à 31 par page avant) ; axe sans violation sérieuse sur les pages (QA-build) |
| R9 | tenu, matière faible | Chaux, lin, ardoise + terre ; matière limitée au motif de lames du pied |
| R10 | tenu | Survols : 0 lien à moins de 2 propriétés (18, 33, 19, 19 liens, pied KYW exclu) ; transition vue à 80/250/450/800 ms sans superposition de textes ; reduced motion coupé |
| R11 | partiel | Filtre (« muscadet » → 1), bar en familles repliées, index collant, mobile 5 934 px (< 6 000, marge faible). Les 4 familles de cuisine restent ouvertes, non repliables |
| R12 | tenu | 121 prix ; les 10 « absents » du comptage brut sont les doubles verre/bouteille, affichés sur deux lignes |
| R13 | tenu | 5 plats avec prix + lunch 38 € |
| R14 | tenu | Aucune mention de méthode (script) ; heures de service non affichées faute de valeur sûre |
| R15 | tenu | Horaires en grille sur infos seulement ; une phrase ailleurs |
| R16 | tenu | CTA d'en-tête en contour ; téléphone en très grand sur infos seulement ; chaque page finit par un appel |
| R17 | tenu | 390×844 : marque, h1, CTA et photo dans le premier écran ; navigation sur une ligne (corrigé) |
| R18 | tenu | Bas du h1 des pages intérieures ≤ 466 px |
| R19 | tenu | `verifier-livraison.mjs` : OK, polices 38 Ko ; og:image recomposées en Syncopate par capture 1200×630 |
| R20 | tenu | Relecture ci-dessous |
| R21 | tenu | 0 glyphe d'icône dans dist/ (script) ; pas de capture iPhone |
| R22 | tenu | scrollWidth = largeur à 390, 768, 1280, 390→800→390 sur les 5 pages, aucun élément au bord |

## R20 (pleine page 1440 et 390)
- Carte, bar : titre « Du verre de muscadet à la chartreuse » passait sur la liste des vins : corrigé.
- Accueil : photo de tête masquée par les lames : corrigé. Titre « La salle » sur 6 lignes : réduit.
- Mobile : « La carte » et « La maison » coupés en deux dans l'en-tête : corrigé.
- Tableau des horaires, frise, équipe, plan d'accès, pieds : rien à corriger.

## Écarts non corrigés
- 404 : contraste 4,36:1 dans le pied KYW (paquet commun, non surchargeable).
- Audit : robots.txt / sitemap absents du site servi (faux positif connu sous `base`).
