# Contrôle D5 — pizzeria-de-boninne · raw-skills (30/12/2026, phase 3)

Preuves : Playwright hors dépôt sur `dist/` (390, 768, 1280, 1440), `verifier-livraison.mjs`, planches de l'agent captures.

| R | Résultat | Preuve |
|---|---|---|
| R1 | tenu | Médaillon, rinceaux, cartouche, parts : visibles sur les 5 pages. |
| R2 | tenu | Ouvertures distinctes (scène, roue, cartouche maison, adresse, 404) ; motifs conformes au plan, sauf la vedette de la carte, rendue sans photo. |
| R3 | tenu avec réserve | Plus grand vide vertical du premier écran à 1440 : accueil 0, carte 184, maison 120, infos 194 px. 404 : 295 px mesurés, la mesure ne compte pas le pied. |
| R4 | tenu | h1 accueil 124 px, plus gros élément du premier écran. |
| R5 | tenu | Photo du four : 340 px affichés, srcset jusqu'à 680. Une seule photo, sur l'accueil. |
| R6 | tenu | Pizza en couleur dans le premier écran ; le titre ne touche plus que le bas du médaillon. |
| R7 | tenu | Système typographique + ornements du logo, aucune photo libre. |
| R8 | tenu avec réserve | Navigation mobile 13 -> 15 px, badge « nouveau » 12 -> 15 px. Chiffres romains décoratifs (aria-hidden) conservés. Axe : 0 violation sur accueil et carte (phase captures). |
| R9 | tenu | noir / farine / braise, un accent or, grain. |
| R10 | tenu | 0 lien à moins de 2 propriétés au survol (pied KYW exclu) ; transition capturée sans superposition illisible. |
| R11 | tenu | 390 px : 4 908 px à l'ouverture (8 069 avant : familles fermées en mobile). Filtre, index collant. Signatures sans photo (une seule photo disponible). |
| R12 | tenu (carte sur place) | Seuls absents : des prix de `carte_emporter`, écartés par `donnees.json` (« publier la carte sur place par défaut »). |
| R13 | tenu | La Dolce Vita, Tartufata, Pâtes à la pistache, avec prix. |
| R14 | tenu | Aucun statut ouvert/fermé, aucune mention « à confirmer ». |
| R15 | tenu | Horaires en phrase, prix fr-BE (suppléments corrigés : « + 2,50 € »), « Neuf familles » corrigé (« Dix » était faux). |
| R16 | tenu | Un bouton plein par écran, numéro géant sur infos seulement. |
| R17 | tenu | 390×844 : marque, photo, CTA dans le premier écran. |
| R18 | tenu | Bas du h1 : carte 415, infos 281 ; maison 599 px (titre centré sous le rinceau, début à 297 px). |
| R19 | tenu | `verifier-livraison.mjs` : complet, polices 45 Ko. |
| R20 | tenu | Voir ci-dessous. |
| R21 | tenu | 0 glyphe icône dans dist/. |
| R22 | tenu | 390, 768, 1280, 390->800->390 : scrollWidth = largeur sur les 5 pages (maison 414/390 et infos 1299/1280 corrigés). |

## Relecture R20
Corrigé : citation de la maison (un mot par ligne), titre des horaires sur trois lignes, h1 sur la pizza, débordements, heures coupées entre chiffre et « h », chiffres romains hors des parts, roue (8e part « Boissons » au lieu d'omettre les bières).
Relu sans défaut : tableaux de la carte, grille « Crée ta pizza », boutons, pieds, plan stylisé, 404.
