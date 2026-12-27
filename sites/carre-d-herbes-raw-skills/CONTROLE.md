# Contrôle R1 à R20 (phase 3, 27/12/2026)

Mesures : Playwright hors dépôt, 1440×900 et 390×844, 5 pages ; audit sans FAIL ; axe (390) sans violation ; aucune erreur console.

| R | Résultat | Preuve |
|---|---|---|
| R1 | tenu | Parcelle, tige, étiquette de semis, rang visibles sur les pages (captures). |
| R2 | tenu | Formes propres : rangs de semis, planche de dégustation, triptyque, semainier, plan ; motifs conformes à PLAN-SECTIONS. |
| R3 | tenu | Ouvertures carte et infos resserrées après correction (capture 1440×900). |
| R4 | tenu avec écart | h1 accueil 108 px, carte 96 px ; maison et infos 71 px (R4 vise le héros de l'accueil). |
| R5 | tenu | Affichage au plus égal à source/1,5 ; srcset jusqu'à la largeur native (plafond 2048) ; logo en densités. |
| R6 | tenu | Assiette en couleur au premier écran de l'accueil. |
| R7 | sans objet | Photos disponibles. |
| R8 | échec partiel | Deux voix, aucun texte sous 15 px, un seul effet de plus de 100 px par page ; mais 9 à 13 tailles calculées (5 niveaux au plus demandés). Non corrigé. |
| R9 | tenu | Trois fonds (crème, sauge, vert), accent brique, grain. |
| R10 | tenu | Contrôlé en phase 2 (survols à 2 propriétés, transition image par image) ; captures de transition propres. |
| R11 | tenu | Grille et sommaire collant ; 4 ancres entières à 390. Carte mobile 7 479 px (la limite de 6 000 px vise les cartes de plus de 60 lignes). |
| R12 | tenu | Prix présents (comptage de la phase 1, prix inchangés). |
| R13 | tenu | Menus et plats nommés avec prix sur l'accueil. |
| R14 | tenu | Aucun statut calculé ; section fêtes liée à la date de build (retirée après le 27/12/2026). |
| R15 | tenu | Bon cadeau dit une seule fois (correction). |
| R16 | tenu | Accueil : bouton d'en-tête en contour, un seul bouton plein ; numéro en très grand sur la seule page infos. |
| R17 | tenu | 390×844 : marque, image, titre, action dans le premier écran. |
| R18 | tenu | Bas du h1 des pages intérieures sous 500 px. |
| R19 | tenu | verifier-livraison.mjs complet, polices 50,3 Ko. |
| R20 | tenu | Voir ci-dessous. |

## Relecture R20 (pleine page 1440 et 390)
Corrigé :
- filet du numéro qui barrait le texte (infos) ;
- « On en parle » sans marge basse (maison) ;
- bloc « Offrir » collé au bord et en doublon (infos) ;
- « FÊTES » tronqué dans le sommaire mobile ;
- contraste des mentions « 4 et 5 assiettes » (3,83:1) ;
- aria-label sans rôle ;
- espaces insécables supprimées par compressHTML.

Relu sans défaut : tableaux, semainier, grilles, boutons, ornements au repos, accents.
