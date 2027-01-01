# Contrôle D5 (phase 3, 2027-01-01)

Preuves : script Playwright hors dépôt (1440×900 et 390×844, 5 pages, largeurs 390/768/1280/800/390), captures pleine page, QA-build.md.

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | Sceau, pavage, colonne, fenêtre ronde visibles sur chaque page (planches). |
| R2 | tenu | Motifs conformes à PLAN-SECTIONS.md (scène, ticket de pesée, affiche entière, plan stylisé, 404) ; au plus 1 section photo/texte de suite. |
| R3 | tenu | Premiers écrans composés, aucun vide de colonne visible. |
| R4 | tenu | h1 à 120 px à 1440. |
| R5 | tenu | Sources 1920 px pour un héros de 960 px (x2) ; 02 à 1000 px pour 560 px (x1,8) ; vignettes 645 px pour 300 px (x2,1). |
| R6 | tenu | Bol de bouillon en couleur au premier écran. |
| R7 | sans objet | Photos disponibles. |
| R8 | tenu | Oswald / Literata ; libellé de colonne mobile remonté de 13 à 15 px ; contraste des noms chinois de la carte corrigé (4,11 puis #a3461f). |
| R9 | tenu | Trois fonds (crème, orange pavé, ardoise) en alternance. |
| R10 | tenu après correction | Les fenêtres rondes ne s'ouvraient jamais (seuil d'observation 0,2 jamais atteint sous clip-path 6 %) : corrigé, 0 cible non révélée. Transition image par image sans superposition ni erreur. Survols mesurés en phase 2. |
| R11 | tenu | 43 lignes, grille et index collant ; carte mobile 7790 px (limite de 6000 px réservée aux cartes de plus de 60 lignes). |
| R12 | tenu | Les 11 valeurs de prix distinctes de donnees.json sont dans le HTML. |
| R13 | tenu | Cinq menus nommés avec prix sur l'accueil. |
| R14 | tenu | Dimanche (null) jamais affirmé : « appelez avant de passer ». |
| R15 | tenu | Tableau horaire détaillé sur infos, résumé en une ligne au pied. |
| R16 | tenu | Un bouton principal par écran ; numéro en grand une seule fois (infos). |
| R17 | tenu | Accueil 390 : logo, photo, h1 (426-544) et bouton dans le premier écran. |
| R18 | tenu après correction | h1 du malatang ramené à 96 px au-delà de 820 px : il finit à 492 px à 1440 (581 avant). |
| R19 | tenu | verifier-livraison.mjs OK, polices 54,1 Ko. |
| R20 | tenu après correction | Relecture pleine page ; titre et jauge d'épices coupés sur malatang à 390, libellés « 22 h / 24 h » superposés sur infos : corrigés. |
| R21 | tenu | 0 glyphe Unicode d'icône dans les HTML et CSS de dist. |
| R22 | tenu après correction | scrollWidth = largeur et aucun texte au-delà du bord sur les 5 pages aux 5 largeurs. |

Focus clavier : le signalement « bouton du héros sans focus visible » de QA-build est un faux positif (contour crème de 3 px mesuré).
