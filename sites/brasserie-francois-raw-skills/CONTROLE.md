# Contrôle D5 (R1 à R22) · brasserie-francois-raw-skills · phase 3 (30/12/2026)

Preuves : mesures Playwright (hors dépôt) à 1440×900 et 390×844 en DPR 2, captures pleine page des 5 pages, images de la transition, `verifier-livraison.mjs`.

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | Sous-main sur chaque page (pied), anneau sur accueil, carte, étage, infos, 404, ruban en tête de page. |
| R2 | tenu, réserve | Ouvertures accueil (scène) et carte (typographique) propres ; étage et infos partagent la forme titre + photo à droite (le plan prévoyait une bande pour infos ; source 900 px, une bande pleine largeur serait agrandie, R5). |
| R3 | tenu, réserve | Aucune section à moitié vide après centrage du sous-main des horaires ; l'ouverture de la carte laisse sa moitié droite libre (environ 190 px de haut), voulue typographique. |
| R4 | tenu | h1 accueil 151 px, plus gros élément du premier écran. |
| R5 | tenu | Sources 1024 / 900 px pour 480 à 600 px affichés au maximum (ratio ≥ 1,5). |
| R6 | tenu | Moules en anneau au premier écran de l'accueil. |
| R7 | sans objet | Photos de plats et du lieu disponibles. |
| R8 | tenu | Oswald / Libre Caslon ; 0 texte sous 15 px hors pied KYW (rubans d'index passés de 14 à 15 px) ; h1 intérieurs plafonnés à 99 px ; audit axe : 0 violation sur accueil et carte. |
| R9 | tenu | Trois fonds (noir, crème, brun), 1 accent or, grain ; sceau BF aux frontières. |
| R10 | tenu, réserve | Survols à 2 propriétés (infos 19/19, accueil, carte, 404 ; ruban « Réceptions » complété). Transition : ancien titre éteint avant l'entrée du nouveau, aucune superposition lisible ; elle passe par un court écran noir et se lit comme un fondu successif plus qu'un morphing. |
| R11 | tenu | Familles repliables, filtre, index collant ; carte mobile 5 419 px (< 6 000). |
| R12 | tenu | 65 chaînes de prix de donnees.json, 0 absente du rendu. |
| R13 | tenu | 5 plats avec prix sur l'accueil. |
| R14 | tenu | Aucune mention de source ; états saison et tarifs selon la date de build. |
| R15 | tenu | Horaires complets sur infos, résumés au pied. |
| R16 | tenu | Une action pleine par écran ; numéro en très grand sur infos seulement. |
| R17 | tenu | 390×844 : logo, image et CTA dans le premier écran de l'accueil ; « Brasserie » ne passe plus sur la photo. Pages intérieures : action = « Réserver » de l'en-tête. |
| R18 | tenu | h1 intérieurs à 197 px du haut à 1440. |
| R19 | tenu | `verifier-livraison.mjs` : liste complète, polices 45,4 Ko. |
| R20 | tenu | Relecture ci-dessous, un tour de corrections. |
| R21 | tenu | 0 glyphe d'icône dans dist/. |
| R22 | tenu | Aucun débordement à 390, 768, 1280 ni après 390 → 800 → 390 ; tableau des horaires contenu à 360 et 390. |

## QA sections et images
- Motifs rendus conformes à `PLAN-SECTIONS.md`, sauf l'ouverture infos (côte à côte au lieu d'une bande).
- Aucune image agrandie ; point focal explicite et sujet visible à 390 et 1440 ; aucun texte posé sur une photo.

## Relecture R20 (5 pages, 1440 et 390)
Corrigé : titre d'accueil sur la photo (390), prix rejetés sous les plats (390), tableau des horaires débordant du cadre (390) et panneau décentré (1440), chevron des familles rejeté à la ligne, numéros de téléphone coupés, apostrophes droites et tirets d'intervalle, rubans d'index à 14 px.
