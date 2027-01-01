# CONTROLE · R1 à R22 (phase 3, 01/01/2027)

Mesures : Playwright (script hors dépôt) à 1440, 1280, 1024, 768 et 390 px, `verifier-livraison.mjs`, audit de l'agent captures (0 FAIL).

| R | Verdict | Preuve |
|---|---|---|
| 1 | tenu | Panneau, Paraphe, Brique, Signature tirés de l'enseigne, sur les 5 pages (DESIGN.md) |
| 2 | tenu | ouvertures différentes ; formes propres (menus en plaques, espaces alternés, horaires en grille, plan) ; scène façade sur l'accueil |
| 3 | tenu | façade à fond perdu et panneau superposé ; aucun vide de plus de 200 px dans une colonne du premier écran |
| 4 | tenu | h1 accueil 95 px à 1440, plus gros élément, phrase « quoi + où » |
| 5 | tenu après correction | bandeau infos : 08 (1417 px affiché à 1440) remplacé par 02 (2400 px) ; chaque photo affichée à 1/1,5 de sa source au plus |
| 6 | tenu | premier écran : façade et enseigne, signature entière à 1440, 1280 et 390 |
| 7 | sans objet | photos disponibles |
| 8 | tenu, réserve | Cormorant Garamond / Jost ; aucun texte sous 15 px (libellés du plan portés à 15,7 px en mobile) ; les h1 carte et infos ont la même taille (130 px) ; contraste 4,36:1 dans le pied KYW (paquet partagé, non modifié) |
| 9 | tenu | chaux, panneau, brique + accent laiton ; matière joints de brique |
| 10 | tenu | entrée, révélation, lueur, view transition `titre` ; survols : 98 liens mesurés sur 5 pages, 0 à moins de 2 propriétés ; Safari/Firefox : navigation simple |
| 11 | tenu | 16 lignes : grille et sommaire collant |
| 12 | tenu | tous les prix de la carte d'hiver présents ; seul « 80 € » absent (menu de Noël terminé) |
| 13 | tenu | accueil : 4 menus et 2 plats avec prix ou supplément |
| 14 | tenu | état d'ouverture calculé au build (fermeture jusqu'au 5 janvier) ; note Google non affichée |
| 15 | tenu après correction | adresse une fois dans le contenu de chaque page (retirée des héros accueil et infos) ; le pied la répète, comme sur tout site |
| 16 | tenu, réserve | « Réserver » unique action ; l'en-tête et le héros montrent la même action ; numéro en grand une seule fois (infos) |
| 17 | tenu | 390×844 : marque, photo et bouton dans le premier écran |
| 18 | tenu après correction | h1 intérieurs sous 500 px à 1440 (carte et maison remontés) |
| 19 | tenu | `verifier-livraison.mjs` : OK, polices 48,7 Ko |
| 20 | tenu après correction | voir ci-dessous |
| 21 | tenu | 0 glyphe d'icône ; flèches en SVG |
| 22 | tenu | `scrollWidth` = largeur à 390, 768, 1024, 1280, 1440 et après 390 → 800 → 390 |

## Relecture R20 (pages entières à 1440 et 390)
Corrigé : façade débordant sur la section suivante (sans JS ou en mouvement réduit) ; panneau du héros masquant l'enseigne ; cellules du tableau d'horaires sans marges ; tableau tronqué à 390 (désormais en deux colonnes Midi / Soir) ; libellés du plan illisibles à 390 ; « 800 m » coupé en fin de ligne.
