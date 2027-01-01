# CONTROLE · les-potes-au-feu · raw-skills · phase 3 (01/01/2027)

Mesures : scripts Playwright hors dépôt (1440, 1280, 1024, 768, 390 ; 390 → 800 → 390), captures pleine page 1440 et 390 des 4 pages.

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | Assiette, marli et trait doré visibles sur les 5 pages. |
| R2 | tenu | Motifs rendus conformes à PLAN-SECTIONS.md (grille de formules : 4 cases au lieu de 3). |
| R3 | tenu avec réserve | Premiers écrans composés ; à 1440, la moitié droite de l'ouverture de la carte ne porte que le marli et le trait (intention graphique, pas d'image). |
| R4 | tenu | h1 112 px à 1440 sur les 4 pages (404 : 56 px, pas un héros). |
| R5 | tenu avec réserve | Aucune image agrandie après correction (ratio chargé ≥ 0,99). Source / affichage ≥ 1,5 sauf photo 17 à 768 px (1,48). |
| R6 | tenu | Accueil : plat de bœuf dans l'assiette rouge en héros. |
| R7 | sans objet | Photos disponibles. |
| R8 | tenu | Deux voix (affiche et Jost) ; aucun texte sous 15 px. |
| R9 | tenu | Fonds ardoise, crème, lambris, alternés sur chaque page. |
| R10 | tenu | 49 liens survolés : seul « Réalisé par » (pied KYW, non modifiable) change moins de 2 propriétés ; transition capturée à 120 / 260 / 420 ms sans superposition ; reduced-motion : rien de caché (QA-build). |
| R11 | tenu | Carte : une composition, 4 507 px à 390. |
| R12 | tenu | 67, 52, 40, 7, 15, 50, 150 € retrouvés (le 39 de donnees.json est un ancien prix cité dans les notes). |
| R13 | tenu | Saint-Jacques, bœuf confit, soufflé et 3 prix sur l'accueil. |
| R14 | tenu | Aucune mention de source ou « à confirmer » visible sur les captures. |
| R15 | tenu | Tableau horaire sur infos seulement, une ligne au pied. |
| R16 | tenu | Numéro en grand une seule fois (infos) ; un bouton plein par écran. |
| R17 | tenu | 390×844 : logo, CTA d'en-tête, image et h1 dans le premier écran. |
| R18 | tenu | h1 intérieurs à 219–311 px du haut à 1440. |
| R19 | tenu | verifier-livraison.mjs : OK, polices 52,3 Ko. |
| R20 | tenu après correction | Relecture ci-dessous. |
| R21 | tenu | 0 glyphe d'icône Unicode dans le DOM des 5 pages. |
| R22 | tenu | Aucun débordement à 390, 768, 1024, 1280, 1440 ni après 390 → 800 → 390. |

## Relecture R20 (un tour de correction)
- Citation Michelin empilée un mot par ligne à 1440 : élargie.
- Trait doré barrant l'adresse (infos), le chapeau (Les Potes), le texte « au passe » et les pastilles (carte mobile) : repositionné.
- Tableau horaire à 390 : heures coupées sur deux lignes, corrigé.
- Duo de portraits à 390 : assiette coupée au bord droit, corrigé.
- Photos agrandies (signatures, salle, équipe) : `sizes` et largeurs maximales corrigés.
- Accueil, frise, formules, pied : relus, rien à reprendre.
