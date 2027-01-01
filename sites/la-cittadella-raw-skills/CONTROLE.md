# Contrôle R1 à R22 · état après la phase 1 (sans navigateur)

Mesures de cette phase : build, `verifier-livraison.mjs` (R19, R21), comptages sur `dist/` (R12, R16). Les contrôles sur capture (R3, R4, R5, R8, R17, R18, R20, R22) sont faits en phase 3.

| Règle | État | Preuve |
|---|---|---|
| R1 | à vérifier sur capture | Couvercle, Onglet, Tranche, Étiquette présents dans le HTML des 4 pages |
| R2 | tenu (plan) | PLAN-SECTIONS.md : ouverture propre par page, une forme exclusive par page |
| R3, R4 | à mesurer | h1 accueil à 112 px (clamp) en chevauchement sur la pizza |
| R5, R6 | à mesurer | srcset 640/1066/1600 (01), 560/773/1160 (02), 540/810 (07) |
| R7 | tenu | infos sans photo : plan stylisé |
| R8 | à mesurer | Bodoni Moda italique + Figtree, 5 niveaux |
| R9 | tenu (code) | fonds kraft, crème, bois ; fibres SVG |
| R10 | phase 2 | — |
| R11 | tenu (code) | 87 lignes : filtre CSS, index collant (mobile compris), `<details>` (2 ouvertes) ; hauteur mobile à mesurer |
| R12 | tenu | 87 lignes `.plat` dans carte/index.html, aucun plat manquant (script) |
| R13 | tenu | Namuroise, Lasagne maison, Crée ta pizza avec prix sur l'accueil |
| R14 | tenu | aucun statut ouvert/fermé ; aucune mention de méthode (verifier) |
| R15 | tenu (code) | tableau horaire seulement sur infos ; une ligne dans le pied |
| R16 | tenu (code) | téléphone géant 1 fois (infos) ; CTA collant mobile ; liens externes signalés |
| R17, R18 | à mesurer | — |
| R19 | tenu | `verifier-livraison.mjs` : OK, polices 37,7 Ko |
| R20 | phase 3 | — |
| R21 | tenu | verifier : 0 glyphe ; flèches `Fleche.astro` |
| R22 | à mesurer | aspect-ratio + object-position sur chaque image recadrée |
