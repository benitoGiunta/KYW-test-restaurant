# CONTRÔLE D5 · ferme-blanche-d-asie-raw-skills (phase 3)

Mesures : Playwright hors dépôt sur les 5 pages (accueil, carte, domaine, infos, 404) à 1440×900 et 390×844.

| R | Statut | Preuve |
|---|---|---|
| R1 | tenu | Plateau, Anneau, arcs et pastilles ; un disque sur chaque page (infos : plan en disque). |
| R2 | tenu | Une forme propre par page (tour de table, index collant, rail en quinconce, plan en disque), conforme à PLAN-SECTIONS.md. |
| R3 | tenu | Captures 1440 : héros composés, pas de vide de plus de 200 px. |
| R4 | tenu | h1 d'accueil 120 px à 1440, 49 px à 390. |
| R5 | tenu | Largeur source / affichée entre 1,6 (835 px pour 1400) et 5. 11-plat-cocotte écartée (illisible). Wok éclairci par filtre CSS. |
| R6 | tenu | Salle ronde avec son plateau tournant. |
| R7 | sans objet | Photos disponibles. |
| R8 | tenu | Cinzel / Karla ; plus de texte sous 15 px (pastilles relevées) ; prix ramenés à la taille du nom. Niveaux d'échelle : 5 variables `--t-*`. |
| R9 | tenu | Fonds chaux, miel, wengé (+ pied KYW) ; matière : cernes concentriques sur le wengé. |
| R10 | tenu, une réserve | Entrée, révélation, tour de table, transition (3 images : fondu puis carte, sans superposition). Survols : 2 propriétés partout sauf le lien du pied KYW (paquet partagé, non surchargeable). Reduced motion : ni `mv` ni animation. |
| R11 | tenu | 59 lignes à prix dans les données : grille et index collant. 7465 px à 390 (pas de plafond sous 60 lignes). |
| R12 | tenu | 57 prix sur 59 retrouvés ; les 2 absents sont les menus de fêtes passés (45 € et 65 €), omis volontairement. |
| R13 | tenu | 5 services et 4 plats avec prix sur l'accueil. |
| R14 | tenu | Horaires et téléphone des données ; titre des avis reformulé (plus de « habitués »). |
| R15 | écart assumé | 81, 57 et 48 rappelés en « signatures » puis dans leur famille ; 109 dans deux familles (nouilles et fruits de mer). |
| R16 | tenu | Numéro en grand sur infos seulement ; un appel propre en fin de page. |
| R17 | tenu | 390 : marque, image, h1 et bouton dans le premier écran. |
| R18 | tenu après correction | Bas du h1 : carte 260, domaine 458 (était 782), infos 352, 404 403 px. |
| R19 | tenu | `verifier-livraison.mjs` OK ; polices 38,6 Ko. |
| R20 | tenu | Liste ci-dessous. |
| R21 | tenu | Contrôle des glyphes dans `verifier-livraison.mjs`. |
| R22 | tenu | 390, 768, 800, 1280, 390 : aucun débordement sur les 5 pages. |

## Relecture R20
- Tableau des horaires : filets désalignés (cellule en flex), corrigé.
- Plan d'accès : « Parking » chevauchait le point, corrigé.
- Titre du domaine sur 6 lignes, corrigé.
- Disques sombres de la carte : photo remplacée (vedette), wok éclairci.
- Anneau sur photo claire : halo wengé.
- Avis en capitales longues : passés dans la police de lecture.
- Lien actif de la navigation : survol à 2 propriétés.
