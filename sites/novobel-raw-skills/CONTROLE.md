# Novobel · raw-skills · contrôle D5 (phase 3, 30/12/2026)

Mesures : scripts Playwright hors dépôt sur les 6 pages (accueil, métier, projets, maison, contact, 404) à 390 et 1440 px, plus 768/1024/1280 pour les largeurs.

| R | Verdict | Preuve |
|---|---|---|
| R1 objet devient système | tenu | Plaque, Équerre et Marche visibles sur les 6 pages (captures). |
| R2 pas de charpente commune | tenu | Formes exclusives : scène, escalier, coupe d'immeuble, trois faces, cartouche. |
| R3 premier écran plein | tenu avec réserve | 1440×900 : accueil, projets, maison et contact composés ; métier laisse un vide sous la Plaque à gauche (escalier montant, voulu). |
| R4 h1 dominant | tenu (corrigé) | h1 accueil 109 px ; pages intérieures 88 px (78 avant) ; numéro du contact ramené à 88 px. |
| R5 photos | tenu (corrigé) | Scène bornée à 1365 px (source 2048, rapport 1,50) ; autres photos ≥ 1,75 à 1440. |
| R6 héros produit/lieu | tenu | Intérieur rénové (photo 09). |
| R7 sans photo | tenu | Projets en stratégie typographique. |
| R8 deux voix | tenu avec réserve | Aucun texte < 15 px, aucun contraste sous le seuil ; corps 17/19 px ramenés au niveau texte ; restent 17 px (pied KYW et liens) et les grands corps locaux (48, 112 px). |
| R9 palette | tenu | Fonds plâtre, béton, anthracite ; jaune en accent ; trame isométrique. |
| R10 mouvement | tenu avec réserve | 106 liens : 0 sous 2 propriétés (6 non survolables, un par page, vraisemblablement le lien d'évitement hors écran) ; reduced motion : 0 animation ; transition sans double titre, arête doublée pendant un instant. |
| R11 carte | tenu | 4 services, une composition, sans sous-navigation. |
| R12 prix | sans objet | Aucun prix (entreprise de rénovation). |
| R13 offre nommée sur l'accueil | tenu | 4 services et 4 projets nommés. |
| R14 rien d'incertain | tenu | Pas d'horaires ni de statut ; hypothèses dans site.ts. |
| R15 un fait, un endroit | tenu (corrigé) | Liste des 3 valeurs masquée à l'écran (le cube les porte) ; « La qualité avant tout » reste sur accueil et maison (signature de marque). |
| R16 une action, numéro géant une fois | tenu | Lien tel ≥ 40 px sur la seule page contact. |
| R17 mobile | tenu | 390×844 : marque, photo et « Appeler » au premier écran ; aucun titre coupé. |
| R18 h1 intérieur | tenu (corrigé) | Bas du h1 ≤ 500 px partout (maison : 575 avant, 468 après). |
| R19 livraison | tenu | `verifier-livraison.mjs` : complet, polices 39,6 Ko. |
| R20 relecture visuelle | tenu (corrigé) | Voir ci-dessous. |
| R21 glyphes | tenu | 0 glyphe (grep en locale UTF-8). |
| R22 largeurs | tenu | scrollWidth = largeur à 390, 768, 1024, 1280 et 390→800→390. |

## R20, composant par composant
- Cartouche contact : numéro débordait du cadre à 1440 : corrigé (taille en `cqi`).
- Escalier : 4e marche trop étroite pour « Rénovation » : colonne élargie.
- Accueil « Le métier » : grand vide sous le texte en bureau : texte et deux photos sur une ligne dès 64 rem.
- Lien itinéraire : flèche détachée à 768 : corrigé.
- Adresse : « boîte / 1 » : espace insécable.
- Tableaux, boutons, ornements, pied : rien à reprendre.
