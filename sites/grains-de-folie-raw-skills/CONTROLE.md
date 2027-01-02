# Contrôle D5 — grains-de-folie-raw-skills (phase 3, 02/01/2027)

Mesures : Playwright sur `dist/` (6 pages ; 390, 768, 1280, 1440), captures pleine page à 390 et 1440, axe 4.14.

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | bavette (ouvertures), poches, cordon sur les pages ; 404 : cordon |
| R2 | tenu | motifs rendus conformes à PLAN-SECTIONS.md ; au plus 1 section photo/texte par page |
| R3 | tenu | captures 1440 ; équipe (maison) et cartons (lieux) recomposés, plus de moitié vide ; h1 chevauche la bavette |
| R4 | tenu | h1 accueil 103,7 px à 1440 ; intérieures 92 px |
| R5 | tenu après correction | `sizes` tient compte du recadrage cover (photos paysage en cadre portrait : variante 480 px affichée sur ~900 px) ; sources ≥ 1,5 × affichage |
| R6 | tenu | serveuse en tablier brodé, coupes, premier écran |
| R7 | sans objet | photos disponibles |
| R8 | tenu | Cinzel + Figtree ; aucun texte < 15 px hors pied KYW |
| R9 | tenu | 3 fonds (31,28,26 / 243,238,230 / 234,227,216), 1 accent |
| R10 | tenu | survols : tous les liens changent d'au moins 2 propriétés (lien d'évitement hors écran exclu) ; transition vue sur les planches d-90 ; entrée et révélations mesurées en phase 2 |
| R11 | tenu | 5 formules, composition unique ; 5 452 px en mobile |
| R12 | sans objet | aucun prix dans donnees.json ; « Sur devis » une fois |
| R13 | tenu | 5 formules nommées sur l'accueil |
| R14 | tenu | ni horaires ni année ; plan corrigé (la Meuse passe par Namur) |
| R15 | tenu avec réserve | adresse répétée sur contact (bloc d'accès + pied complet exigé par R16) |
| R16 | tenu avec réserve | numéro en grand une fois (contact) ; le bouton « Devis » de l'en-tête collant coexiste avec celui de la scène (même action) |
| R17 | tenu | 390×844 : marque, h1, CTA, photo sur l'accueil |
| R18 | tenu | h1 intérieurs entre 221 et 440 px à 1440×900 |
| R19 | tenu | `verifier-livraison.mjs` : OK, 2 polices, 34,5 Ko |
| R20 | tenu | liste ci-dessous, 1 tour de correction |
| R21 | tenu | 0 glyphe d'icône dans les HTML/CSS de dist/ (recherche Unicode) |
| R22 | tenu | scrollWidth = fenêtre aux 4 largeurs et après 390 → 800 → 390, aucun élément débordant |

## Relecture R20
Relus à 1440 et 390 : en-tête, scène, ouvertures bavette, poches, photo pleine largeur, bande d'images, citation, grille des formules, liste numérotée, équipe, étiquettes, cartons, triptyque, poches de contact, plan, réseaux, pied, 404.
Corrigés : équipe (moitié droite vide), cartons (orphelin à gauche), h1 sur photo claire (ombre, retrait réduit), numéro coupé dans le pied en mobile, fleuve du plan.
