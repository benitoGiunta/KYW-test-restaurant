# Contrôle D5 (section C) · dolce-vita-wepion · raw-skills · phase 3

Mesures : Playwright (script hors dépôt) à 1440×900, 1280, 768, 390 sur les 5 pages, après corrections.

| R | Statut | Preuve |
|---|---|---|
| R1 | tenu | Potence, plaque, assiette, ligne d'enseigne sur chaque page ; enseigne entière sur infos (captures). |
| R2 | tenu | Accueil scène + signatures + néon + diptyque + notes ; carte index/filtre ; maison duo à potence + devise ; infos numéro + plaques + plan ; 404 plaque décrochée. Conforme au plan. |
| R3 | tenu | Premier écran 1440 : titre en surimpression sur l'assiette, pas de vide > 200 px en colonne (relecture capture). |
| R4 | tenu | h1 accueil 115 px à 1440, « quoi + où ». |
| R5 | tenu (corrigé) | srcset portés à la largeur native ; toutes les photos à ≥ 1,5 × la largeur affichée aux 4 largeurs. |
| R6 | tenu | Margherita en couleur dans le premier écran. |
| R7 | sans objet | Photos réelles disponibles. |
| R8 | tenu (corrigé) | Aucun texte < 15 px hors pied KYW (ligne d'enseigne mobile passée de 13 à 15 px) ; axe : 0 violation sur les pages du site (QA-build). |
| R9 | tenu | Crème, bleu nuit, olive ; accent géranium ; grain. |
| R10 | tenu | Survols : tous les liens des 5 pages changent ≥ 2 propriétés (marque d'en-tête revérifiée à part) ; transitions accueil→maison→infos→carte image par image sans titres superposés ; reduced-motion mesuré en phase 2. |
| R11 | tenu | 86 lignes : sélection, index collant, filtre, familles ; 3 816 px à 390. |
| R12 | tenu | 86 prix / 86 sur la ligne du plat. |
| R13 | tenu | 6 plats avec prix sur l'accueil. |
| R14 | tenu | Aucun statut, nombre d'avis Google, date précise ni nom complet. |
| R15 | tenu | Horaires complets sur infos, une ligne au pied. |
| R16 | tenu | Numéro géant uniquement sur infos ; appel propre à chaque page ; en-tête sticky. |
| R17 | tenu | 390×844 : marque, pizza, titre et CTA dans le premier écran. |
| R18 | tenu | h1 intérieurs à 166-235 px à 1440. |
| R19 | tenu | verifier-livraison.mjs OK ; polices 55,1 Ko. |
| R20 | tenu | Voir ci-dessous. |
| R21 | tenu | verifier-livraison.mjs. |
| R22 | tenu | scrollWidth = largeur à 390, 768, 1280, 1440 ; 390→800→390 sans débordement. |

## Relecture R20 (pleine page 1440 et 390)
Accueil, carte, maison, infos, 404 relus. Corrigé : potence du pied coupée au bord supérieur ; ponctuation seule en début de ligne (« ? », « : ») et heures coupées entre chiffre et « h » (espaces insécables) ; virgule du h1 peu lisible sur le bord de l'assiette (ombre portée) ; cibles tactiles (liens soulignés, filtres, numéro d'en-tête).
