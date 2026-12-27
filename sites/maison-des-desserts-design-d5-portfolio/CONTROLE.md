# Contrôle D5 — La Maison des Desserts

Captures 1440 × 900 et 390 × 844 (premier écran et pleine page) des 5 pages + 404, accueil en reduced-motion sans JS ; mesures Playwright (Chromium préinstallé). Deux tours de correction.

## Tableau R1–R20 (après le tour 2)
| R | État | Preuve |
|---|---|---|
| R1 | tenu | Étiquette (page courante de la nav, toutes pages ; prix, vedette, offre, n° 17, légendes), semelle festonnée (haut du pied sur toutes les pages, bas de la vitrine, entêtes de carte), plateau (06 accueil, 07/09 salon, 11/14 comptoir, 15 maison, plan infos). Objet 08 entier dans le héros. |
| R2 | tenu | Ouvertures distinctes (scène / sélection illustrée / titre sur pain / côte à côte / façade étiquetée) ; formes exclusives : vitrine, rubriques repliables, étal à étiquettes, numéral 1946, numéro d'affiche + plateau-plan. Au plus 1 photo/texte par page. |
| R3 | tenu | 1440 × 900 : étiquette, chapeau + CTA, puis h1 (bas à 890 px) chevauchant la photo (cols 5–12, à fond perdu). |
| R4 | tenu | h1 accueil 152 px, plus gros texte suivant 28 px. |
| R5 | tenu | Table de classement dans DIRECTION.md ; 08 au plus grand emplacement ; srcset jusqu'à la largeur native ; photos 13, 16–18 écartées et justifiées ; aucun filet autour d'une photo ; aucun héros répété. |
| R6 | tenu | Entremets rouge (08) en couleur au premier écran 1440 et 390. |
| R7 | sans objet | Photos de produit et de lieu disponibles ; aucun picto agrandi. |
| R8 | tenu | Bodoni Moda + Hanken Grotesk ; 0 texte de contenu < 15 px ; axe 0 ; effet > 100 px : nom (accueil), « 1946 » (maison), numéro (infos), une fois chacun, différents. |
| R9 | tenu | Fonds : ardoise, papier (#f3f3f1, carte de l'étiquette), glaçage ; accueil ardoise → papier → glaçage → papier → ardoise ; grain sur l'ardoise ; transitions festonnées. |
| R10 | tenu | Entrée (photo + étiquette + h1), révélation `view()` des étiquettes, interaction « piquer » (prix des signatures), transition de page h1/logo (520 ms, images sans superposition illisible) ; survols ≥ 2 propriétés sur tous les liens mesurés sauf 1 (courriel infos : mesure à 0, voir alertes). |
| R11 | tenu | ~120 lignes : 10 familles repliables (details), filtre Salé/Sucré/Boissons, vedette + 2 signatures avec photo en tête, index collant (barre défilante en mobile), carte mobile 4 323 px à l'ouverture, grille 2 colonnes, « prix affichés au comptoir » une fois. |
| R12 | tenu (avec exception R14) | 136/140 prix retrouvés ; les 4 manquants sont l'ardoise d'automne, masquée hors saison (R14) ; « 3,50 € (à confirmer) » omis. |
| R13 | tenu | 5 plats ou formules avec prix sur l'accueil, en étiquettes. |
| R14 | tenu | Offre du moment calculée au build (gâteaux de l'An le 27/12) ; ardoise d'automne masquée ; aucun statut ouvert/fermé ; notes « à confirmer / illisible » filtrées. |
| R15 | tenu | Horaires : une phrase (infos) + une ligne (pied) ; services sur infos seulement ; 1946 développé sur « La maison » ; heures fr-BE avec espaces insécables. |
| R16 | tenu | Bouton plein glaçage par écran (en-tête et pied en contour) ; numéro géant une seule fois (infos) ; appel propre en fin de chaque page ; logo réel dans l'en-tête sticky ; liens externes ↗ ; plan stylisé ; Instagram/Facebook en grand sur infos ; pied complet au-dessus du pied KYW inchangé. |
| R17 | tenu | 390 × 844 : logo, photo et CTA sur l'accueil ; titres non coupés (comptoir corrigé au tour 2) ; index de carte avec fondu de défilement ; commandes d'en-tête au même style. |
| R18 | tenu | h1 intérieurs : salon 209 px, comptoir 160, maison 199, infos 136. |
| R19 | tenu | Intégration `livraison.mjs` : build bloqué au tour 1 (img de repli en JPEG) puis conforme : og:* + og.jpg 1200 × 630, favicon + apple-touch-icon, canonical, JSON-LD Restaurant/Bakery, 404 propre, polices 32 Ko préchargées, aucune CSS Google. |
| R20 | tenu | Liste ci-dessous. |

## Corrections
- Tour 1 : classes de plateau non appliquées (portée Astro) → `:global` ; étiquette du héros mobile qui masquait la carte du gâteau → déplacée sous le CTA ; débordement mobile du comptoir (grille `1fr`) → `minmax(0, 1fr)` ; virgules Bodoni illisibles → police à axe optique ; heures coupées → espaces insécables ; « 1946 » en double sur la maison → retiré du texte ; R19 bloquant sur les img JPEG → repli WebP.
- Tour 2 : titre du comptoir qui chevauchait le pain en mobile ; deux boutons pleins par écran (en-tête) → en-tête en contour ; `sizes` sous-estimés (maison) ; note « prix illisible (à confirmer) » rendue sur la carte → filtrée ; papier crème → blanc neutre de l'étiquette ; héros photo élargi (cols 5–12).

## R20 — relecture composant par composant
- En-tête : logo net (132 px pour 330 natifs), étiquette de page courante lisible, Commander/Menu même style.
- Étiquettes : texte jamais coupé, ombre courte, filet or intérieur ; angles −10° à 9°.
- Semelles : festons continus, sans coupure au bord droit.
- Plateaux : sujet centré dans chaque disque (pains recadrés à 60 %).
- Carte : rubriques fermées lisibles, prix alignés à droite, aucune colonne vide.
- Ledgers (comptoir, presse, services) : padding vertical 18–22 px, prix multiples renvoyés à la ligne proprement.
- Boutons : contraste AA (blanc sur glaçage 6,6:1 ; glaçage sur papier sur bandeau rouge).
- Aucune image affichée sous 200 px hors logo.
