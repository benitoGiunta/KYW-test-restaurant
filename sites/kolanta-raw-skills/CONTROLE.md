# Contrôle D5 · kolanta-raw-skills (phase 3, 30/12/2026)

Mesures : Playwright sur le build servi, 5 pages (accueil, carte, maison, infos, 404) à 390, 768, 1280, 1440.

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | L'arche (masque, liseré, pointe, numéros, jours) visible sur les 5 pages. |
| R2 | tenu | Ouvertures et formes propres : scène, matrice des currys, arcade, semaine d'arches et plan. |
| R3 | tenu (après correction) | h1 accueil passé sur 3 lignes (124 px) : le vide de la colonne gauche du premier écran repasse sous 200 px (lecture sur capture). |
| R4 | tenu | h1 accueil 124 px à 1440, 110 px à 1280. |
| R5 | tenu | 0 image affichée au-delà de largeur source / 1,5 (srcset). |
| R6 | tenu | Héros : canard à l'orange en couleur. |
| R7 | sans objet | Photos disponibles. |
| R8 | partiel | Marcellus + Jost, contenu >= 15 px (12 px seulement sur les initiales de jours, aria-hidden). Plus de 5 tailles (14 relevées à 390). |
| R9 | tenu | Bordeaux, or, crème, ardoise tirés des photos ; fonds alternés ; grain. |
| R10 | tenu | Survols sans changement : 0 (shoot + phase 2) ; transition maison sur 3 images, sortie avant entrée ; reduced-motion mesuré en phase 2. |
| R11 | tenu avec réserve | 56 plats + 2 menus, navigation collante ; page de 9 900 px à 390 (seuil de 6 000 px réservé aux cartes de plus de 60 lignes). |
| R12 | tenu | 58 prix de donnees.json, 0 absent. |
| R13 | tenu | 4 plats avec prix sur l'accueil. |
| R14 | tenu | Aucune mention de méthode ; pas de statut ouvert/fermé. |
| R15 | partiel | Adresse retirée de la plaque d'appel (infos). Restent le titre + le pied (infos) et héros + pied (accueil), le pied complet étant exigé par R16. |
| R16 | tenu | Numéro en très grand une fois (infos) ; en-tête collant ; plan stylisé ; bouton du pied porté à 44 px. |
| R17 | tenu | 390x844 : marque, arche, titre et CTA dans le premier écran. |
| R18 | tenu | h1 intérieurs entre 150 et 290 px du haut. |
| R19 | tenu | verifier-livraison.mjs OK, polices 36,7 Ko. |
| R20 | tenu | Pleines pages 1440 et 390 des 5 pages relues (liste ci-dessous). |
| R21 | tenu | 0 glyphe d'icône Unicode dans le HTML et le CSS de dist/. |
| R22 | tenu | Aucun élément hors écran à 390, 768, 1280 ; 390 → 800 → 390 sans débordement. |

## Relecture R20 (défauts trouvés et corrigés)
- Accueil, « Quatre numéros » : prix rejeté sous le numéro (grille) : corrigé.
- Carte mobile, matrice : prix et libellés tassés ou coupés : libellé au-dessus du numéro.
- Carte mobile : vignettes de rubrique sous 200 px : portées à 13 rem. « Sauté aux bœuf » : « Sauté au bœuf ».
- Infos : « Ko Lanta » masqué par l'arche du plan ; libellés du plan illisibles à 390 : corrigés.
- Pied : jour fermé au contraste 2,25:1 ; `aria-label` interdit sur un `p` : corrigés.
