# Contrôle D5 (section C de regles.md) — phase 3, 01/01/2027

Mesures : script Playwright hors dépôt (1440×900, 390×844, 768, 1280), shoot.mjs/axe, verifier-livraison.mjs.

| R | État | Preuve |
|---|---|---|
| R1 | tenu | losange sur chaque page : masques photo, cartouches, repères, pointes de section, transition `tete` |
| R2 | tenu | scène, échiquier, frise taillée, plan stylisé ; pas la charpente interdite |
| R3 | tenu | premier écran des 5 pages relu ; ouvertures bornées à min(76vh, 720px) (corrigé : plus de 1000 px avant) |
| R4 | tenu | h1 accueil 109 px à 1440, plus gros élément du premier écran |
| R5 | tenu | bandes photo bornées à source/1,5 (salle 1066, terrasse 1333) ; `sizes` relevés pour les paysages recadrés en carré |
| R6 | tenu | premier écran : viande à la pince sur le feu |
| R7 | sans objet | photos disponibles |
| R8 | tenu | Oswald + Bitter ; texte min 15 px (cartouches mobiles 14 px corrigés) ; plus de 100 px : h1 accueil ou numéro infos seulement (69 € ramené à 96 px) ; axe 0 violation (accueil, carte, maison, infos, 404) |
| R9 | tenu | noir / crème / rouge, fonds alternés |
| R10 | tenu | `tete` et `titre` à 560 ms ; tous les liens visibles changent au moins 2 propriétés (exception : lien d'évitement hors écran) ; reduced-motion : 0 texte masqué |
| R11 | tenu | carte mobile 3999 px (< 6000), familles repliables, filtre, index collant |
| R12 | tenu | 71 prix de donnees.json, 0 absent |
| R13 | tenu | 4 plats + Menu Viandard avec prix sur l'accueil |
| R14 | tenu | jours non établis omis, formule client sur infos |
| R15 | tenu | horaires retirés du pied ; chapeau infos reformulé ; prix Viandard une fois sur l'accueil ; détail des horaires sur infos seul |
| R16 | tenu | 1 bouton plein par premier écran ; numéro en grand une fois (infos) |
| R17 | tenu | 390×844 : marque, losange photo, h1, bouton (bas 716 px) |
| R18 | tenu | bas du h1 à 1440 : carte 441, maison 416, infos 496 |
| R19 | tenu | verifier-livraison : OK, 5 pages, polices 48,7 Ko ; twitter:card ajouté ; sitemap présent |
| R20 | tenu | relecture ci-dessous |
| R21 | tenu | 0 glyphe d'icône dans dist/ (verifier-livraison) |
| R22 | tenu | scrollWidth = largeur à 390, 768, 1280, 1440 et 390→800→390 ; portrait maison mobile porté à 440 px |

## Relecture R20 (pleine page 1440 et 390)
Corrigé : cartouches en losange qui barraient leur texte (remplacés par un repère devant) ; losange 404 collé au titre ;
bande salle agrandie au-delà de la source ; ouvertures maison/infos trop hautes ; liens de 20 px de haut (44 px) ;
« maturée 14 j.. » ; coordonnées GPS affichées dans le lien d'itinéraire ; formules non établies (« cette saison »,
« au cœur de Namur »).
La forme blanche sur la photo de héros est la pince, pas un défaut de la source.

## Plan de sections et images
Motifs rendus conformes à PLAN-SECTIONS (S, M, G, B, P, C ; I, L ; F, L, M ; T, plan, P). Un héros par page, focales explicites, aucun texte posé sur photo sans fond sauf la surimpression du titre d'accueil (zone sombre).
