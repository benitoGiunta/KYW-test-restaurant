# Contrôle D5 · parfums-d-asie raw-skills (phase 3, 30/12/2026)

Mesures : Playwright hors dépôt, 1440, 390, 768, 1280 px en DPR 2, 5 pages (404 comprise).

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | Cadre-lanterne, médaillon, cordon visibles sur les 5 pages (404 : médaillon, cordon, halo, sans photo). |
| R2 | tenu (corrigé) | La salle avait 3 sections photo/texte, dont 2 consécutives : les deux espaces forment un diptyque. |
| R3 | tenu (corrigé) | Infos : moitié droite vide à 1440, occupée par le cadre-lanterne du comptoir. |
| R4 | tenu | h1 d'accueil 120 px à 1440 ; autre texte du premier écran 18 px. |
| R5 | tenu (corrigé) | naturalWidth / largeur utile ≥ 1,50 à 1440 (frise : 1,39 avant, 1,53 après). Logo KYW hors site. |
| R6 | tenu | Accueil : photo du lieu (lanternes) en couleur. |
| R7 | sans objet | Photos du lieu disponibles. |
| R8 | tenu, réserve | Deux voix ; aucun texte sous 15 px. Axe (audit) : 4,36:1 dans le pied KYW sur la 404 (paquet partagé, non surchargé). |
| R9 | tenu | Laque, papier, rouge ; grain ; fonds alternés sur l'accueil. |
| R10 | tenu, réserve | Survols ≥ 2 propriétés (restent : pied KYW partagé, logo mesuré avec translate + rotate + filter). Transition : ancien et nouveau se croisent brièvement, à faible opacité (sortie 200 ms). |
| R11 | tenu | 122 lignes, familles repliables, filtre, index ; 390 px : 5 780 px (< 6 000). |
| R12 | tenu | 128 prix de donnees.json, 0 absent de la page carte. |
| R13 | tenu | Accueil : 4 spécialités et 6 menus avec prix. |
| R14 | tenu | Aucun « à confirmer » ni note de méthode dans le texte. |
| R15 | tenu | Horaires complets sur infos seulement ; compositions des menus sur la carte seulement. |
| R16 | tenu | Numéro en très grand : une fois (infos). Appel propre en fin de page. |
| R17 | tenu (corrigé) | 390×844 : CTA partout ; image sur infos ajoutée. 404 : médaillon, pas de photo (assumé). |
| R18 | tenu | h1 intérieurs à 196-223 px du haut (404 : 308-335 px). |
| R19 | tenu | verifier-livraison.mjs OK ; polices 55,1 Ko. |
| R20 | tenu | Relecture ci-dessous. |
| R21 | tenu | 0 glyphe d'icône dans les HTML de dist/. |
| R22 | tenu | scrollWidth = largeur à 390, 768, 1280 et 390 → 800 → 390 px ; aucun débordement. |

Motifs rendus : conformes au plan mis à jour (PLAN-SECTIONS.md). Mouvement réduit : classe `.anime` absente, h1 à opacité 1.

## Relecture R20
- Accueil : scène, rangée de lanternes, spécialités, bandeau, pied ; rien de cassé.
- Carte : ouverture, index, filtre, familles, menus, bandeau ; lisible aux deux largeurs.
- Salle : ouverture, diptyque, frise, bandeau.
- Infos : ouverture avec cadre, tableau des horaires, plan, notes, bandeau.
- 404 : médaillon, titre, deux liens.
