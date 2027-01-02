# Contrôle R1 à R22 (phase 3, 02/01/2027)

Mesures : Playwright hors dépôt, 1440×900, 390×844, 768 et 1280 px ; axe-core sur les 5 pages ; `verifier-livraison.mjs`.

| R | Résultat | Preuve |
|---|---|---|
| R1 | tenu | Vague (bandeaux, ligne d'eau, fenêtre-ondulée, tracé du domaine) sur chacune des 5 pages (captures). |
| R2 | échec partiel | Motifs rendus conformes à PLAN-SECTIONS.md. Maison : côte à côte, récit avec photo étroite et Villa sont trois formes photo/texte, dont deux consécutives. |
| R3 | tenu | Premiers écrans 1440 sans vide de plus de 200 px en colonne (captures). |
| R4 | tenu | h1 accueil 180 px à 1440, plus gros élément du premier écran. |
| R5 | échec mineur | Façade (2048 px) et terrasse (2048 px) à 1440 px : ratio 1,42 pour 1,5 demandé. `sizes` mobile corrigé (200vw) pour les deux recadrages hauts. |
| R6 | tenu | Accueil : façade en grand. |
| R7 | sans objet | Photos disponibles. |
| R8 | tenu | Fraunces / Instrument Sans ; textes HTML portés à 15 px au moins ; axe : 0 violation. Les libellés du plan SVG font environ 15 px à 390. |
| R9 | tenu | 3 fonds (lambris, crème, nuit), 1 accent orange, matière lambris. |
| R10 | tenu | Survols à 2 propriétés : 0 lien faible sur 5 pages (hors pied KYW) ; entrée, révélation, vague suiveuse, view-transition (mesures de phase 2). À la première image de la transition, les deux titres sont brièvement en fondu croisé. |
| R11 | tenu | Environ 20 lignes : grille et nav collante ; carte mobile 5 857 px. |
| R12 | tenu | Prix en cours présents sur la carte ; 45 € (Bon Plan de décembre 2026) périmé, non affiché ; petit déjeuner 18 € sur La maison. |
| R13 | tenu | Accueil : Tendance de saison 73 €, Balade 90 €, homard 70 €, Bon Plan. |
| R14 | tenu | Desserts sans prix : phrase client ; heures inconnues : « Service » / « Fermé » ; aucune mention de méthode. « Tendance de saison » à 73 € gardé (voir ETAT.md). |
| R15 | tenu | Doublon des jours retiré de l'accueil (titre d'appel et pied seulement). |
| R16 | tenu | Un bouton plein par écran (Réserver d'en-tête au trait) ; numéro en très grand sur Venir seulement. |
| R17 | tenu | 390×844 : CTA accueil à 788 px ; marque, image et CTA visibles. |
| R18 | tenu | h1 intérieurs : bas à 255 (carte), 395 (maison, corrigé de 528), 367 (venir), 412 (404) à 1440. |
| R19 | tenu | `verifier-livraison.mjs` OK, polices 51,9 Ko. |
| R20 | fait | Voir relecture ci-dessous. |
| R21 | tenu | 0 glyphe d'icône dans dist/. |
| R22 | tenu | Aucun débordement à 390, 768, 1280, 1440 et 390 → 800 → 390. |

## Relecture R20
- Composants relus : en-tête, scène, menus en escalier, ardoise, listes de plats, photos à bord ondulé, plan, tableau des jours, boutons, tracé, pied.
- Corrigé : espaces manquantes entre phrases (menus, chariot), libellés du plan traversés par la route, h1 de La maison trop haut et collé au chapeau, petits textes à 12 et 13 px, légende de terrasse qui affirmait un emplacement.
