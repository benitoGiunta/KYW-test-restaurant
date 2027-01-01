# CONTROLE · pizza-mania-florennes · raw-skills (phase 3, 01/01/2027)

Mesures : Playwright hors dépôt (1440×900, 1280×800, 768×1024, 390×844), `verifier-livraison.mjs`, captures pleine page des 5 pages à 1440 et 390.

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | toque sur les 5 pages, entière sur l'accueil après correction |
| R2 | tenu | motifs rendus conformes à PLAN-SECTIONS.md |
| R3 | tenu | accueil 1440 : vides de 136 à 193 px après correction |
| R4 | tenu | h1 121 px à 1440, « quoi + où » |
| R5 | sans objet | aucune photo de plat ni de lieu, aucune image agrandie |
| R6 | tenu avec réserve | toque et offre en mots dans le premier écran ; aucune photo de pizza disponible |
| R7 | tenu | typographie + trait d'auteur unique |
| R8 | tenu | 2 voix, aucun texte de contenu < 15 px, axe 0 violation sur accueil, carte, maison, infos |
| R9 | écart assumé | 3 fonds, 1 accent ; accent tomate justifié par la carte, pas par une photo (logo noir et blanc) |
| R10 | tenu | survols : 0 lien à moins de 2 propriétés (5 pages) ; transition : captures de la phase captures |
| R11 | tenu | 75 lignes, familles repliables, filtre, index collant, 4 980 px à 390 |
| R12 | tenu | 76 prix de donnees.json, 0 absent sur la carte |
| R13 | tenu | 5 plats avec prix sur l'accueil |
| R14 | tenu | aucun jour d'ouverture affirmé |
| R15 | tenu avec réserve | « 40 pizzas » rappelé sur accueil, carte et maison ; chapeau d'accueil dédoublonné |
| R16 | tenu avec réserve | en-tête et barre mobile retirés quand un bouton de page est visible ; numéro en grand sur infos seulement ; sur la 404 à 1440, le bouton du pied affleure sous « Voir la carte » |
| R17 | tenu | 390×844 : marque, toque entière, h1 sur 2 lignes, CTA à 706 px |
| R18 | tenu | h1 intérieurs finissent avant 470 px ; 404 : 502 px (page d'erreur) |
| R19 | tenu | verifier-livraison OK, polices 53,1 Ko |
| R20 | tenu | relecture ci-dessous |
| R21 | tenu | aucun glyphe (verifier) ; icône de lien externe restée sur la ligne |
| R22 | tenu | scrollWidth = largeur à 390, 768, 1280, 1440 et 390 → 800 → 390 |

## R20, défauts relevés et corrigés
1. Accueil 1440 et mobile : le panneau du titre tranchait la toque (blocs noirs aux bords droits). Panneau supprimé, toque entière, halo papier sur le titre.
2. Icône de lien externe seule à la ligne (pied, infos).
3. Guillemets « » lus « << >> » dans la police script.
4. 404 : toque trop grande, h1 trop bas.
5. Deux boutons « Commander » dans le même écran sur les pages intérieures.
