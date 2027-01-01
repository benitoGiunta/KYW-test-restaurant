# CONTROLE · six-boulettes raw-skills (socle D5, phase 3, 01/01/2027)

Mesures : scripts Playwright hors dépôt (1440×900, 1280×800, 768×1000, 390×844, reduced-motion) et relecture des captures. « Phase 2 » = mesure non refaite ici.

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | Bol vu du dessus décliné : masque rond, bord de bol en séparateur, rangée de six, pastilles d'étape (DESIGN.md). |
| R2 | tenu (jugement) | Accueil : scène, quatre quarts, chiffres, liste, appel ; formes différentes par page (PLAN-SECTIONS). |
| R3 | tenu | Premier écran accueil 1440 : titre chevauche le bol ; pas de vide de colonne visible au-delà de 200 px (capture). |
| R4 | tenu | h1 accueil 232 px à 1440, 76 px à 390. |
| R5 | tenu | Aucune image agrandie (largeur du fichier chargé ≥ largeur affichée, carte 1440 et 390) ; autres pages 0 écart après correction des `sizes`. |
| R6 | tenu | Héros : six bols de boulettes en couleur. |
| R7 | sans objet | Photos disponibles. |
| R8 | tenu | Josefin Sans + Serif Texte ; plus aucun texte sous 15 px (hors pied KYW, non surchargeable) ; prix tomate sur table 4,76:1. |
| R9 | partiel | 3 fonds + 1 accent. Carte : tête et « 4 étapes » sur le même fond, séparées par la barre sombre collante. |
| R10 | tenu (phase 2) | Entrée, révélation, « composer son bol », transition avec bol partagé ; reduced-motion : 0 animation, 0 `[data-rev]`. Survols ≥ 2 propriétés. |
| R11 | tenu | Moins de 60 lignes : familles avec barre de rubriques ; 8 715 px de haut à 390. |
| R12 | tenu | Les prix de donnees.json sont sur la carte (44 prix rendus ; le seul « absent » est le champ de fourchette 12,60 – 16,60). |
| R13 | tenu | Sun, Italian et Couscous Bowl nommés avec prix sur l'accueil. |
| R14 | tenu | Aucun statut ouvert/fermé, aucune mention à vérifier (verifier-livraison). |
| R15 | tenu après correction | Page infos : adresse et horaires retirés du pied (déjà détaillés dans la page). |
| R16 | tenu après correction | Bouton d'en-tête effacé tant que l'appel principal est visible (accueil, infos) ; numéro géant sur infos seulement. |
| R17 | tenu | 390×844 accueil : marque, bol et CTA dans l'écran. |
| R18 | tenu | Bas du h1 à 1440 : carte 472, maison 499, infos 452 px. |
| R19 | tenu | `verifier-livraison.mjs` : OK (5 pages, 47,5 Ko de polices). |
| R20 | partiel | Relu à 1440 et 390. Écart assumé : vignettes de liste à 390 (accueil, desserts) d'environ 83 px, sous les 200 px. Royal aux chocolats et Pavlova sans photo. |
| R21 | tenu | 0 glyphe d'icône (verifier-livraison). |
| R22 | tenu | Aucun débordement à 390, 768, 1280, 1440 (390 → 800 → 390 : phase 2). |

## Relecture R20 : corrections
Vignettes des desserts et de l'accueil réduites à quelques pixels (padding en % du parent) ; titre du héros peu lisible sur la photo (halo clair) ; en-tête translucide ; « 600 g » coupé ; bouton de commande de la carte coupé à 390 ; lien e-mail du comptoir mal replié ; images sous-dimensionnées (carte mobile, maison 768) ; h1 infos sur quatre lignes.
